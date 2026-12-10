> 当你打开一个网站时，浏览器并不是在展示一张图片，而是在读取一份有结构的文档。HTML 就是这份文档的骨架。

---

## 一、VSCode 常用技巧

### 快捷键

| 快捷键 | 作用 |
| --- | --- |
| `!` + Enter / Tab | 快速生成 HTML 骨架（英文感叹号） |
| `Tab` | 缩进 |
| `Shift + Tab` | 回退缩进 |
| `Ctrl + /` | 添加 / 删除注释 |

### 实用技巧

- 在 `src`、`href` 等属性中以 `./` 开头输入，VSCode 会给出路径提示。
- 光标前后有文字时，输入标签名可能没有提示，可先在光标后加一个空格再输入。

## 二、HTML 骨架与标签基础

### 骨架标签

- `html`：整个网页
- `head`：网页头部，存放给浏览器查看的代码（如 CSS）
- `body`：网页主体，存放给用户看的代码
- `title`：网页标题

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>网页标题</title>
</head>
<body>
    这里存放给用户看的内容
</body>
</html>
```

### 标签的分类

- **双标签**：成对出现，包裹内容。如 `h1`~`h6`、骨架标签。
- **单标签**：单个使用，不包裹内容。如 `hr`（水平线）、`br`（换行）、`img`（图像）。

```html
<h1>双标签：有开始有结束，包裹内容</h1>
<hr>
<img src="./images/cat.jpg">
```

### 标签的关系

作用：明确代码的书写位置。

- **父子关系**：嵌套关系
- **兄弟关系**：同级关系

```html
<body>
    <h1>标题</h1>   <!-- body 和 h1 是父子关系 -->
    <p>段落</p>     <!-- h1 和 p 是兄弟关系 -->
</body>
```

## 三、路径

### 相对路径

- `.` 表示当前文件所在文件夹，`/` 表示进入某个文件夹
- `./` 表示当前文件夹下的某个文件，如 `./images/cat.jpg` 表示当前文件夹的 images 目录中的 cat.jpg
- `../` 表示上一级文件夹下的某个文件

```html
<img src="./images/cat.jpg">   <!-- 当前文件夹下的 images/cat.jpg -->
<img src="../images/dog.jpg">  <!-- 上一级文件夹下的 images/dog.jpg -->
```

### 绝对路径

- Windows 从盘符开始查找，Mac 从 `/`（根目录）开始查找
- 在线网址也是一种绝对路径
- 应用场景：友情链接、其他需要跳转的外部链接地址

```html
<img src="C:/user_program/images/cat.jpg">        <!-- 本地绝对路径 -->
<img src="https://www.example.com/images/cat.jpg"> <!-- 在线网址 -->
```

> 路径分隔符建议使用 `/`。VSCode 对 `C:\a\b\cat.jpg` 和 `C:/a/b/cat.jpg` 两种写法都能识别。

## 四、文本类标签

### 标题标签 h1 ~ h6

```html
<h1>一级标题</h1>
<h2>二级标题</h2>
<h3>三级标题</h3>
```

经验：`h1` 在一个网页中一般只出现一次，用于存放新闻标题或网页 Logo。

### 文本格式化标签

作用：为文本添加特殊效果，突出重点（加粗、倾斜、下划线、删除线等）。

| 语义化标签（推荐） | 普通标签 | 效果 |
| --- | --- | --- |
| `strong` | `b` | 加粗 |
| `em` | `i` | 倾斜 |
| `ins` | `u` | 下划线 |
| `del` | `s` | 删除线 |

```html
<strong>加粗（推荐）</strong>  <b>加粗</b>
<em>倾斜（推荐）</em>         <i>倾斜</i>
<ins>下划线（推荐）</ins>      <u>下划线</u>
<del>删除线（推荐）</del>      <s>删除线</s>
```

一般选用左侧语义化标签，因为有强调含义。

### 其他文本标签

- `hr`：水平线
- `br`：换行

```html
<hr>
第一行<br>第二行
```

## 五、媒体标签

### 图像标签 img

作用：在网页中插入图片。

```html
<img src="图片的URL">
```

`src` 用于指定图像的位置和名称，是 `img` 的必须属性。

其他常用属性（属性之间不区分先后顺序）：

| 属性 | 作用 |
| --- | --- |
| `alt` | 替换文本，图片加载失败时显示 |
| `title` | 提示文本，鼠标悬停时显示 |
| `width` / `height` | 图片的宽 / 高，一般只设置其一，另一个自动等比缩放 |

```html
<img src="./images/cat.jpg" alt="小猫" title="一只小猫" width="300">
```

### 音频标签 audio

```html
<audio src="./media/music.mp3" controls loop></audio>
```

常用属性：`controls`（显示播放控件）、`autoplay`（自动播放）、`loop`（循环播放）。

### 视频标签 video

```html
<video src="./media/movie.mp4" controls poster="./images/cover.jpg"></video>
```

常用属性：`controls`（显示播放控件）、`autoplay`（自动播放，常配合 `muted` 静音使用）、`loop`（循环播放）、`poster`（封面图）。

## 六、超链接 a

作用：点击跳转到其他页面。

```html
<a href="https://www.example.com">在当前窗口打开</a>
<a href="https://www.example.com" target="_blank">在新窗口打开</a>
<a href="./01-study.html">跳转到本地文件</a>
<a href="#">空链接，暂不跳转</a>
```

- `href`：跳转链接，是超链接的必须属性；也可以用相对路径跳转到本地文件
- `target="_blank"`：在新窗口打开，否则在当前窗口跳转
- 开发初期不知道跳转地址时，`href` 写 `#` 表示空链接，不会跳转

