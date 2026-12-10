# Markdown 动态效果示例

这个文件用来测试 Markdown 能做到什么程度。

先用 VSCode 打开本文件，然后按 <code>Ctrl + Shift + V</code> 预览。\
如果 Typora 过滤了后面的 CSS 动画，可以按第 3 节的写法插入自己的操作录屏。

## 1. 纯 Markdown：内容是静态的

Markdown 可以很好地表达标题、列表、代码和说明，但下面这段代码不会自动执行：

输入：

~~~text
ul>li*3
~~~

展开后的 HTML：

~~~html
<ul>
    <li></li>
    <li></li>
    <li></li>
</ul>
~~~

浏览器最终显示：

~~~text
• 第一项
• 第二项
• 第三项
~~~

Markdown 只能展示这些文字和代码，不能监听键盘，也不能真的执行 Emmet。

## 2. Markdown + HTML：可以做折叠

很多 Markdown 渲染器支持原生 HTML。<code>details</code> 可以实现点击展开和收起：

<details>
<summary>点击查看 ul&gt;li*3 展开后的结构</summary>

~~~html
<ul>
    <li>第一项</li>
    <li>第二项</li>
    <li>第三项</li>
</ul>
~~~

</details>

这属于“交互”，但不是连续动画。

## 3. Typora 可直接播放的 GIF

GIF 是普通 Markdown 图片，Typora 不需要执行 CSS 或 JavaScript 就可以播放：

本站未附 GIF；可直接看第 4 节的动画。录制自己的演示后，可在 Markdown 中这样引用：

~~~markdown
![Emmet 操作演示：ul>li*3](./assets/emmet-ul-li-demo.gif)
~~~

演示可以包含这四步：

1. 编辑器逐步输入 <code>ul&gt;li*3</code>
2. 出现 <code>Tab</code> 按键提示
3. 缩写展开为 <code>&lt;ul&gt;</code> 和三个 <code>&lt;li&gt;</code>
4. 浏览器预览显示三个列表项

如果你只需要在 Typora、GitHub 或其他 Markdown 阅读器中展示操作过程，GIF 是最稳定的方式。

## 4. Markdown + HTML/CSS：模拟操作动画

下面这个演示没有使用 JavaScript，只使用了 Markdown 文件中嵌入的 HTML 和 CSS。

如果你的 Markdown 预览器允许使用 <code>&lt;style&gt;</code>，你会看到：

1. 编辑器中逐渐输入 <code>ul&gt;li*3</code>
2. <code>Tab</code> 按键提示出现
3. 缩写展开成多行 HTML
4. 右侧浏览器预览出现三个列表项

<div class="md-emmet-demo">
  <div class="md-demo-column">
    <div class="md-demo-heading">
      <strong>VSCode 编辑器</strong>
      <span>index.html</span>
    </div>
    <div class="md-editor">
      <div class="md-code-line">
        <span class="md-line-number">1</span>
        <span class="md-typed-code">ul&gt;li*3</span><span class="md-caret"></span>
      </div>
      <div class="md-tab-key">Tab</div>
      <pre class="md-expanded-code">&lt;ul&gt;
  &lt;li&gt;&lt;/li&gt;
  &lt;li&gt;&lt;/li&gt;
  &lt;li&gt;&lt;/li&gt;
&lt;/ul&gt;</pre>
    </div>
  </div>

  <div class="md-demo-column">
    <div class="md-demo-heading">
      <strong>浏览器效果</strong>
      <span>preview</span>
    </div>
    <div class="md-browser">
      <div class="md-browser-bar">
        <span>● ● ●</span>
        <span>localhost / index.html</span>
      </div>
      <div class="md-browser-page">
        <ul class="md-result-list">
          <li>第一项</li>
          <li>第二项</li>
          <li>第三项</li>
        </ul>
      </div>
    </div>
  </div>
</div>

