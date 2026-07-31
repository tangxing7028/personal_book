> 用户点击一个按钮之后，页面为什么会变化？这一节，我们把答案交给 JavaScript。

---

## JavaScript 负责什么

JavaScript 负责网页的行为。它可以读取用户的操作、修改页面内容，也可以向服务器请求数据。

最常见的第一个交互，就是监听点击事件。

```html
<button id="hello-button">点我问好</button>
<p id="message"></p>
```

```js
const button = document.querySelector("#hello-button");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "你好，欢迎来到前端世界。";
});
```

## 先学会描述变化

写交互前，先用一句完整的话描述“发生了什么”。例如：

1. 用户点击按钮。
2. 程序收到点击事件。
3. 页面中的提示文字被更新。

> 清楚地描述状态变化，比急着记住 API 更重要。

## 小结

HTML、CSS 与 JavaScript 分别负责结构、样式与行为。把它们配合起来，你就已经能完成一个小型页面作品。
