# 六点茶会

[进入 3D 茶会](https://agi-ruby.github.io/alice-tea/) · [English](https://agi-ruby.github.io/alice-tea/?lang=en)

迟到也没关系。茶会一直在六点。

![花园中的长桌、茶具和漂浮的扑克牌](docs/preview.png)

我想把读故事时的一个念头做出来。喝一口茶，如果忽然变小了，再看桌上的杯子，会是什么感觉？

- **喝一口茶**　点茶杯，视角贴近桌面。再点一次回到原来的大小。
- **停住时间**　按下怀表，让空中的纸牌和微光静止。再按一次，花园继续运转。
- **选个座位**　点一把椅子，从那个位置看茶桌。发现全部三种互动后，你会收到一张请柬。

用鼠标拖动或触屏滑动来环视，用滚轮或双指缩放。也可以直接用下方的按钮。支持键盘操作和系统的减少动态效果设置。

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

## How it works

An interactive prototype by Ruby Chan, built with Three.js and procedural geometry. See [src/scene.js](src/scene.js) for the scene, camera and interaction logic. Requires WebGL 2.

Download the repository and open [docs/index.html](docs/index.html) directly. After editing the source, run `npm ci` and `npm run build` in the repository root to rebuild `docs/tea.js`. GitHub Pages serves `docs/` from `main`.

[Three.js license](docs/THREE-LICENSE.txt)
