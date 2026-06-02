// copy-password-buttons.js

class PasswordManager {
    constructor() {
        this.app = window.app;
        this.plugin = this.app.plugins.plugins['customjs'];
        this.processMarkdown = this.processMarkdown.bind(this);
    }

    invoke() {
        if (this.plugin) {
            this.plugin.registerMarkdownPostProcessor(this.processMarkdown, this);
        }
    }

    deconstructor() {
        if (this.plugin && this.plugin.unregisterMarkdownPostProcessor) {
             this.plugin.unregisterMarkdownPostProcessor(this.processMarkdown);
        }
    }

    processMarkdown(element, context) {
        const fileCache = this.app.metadataCache.getFileCache(this.app.vault.getAbstractFileByPath(context.sourcePath));
        if (!fileCache?.frontmatter?.tags?.includes(“account/database”)) {
            return;
        }

        const listItems = element.querySelectorAll(“li”);

        listItems.forEach(li => {
            if (li.classList.contains('pdb-item')) return;

            const text = li.innerText.trim();

            li.classList.add('pdb-item');
            li.innerHTML = '';

            const isPassword = /password|密码/i.test(text);
            const isAccount = /account|账户/i.test(text);

            const parts = text.split(/:|：/);
            if (parts.length < 2) return;

            const label = parts[0].trim() + “:”;
            const originalText = parts.slice(1).join(':').trim();

            let timeoutId = null;

            li.classList.add('password-interactive-final');

            li.createEl('strong', { cls: 'pdb-label', text: label });
            const contentWrapper = li.createEl('span', { cls: 'pdb-content-wrapper' });
            const interactiveSpan = contentWrapper.createEl('span', { cls: 'pdb-text-wrapper' });
            const buttonContainer = contentWrapper.createEl('span', { cls: 'pdb-copy-btn-container' });
            const button = buttonContainer.createEl('button', { cls: 'pdb-copy-btn-inline' });

            if (!(isPassword || isAccount) || !originalText) {
                button.style.display = 'none';
            }

            if (isPassword && originalText) {
                interactiveSpan.innerText = '••••••••••';
            } else {
                interactiveSpan.innerText = originalText;
            }

            li.addEventListener('mouseleave', () => {
                if (isPassword && originalText) { interactiveSpan.innerText = '••••••••••'; }
                if (timeoutId) {
                    clearTimeout(timeoutId);
                    timeoutId = null;
                    button.classList.remove('is-copied');
                }
            });

            button.onclick = (e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(originalText).then(() => {
                    if (timeoutId) clearTimeout(timeoutId);
                    button.classList.add('is-copied');
                    timeoutId = setTimeout(() => {
                        button.classList.remove('is-copied');
                        timeoutId = null;
                    }, 1500);
                });
            };
        });
    }
}