## 七、列表

作用：布局内容排列整齐的区域。分为无序列表、有序列表、定义列表。

### 无序列表 ul > li

用于排列整齐、不需要规定顺序的区域。`ul` 是无序列表，`li` 是列表条目。

```html
<ul>
    <li>列表条目1</li>
    <li>列表条目2</li>
    <li>列表条目3</li>
</ul>
```

注意：`ul` 里面只能包裹 `li`，`li` 里面可以包裹任何内容。

### 有序列表 ol > li

用于排列整齐、需要规定顺序的区域。`ol` 是有序列表，`li` 是列表条目。

```html
<ol>
    <li>列表条目1</li>
    <li>列表条目2</li>
    <li>列表条目3</li>
</ol>
```

注意事项与无序列表相同。

### 定义列表 dl > dt + dd

- `dl`：定义列表整体
- `dt`：定义列表的标题
- `dd`：定义列表的描述 / 详情

```html
<dl>
    <dt>HTML</dt>
    <dd>负责网页的结构</dd>
    <dt>CSS</dt>
    <dd>负责网页的样式</dd>
</dl>
```

注意事项与上面相同。

## 八、表格

网页中的表格与 Excel 类似，用来展示数据。

### 基本标签

`table` 嵌套 `tr`，`tr` 嵌套 `td` / `th`：

- `table`：表格整体
- `tr`：表格行
- `th`：表头单元格（文字加粗、居中）
- `td`：普通单元格

```html
<table border="1">
    <tr>
        <th>姓名</th>
        <th>成绩</th>
    </tr>
    <tr>
        <td>小明</td>
        <td>90</td>
    </tr>
    <tr>
        <td>小红</td>
        <td>95</td>
    </tr>
</table>
```

> 表格默认没有边框线，可使用 `border` 属性添加边框。

### 表格结构标签

作用：用结构标签把内容划分区域，让表格结构、语义更清晰。

- `thead`：表格头部
- `tbody`：表格主体
- `tfoot`：表格底部

```html
<table border="1">
    <thead>
        <tr>
            <th>姓名</th>
            <th>成绩</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>小明</td>
            <td>90</td>
        </tr>
    </tbody>
    <tfoot>
        <tr>
            <td>平均分</td>
            <td>90</td>
        </tr>
    </tfoot>
</table>
```

### 合并单元格

作用：将多个单元格合并为一个，以合并同类信息。

- `rowspan`：跨行合并
- `colspan`：跨列合并

