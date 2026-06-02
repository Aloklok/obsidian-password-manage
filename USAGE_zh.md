> 基于 Obsidian 的个人账号密码管理系统，通过多插件协作实现 **加密存储 + 隐藏显示 + 一键复制**。

## 初始化设置

1. 将以下文件复制到你的 Obsidian Vault 本地文件夹中：

```
你的Vault/
├── .obsidian/               ← 插件和配置
├── copy-password-buttons.js ← 密码隐藏与复制的脚本
├── _templates/
│   └── account-snippet.md           ← 新增账号的模板
├── 📈 Account Dashboard.md  ← 看板入口
└── 🔐 Password Vault.md     ← 账号密码源文件（带 #account/database 标签）
```

> [!tip] 找不到 .obsidian 文件夹？
> 这是系统隐藏文件夹。Mac 按 `Cmd + Shift + .` 显示隐藏文件，Windows 在文件管理器开启"显示隐藏的项目"。

> [!warning] 遇到文件冲突处理？
> **不要替换**原文件，这样会覆盖你原有配置。请先找到你的 Obsidian 原文件，将我提供的部分补充进去即可。

2. 复制完成后，重启 Obsidian 即可使用。

---

## 如何使用？

### 一、填写账户密码

打开 `🔐 Password Vault.md`，在某一分类下（如 `### ☁️Core & Cloud Services`），按 `Cmd + M`，系统会弹出模板选择框，在列表中选择 `account-snippet` 后回车，自动填入：

```
##### Account Name
- Account: 
- Password: 
- Note:
```

### 二、查看 Account Dashboard

1. 鼠标 hover 账号，自动显示账户密码框，点击复制按钮进行复制
2. 鼠标点击该账号，则可跳转到 `🔐 Password Vault.md` 进行编辑

![Dashboard](Pasted%20image%2020260603000939.png)

### 三、开启密码保护

默认密码保护是关闭的。
启用方式：打开 Obsidian Preference → Password Protection → 打开密码保护开关 → 配置密码和锁定时间等

---

## 参数说明

### 四、`🔐 Password Vault`

格式如下：

~~~markdown
---
tags: account/database    ← 必须带此标签
---

### ☁️核心与云服务         ← H3 作为分类标题，可加 Emoji
##### Apple ID            ← H5 作为账号标题
- Account: abc@icloud.com  ← 正常显示
- Password: MyPassword123! ← 自动替换为 ••••••••••
- Note: 美区账号            ← 正常显示

##### Cloudflare
- Account: admin@domain.com
- Password: API_KEY_xxxx
- Note:
~~~

### 五、`📈 Account Dashboard`

点击右上角（编辑这个区块）可调整参数：

![Dashboard Parameters](Pasted%20image%2020260603003041.png)

| 参数 | 字段 | 默认值 | 说明 |
|------|------|--------|------|
| 按账号名排序 | `ENABLE_SORT` | `true` | 英文按字母排，中文按拼音排 |
| 卡片行数 | `ITEMS_PER_COLUMN` | `10` | 每列显示的账号行数，超过自动分列 |
| 未分类名称 | `DEFAULT_CATEGORY` | `"未分类"` | 没有标题的账号归入此名称 |

### 六、Obsidian 插件

| 插件 | 作用 |
|------|------|
| **Password Protection** | Vault 级密码锁，自动锁定保护隐私 |
| **CustomJS** | 密码自动隐藏 + 一键复制按钮 |
| **Dataview** | 渲染 `📈 Account Dashboard` |
| **Homepage** | 启动时自动打开 `📈 Account Dashboard` |
