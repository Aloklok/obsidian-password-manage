// copy-password-buttons.js - v12.0 (终极重建版)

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
        if (!fileCache?.frontmatter?.tags?.includes("account/database")) {
            return;
        }

        const listItems = element.querySelectorAll("li");

        listItems.forEach(li => {
            // 如果已经被处理过，就跳过
            if (li.classList.contains('pdb-item')) return;

            const text = li.innerText.trim();

            // 【【【 核心修正 1：无论是什么内容，我们都先重建它 】】】
            li.classList.add('pdb-item'); // 给所有处理过的li一个通用标记
            li.innerHTML = ''; // 彻底清空，拆掉主题的“手脚”

            let isPassword = false;
            let isUsername = false;

            if (text.includes("密码") ) {
                isPassword = true;
            } else if (text.includes("账户") ) {
                isUsername = true;
            }

            // 如果是账户或密码行，就进行“豪华重建”
            if (true) {
                const parts = text.split(/:|：/);
                if (parts.length < 2) return;

                const label = parts[0].trim() + ":"; 
                const originalText = parts.slice(1).join(':').trim();

            

                let timeoutId = null;

                li.classList.add('password-interactive-final');

                li.createEl('strong', { cls: 'pdb-label', text: label });
                const contentWrapper = li.createEl('span', { cls: 'pdb-content-wrapper' });
                const interactiveSpan = contentWrapper.createEl('span', { cls: 'pdb-text-wrapper' });
                const buttonContainer = contentWrapper.createEl('span', { cls: 'pdb-copy-btn-container' });
                const button = buttonContainer.createEl('button', { cls: 'pdb-copy-btn-inline' });

		if(! (isPassword || isUsername) || !originalText){
			button.style.display = 'none';
		}
                   if (originalText && isPassword) {
			interactiveSpan.innerText = '••••••••••' ;
		   }else{
			interactiveSpan.innerText =originalText;
		}
                

		//不显示原文
                //li.addEventListener('mouseenter', () => { interactiveSpan.innerText = originalText; });

                li.addEventListener('mouseleave', () => {
                    if (isPassword&&originalText) { interactiveSpan.innerText = '••••••••••'; }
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
            } else {
                // 如果是“备注”或其他行，就进行“简单重建”
                li.innerText = text;
            }
        });
    }
}