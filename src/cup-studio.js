import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const copy = {
  zh: {
    launch: "换茶杯",
    heading: "给茶杯换一层釉",
    download: "下载原杯 GLB",
    base: "只含杯子，茶托留在桌上。",
    texture:
      "导入原杯，用 Texture 重新上色。也可以生成一只新杯，保留单一主体和直立的杯口。",
    bring:
      "导出含内嵌贴图的 GLB，关闭网格压缩。选取文件后，点桌边的新杯子试试。",
    prompt: "釉面提示词 · 点击文字即可全选",
    privacy:
      "文件仅在本页预览，刷新后清除。页面不会调用 Tripo。生成或导出前请在 Studio 确认积分和权限。",
    pick: "选择 GLB 上桌",
    rotate: "转动 90°",
    remove: "移除模型",
    compare: "看原杯",
    show: "看新杯",
    close: "关闭",
    error:
      "未能放入茶杯。请选择直立、有实体网格、贴图内嵌且未压缩的 GLB 2.0 文件。",
    loading: "正在读取茶杯…",
  },
  en: {
    launch: "Swap cup",
    heading: "A new glaze for your cup",
    download: "Download the original GLB",
    base: "The saucer stays on the table.",
    texture:
      "Import the cup and open Texture to give it a new finish, or generate a single upright cup.",
    bring:
      "Export a GLB with embedded textures and no mesh compression. Choose the file here and click the new cup.",
    prompt: "Glaze prompt · Click to select all",
    privacy:
      "The file stays in this tab until you reload. No Tripo API calls. Check credits and export permissions in Studio.",
    pick: "Choose a GLB",
    rotate: "Rotate 90°",
    remove: "Remove",
    compare: "Original cup",
    show: "New cup",
    close: "Close",
    error:
      "Select an upright, uncompressed GLB 2.0 mesh with embedded textures.",
    loading: "Reading the cup…",
  },
};
const byId = (id) => document.getElementById(id);

