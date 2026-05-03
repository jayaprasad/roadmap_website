/**
 * ROADMAP Library Component
 * Handles the floating library panel and interactive Book Bot logic.
 */

class Library {
    constructor() {
        this.isOpen = false;
        this.isTyping = false;
        this.resources = window.LIBRARY_RESOURCES || {};
        this.defaultResource = window.DEFAULT_LIBRARY || { title: "General Resources", books: [], links: [] };
        
        this.apiKey = localStorage.getItem('roadmap_openai_key') || '';

        this.init();
    }

    init() {
        this.toggle = document.createElement('button');
        this.toggle.id = 'library-toggle';
        this.toggle.innerHTML = `<i data-lucide="book-open" class="w-6 h-6 text-white"></i>`;
        this.toggle.setAttribute('aria-label', 'Open Book Bot');
        document.body.appendChild(this.toggle);

        this.panel = document.createElement('div');
        this.panel.id = 'library-panel';
        this.panel.className = 'library-hidden';
        this.panel.innerHTML = `
            <div class="library-header">
                <div class="flex items-center gap-3">
                    <div class="library-header-icon">
                        <i data-lucide="library" class="w-5 h-5 text-white"></i>
                    </div>
                    <div>
                        <div class="library-header-title">Libby</div>
                        <div class="library-header-status">● Advanced Book Guidance</div>
                    </div>
                </div>
                <button id="library-close" class="library-close-btn">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>
            <div id="library-messages" class="library-messages custom-scrollbar"></div>
            <div class="library-input-area">
                <input id="library-input" type="text" placeholder="Novels, Self-help, Programming, UPSC..." autocomplete="off">
                <button id="library-send">
                    <i data-lucide="send" class="w-4 h-4"></i>
                </button>
            </div>
        `;
        document.body.appendChild(this.panel);

        this.addStyles();

        this.toggle.addEventListener('click', () => this.togglePanel());
        document.getElementById('library-close').addEventListener('click', () => this.closePanel());
        
        this.input = document.getElementById('library-input');
        this.sendBtn = document.getElementById('library-send');
        this.msgsContainer = document.getElementById('library-messages');

        this.sendBtn.addEventListener('click', () => this.handleSendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSendMessage();
        });

        if (window.lucide) window.lucide.createIcons();
        
