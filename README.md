# 吃草的🐏内容管理

页面不再写死课程名称。content/courses 下每一个带有 course.json 的子目录，都会自动成为主页上的一个专栏卡片。

    content/
      courses/
        frontend/
          course.json
          lessons.json
          01-html-foundations.md
          02-css-layout.md
        agent/
          course.json
        java/
          course.json
          lessons.json
          01-java-basics.md
      templates/
        course.json
        lessons.json
        lesson-template.md

## 新建一个专栏

1. 在 content/courses 下新建目录，例如 java。
2. 将 content/templates/course.json 复制到 content/courses/java/course.json，填写专栏信息。
3. 将 content/templates/lessons.json 复制到 content/courses/java/lessons.json，填写每一篇课文的元数据。
4. 新建与 lessons.json 中 file 字段同名的 Markdown 文件，正文直接从第一行开始写。
5. status 设为 coming-soon 时主页显示“加入等待”；改为 available 后显示“进入课程”。
6. 本地开发时保存文件后刷新页面即可；生产部署前重新运行 npm run build。

目录名就是 URL：content/courses/java 对应 /courses/java。

## course.json 字段

| 字段 | 作用 |
| --- | --- |
| title | 专栏名称，也是 Home / 专栏名 中的名称 |
| description | 主页课程卡片和专栏页介绍 |
| badge | 卡片顶部状态文字，例如“录制中” |
| status | available 或 coming-soon |
| tags | 课程卡片和专栏侧栏的标签数组 |
| sources | 可选；专栏页的外部来源链接，格式为 `[{"label": "视频上部 · B 站", "url": "https://example.com/"}]` |
| groupLessons | 可选；设为 `true` 时，目录按课时的 `module` 折叠分组 |
| videoIndex | 可选；独立视频分 P 目录的 Markdown 文件名，如 `video-parts.md`。它显示在正文侧栏及专栏目录最后的「相关链接」，不计入课时 |
| allowHtml | 可选；导入的讲义设为 `false`，保留 Markdown 内容，不渲染其中的原始 HTML |
| accent | teal、coral 或 blue |
| order | 主页卡片的排列顺序，数字越小越靠前 |

学习专栏按所选课程的完整范围整理：如果包括上、下部，两部都进同一个专栏并按阶段展开；不加入未选的课程，也不把整理完成当成个人已学完。

## lessons.json 字段

| 字段 | 作用 |
| --- | --- |
| file | 对应 Markdown 文件名，例如 01-java-basics.md |
| title | 课时标题 |
| description | 课时摘要 |
| module | 模块名称 |
| order | 本专栏中的排列顺序 |
| duration | 预计学习时长；填空字符串时隐藏 |
| tags | 课时标签数组 |
| draft | true 时不显示，false 时发布 |

Markdown 文件只保留正文。标题、摘要、时长、排序、标签和草稿状态一律放在 lessons.json。

## 个人复习目录

顶部「复习」导航进入 `/review` 总目录，与完整课程笔记分开。每天有独立地址（如 `/review/java/day-02`），左侧列出全部记录，右侧只列出当前记录的目录。复习内容来源于个人已学过的总结，只压缩重复文字、调整顺序，不根据课件自动补充未记录的知识点。

整理后的 Markdown 存入 `content/review/java/`：`review.json` 定义学科名称，`day-01.md`、`day-02.md` 等按实际学习天数排序，文件头的 `title` 是当日名称。新增其他学科时，在 `content/review/` 下新建对应目录，沿用该结构。只收录已经提供的学习记录，不给未学章节生成占位内容。三级标题（`###`）划分主题，介绍、列表和表格直接阅读；四级标题（`####`）作为一道问题，后面紧跟自己的答案，页面会自动分成独立问答卡片。

可在 Markdown 文件头填写 `recordedAt: "YYYY-MM-DD"`，记录日期会显示在当日标题右侧。

要像 Day 04 一样对照代码和流程，使用 `java flow` 围栏代码块，下一段紧跟一张 Markdown 图片。桌面端左右对照，窄屏上下排列。五张流程图的可编辑原稿是 `public/review-assets/java/day-04/java-control-flow.drawio`，更新后将对应页导出为同名 PNG。

## 发布到 GitHub Pages

线上地址：[吃草的🐏](https://tangxing7028.github.io/personal_book/)。仓库的 **Settings → Pages → Source** 使用 **GitHub Actions**。

- 将要发布的代码、课程正文和配图提交并推送到 `master`，`.github/workflows/pages.yml` 会自动构建并部署；也可以在 **Actions → Deploy blog to GitHub Pages** 中选择 `master` 手动重跑。
- 工作流从 Pages 读取站点路径（当前为 `/personal_book`），以静态方式生成 `out/`。不要提交 `out/`。本地 `npm run dev` 仍使用根路径，不需要这个前缀。