```html
<table border="1">
    <tr>
        <th>姓名</th>
        <th>科目</th>
        <th>成绩</th>
    </tr>
    <tr>
        <td rowspan="2">小明</td>  <!-- 跨两行 -->
        <td>语文</td>
        <td>90</td>
    </tr>
    <tr>
        <td>数学</td>
        <td>95</td>
    </tr>
    <tr>
        <td colspan="2">总分</td>  <!-- 跨两列 -->
        <td>185</td>
    </tr>
</table>
```

步骤：确定目标单元格 → 写上合并方式和数量 → 删除被合并的多余单元格。

## 九、表单

作用：收集用户信息。使用场景：登录页面、注册页面、搜索区域。

### input 标签

`input` 是单标签，`type` 属性值不同则功能不同：

| type 值 | 功能 |
| --- | --- |
| `text` | 单行文本框 |
| `password` | 密码框 |
| `radio` | 单选框 |
| `checkbox` | 多选框（复选框） |
| `file` | 上传文件 |
| `submit` | 提交按钮 |
| `reset` | 重置按钮 |
| `button` | 普通按钮 |

```html
用户名：<input type="text">
密码：<input type="password">
```

### 占位文本 placeholder

输入框中的提示信息。

```html
<input type="text" placeholder="请输入用户名">
```

### 单选框 radio

- 同一组单选框需设置相同的 `name` 属性，才能实现多选一
- `checked`：默认选中

```html
性别：
<input type="radio" name="gender" checked> 男
<input type="radio" name="gender"> 女
```

### 多选框 checkbox

- 也叫复选框，`checked`：默认选中
- 应用场景：
  1. 是否同意 xx 协议，一般默认选中
  2. 用户上一页选中的操作，本页默认选中，数据自动带入

```html
爱好：
<input type="checkbox" checked> 跑步
<input type="checkbox"> 游泳
<input type="checkbox"> 打球
```

### 上传文件 file

默认只能上传一个文件，添加 `multiple` 属性可实现文件多选。

```html
<input type="file" multiple>
```

### 下拉菜单 select > option

`select` 是下拉菜单整体，`option` 是下拉菜单的每一项；`selected` 表示默认选中。

```html
城市：
<select>
    <option>北京</option>
    <option>上海</option>
    <option>广州</option>
    <option>深圳</option>
    <option selected>武汉</option>
</select>
```

### 文本域 textarea

作用：多行输入文本的表单控件，双标签。右下角的拖拽功能实际开发中会禁用。

```html
<textarea cols="30" rows="5" placeholder="请输入评论"></textarea>
```

### label 标签

作用：网页中某个标签的说明文本。用 `label` 绑定文字和表单控件，可增大表单控件的点击范围。两种写法：

```html
性别：
<!-- 写法一：用 for 属性关联控件的 id -->
<input type="radio" name="gender" id="man">
<label for="man">男</label>

<!-- 写法二：直接用 label 包裹控件 -->
<label><input type="radio" name="gender" id="woman">女</label>
```

### 按钮 button

`type` 属性值：`submit`（提交）、`reset`（重置）、`button`（普通按钮）。

```html
<form>
    用户名：<input type="text">
    <button type="submit">提交</button>
    <button type="reset">重置</button>
    <button type="button">普通按钮</button>
</form>
```

> 表单控件需要放入 `form` 标签中，才能统一关联。

## 十、无语义的布局标签

作用：布局网页（划分网页区域、摆放内容）。

- `div`：独占一行
- `span`：不换行

```html
<div>div 独占一行</div>
<div>div 独占一行</div>
<span>span 不换行</span>
<span>span 不换行</span>
```

## 十一、字符实体

在代码中敲键盘输入的多个空格，网页只识别一个，特殊符号需使用字符实体：

| 字符实体 | 显示效果 |
| --- | --- |
| `&nbsp;` | 空格 |
| `&lt;` | `<` |
| `&gt;` | `>` |

```html
<p>今天   天气不错</p>           <!-- 多个空格只显示一个 -->
<p>今天&nbsp;&nbsp;&nbsp;天气不错</p>  <!-- 显示多个空格 -->
<p>&lt;p&gt; 是段落标签</p>       <!-- 在页面中显示 <p> 字样 -->
```
