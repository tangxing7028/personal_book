> 当你打开一个网站时，浏览器并不是在展示一张图片，而是在读取一份有结构的文档。HTML 就是这份文档的骨架。

---

## 这一节要解决什么

学习前端的第一步，不是背标签，而是先理解网页由什么组成。

你会知道：

- HTML 负责网页内容和结构
- CSS 负责网页的视觉呈现
- JavaScript 负责网页的交互行为

## HTML 是什么

HTML 的全称是 HyperText Markup Language。你可以先把它理解成给内容贴上“身份标签”的方式。

标题是标题，段落是段落，按钮是按钮，导航是导航。浏览器读取这些标签后，才知道应该怎样组织页面内容。

> HTML 不负责把页面变漂亮，它先负责让页面有清晰、正确的结构。

## 写下第一个页面

新建一个名为 `index.html` 的文件，输入下面的内容：

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>我的第一个网页</title>
  </head>
  <body>
    <main>
      <h1>你好，前端</h1>
      <p>我正在学习用 HTML 构建网页。</p>
    </main>
  </body>
</html>
```

双击打开这个文件，你会看到一个标题和一段文字。它很朴素，但已经是一张真正的网页。

## 先记住这三个部分

1. `head` 放网页的说明信息，例如标题和编码。
2. `body` 放用户真正看得到的内容。
3. `main` 表示当前页面最核心的内容区域。

## 小结

HTML 是网页的结构层。接下来我们会用 CSS 给这副骨架加上颜色、间距与布局。
