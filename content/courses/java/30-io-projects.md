**学习目标：** 以「每日一记」为主线：第一轮做新增并落盘，第二轮做重启恢复，再补修改与删除。

## 项目界面：

当前项目设计三个界面：

* 主界面

```java
程序启动时打开的界面
```

* 添加界面

```java
添加日记时打开的界面
```

* 修改界面

```java
修改日记时打开的界面
```

## 业务逻辑：

### 主界面逻辑：

第一次启动游戏时，主界面中什么都没有，如下图所示：

 ![主界面1](/course-assets/java/77b05d9b6d60eaea.png)

### 添加界面逻辑：

点击添加时候，出现添加界面，如下图所示，可以在添加界面中输入标题和内容。

 ![添加界面](/course-assets/java/71b2945139ad8fd1.png)

填完之后点击保存：回到主界面中，并将刚刚添加数据同步到主界面

如果在添加界面，点击取消：也回到主界面，但是刚刚添加的数据舍弃不要

 ![主界面1](/course-assets/java/3fd81c9c3a1f9a7a.png)

### 修改界面逻辑：

主界面中直接点击修改，弹框提示：未选中要修改的行，请重试

 ![主界面1](/course-assets/java/e5b5f031cc06a62e.png)

主界面中，先选中要修改的行，再点击修改，则进入修改界面，如下图所示：

 ![主界面1](/course-assets/java/aab372b58035c63b.png)

点击修改，修改成功回到主界面

点击取消，不修改内容回到主界面

### 删除逻辑：

主界面中直接点击删除，弹框提示：未选中要修改的行，请重试

 ![主界面1](/course-assets/java/9c7f2ea792dc22a6.png)

主界面中，先选中要修改的行，再点击删除，提示是否删除选中数据

点击是：删除成功

点击否：删除失败

 ![主界面1](/course-assets/java/eb90a0b3c3e6a7c0.png)



## 附加需求：

在主界面添加一个菜单，菜单中有两个选项，一个是导出一个是导入

点击导出时，将所有日记文件打包成压缩包放到桌面上压缩包名为data.zip

点击导入时，默认将桌面上的data.zip压缩包解压，获取里面所有的数据展示出来

## 跟做：从一行数据到重启恢复

### 一：数据提取、去空值和生成练习文件

课程有提取姓氏与名字的例子。开发时先把数据来源解耦：准备一个明确的本地测试文本，写出期望结果，完成解析和清洗，再替换数据输入。下例从 CSV 字符串抽取名字并去掉空项，不把练习数据当真实个人信息。

```java
String raw = " Ada ,Lin,,Ming ";
var names = java.util.Arrays.stream(raw.split(","))
    .map(String::strip)
    .filter(name -> !name.isEmpty())
    .toList();
System.out.println(names); // [Ada, Lin, Ming]
```

把名单写入 UTF-8 文本；第二次运行从文件读回并核对项目数量。不要把任意带引号、逗号和换行的真实 CSV 都用 `split` 处理，上例只适合可控输入。

### 二：权重随机和边界

权重不是百分比，而是区间的长度。权重 `1、2、3` 的总和为 `6`，可以把抽签结果 `0` 分给第一个人，`1–2` 分给第二个，`3–5` 分给第三个。验证时先对每个可能的签值直接测试，而不是凭跑几次随机抽签的结果猜测概率。

```java
static int pickIndex(int[] weights, int ticket) {
    int total = 0;
    for (int weight : weights) {
        if (weight < 0) throw new IllegalArgumentException("negative weight");
        total = Math.addExact(total, weight);
    }
    if (ticket < 0 || ticket >= total) throw new IllegalArgumentException("invalid ticket");
    for (int i = 0; i < weights.length; i++) {
        if (ticket < weights[i]) return i;
        ticket -= weights[i];
    }
    throw new AssertionError("unreachable");
}
```

用 `{1, 2, 3}` 依次传入 `0、1、2、3、4、5`，预期 `0、1、1、2、2、2`。接进点名器时用 `nextInt(total)` 取签值；全零权重时先提示没有候选人。

### 三：拆开拼图存档与配置

游戏存档记录当前棋盘排列、步数和素材标识；配置记录游戏尺寸、默认主题等选项。加载时先把文件读成独立数据，再验证棋盘大小、编号范围和是否重复；只有数据有效才替换当前界面。文件不存在时新开游戏，不要把没文件当成读档成功。

```java
var properties = new java.util.Properties();
properties.setProperty("board.size", "4");
try (var writer = java.nio.file.Files.newBufferedWriter(java.nio.file.Path.of("game.properties"))) {
    properties.store(writer, "Puzzle options");
}
```

读取时用 `Properties.load(Reader)`；即使文件里有值，也要在转成整数后检查大小，否则配置可以让布局无法生成。

### 四：实现每日一记的数据闭环

1. **启动**：先读本地文件，再刷新主列表；首次启动没有文件时显示空表。
2. **新增**：编辑标题和内容，点击保存才创建记录；取消不写入文件。
3. **修改和删除**：从列表取得选中的记录编号；没选时提示，不从视图行号猜记录 ID。
4. **持久化**：保存、修改、删除成功后写盘。重启再检查，不能只看当前窗口里是否变化。

先用两条虚构日记验证新增和重启恢复，再覆盖空标题、取消、新增后删除、修改后重启。资料工程提供界面起点，先确认哪一层缺失，不要重写已经能显示的界面。

## 本章练习

新增两条日记，重启后检查顺序和内容；修改其中一条，删除另一条，再重启验证。用虚构数据，不需要公开自己的日记。

> 来源：黑马程序员 Java 基础下部配套资料「day30-阶段综合案例（带权重的随机&每日一记）」。本页以讲义、图示和课内代码为底稿，配有跟学导读与验收练习。
