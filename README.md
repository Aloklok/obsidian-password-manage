# Obsidian Password Manager

[English](README.md) | [中文](README_zh.md)

Personal account & password management system built with Obsidian, featuring **encrypted storage, hidden display, and one-click copy**.

---

## Preview

![Dashboard Preview](Pasted%20image%2020260603000939.png)

> For detailed usage instructions, see [USAGE.md](USAGE.md).

---

## Features

- 🔒 **Password Hiding** — Passwords automatically replaced with `••••••••••`
- 📋 **One-Click Copy** — Hover any line to reveal the copy button
- 📊 **Card Dashboard** — Grouped by category, click to jump and edit
- 🛡️ **Vault Lock** — Password protection for the entire notebook

---

## Table of Contents

- [Quick Start](#quick-start)
- [Plugins](#plugins)
- [License](#license)

---

## Quick Start

### 1. Create a New Vault (Recommended)

Create a new vault in Obsidian. **Do not use an existing vault** to avoid file conflicts.

### 2. Copy Files

Copy the contents of this repository into your new vault folder:

```
YourVault/
├── .obsidian/               ← Plugins & configs
├── copy-password-buttons.js ← Password hiding & copy script
├── _templates/
│   └── account-snippet.md   ← Account template
├── 📈 Account Dashboard.md  ← Dashboard entry
└── 🔐 Password Vault.md     ← Password vault source
```

> If you already have an `.obsidian` folder, manually merge the plugin files into it. **Do not replace** your existing folder.

### 3. Restart Obsidian

Plugins and configs will take effect after restart.

### 4. Add Your Accounts

Open `🔐 Password Vault.md`, place your cursor under a category (e.g. `### ☁️Core & Cloud Services`), press `Cmd + M` (Mac) / `Ctrl + M` (Windows), select `account-snippet` from the popup and press Enter:

```
##### Account Name
- Account: 
- Password: 
- Note:
```

### 5. Enable Password Protection

Password protection is **disabled by default**. To enable:

Sidebar → Click lock icon → Enable → Set password & auto-lock interval in plugin settings.

---

## Plugins

| Plugin | Purpose |
|--------|---------|
| 🔒 **Password Protection** | Vault-level password lock with auto-lock |
| ⚡ **CustomJS** | Password hiding + one-click copy button (EN & CN) |
| 📊 **Dataview** | Renders card-style account dashboard |
| 🏠 **Homepage** | Auto-opens dashboard on startup |

---

## License

[MIT](LICENSE)