        setTimeout(() => {
            this.addBotMessage("Hi! I'm **Libby**. I can find you *any* book—from **JEE prep** and **Python textbooks** to **Dystopian novels** and **Self-help classics**. 📚 What's on your reading list?");
        }, 500);
    }

    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            #library-toggle {
                position: fixed; bottom: 28px; left: 28px; z-index: 100;
                width: 60px; height: 60px; border-radius: 50%; border: none; cursor: pointer;
                background: linear-gradient(135deg, #7c3aed, #f472b6);
                box-shadow: 0 0 30px rgba(124,58,237,0.3), 0 8px 20px rgba(0,0,0,0.4);
                display: flex; align-items: center; justify-content: center;
                transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
            }
            #library-toggle:hover { transform: scale(1.1); box-shadow: 0 0 50px rgba(124,58,237,0.5); }
            #library-panel {
                position: fixed; bottom: 100px; left: 28px; z-index: 99;
                width: 380px; height: 520px; border-radius: 28px;
                background: rgba(8, 14, 30, 0.98); backdrop-filter: blur(24px);
                border: 1px solid rgba(255,255,255,0.08);
                box-shadow: 0 20px 80px rgba(0,0,0,0.7), 0 0 40px rgba(124,58,237,0.1);
                display: flex; flex-direction: column; overflow: hidden;
                transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
            }
            #library-panel.library-hidden { opacity: 0; transform: translateY(20px) scale(0.95); pointer-events: none; }
            #library-panel.library-visible { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
            .library-header {
                padding: 18px 24px; border-bottom: 1px solid rgba(255,255,255,0.06);
                display: flex; align-items: center; justify-content: space-between;
                background: rgba(124,58,237,0.05);
            }
            .library-header-icon {
                width: 34px; height: 34px; border-radius: 10px;
                background: linear-gradient(135deg, #7c3aed, #f472b6);
                display: flex; align-items: center; justify-content: center;
            }
            .library-header-title { font-weight: 800; font-size: 0.9rem; color: white; }
            .library-header-status { font-size: 0.6rem; color: #4ade80; font-weight: 600; }
            .library-close-btn {
                width: 30px; height: 30px; border-radius: 8px; border: none; cursor: pointer;
                background: rgba(255,255,255,0.05); color: #94a3b8;
                display: flex; align-items: center; justify-content: center;
            }
            .library-messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 12px; }
            .lib-bubble { max-width: 85%; padding: 12px 16px; border-radius: 18px; font-size: 0.82rem; line-height: 1.5; position: relative; }
            .lib-bubble-bot { 
                align-self: flex-start; background: rgba(255,255,255,0.04); 
                border: 1px solid rgba(255,255,255,0.06); color: #e2e8f0;
                border-bottom-left-radius: 4px;
            }
            .lib-bubble-user { 
                align-self: flex-end; background: linear-gradient(135deg, #7c3aed, #f472b6); 
                color: white; border-bottom-right-radius: 4px;
            }
            .lib-book-card {
                background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.08);
                border-radius: 12px; padding: 12px; margin-top: 10px;
                border-left: 3px solid #00f2ff;
            }
            .lib-book-title { font-weight: 800; color: #00f2ff; font-size: 0.8rem; margin-bottom: 2px; }
            .lib-book-author { font-size: 0.65rem; color: #a78bfa; font-weight: 700; margin-bottom: 6px; text-transform: uppercase; }
            .lib-book-desc { font-size: 0.75rem; color: #94a3b8; line-height: 1.4; }
            .library-input-area {
                padding: 16px 20px; border-top: 1px solid rgba(255,255,255,0.06);
                display: flex; align-items: center; gap: 10px; background: rgba(0,0,0,0.2);
            }
            #library-input {
                flex: 1; border: none; outline: none; background: rgba(255,255,255,0.04);
                border-radius: 12px; padding: 12px 16px; color: white; font-size: 0.85rem;
                border: 1px solid rgba(255,255,255,0.08); font-family: 'Inter', sans-serif;
            }
            #library-send {
                width: 42px; height: 42px; border-radius: 12px; border: none; cursor: pointer;
                background: linear-gradient(135deg, #7c3aed, #f472b6); color: white;
                display: flex; align-items: center; justify-content: center;
            }
            .lib-typing { display: flex; gap: 4px; padding: 12px 16px; align-items: center; }
            .lib-typing span { width: 6px; height: 6px; border-radius: 50%; background: #7c3aed; animation: lib-dots 1.4s infinite; }
            @keyframes lib-dots { 0%, 100% { opacity: 0.3; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.1); } }
        `;
        document.head.appendChild(style);
    }

    togglePanel() { this.isOpen ? this.closePanel() : this.openPanel(); }

    openPanel() {
        this.isOpen = true;
        this.panel.classList.remove('library-hidden');
        this.panel.classList.add('library-visible');
        setTimeout(() => this.input.focus(), 300);
        this.apiKey = localStorage.getItem('roadmap_openai_key') || '';
    }

    closePanel() {
        this.isOpen = false;
        this.panel.classList.remove('library-visible');
        this.panel.classList.add('library-hidden');
    }

    async handleSendMessage() {
        const text = this.input.value.trim();
        if (!text || this.isTyping) return;

        this.input.value = '';
        this.renderBubble('user', text);
        this.showTyping();

        try {
            let response;
            if (this.apiKey) {
                response = await this.callOpenAI(text);
            } else {
                await new Promise(r => setTimeout(r, 800));
                response = this.findLocalBooks(text);
            }
            this.hideTyping();
            this.addBotMessage(response);
        } catch (e) {
            this.hideTyping();
            this.addBotMessage("I'm experiencing a high load. Let me check my offline database for you...");
            this.addBotMessage(this.findLocalBooks(text));
        }
    }

    addBotMessage(text) {
        this.renderBubble('bot', text);
    }

    renderBubble(role, content) {
        const bubble = document.createElement('div');
        bubble.className = `lib-bubble lib-bubble-${role}`;
        
        let html = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" class="text-cyan-400 underline font-bold">$1</a>');
        
        bubble.innerHTML = html;
        this.msgsContainer.appendChild(bubble);
        this.msgsContainer.scrollTop = this.msgsContainer.scrollHeight;
    }

    showTyping() {
        this.isTyping = true;
        this.typingIndicator = document.createElement('div');
        this.typingIndicator.className = 'lib-bubble lib-bubble-bot lib-typing';
        this.typingIndicator.innerHTML = '<span></span><span></span><span></span>';
        this.msgsContainer.appendChild(this.typingIndicator);
        this.msgsContainer.scrollTop = this.msgsContainer.scrollHeight;
    }

    hideTyping() {
        this.isTyping = false;
        if (this.typingIndicator) this.typingIndicator.remove();
    }

    findLocalBooks(query) {
        const lower = query.toLowerCase();
        let results = [];
        
        for (const catKey in this.resources) {
            const category = this.resources[catKey];
            category.books.forEach(book => {
                let score = 0;
                if (book.title.toLowerCase().includes(lower)) score += 10;
                if (book.desc.toLowerCase().includes(lower)) score += 5;
                if (category.title.toLowerCase().includes(lower)) score += 3;
                
                const words = lower.split(/\W+/);
                words.forEach(w => {
                    if (w.length > 2 && (book.title.toLowerCase().includes(w) || book.desc.toLowerCase().includes(w) || category.title.toLowerCase().includes(w))) {
                        score += 2;
                    }
                });

                if (score > 1) results.push({ book, score, category: category.title });
            });
        }

        results.sort((a, b) => b.score - a.score);

        if (results.length > 0) {
            const topResults = results.slice(0, 4);
            let resHtml = `I've found these recommendations in our archives:`;
            topResults.forEach(r => {
                resHtml += `
                    <div class="lib-book-card">
                        <div class="lib-book-title">${r.book.title}</div>
                        <div class="lib-book-author">By ${r.book.author}</div>
                        <div class="lib-book-desc">${r.book.desc}</div>
                    </div>
                `;
            });
            return resHtml;
        }

        // Generic broad mapping if no specific book found
        if (lower.includes('novel') || lower.includes('story') || lower.includes('fiction')) return this.formatCategory('novels');
        if (lower.includes('habit') || lower.includes('mindset') || lower.includes('self')) return this.formatCategory('self_help');
        if (lower.includes('python') || lower.includes('code') || lower.includes('programming')) return this.formatCategory('programming');
        if (lower.includes('upsc') || lower.includes('civil') || lower.includes('government')) return this.formatCategory('upsc');
        if (lower.includes('exam') || lower.includes('competitive') || lower.includes('test')) return this.formatCategory('jee_neet');

        return "I don't have a specific match for that in my offline database. However, for a broad range of subjects, I recommend checking out **Wings of Fire** by A.P.J. Abdul Kalam—it's a must-read for everyone!";
    }

    formatCategory(key) {
        const match = this.resources[key];
        if (!match) return "I'm looking for relevant books, please try a different subject! 📚";
        let resHtml = `Here are some essential books for **${match.title}**:`;
        match.books.forEach(book => {
            resHtml += `
                <div class="lib-book-card">
                    <div class="lib-book-title">${book.title}</div>
                    <div class="lib-book-author">By ${book.author}</div>
                    <div class="lib-book-desc">${book.desc}</div>
                </div>
            `;
        });
        return resHtml;
    }

    async callOpenAI(query) {
        const siteData = JSON.stringify(this.resources);
        const systemPrompt = `You are Libby, a world-class Academic Librarian and AI Book Guide. 
        Your goal is to provide high-quality book recommendations for ANY topic.
        
        1. If the query matches the platform data below, use those first.
        2. If the user asks for books NOT in the data (like specific novels, self-help, or advanced technical domains), use your full AI knowledge to provide the 3-5 best, most accurate recommendations.
        3. Never say "I don't know" if the topic is a valid book genre or subject.
        4. Always include the Title, Author, and a brief, compelling description for each book.
        5. Structure your response with bold titles and bullet points.
        
        Platform Archive: ${siteData}`;

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${this.apiKey}` },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: query }],
                max_tokens: 600, temperature: 0.7
            })
        });

        if (!response.ok) throw new Error('API Error');
        const data = await response.json();
        return data.choices[0].message.content.trim();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    window.library = new Library();
});
