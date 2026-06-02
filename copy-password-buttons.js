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
            console.log('[PasswordManager] Post-processor registered');
        }
    }

    deconstructor() {
        if (this.plugin && this.plugin.unregisterMarkdownPostProcessor) {
             this.plugin.unregisterMarkdownPostProcessor(this.processMarkdown);
        }
    }

    processMarkdown(element, context) {
        var fileCache = this.app.metadataCache.getFileCache(
            this.app.vault.getAbstractFileByPath(context.sourcePath)
        );
        if (!fileCache || !fileCache.frontmatter || !fileCache.frontmatter.tags) return;
        if (!fileCache.frontmatter.tags.includes('account/database')) return;

        var listItems = element.querySelectorAll('li');
        console.log('[PasswordManager] ' + context.sourcePath + ' -> ' + listItems.length + ' li');

        listItems.forEach(function(li) {
            if (li.classList.contains('pdb-item')) return;

            var text = li.innerText.trim();
            console.log('[PasswordManager] li: "' + text + '"');

            li.classList.add('pdb-item');
            li.innerHTML = '';

            var isPassword = /password|密码/i.test(text);
            var isAccount = /account|账户/i.test(text);

            var parts = text.split(/:|：/);
            if (parts.length < 2) return;

            var label = parts[0].trim() + ':';
            var originalText = parts.slice(1).join(':').trim();

            var timeoutId = null;

            li.classList.add('password-interactive-final');

            li.createEl('strong', { cls: 'pdb-label', text: label });
            var contentWrapper = li.createEl('span', { cls: 'pdb-content-wrapper' });
            var interactiveSpan = contentWrapper.createEl('span', { cls: 'pdb-text-wrapper' });
            var buttonContainer = contentWrapper.createEl('span', { cls: 'pdb-copy-btn-container' });
            var button = buttonContainer.createEl('button', { cls: 'pdb-copy-btn-inline' });

            if (!(isPassword || isAccount) || !originalText) {
                button.style.display = 'none';
            }

            if (isPassword && originalText) {
                interactiveSpan.innerText = '••••••••••';
            } else {
                interactiveSpan.innerText = originalText;
            }

            li.addEventListener('mouseleave', function() {
                if (isPassword && originalText) {
                    interactiveSpan.innerText = '••••••••••';
                }
                if (timeoutId) {
                    clearTimeout(timeoutId);
                    timeoutId = null;
                    button.classList.remove('is-copied');
                }
            });

            button.onclick = function(e) {
                e.stopPropagation();
                navigator.clipboard.writeText(originalText).then(function() {
                    if (timeoutId) clearTimeout(timeoutId);
                    button.classList.add('is-copied');
                    timeoutId = setTimeout(function() {
                        button.classList.remove('is-copied');
                        timeoutId = null;
                    }, 1500);
                });
            };
        });
    }
}
