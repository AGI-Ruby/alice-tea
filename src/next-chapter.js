const studio = {
  zh: {
    open: "续写",
    invite: "六点零一分 · 去 HolyMolly 续写",
    title: "六点零一分",
    lead: "钟声终于响了。你的下一幕从哪里开始？",
    choose: "选择下一幕",
    cup: "杯底星空",
    watch: "借一分钟",
    seat: "迟到的客人",
    route: "你的探索顺序",
    names: { cup: "茶杯", watch: "怀表", seat: "椅子" },
    look: "茶杯长什么样？",
    example: "例如，金边白瓷，杯底藏着一弯蓝月亮",
    imported: "可以写下你刚换上的茶杯特征。模型和贴图会留在本页。",
    prompt: "游戏提示词 · 可以直接改写",
    copy: "复制提示词",
    copied: "已复制，请到 Studio 粘贴",
    manual: "请选中文字后手动复制",
    go: "打开 HolyMolly Studio ↗",
    close: "回到茶会",
    note: "把提示词粘贴到 New game，试玩后再决定是否发布。这里只生成文字，不会上传模型或代你发帖。",
    base: "做一个可在浏览器里玩的 3D 互动短篇《六点零一分》。清晨的花园里，薄荷绿的树冠围着粉色长桌，扑克牌漂在半空。桌上有一只茶杯和一枚黄铜怀表，旁边留了一把空椅子。",
    design: "茶杯的外观是",
    rules: {
      cup: "点击杯沿，视角缩小到杯口，杯底变成一片星空。拖动杯柄转动星图，让三颗星在倒影里连成月牙。每对准一颗，杯沿就亮一段。三段都亮时，月牙升出杯子，在茶桌上投下一扇门。",
      watch:
        "怀表刚从六点走到六点零一分，三张纸牌从半空落下。轻点表盘暂停或恢复时间。暂停时，拖动纸牌在茶杯和空椅子之间搭桥。恢复时间后，让一滴茶沿桥滚进茶杯。若掉落，轻点表冠倒回这一分钟，保留摆好的纸牌。",
      seat: "点空椅子坐下，从桌边看到一封没有署名的请柬。轮流坐到三把不同的椅子上，每个角度能看到一个藏在茶具背后的字。按发现顺序点亮三个字，拼出‘请入座’。把请柬推向对面的空位，一只小小的纸鸟落在椅背上。",
    },
    finish:
      "只做这一幕。支持鼠标和触屏操作，给可点物件轻微的高亮。成功时响一声清脆的瓷器声，显示请柬和重玩按钮。",
  },
  en: {
    open: "Next act",
    invite: "6:01 · Continue in HolyMolly",
    title: "One minute past six",
    lead: "The clock has finally moved. Where does the next scene begin?",
    choose: "Choose a scene",
    cup: "Starry cup",
    watch: "Borrow time",
    seat: "Late guest",
    route: "Your path",
    names: { cup: "Cup", watch: "Watch", seat: "Chair" },
    look: "What does your cup look like?",
    example: "Ivory porcelain, a gold rim and a blue moon inside",
    imported:
      "Describe your custom cup here. The model and textures stay in this tab.",
    prompt: "Game prompt · Edit as you like",
    copy: "Copy prompt",
    copied: "Copied. Paste in Studio.",
    manual: "Select the text and copy it manually.",
    go: "Open HolyMolly Studio ↗",
    close: "Back to tea",
    note: "Paste into New game and playtest before deciding whether to post. Only text is prepared here. No model upload or automatic posting.",
    base: "Build a playable 3D browser vignette called One Minute Past Six. In a morning garden, mint trees frame a pink table under floating playing cards. There is a teacup, a brass pocket watch and an empty chair.",
    design: "Cup design: ",
    rules: {
      cup: "Tap the rim to shrink to its height. A night sky appears in the cup. Drag the handle to rotate a star chart until three reflected stars trace a crescent. Each alignment lights a third of the rim. Once complete, the crescent rises and casts a doorway onto the table.",
      watch:
        "The watch ticks from 6:00 to 6:01. Three cards begin to fall. Tap the watch to freeze or resume time. While frozen, drag the cards into a bridge from the empty chair to the cup. Resume time to roll a drop of tea across it. If it falls, tap the crown to rewind one minute while keeping the cards in place.",
      seat: "Take the empty seat and find an unsigned invitation. From three different chairs, discover one word hidden behind the tea set per viewpoint. Tap the words in order to spell ‘Please sit down’. Slide the invitation across the table to the empty seat. A little paper bird lands on the chair back.",
    },
    finish:
      "Keep it to one scene. Support mouse and touch, subtly highlight interactive objects, and reward success with a porcelain chime, an invitation and a replay button.",
  },
};

export function setupNextChapter({ done, usingImport }) {
  const el = (id) => document.getElementById(id);
  const panel = el("next-chapter"),
    draft = el("story-draft"),
    look = el("story-cup"),
    status = el("story-status");
  let lang = "zh",
    selected;
  const drafts = new Map();
  function translate(code) {
    lang = code;
    const words = studio[lang];
    document
      .querySelectorAll("[data-story]")
      .forEach((item) => (item.textContent = words[item.dataset.story]));
    el("story-choices").setAttribute("aria-label", words.choose);
    look.placeholder = words.example;
  }
  function seed() {
    const w = studio[lang];
    const appearance = look.value.trim();
    return [
      w.base,
      appearance ? w.design + appearance : "",
      w.rules[selected],
      w.finish,
    ]
      .filter(Boolean)
      .join("\n\n");
  }
  function choose(id) {
    const w = studio[lang];
    selected = id;
    for (const b of panel.querySelectorAll("[data-act]"))
      b.setAttribute("aria-pressed", String(b.dataset.act === id));
    draft.value = drafts.get(lang + id) ?? seed();
    draft.scrollTop = 0;
    status.textContent = "";
    el("story-preview").textContent =
      w.rules[id].split(/[。.]/)[0] + (lang === "zh" ? "。" : ".");
  }
  function open() {
    if (el("invitation").open) el("invitation").close();
    const w = studio[lang];
    el("story-path").textContent = done.size
      ? w.route + " · " + [...done].map((k) => w.names[k]).join(" → ")
      : w.lead;
    el("custom-note").hidden = !usingImport();
    choose([...done][0] ?? "cup");
    panel.showModal();
  }
  el("next-act").onclick = open;
  el("next-invite").onclick = open;
  el("story-close").onclick = () => panel.close();
  for (const b of panel.querySelectorAll("[data-act]"))
    b.onclick = () => choose(b.dataset.act);
  draft.oninput = () => {
    drafts.set(lang + selected, draft.value);
    status.textContent = "";
  };
  look.oninput = () => {
    status.textContent = "";
    if (!drafts.has(lang + selected)) draft.value = seed();
    else
      status.textContent =
        lang === "zh"
          ? "已保留手改内容，请在提示词里补充杯子外观。"
          : "Your edits are preserved. Add the cup details to your draft.";
  };
  el("story-copy").onclick = async () => {
    if (!draft.value.trim()) {
      draft.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = studio[lang].copied;
    } catch {
      draft.focus();
      draft.select();
      status.textContent = studio[lang].manual;
    }
  };
  return {
    translate,
    open,
    reset() {
      drafts.clear();
      look.value = "";
      draft.value = "";
      status.textContent = "";
    },
  };
}
