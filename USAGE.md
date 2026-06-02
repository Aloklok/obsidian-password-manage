> A personal account & password management system built with Obsidian, featuring **encrypted storage, hidden display, and one-click copy**.

## Setup

1. Copy the contents of this repository into your Obsidian Vault folder:

```
YourVault/
├── .obsidian/               ← Plugins & configs
├── copy-password-buttons.js ← Password hiding & copy script
├── _templates/
│   └── account-snippet.md           ← Account template
├── 📈 Account Dashboard.md  ← Dashboard entry
└── 🔐 Password Vault.md     ← Password vault source
```

> [!tip] Can't find the .obsidian folder?
> It's a hidden folder. Mac: press `Cmd + Shift + .` to show hidden files. Windows: enable "Show hidden items" in File Explorer.

> [!warning] File conflict?
> **Do not replace** existing files — this will overwrite your current config. Instead, find your original files and merge the provided content in manually.

2. Restart Obsidian after copying.

---

## How to Use?

### 1. Add Accounts

Open `🔐 Password Vault.md`, place your cursor under a category (e.g. `### ☁️Core & Cloud Services`), press `Cmd + M` (Mac) / `Ctrl + M` (Windows), select `account-snippet` from the popup and press Enter:

```
##### Account Name
- Account: 
- Password: 
- Note:
```

### 2. View Dashboard

1. Hover over an account to see its details, click the copy button to copy
2. Click the account name to jump to `🔐 Password Vault.md` for editing

### 3. Enable Password Protection

Password protection is disabled by default.
Enable it via: Obsidian Sidebar → Click lock icon → Toggle on → Configure password and lock interval in plugin settings.

---

## Reference

### 4. Password Vault Format

~~~markdown
---
tags: account/database    ← Required tag
---

### ☁️Core & Cloud Services   ← H3 for categories, emoji optional
##### Apple ID              ← H5 for account titles
- Account: abc@icloud.com  ← Displayed as-is
- Password: MyPassword123! ← Hidden as ••••••••••
- Note: US region account  ← Displayed as-is

##### Cloudflare
- Account: admin@domain.com
- Password: API_KEY_xxxx
- Note:
~~~

### 5. Dashboard Parameters

Edit the top of `📈 Account Dashboard.md` to adjust:

![Dashboard Parameters](Pasted%20image%2020260603003041.png)

| Parameter | Field | Default | Description |
|-----------|-------|---------|-------------|
| Sort | `ENABLE_SORT` | `true` | Sort accounts: English A-Z, then Chinese by pinyin |
| Items per column | `ITEMS_PER_COLUMN` | `10` | Auto-split into columns when exceeded |
| Fallback category | `DEFAULT_CATEGORY` | `"Uncategorized"` | Category for accounts without a heading |

### 6. Plugins

| Plugin | Purpose |
|--------|---------|
| **Password Protection** | Vault-level password lock with auto-lock |
| **CustomJS** | Password hiding + one-click copy button |
| **Dataview** | Renders card-style account dashboard |
| **Homepage** | Auto-opens dashboard on startup |
