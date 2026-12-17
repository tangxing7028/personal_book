---
title: 判断和循环
recordedAt: "2026-12-17"
---

### 判断与选择

菱形表示判断，方框表示执行步骤。**遇到分支看条件，遇到回线看它回到哪一步。**

[下载 5 张流程图的 draw.io 源文件](/review-assets/java/day-04/java-control-flow.drawio)

##### if：从上往下判断

条件成立就执行对应的语句体，**不再判断后面的条件**。如果都不成立，就执行 `else`。

```java flow
if (条件1) {
    // 语句体 1
} else if (条件2) {
    // 语句体 2
} else {
    // 语句体 3
}
```

![if 多分支：按顺序判断，执行第一个成立的分支；都不成立时执行 else。](/review-assets/java/day-04/if-else.png)

##### switch：按值选择

先算出表达式的值，再找匹配的 `case`。下面每个分支都用 `break` 退出 `switch`，然后执行后续语句。

```java flow
switch (表达式) {
    case 1:
        // 语句体 1
        break;
    case 2:
        // 语句体 2
        break;
    default:
        // 其他情况
        break;
}
```

![switch 按值选择 case 1、case 2 或 default，遇到 break 后汇合。](/review-assets/java/day-04/switch.png)

| 写法 | 作用或限制 |
| --- | --- |
| 表达式 | 这里常用 `byte`、`short`、`int`、`char`，也可以用枚举（JDK 5 起）和 `String`（JDK 7 起）。 |
| `case` | 写用来匹配的常量，不能用普通变量，值不能重复。 |
| `break` | 结束当前 `switch`，继续执行后面的语句。冒号写法中，如果没有 `break` 等中断语句，就会继续往下执行，这就是 **case 穿透**。 |
| `default` | 都没匹配时执行，类似 `if` 的 `else`。可以省略，也不一定要放在最后。 |

##### switch 的箭头写法

`case … ->` 匹配后只执行箭头右边的内容，不用再写 `break`。这种写法在 JDK 12 中预览，JDK 14 正式可用。

```java
int number = 10;
switch (number) {
    case 1 -> System.out.println("一");
    case 2 -> System.out.println("二");
    case 3 -> System.out.println("三");
    default -> System.out.println("其他");
}
```

`10` 没有匹配的 `case`，执行 `default`，输出 **其他**。

### 循环

##### for：更新后回到判断

**① 初始化 → ② 判断 → ③ 循环体 → ④ 条件控制 → 回到 ②**。初始化只执行一次；条件不成立时，从 ② 直接退出。

```java flow
for (初始化; 条件判断; 条件控制) {
    // 循环体
}
```

![for 循环：初始化一次，条件成立时执行循环体和条件控制，再回到判断。](/review-assets/java/day-04/for.png)

##### while：先判断，再执行

这段 `while` 和上面的 `for` 走的是同一条路线。不同的是，初始化写在循环前，条件控制写在循环体里。

```java flow
// 初始化语句
while (条件判断) {
    // 循环体
    // 条件控制语句
}
```

![while 循环：先判断条件，成立时执行循环体、更新条件，再次判断。](/review-assets/java/day-04/while.png)

##### do…while：先执行，再判断

先执行一次循环体，再判断条件。条件成立就**回到循环体**，所以即使第一次判断为假，循环体也已经执行了一次。

```java flow
// 初始化语句
do {
    // 循环体
    // 条件控制语句
} while (条件判断);
```

![do…while 循环：先执行循环体、更新条件，再判断是否回到循环体。](/review-assets/java/day-04/do-while.png)

### while 练习

#### 怎么判断 121 是不是回文数？

保留原数 `x`，用 `num` 拆数字。每一轮做三件事：**取出末位 → 去掉末位 → 拼到新数后面**。

```java
Scanner scanner = new Scanner(System.in);
int x = scanner.nextInt();  // 输入 121
int num = x;
int value = 0;
while (num != 0) {
    int lastOne = num % 10;
    num = num / 10;
    value = value * 10 + lastOne;
}
if (value == x) {
    System.out.println("这是一个回文数字");
}
```

| 本轮的 num | 取出末位 | 剩下的 num | 拼出的 value |
| --- | --- | --- | --- |
| 121 | 1 | 12 | 0 × 10 + 1 = 1 |
| 12 | 2 | 1 | 1 × 10 + 2 = 12 |
| 1 | 1 | 0 | 12 × 10 + 1 = 121 |

`num` 变为 `0`，循环结束。`value` 和 `x` 都是 `121`，所以是回文数。

#### 不用乘法、除法和取余，怎么算商和余数？

两个数都是正整数。被除数每减一次除数，商就加 1。**减了几次就是商，最后剩下的就是余数。**

```java
Scanner scanner = new Scanner(System.in);
int num1 = scanner.nextInt();  // 输入 20
int num2 = scanner.nextInt();  // 输入 3
int size = 0;
int value = num1;
while (value >= num2) {
    value -= num2;
    size++;
}
System.out.println("商是：" + size);
System.out.println("余数是：" + value);
```

`20 → 17 → 14 → 11 → 8 → 5 → 2`。一共减了 6 次，剩下的 2 不够再减 3，所以**商是 6，余数是 2**。