// Only accept self-contained assets. Never fetch references embedded in a local file.
async function readCup(file) {
  const data = await file.arrayBuffer();
  const header = new DataView(data);
  if (
    header.getUint32(0, true) !== 0x46546c67 ||
    header.getUint32(4, true) !== 2 ||
    header.getUint32(8, true) !== data.byteLength ||
    header.getUint32(16, true) !== 0x4e4f534a
  )
    throw new Error("Expected a binary glTF 2.0 file");
  const json = JSON.parse(
    new TextDecoder().decode(
      new Uint8Array(data, 20, header.getUint32(12, true)),
    ),
  );
  if (
    json.buffers?.some((b) => b.uri != null) ||
    json.images?.some((img) => img.uri != null) ||
    json.extensionsUsed?.some((ext) =>
      [
        "KHR_draco_mesh_compression",
        "EXT_meshopt_compression",
        "KHR_texture_basisu",
      ].includes(ext),
    )
  )
    throw new Error("Use uncompressed GLB with embedded data");
  const manager = new THREE.LoadingManager();
  manager.setURLModifier((url) => {
    if (!url.startsWith("blob:")) throw new Error("External asset blocked");
    return url;
  });
  const { scene } = await new GLTFLoader(manager).parseAsync(data, "");
  try {
    const bounds = new THREE.Box3().setFromObject(scene, true);
    const size = bounds.getSize(new THREE.Vector3());
    if (
      bounds.isEmpty() ||
      !size.toArray().every((n) => Number.isFinite(n) && n > 0)
    )
      throw new Error("Missing volume");
    let triangles = 0;
    scene.traverse((o) => {
      if (
        o.isLight ||
        o.isCamera ||
        o.isLine ||
        o.isPoints ||
        o.isSkinnedMesh ||
        o.isInstancedMesh
      )
        throw new Error("Expected a static mesh");
      if (o.isMesh) {
        o.receiveShadow = true;
        triangles +=
          (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3;
      }
    });
    if (!triangles) throw new Error("Missing mesh");
    const pivot = new THREE.Group();
    // Fit the original footprint while preserving proportions. Place the base on the gold saucer.
    const k = Math.min(1.085 / Math.max(size.x, size.z), 0.78 / size.y);
    const center = bounds.getCenter(new THREE.Vector3());
    scene.position.sub(new THREE.Vector3(center.x, bounds.min.y, center.z));
    pivot.add(scene);
    pivot.scale.setScalar(k);
    pivot.position.y = 0.07;
    pivot.userData.triangles = triangles;
    return pivot;
  } catch (e) {
    dispose(scene);
    throw e;
  }
}
function dispose(root) {
  const assets = new Set();
  root.traverse((o) => {
    if (o.geometry) assets.add(o.geometry);
    if (o.material)
      for (const m of [].concat(o.material)) {
        assets.add(m);
        for (const x of Object.values(m)) if (x?.isTexture) assets.add(x);
      }
  });
  for (const a of assets) {
    if (a.isTexture) a.image?.close?.();
    a.dispose();
  }
}

export function setupCupStudio({ base, vessel, interactive, register, focus }) {
  const dialog = byId("cup-studio"),
    file = byId("cup-file"),
    pick = byId("cup-pick"),
    compare = byId("cup-compare");
  const rotate = byId("cup-rotate"),
    remove = byId("cup-remove"),
    feedback = byId("cup-feedback");
  let imported = null,
    showNew = false,
    lang = "zh",
    loading = false,
    failed = false;
  base.traverse((o) => {
    if (o.isMesh) o.userData.featured = true;
  });
  function translate(code) {
    lang = code;
    const words = copy[lang];
    document
      .querySelectorAll("[data-cup]")
      .forEach((el) => (el.textContent = words[el.dataset.cup]));
    byId("studio-dismiss").setAttribute("aria-label", words.close);
    compare.textContent = showNew ? words.compare : words.show;
    compare.hidden = remove.hidden = rotate.hidden = !imported;
    compare.disabled =
      pick.disabled =
      remove.disabled =
      rotate.disabled =
        loading;
    feedback.toggleAttribute("data-error", failed);
    feedback.textContent = loading
      ? words.loading
      : failed
        ? words.error
        : imported
          ? imported.userData.triangles.toLocaleString() +
            (lang === "zh" ? " 个三角面" : " triangles")
          : "";
  }
  function display(useNew) {
    // Hidden meshes can still receive raycasts. Swap their registrations with the visual.
    for (let i = interactive.length - 1; i >= 0; i--) {
      if (interactive[i].userData.cupBody) interactive.splice(i, 1);
    }
    showNew = useNew;
    vessel.visible = !useNew;
    if (imported) imported.visible = useNew;
    register(useNew ? imported : vessel, "cup");
    (useNew ? imported : vessel).traverse((o) => {
      if (o.isMesh) {
        o.userData.featured = true;
        o.userData.cupBody = true;
      }
    });
    translate(lang);
  }
  vessel.traverse((o) => {
    if (o.isMesh) o.userData.cupBody = true;
  });
  function detach() {
    if (!imported) return;
    imported.removeFromParent();
    dispose(imported);
    imported = null;
  }
  byId("open-studio").onclick = () => dialog.showModal();
  byId("studio-dismiss").onclick = () => dialog.close();
  byId("cup-prompt").onclick = (e) => e.target.select();
  pick.onclick = () => file.click();
  file.onchange = async () => {
    const selected = file.files[0];
    if (!selected || loading) return;
    file.value = "";
    loading = true;
    failed = false;
    translate(lang);
    try {
      const next = await readCup(selected);
      detach();
      imported = next;
      base.add(next);
      display(true);
      dialog.close();
      focus();
    } catch (e) {
      failed = true;
    } finally {
      loading = false;
      translate(lang);
    }
  };
  compare.onclick = () => {
    display(!showNew);
    focus();
  };
  rotate.onclick = () => {
    imported.rotation.y += Math.PI / 2;
    display(true);
    dialog.close();
    focus();
  };
  remove.onclick = () => {
    detach();
    failed = false;
    display(false);
    dialog.close();
    focus();
  };
  return { translate, usingImport: () => showNew };
}
