# Obsidian Password Manager

[English](README.md) | [中文](README_zh.md)

Personal account & password management system built with Obsidian, featuring **encrypted storage, hidden display, and one-click copy**.

## Features

- Passwords automatically hidden as `••••••••••` to prevent shoulder surfing
- Hover any line to reveal the copy button — one click to copy to clipboard
- Card-style dashboard grouped by category, click to jump and edit
- Vault-level password lock to protect the entire notebook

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
│   └── 账号片段.md           ← Account template
├── 📈 Account Dashboard.md  ← Dashboard entry
└── 🔐 Password Vault.md     ← Password vault source
```

> If you already have an `.obsidian` folder, manually merge the plugin files into it. **Do not replace** your existing folder.

### 3. Restart Obsidian

Plugins and configs will take effect after restart.

### 4. Add Your Accounts

Open `🔐 Password Vault.md`, place your cursor under a category (e.g. `### ☁️Core & Cloud Services`), press `Cmd + M` (Mac) / `Ctrl + M` (Windows), select `账号片段` from the popup and press Enter:

```
##### Account Name
- Account: 
- Password: 
- Note:
```

### 5. Enable Password Protection

Password protection is **disabled by default**. To enable:

Sidebar → Click lock icon → Enable → Set password & auto-lock interval in plugin settings.

## Screenshots

| Dashboard | Password Hidden |
|-----------|----------------|
| ![Dashboard](Pasted%20image%2020260602202126.png) | ![Hidden](Pasted%20image%2020260602195156.png) |

## Plugins

| Plugin | Purpose |
|--------|---------|
| **Password Protection** | Vault-level password lock with auto-lock |
| **CustomJS** | Password hiding + one-click copy button (supports EN & CN) |
| **Dataview** | Renders card-style account dashboard |
| **Homepage** | Auto-opens dashboard on startup |

## License

MIT
