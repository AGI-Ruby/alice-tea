# 六点茶会

[进入 3D 茶会](https://agi-ruby.github.io/alice-tea/) · [English](https://agi-ruby.github.io/alice-tea/?lang=en)

迟到也没关系。茶会一直在六点。

![花园中的长桌、茶具和漂浮的扑克牌](docs/preview.png)

我想把读故事时的一个念头做出来。喝一口茶，如果忽然变小了，再看桌上的杯子，会是什么感觉？

- **喝一口茶**　点茶杯，视角贴近桌面。再点一次回到原来的大小。
- **停住时间**　按下怀表，让空中的纸牌和微光静止。再按一次，花园继续运转。
- **选个座位**　点一把椅子，从那个位置看茶桌。发现全部三种互动后，你会收到一张请柬。

用鼠标拖动或触屏滑动来环视，用滚轮或双指缩放。也可以直接用下方的按钮。支持键盘操作和系统的减少动态效果设置。

## 换茶杯

[打开换杯面板](https://agi-ruby.github.io/alice-tea/?cup=tripo) · [下载原杯 GLB](docs/tea-cup.glb) · [Tripo 材质说明](https://www.tripo3d.ai/product-doc/studio/module-post-processing/texture-pbr)

1. 把下载的原杯导入 [Tripo Studio](https://studio.tripo3d.ai/)。在 Texture 中用面板里的提示词试做一只蓝星金边杯，或单独生成直立的茶杯。茶托留在场景里。
2. 导出不压缩网格、内嵌贴图的 GLB 2.0 单件静态模型。回到茶会，点「换茶杯」和「选择 GLB 上桌」。
3. 切换原杯和新杯，检查杯底与茶托是否贴合。可在换杯面板转动杯柄。点杯子变小，再试试怀表和座椅。

默认茶杯由代码生成。网页仅在当前标签页读取所选文件，刷新或移除后恢复原杯。上传到 Studio、生成和导出由你在 Tripo 完成，请先确认所需积分和使用权限。

## 六点零一分

[续写下一幕](https://agi-ruby.github.io/alice-tea/?next=holymolly) · [HolyMolly Studio](https://studio.holymolly.ai/)

第一次碰到的物件会决定请柬先推荐哪一幕。茶杯带你去杯底找星星，怀表给你一分钟搭一座纸牌桥，空椅子留给一位迟到的客人。也可以直接点「续写」，自由选择故事。

想沿用换过的茶杯，可以在面板里描述它的颜色和花纹。调整提示词后，复制到 HolyMolly Studio 的 New game，生成后再试玩。试着每次只改一个地方，比如让纸牌桥在时间恢复后多保持三秒。

茶会在浏览器中按你的选择组合文字，不会把文件、输入内容或账号信息传给 Studio。生成、消耗额度与发布都由你在 Studio 中决定。

## 制作与运行

Ruby Chan 的个人交互原型。用 Three.js 和程序几何搭建，场景、相机和交互逻辑位于 [src/scene.js](src/scene.js)。需要支持 WebGL 2 的浏览器。

下载仓库后，直接打开 [docs/index.html](docs/index.html) 即可体验。修改源码后，在仓库根目录运行 `npm ci` 和 `npm run build` 重新生成 `docs/tea.js`。GitHub Pages 使用 `main` 分支的 `docs/` 目录。

[Three.js 许可](docs/THREE-LICENSE.txt)

---

# A Seat at Wonderland

[Enter the garden](https://agi-ruby.github.io/alice-tea/?lang=en) · [中文](https://agi-ruby.github.io/alice-tea/)

You’re right on time. It’s always six here.

![A garden table set for tea beneath floating playing cards](docs/preview.png)

I wanted to try something I’d imagined while reading. If a sip of tea made me shrink, what would the cup look like from down there?

- **Sip the tea.** Select any cup to move down to the tabletop. Select it again to return to your usual size.
- **Pause time.** Tap the pocket watch to freeze the cards and specks of light. Tap again to let time pass.
- **Take a seat.** Choose a chair and see the table from its side. Discover all three interactions to receive an invitation.

Drag to orbit, scroll or pinch to zoom, or use the buttons below the scene. Keyboard controls and reduced motion are supported.

## Swap the cup

[Open the cup panel](https://agi-ruby.github.io/alice-tea/?lang=en&cup=tripo) · [Download the original GLB](docs/tea-cup.glb) · [Tripo texture guide](https://www.tripo3d.ai/product-doc/studio/module-post-processing/texture-pbr)

1. Import the cup into [Tripo Studio](https://studio.tripo3d.ai/). Try the included blue-star glaze prompt in Texture or generate one upright cup. Leave the saucer in the scene.
2. Export a single static GLB 2.0 object with embedded textures and uncompressed geometry. Return to the garden and select **Swap cup** then **Choose a GLB**.
3. Compare the two cups, check the fit on the saucer and rotate the handle in the panel. Click the cup to shrink, then try the watch and chairs.

The default cup is procedural. The page reads the selected file locally in this tab. Reload or remove it to restore the original. You handle uploads, generation and export in Studio. Check credits and usage rights before generating.

## One minute past six

[Write the next act](https://agi-ruby.github.io/alice-tea/?next=holymolly&lang=en) · [HolyMolly Studio](https://studio.holymolly.ai/)

The first object you discover sets the suggested story on your invitation. Find stars in a cup, borrow a minute to build a card bridge, or leave a chair for a late guest. You can also select **Next act** to choose any story.

Describe the glaze of your custom cup, edit the prompt, then copy it into New game in HolyMolly Studio. Playtest the result. Change one detail at a time, such as keeping the bridge in place for three extra seconds.

The garden assembles the prompt locally. No files, draft text or account details are transferred to Studio. You decide whether to generate, use credits or post there.

## How it works

An interactive prototype by Ruby Chan, built with Three.js and procedural geometry. See [src/scene.js](src/scene.js) for the scene, camera and interaction logic. Requires WebGL 2.

Download the repository and open [docs/index.html](docs/index.html) directly. After editing the source, run `npm ci` and `npm run build` in the repository root to rebuild `docs/tea.js`. GitHub Pages serves `docs/` from `main`.

[Three.js license](docs/THREE-LICENSE.txt)
