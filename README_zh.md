# Obsidian Password Manager

[English](README.md) | [中文](README_zh.md)

基于 Obsidian 的个人账号密码管理系统，通过多插件协作实现 **加密存储 + 隐藏显示 + 一键复制**。

---

## 预览

![Dashboard Preview](Pasted%20image%2020260603000939.png)

> 详细使用说明请查看 [USAGE_zh.md](USAGE_zh.md)。

---

## 功能

- 🔒 **密码隐藏** — 密码自动替换为 `••••••••••`
- 📋 **一键复制** — 鼠标悬停显示复制按钮
- 📊 **卡片看板** — 按分类展示，点击跳转编辑
- 🛡️ **Vault 锁** — 整个笔记库密码保护

---

## 目录

- [快速开始](#快速开始)
- [使用的插件](#使用的插件)
- [License](#license)

---

## 快速开始

### 1. 新建 Vault（推荐）

在 Obsidian 中新建一个 Vault。**不要在已有 Vault 中操作**，避免文件冲突。

### 2. 复制文件

将本仓库内容复制到新建的 Vault 文件夹中：

```
你的Vault/
├── .obsidian/               ← 插件和配置
├── copy-password-buttons.js ← 密码隐藏与复制的脚本
├── _templates/
│   └── account-snippet.md   ← 新增账号的模板
├── 📈 Account Dashboard.md  ← 看板入口
└── 🔐 Password Vault.md     ← 账号密码源文件
```

> 如果你的 Obsidian 中已有 `.obsidian` 文件夹，请将本仓库中的插件文件手动补充进去，**不要直接替换**。

### 3. 重启 Obsidian

重启后插件和配置自动生效。

### 4. 填写账号密码

打开 `🔐 Password Vault.md`，在某个分类下按 `Cmd + M`（Mac）/ `Ctrl + M`（Windows），弹出模板选择框后选择 `account-snippet` 回车，自动填入模板：

```
##### Account Name
- Account: 
- Password: 
- Note:
```

### 5. 开启密码保护

默认密码保护是**关闭的**。启用方式：

Obsidian 左侧边栏 → 点击锁图标 → 启用密码保护 → 在插件设置中配置密码和锁定时间。

---

## 使用的插件

| 插件 | 作用 |
|------|------|
| 🔒 **Password Protection** | Vault 级密码锁，自动锁定保护隐私 |
| ⚡ **CustomJS** | 密码自动隐藏 + 一键复制按钮 |
| 📊 **Dataview** | 渲染卡片式账号看板 |
| 🏠 **Homepage** | 启动时自动打开看板 |

---

## License

[MIT](LICENSE)
