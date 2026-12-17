# 配置指南

[返回 README](../../README.md) · [内容指南](content.md)

以下片段均合并进站点 `_config.yml`。主题可用选项见[默认配置](../../_config.yml)，通用站点配置见 [Hexo 文档](https://hexo.io/zh-cn/docs/configuration)。

## 站点与主题配置

站点身份信息使用 Hexo 顶层配置；主题专属选项放在 `theme_config`，避免升级主题时覆盖个人设置：

```yaml
title: 我的博客
url: https://example.com
language: zh-CN
author: 我的名字
theme: clover-evo
theme_config:
  nav:
    title: 我的博客
  license:
    name: CC BY 4.0
    url: https://creativecommons.org/licenses/by/4.0/
  social:
    GitHub: https://github.com/your-name
    Mail: mailto:me@example.com
```

`title` 是站点标题，`theme_config.nav.title` 是主题导航标题。主题默认值中的社交链接只是示例，应替换或清空。

`theme_config.license` 控制所有页面一致的站点许可声明，范围限定为本站原创内容。设置 `name` 和 `url` 后，页脚显示英文句子“Original content uses [许可名称] unless otherwise noted.”，其中许可名称链接到 `url`。名称按纯文本输出，链接与导航一样通过 Hexo `url_for` 处理，支持外部地址及站内路径。

省略或留空 `license` 时显示“All rights to original content are reserved.”；设为 `false` 时隐藏声明。填写对象时，`name`、`url` 均须为非空字符串，否则生成失败。许可声明独立于文章署名和来源；单篇的例外许可可在内容中说明。

子路径部署时，`url` 应包含子路径，`root` 与其一致。`favicon` 和 `background.image` 的本地地址按站点 root 解析，完整外部 URL 保持外部地址。

Hexo 会深合并配置中的映射。例如，新增社交链接或菜单后，默认的 GitHub、Tag、About 条目仍会保留。要隐藏继承的条目，将对应值设为空：

```yaml
theme_config:
  social:
    GitHub: ''
  menu:
    About: ''
```

社交链接与菜单分别优先按站点 `theme_config.social`、`theme_config.menu` 的声明顺序显示，继承的默认条目追加在末尾。邮箱使用 `social.Mail` 配置完整的 `mailto:` 链接，与其他社交入口共同排序。

菜单值支持路径字符串或含 `path` 的对象。首页及其分页都标记首页菜单为当前位置。列表样式由 `theme_config.card_style` 的 `home`、`category`、`tag` 控制，支持 `project-card` 和 `article-card`。归档总页使用分组列表；年份和月份详情固定使用 `article-card`。

## 分类与标签总览

标准生成器负责首页、归档、单个分类和单个标签的路由；分类与标签**总览**需要另建源页面。

创建 `source/categories/index.md`：

```yaml
---
layout: category
---
```

创建 `source/tags/index.md`：

```yaml
---
layout: tag
---
```

对应站点配置示例：

```yaml
category_dir: categories
tag_dir: tags
theme_config:
  menu:
    Category: /categories/
    Tag: /tags/
tag_generator:
  enable_index_page: false
```

使用源页面作为标签总览时，不要同时开启标签生成器的 `enable_index_page`，否则两者会占用同一路由。修改 `category_dir` 或 `tag_dir` 时，源页面目录和菜单路径也应一起修改。

分类总览按文章的第一分类分组，包含未分类文章。分类标题链接到对应分类页；未分类组或合并了多个同名分类的组保留纯文字标题。分类总览完整列出文章；标签总览显示标签云。

分类总览默认按分类名称升序排列，组内文章按发布时间倒序排列。要将部分分类放在总览末尾，按展示顺序列出分类名称：

```yaml
theme_config:
  category_order:
    bottom:
      - 摘录
      - 转载
```

`category_order.bottom` 须为字符串数组，默认值为 `[]`。格式错误时，构建会报错并停止。主题按名称精确匹配总览中的分类，重复名称以首次声明为准。其余分类和未分类组保持默认排序。

## 归档

归档总页按年份倒序分组，年份标题链接到对应年份页。月份页面与总页中的月份分组共同遵循站点级 `archive_generator.monthly`。开启时，年份下增加按月份倒序排列的分组，月份名称跟随站点语言，小标题链接到月份页。年份和月份详情均显示文章卡片。

`hexo-generator-archive` 默认开启年份和月份归档。只需要年份归档时，在站点 `_config.yml` 中设置：

```yaml
archive_generator:
  per_page: 0
  monthly: false
```

改为 `monthly: true` 即开启月份归档；年份归档需保持启用。关闭月份后，使用干净构建移除旧的月份产物；需要保留旧月份地址时，另行配置跳转。

## 分页

各标准生成器默认继承全局 `per_page`。需要首页分页、其他列表完整展示时，分别设置生成器选项：

```yaml
per_page: 10
index_generator:
  per_page: 12
archive_generator:
  per_page: 0
category_generator:
  per_page: 0
tag_generator:
  per_page: 0
  enable_index_page: false
```

这里的首页条数仅为示例；`0` 表示不分页。以上选项控制标准列表路由；源页面分类总览始终完整展示。

## Sass

主题使用 Dart Sass，通过站点的 `sass` 配置设置渲染选项。

例如压缩 CSS 输出：

```yaml
sass:
  style: compressed
```

同名 Sass 选项的优先级为：**站点顶层 `sass` > `theme_config.sass` > 主题默认 `sass`**。渲染器对站点和主题的 Sass 选项做浅合并。
