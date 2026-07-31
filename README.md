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
| accent | teal、coral 或 blue |
| order | 主页卡片的排列顺序，数字越小越靠前 |

## lessons.json 字段

| 字段 | 作用 |
| --- | --- |
| file | 对应 Markdown 文件名，例如 01-java-basics.md |
| title | 课时标题 |
| description | 课时摘要 |
| module | 模块名称 |
| order | 本专栏中的排列顺序 |
| duration | 预计学习时长 |
| tags | 课时标签数组 |
| draft | true 时不显示，false 时发布 |

Markdown 文件只保留正文。标题、摘要、时长、排序、标签和草稿状态一律放在 lessons.json。