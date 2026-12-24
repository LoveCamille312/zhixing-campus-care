# 学业预警与帮扶平台的三层数据模型

直接打开 [模型浏览器](index.html) 即可查看三张完整模型，无需启动数据库。可按中文名和表代码检索，放大关系图，选择实体查看字段与关联。打印时使用 [三页横向 A2 矢量稿](全图打印版.pdf)。模型和应用共用 [MySQL 结构定义](../platform/db/schema.sql)。

| 模型 | 重点 | 交付文件 |
| --- | --- | --- |
| CDM 概念模型 | 业务对象、联系名称与两端基数 | [CDM.svg](CDM.svg) 和 [CDM.png](CDM.png) |
| LDM 逻辑模型 | 实体标识、属性、唯一性和外键 | [LDM.svg](LDM.svg)、[LDM.png](LDM.png) 和 [帮扶流程局部图](LDM_detail.svg) |
| PDM 物理模型 | MySQL 表、列类型、主外键和索引 | [PDM.svg](PDM.svg)、[PDM.png](PDM.png) 和 [帮扶流程局部图](PDM_detail.svg) |
| 可编辑源图 | 在 draw.io 或 diagrams.net 中打开，三个图页独立编辑 | [学业预警与帮扶.drawio](学业预警与帮扶.drawio) |
| 字段说明 | 逐表查看用途、类型、默认值、可空性、引用及检查条件 | [数据字典](数据字典.md) |

> 下文的模型图和交换稿记录课程设计基础版。桌面功能扩展后的运行库包含阶段目标表和预警轮次约束，详情见 [扩展功能说明](../README.md#桌面版扩展功能)。

## 如何读图

每张全图包含 23 个实体、34 条联系。实线连接的两端分别给出关联数量。预警单可以暂时没有派发单，一份派发单必须对应一张预警单。派发单与跟踪记录为一对多。评估经驳回后新增一份评估，旧的评估和审批仍可回查。预警单引用指标快照时，快照号、学期号和学生号共同形成一个外键，这三个列只计作一条联系。

## 在 PowerDesigner 中导入结构

[PowerDesigner.sql](PowerDesigner.sql) 是结构交换稿，保留表、字段、主键、唯一约束、外键和三个普通索引。为便于较早的 MySQL 模型解析器读取，ENUM 转为 VARCHAR，JSON 转为 LONGTEXT，BOOLEAN 转为 TINYINT。交换稿省略引擎选项、默认值、检查约束和过程对象。**运行平台请用完整 schema.sql 和 db/init.js。**

1. 在已安装并获得使用许可的 PowerDesigner 中选择 `File → Reverse Engineer → Database`，创建空白物理模型并选用 MySQL 类型。若已创建空白 PDM，可从 `Database` 菜单进入数据库反向工程。
2. 选择从脚本文件读取，添加本目录的 `PowerDesigner.sql`，导入全部表、索引与引用。部分版本的菜单名称会有差异。选择 UTF-8，检查输出窗口中是否有未识别语句。
3. 在模型浏览器中核对数量。应有 23 张表、122 列、34 条引用。可通过 `Show Symbols` 显示未出现在图上的表，再用自动布局并手工调整。
4. 需要中文显示名时，先保存副本并关闭名称与代码自动同步。在 **PowerDesigner 内置脚本编辑器** 打开 [中文命名脚本](PowerDesigner_中文名.vbs.txt) 的文本，确认活动模型是刚才导入的 PDM，再执行。该脚本仅检查活动模型和补齐名称及说明，不连接数据库。请勿在 Windows 脚本宿主中双击执行。
5. 使用 `Tools → Check Model` 检查后另存为 `.pdm`。如果课程要求原生 CDM、LDM，可在建模工具中对照三张图整理概念和逻辑实体，再按指导书生成目标模型。生成时特别核对复合外键、可空性及 1 对 0..1 的方向。

本项目用 Python 解析 MySQL DDL 并生成三层图形，图中主键、外键及列类型与数据库元数据逐项比对。结构交换稿已在独立 MySQL 8.0.43 库执行并核验。未安装运行 PowerDesigner，尚未实测其内部导入、脚本和 Check Model，也未将其他格式改名为原生模型。

## 一致性复核

在项目根目录运行。第一条使用 Python 3.10 及以上版本的标准库，第二条使用项目已安装的 mysql2，只读访问运行中的平台数据库。

```powershell
python model/src/verify.py
node model/src/verify-live.cjs
```

- `verify.py` 比对 DDL、数据字典、交换稿、SVG 图页、浏览器内嵌数据和 draw.io 连接端点。
- `verify-live.cjs` 通过 information_schema 核对物理库。实测有 23 个主键、16 项唯一约束、34 个外键、11 个检查约束、3 个非键索引、1 个视图、3 个触发器和 1 个存储过程。
- 更新设计时同步修改 `src/model.py` 和 `src/layout.py` 的业务定义、布局及数量断言。`python model/src/export.py` 会重写 SVG、数据字典、draw.io、脚本和内嵌数据。手工编辑过的版本应单独保存。PNG 与打印稿可用 `src/png.cjs` 和 `src/print.cjs` 重新导出，这两个制图脚本需另行准备 Playwright 和浏览器，日常使用平台无需安装它们。