<style>
  .md-emmet-demo {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    margin: 20px 0;
    padding: 16px;
    border: 1px solid #c9ded0;
    border-radius: 8px;
    background: #eef6f0;
    color: #193328;
    font-family: "Segoe UI", "Microsoft YaHei", sans-serif;
  }

  .md-demo-column {
    min-width: 0;
    padding: 14px;
    border: 1px solid #d8e8dc;
    border-radius: 6px;
    background: #f9fcfa;
  }

  .md-demo-heading {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 10px;
    color: #315741;
    font-size: 13px;
  }

  .md-demo-heading span {
    color: #789181;
    font: 12px Consolas, monospace;
  }

  .md-editor {
    min-height: 250px;
    padding: 16px 14px;
    overflow: hidden;
    border-radius: 5px;
    background: #101812;
    color: #e7ede9;
    font: 14px/1.7 Consolas, "Courier New", monospace;
  }

  .md-code-line {
    display: flex;
    align-items: center;
    min-height: 26px;
    white-space: nowrap;
  }

  .md-line-number {
    width: 28px;
    margin-right: 8px;
    color: #607166;
    user-select: none;
  }

  .md-typed-code {
    display: inline-block;
    width: 0;
    overflow: hidden;
    color: #f2c14e;
    vertical-align: bottom;
    animation: md-type-code 8s steps(7, end) infinite;
  }

  .md-caret {
    width: 8px;
    height: 20px;
    margin-left: 2px;
    background: #34d399;
    animation: md-caret-position 8s steps(1, end) infinite;
  }

  .md-tab-key {
    width: max-content;
    margin: 16px 0 12px 36px;
    padding: 4px 9px;
    border: 1px solid #6f9d81;
    border-radius: 4px;
    background: #203b2b;
    color: #b5e8c9;
    font-size: 12px;
    opacity: 0;
    transform: translateY(5px);
    animation: md-tab-show 8s infinite;
  }

  .md-expanded-code {
    min-height: 120px;
    margin: 0;
    padding: 12px;
    border: 1px dashed #527b61;
    border-radius: 4px;
    color: #9de7c5;
    font: inherit;
    opacity: 0;
    transform: translateY(8px);
    animation: md-expanded-show 8s infinite;
  }

  .md-browser {
    overflow: hidden;
    border: 1px solid #c4d9ca;
    border-radius: 5px;
    background: #fff;
  }

  .md-browser-bar {
    display: flex;
    gap: 10px;
    padding: 8px 10px;
    background: #dcebe0;
    color: #6d8977;
    font-size: 11px;
  }

  .md-browser-page {
    display: grid;
    place-items: center;
    min-height: 216px;
    padding: 20px;
  }

  .md-result-list {
    width: min(230px, 100%);
    margin: 0;
    padding: 15px 18px 15px 36px;
    border: 1px solid #c8ded0;
    border-radius: 6px;
    color: #24533b;
    box-shadow: 0 8px 20px rgba(25, 51, 40, .08);
    opacity: 0;
    transform: translateY(10px);
    animation: md-result-show 8s infinite;
  }

  .md-result-list li {
    margin: 7px 0;
  }

  @keyframes md-type-code {
    0%, 8% { width: 0; }
    38%, 100% { width: 7ch; }
  }

  @keyframes md-caret-position {
    0%, 8% { opacity: 1; }
    38%, 100% { opacity: 0; }
  }

  @keyframes md-tab-show {
    0%, 38% { opacity: 0; transform: translateY(5px); }
    45%, 60% { opacity: 1; transform: none; }
    68%, 100% { opacity: 0; transform: translateY(-4px); }
  }

  @keyframes md-expanded-show {
    0%, 58% { opacity: 0; transform: translateY(8px); }
    68%, 100% { opacity: 1; transform: none; }
  }

  @keyframes md-result-show {
    0%, 70% { opacity: 0; transform: translateY(10px); }
    80%, 100% { opacity: 1; transform: none; }
  }

  @media (max-width: 700px) {
    .md-emmet-demo {
      grid-template-columns: 1fr;
    }
  }
</style>

## 5. 为什么这个动画不一定在所有地方生效？

不同 Markdown 渲染器的权限不同：

| 预览方式 | 标准 Markdown | <code>&lt;details&gt;</code> | <code>&lt;style&gt;</code> 动画 |
| --- | --- | --- | --- |
| VSCode Markdown Preview | 支持 | 通常支持 | 可能受安全设置影响 |
| Typora | 支持 | 通常支持 | 通常支持 |
| GitHub | 支持 | 支持 | 通常会过滤 |
| 直接双击 <code>.md</code> 文件 | 不会渲染 | 不会渲染 | 不会渲染 |

如果第三部分没有动画，说明当前 Markdown 预览器过滤了 <code>&lt;style&gt;</code>。这时可以把它改成：

- 使用 GIF：`![操作演示](./images/emmet-ul-li.gif)`
- 使用视频：<code>&lt;video controls src="./videos/emmet-ul-li.mp4"&gt;&lt;/video&gt;</code>
- 使用 Markdown + JavaScript 的 HTML 页面

## 结论

- 纯 Markdown：适合写讲义内容、代码和说明。
- Markdown + HTML：可以做折叠、表格、视频等增强内容。
- Markdown + CSS：可以做一些视觉动画，但依赖渲染器。
- Markdown + JavaScript：才能实现真正的输入、点击、实时预览和交互。

对于完整的 HTML 教学课件，比较推荐：

~~~text
Markdown 保存课程内容
        ↓
HTML/CSS/JavaScript 负责动态演示
        ↓
浏览器中查看最终效果
~~~
