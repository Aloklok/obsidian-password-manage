```dataviewjs
// ============================================
//              Configurable Parameters
// ============================================

// Data source tag: notes with this tag will be rendered as dashboard cards
const TAG = "#account/database-en";

// Sort accounts within each card (true = sorted, false = original order)
// English sorted A-Z first, then Chinese sorted by pinyin
const ENABLE_SORT = true;

// Max items per column before auto-splitting into multiple columns
const ITEMS_PER_COLUMN = 10;

// Max columns per card
const MAX_COLUMNS = 3;

// Gap between columns
const COLUMN_GAP = "20px";

// Fallback category name for accounts without a ### heading above them
const DEFAULT_CATEGORY = "Uncategorized";

// ============================================
//              Core Functions
// ============================================

function generateConsistentColors(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h = (hash * 137.508) % 360;
    return {
        light: `hsl(${h}, 70%, 80%)`,
        dark: `hsl(${h}, 65%, 40%)`
    };
}

// ============================================
//              Core Processing
// ============================================

const tag = TAG;
const pagesWithTag = dv.pages(tag);

if (pagesWithTag.length === 1) {
    const page = pagesWithTag[0];
    const filePath = page.file.path;
    const fileNameWithoutExt = filePath.replace(/\.md$/, '');

    const fileContent = await dv.io.load(filePath);

    if (fileContent) {
        const gridContainer = dv.container.createEl("div", { cls: "password-dashboard" });

        const lines = fileContent.split('\n');
        const structuredData = [];
        let currentCategory = DEFAULT_CATEGORY;

        for (const line of lines) {
            if (line.startsWith('### ')) { currentCategory = line.substring(4).trim(); }
            if (line.startsWith('##### ')) {
                const account = line.substring(6).trim();
                if (account) { structuredData.push({ category: currentCategory, account: account }); }
            }
        }

        const groupedResult = dv.array(structuredData).groupBy(p => p.category);

        for (const group of groupedResult.sort(k => k.key, 'asc', (a,b) => a.localeCompare(b, 'en'))) {
            const card = gridContainer.createEl("div", { cls: "category-card" });

            const emojiMatch = group.key.match(/^(\p{Emoji_Presentation}|\p{Emoji})/u);
            const titleText = group.key.replace(/^(\p{Emoji_Presentation}|\p{Emoji})\s*/u, '');

            const colors = generateConsistentColors(titleText);
            card.style.setProperty('--card-color-light', colors.light);
            card.style.setProperty('--card-color-dark', colors.dark);

            const h3 = card.createEl("h3");
            if (emojiMatch) {
                h3.createEl("span", { cls: "emoji-container", text: emojiMatch[0] });
                h3.createEl("span", { text: titleText, cls: "title-text" });
            } else {
                h3.innerText = group.key;
            }

            const list = card.createEl("ul");
            const rows = Array.from(group.rows);
            let sortedRows;

            if (ENABLE_SORT) {
                const collator = new Intl.Collator('en');
                sortedRows = rows.sort((a, b) => {
                    const aIsEn = /^[a-zA-Z]/.test(a.account);
                    const bIsEn = /^[a-zA-Z]/.test(b.account);
                    if (aIsEn && !bIsEn) return -1;
                    if (!aIsEn && bIsEn) return 1;
                    return collator.compare(a.account, b.account);
                });
            } else {
                sortedRows = rows;
            }

            // Smart column split: auto-split when threshold exceeded
            if (sortedRows.length > ITEMS_PER_COLUMN) {
                const cols = Math.min(MAX_COLUMNS, Math.ceil(sortedRows.length / ITEMS_PER_COLUMN));
                list.style.columnCount = cols.toString();
                list.style.columnGap = COLUMN_GAP;
            }

            for (const item of sortedRows) {
                const navigationLinkMarkdown = `[[${fileNameWithoutExt}#${item.account}|${item.account}]]`;
                let listItem = list.createEl("li");
                listItem.style.breakInside = "avoid";

                const { MarkdownRenderer } = require("obsidian");
                MarkdownRenderer.render(app, navigationLinkMarkdown, listItem, filePath, dv.component);
            }
        }
    } else {
        dv.paragraph(`❌ **Error**: File '${page.file.name}' was found but its content could not be read.`);
    }
} else if (pagesWithTag.length > 1) {
    dv.paragraph(`❌ **Error**: Multiple files with the '${tag}' tag were found. Please ensure this tag is unique.`);
} else {
    dv.paragraph(`❌ **Error**: No file with the '${tag}' tag was found. Please check that your password vault has this tag.`);
}
```
