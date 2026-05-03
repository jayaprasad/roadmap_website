/**
 * ROADMAP AI Chatbot (Aria)
 * High-capacity, multi-mode academic assistant.
 * Now features a massive offline knowledge base.
 */

class Chatbot {
    constructor() {
        this.isOpen = false;
        this.isTyping = false;
        this.apiKey = localStorage.getItem('roadmap_openai_key') || '';
        this.messages = []; // Always start with a fresh session as requested
        this.knowledge = window.ARIA_KNOWLEDGE || {};
        
        this.init();
    }

    init() {
        if (document.body.dataset.noChatbot === "true") return;
        
        this.injectStyles();
        if (!document.getElementById('chat-panel')) {
            this.createUI();
        }

        this.panel = document.getElementById('chat-panel');
        this.toggle = document.getElementById('chat-toggle');
        this.closeBtn = document.getElementById('chat-close');
        this.msgsContainer = document.getElementById('chat-messages');
        this.input = document.getElementById('chat-input');
        this.sendBtn = document.getElementById('chat-send');
        this.apiToggle = document.getElementById('chat-api-toggle');
        this.apiForm = document.getElementById('chat-api-form');
        this.apiKeyInput = document.getElementById('chat-api-key');

        this.setupEventListeners();
        this.renderHistory();
        this.updateStatus();

        if (this.messages.length === 0) {
            setTimeout(() => this.addBotMessage("Greetings! I'm **Aria**. I've been preloaded with a massive **Academic Knowledge Base**. You can ask me about exams, subjects, or study tips even without a live connection!"), 1000);
        }
    }

    createUI() {
        const chatContainer = document.createElement('div');
        chatContainer.innerHTML = `
            <button id="chat-toggle" aria-label="Open AI Help Bot">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </button>
            <div id="chat-panel" class="chat-hidden">
                <div class="chat-header">
                    <div class="chat-header-left">
                        <div class="chat-header-avatar">
                            <i data-lucide="brain" class="w-5 h-5 text-white"></i>
                        </div>
                        <div>
                            <div class="chat-header-name">Aria Mentor</div>
                            <div id="chat-status-text" class="chat-header-status">● Local Intelligence</div>
                        </div>
                    </div>
                    <div class="flex gap-2">
                        <button id="chat-api-toggle" class="chat-close-btn" title="Sync Advanced AI">
                            <i data-lucide="settings" class="w-4 h-4"></i>
                        </button>
                        <button id="chat-close" class="chat-close-btn">
                            <i data-lucide="x" class="w-4 h-4"></i>
                        </button>
                    </div>
                </div>
                <div id="chat-api-form" class="chat-api-form hidden">
                    <p class="text-[0.65rem] text-slate-400 mb-2 font-bold uppercase tracking-wider">Neural Link (Optional)</p>
                    <input id="chat-api-key" class="chat-api-input" type="password" placeholder="Enter security key..." value="${this.apiKey}">
                    <button id="save-api-key" class="w-full py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg text-white font-bold text-xs uppercase tracking-widest hover:scale-105 transition-all">Enable GPT-4 Mode</button>
                </div>
                <div id="chat-messages" class="custom-scrollbar"></div>
                <div class="chat-suggest">
                    <button class="suggest-chip">Study Tips</button>
                    <button class="suggest-chip">JEE Strategy</button>
                    <button class="suggest-chip">Python Roadmap</button>
                </div>
                <div class="chat-input-area">
                    <input id="chat-input" type="text" placeholder="Ask Aria anything..." autocomplete="off">
                    <button id="chat-send">
                        <i data-lucide="send" class="w-5 h-5"></i>
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(chatContainer);
        if (window.lucide) window.lucide.createIcons();
    }

    injectStyles() {
        if (document.getElementById('aria-chat-styles')) return;
        const style = document.createElement('style');
        style.id = 'aria-chat-styles';
        style.textContent = `
            #chat-toggle {
                position: fixed; bottom: 28px; right: 28px; z-index: 100;
                width: 60px; height: 60px; border-radius: 50%; border: none; cursor: pointer;
                background: linear-gradient(135deg, #00f2ff, #7c3aed);
                box-shadow: 0 0 30px rgba(0,242,255,0.3), 0 8px 20px rgba(0,0,0,0.4);
                display: flex; align-items: center; justify-content: center;
                transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
            }
            #chat-panel {
                position: fixed; bottom: 100px; right: 28px; z-index: 99;
                width: 380px; height: 550px; border-radius: 28px;
                background: rgba(8, 14, 30, 0.98); backdrop-filter: blur(24px);
                border: 1px solid rgba(255,255,255,0.08);
                box-shadow: 0 20px 80px rgba(0,0,0,0.7);
                display: flex; flex-direction: column; overflow: hidden;
                transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
            }
            #chat-panel.chat-hidden { opacity: 0; transform: translateY(20px) scale(0.95); pointer-events: none; }
            #chat-panel.chat-visible { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
            .chat-header { padding: 18px 24px; border-bottom: 1px solid rgba(255,255,255,0.06); display: flex; align-items: center; justify-content: space-between; background: rgba(0,242,255,0.03); }
            .chat-header-avatar { width: 34px; height: 34px; border-radius: 10px; background: linear-gradient(135deg, #00f2ff, #7c3aed); display: flex; align-items: center; justify-content: center; }
            .chat-header-name { font-weight: 800; font-size: 0.95rem; color: white; }
            .chat-header-status { font-size: 0.6rem; color: #4ade80; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
            .chat-close-btn { width: 30px; height: 30px; border-radius: 8px; border: none; cursor: pointer; background: rgba(255,255,255,0.05); color: #94a3b8; display: flex; align-items: center; justify-content: center; }
            #chat-messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 14px; }
            .chat-bubble { max-width: 85%; padding: 14px 18px; border-radius: 20px; font-size: 0.82rem; line-height: 1.6; }
            .chat-bubble-bot { align-self: flex-start; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); color: #e2e8f0; border-bottom-left-radius: 4px; }
            .chat-bubble-user { align-self: flex-end; background: linear-gradient(135deg, #00f2ff, #7c3aed); color: white; border-bottom-right-radius: 4px; }
            .chat-input-area { padding: 16px 20px; border-top: 1px solid rgba(255,255,255,0.06); display: flex; align-items: center; gap: 10px; background: rgba(0,0,0,0.2); }
            #chat-input { flex: 1; border: none; outline: none; background: rgba(255,255,255,0.04); border-radius: 12px; padding: 12px 16px; color: white; font-size: 0.85rem; border: 1px solid rgba(255,255,255,0.08); font-family: 'Inter', sans-serif; }
            #chat-send { width: 44px; height: 44px; border-radius: 12px; border: none; cursor: pointer; background: linear-gradient(135deg, #00f2ff, #7c3aed); color: white; display: flex; align-items: center; justify-content: center; }
            .chat-api-form { padding: 15px 20px; background: rgba(0,0,0,0.3); border-bottom: 1px solid rgba(255,255,255,0.06); }
            .chat-api-input { width: 100%; padding: 10px; border-radius: 8px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: white; font-size: 0.75rem; margin-bottom: 10px; }
            .chat-suggest { padding: 0 20px 15px; display: flex; gap: 6px; flex-wrap: wrap; }
            .suggest-chip { padding: 6px 12px; border-radius: 50px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); color: #94a3b8; font-size: 0.7rem; font-weight: 600; cursor: pointer; }
            .typing { display: flex; gap: 4px; padding: 10px 14px; }
            .typing span { width: 6px; height: 6px; border-radius: 50%; background: #00f2ff; animation: typing-dots 1.4s infinite; }
            @keyframes typing-dots { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        `;
        document.head.appendChild(style);
    }

    setupEventListeners() {
        this.toggle.addEventListener('click', () => this.togglePanel());
        this.closeBtn.addEventListener('click', () => this.closePanel());
        this.sendBtn.addEventListener('click', () => this.handleSendMessage());
        this.input.addEventListener('keypress', (e) => { if (e.key === 'Enter') this.handleSendMessage(); });
        this.apiToggle.addEventListener('click', () => this.apiForm.classList.toggle('hidden'));
        document.getElementById('save-api-key').addEventListener('click', () => this.saveApiKey());
        
        this.panel.addEventListener('click', (e) => {
            if (e.target.classList.contains('suggest-chip')) {
                this.input.value = e.target.innerText;
                this.handleSendMessage();
            }
        });
    }

    togglePanel() { this.isOpen ? this.closePanel() : this.openPanel(); }
    openPanel() { this.isOpen = true; this.panel.classList.remove('chat-hidden'); this.panel.classList.add('chat-visible'); setTimeout(() => this.input.focus(), 300); }
    closePanel() { this.isOpen = false; this.panel.classList.remove('chat-visible'); this.panel.classList.add('chat-hidden'); }

    saveApiKey() {
        const key = this.apiKeyInput.value.trim();
        if (key.startsWith('sk-')) {
            this.apiKey = key;
            localStorage.setItem('roadmap_openai_key', key);
            this.apiForm.classList.add('hidden');
            this.updateStatus();
            this.addBotMessage("Advanced Intelligence Synced. I am now drawing from the global knowledge cloud! 🚀");
        } else {
            alert("Invalid key.");
        }
    }

    updateStatus() {
        const status = document.getElementById('chat-status-text');
        if (this.apiKey) {
            status.innerText = "● Global Mode Active";
            status.style.color = "#4ade80";
        } else {
            status.innerText = "● Local Knowledge Mode";
            status.style.color = "#94a3b8";
        }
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
                await new Promise(r => setTimeout(r, 1000));
                response = this.findLocalAnswer(text);
            }
            this.hideTyping();
            this.addBotMessage(response);
        } catch (e) {
            this.hideTyping();
            this.addBotMessage(this.findLocalAnswer(text));
        }
    }

    addBotMessage(content) {
        this.messages.push({ role: 'bot', content });
        this.renderBubble('bot', content);
    }

    renderBubble(role, content, save = true) {
        if (save && role === 'user') {
            this.messages.push({ role, content });
        }
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble chat-bubble-${role}`;
        
        let html = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" class="text-cyan-400 underline font-bold">$1</a>');
        html = html.replace(/\n/g, '<br>');
        
        bubble.innerHTML = html;
        this.msgsContainer.appendChild(bubble);
        this.msgsContainer.scrollTop = this.msgsContainer.scrollHeight;
    }

    showTyping() {
        this.isTyping = true;
        this.typingIndicator = document.createElement('div');
        this.typingIndicator.className = 'chat-bubble chat-bubble-bot typing';
        this.typingIndicator.innerHTML = '<span></span><span></span><span></span>';
        this.msgsContainer.appendChild(this.typingIndicator);
        this.msgsContainer.scrollTop = this.msgsContainer.scrollHeight;
    }

    hideTyping() {
        this.isTyping = false;
        if (this.typingIndicator) this.typingIndicator.remove();
    }

    renderHistory() {
        this.msgsContainer.innerHTML = '';
        this.messages.forEach(m => this.renderBubble(m.role, m.content, false));
    }

    findLocalAnswer(query) {
        const lower = query.toLowerCase();
        let bestMatch = null;
        let highestScore = 0;

        // Search through all categories in ARIA_KNOWLEDGE
        for (const category in this.knowledge) {
            const items = this.knowledge[category];
            items.forEach(item => {
                let score = 0;
                item.keywords.forEach(kw => {
                    if (lower.includes(kw)) {
                        score += 10;
                    }
                });
                // Bonus for matching title
                if (lower.includes(item.title.toLowerCase())) {
                    score += 5;
                }
                
                if (score > highestScore) {
                    highestScore = score;
                    bestMatch = item;
                }
            });
        }

        if (bestMatch && highestScore > 0) {
            return `**${bestMatch.title}**\n\n${bestMatch.content}`;
        }

        // Contextual matching fallback for streams
        if (lower.includes('10th') || lower.includes('after 10')) {
            return "After 10th, you can choose from **Science (PCM/PCB)**, **Commerce**, or **Arts**. I can give you a detailed breakdown of each. Which one interests you?";
        }

        return "I'm listening! 🎓 I have detailed offline info on **Entrance Exams** (JEE, NEET, UPSC), **Academic Subjects**, **Programming**, and **Study Tips**. What would you like to know?";
    }

    async callOpenAI(userText) {
        const context = {
            after10th: window.AFTER_10TH_ROADMAPS || {},
            after12th: window.AFTER_12TH_ROADMAPS || {},
            skills: window.SKILL_ROADMAPS || {},
            offline_db: this.knowledge
        };

        const systemPrompt = `You are Aria, an expert Academic Mentor.
        You have access to a massive internal knowledge base:
        ${JSON.stringify(context)}

        INSTRUCTIONS:
        1. Answer the student's question directly and comprehensively.
        2. Use the platform data to provide specific local recommendations.
        3. Never mention OpenAI. YOU are the mentor.
        4. Use bold text and bullet points for structured, easy-to-read answers.`;

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${this.apiKey}` },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: systemPrompt },
                    ...this.messages.slice(-5).map(m => ({ role: m.role === 'bot' ? 'assistant' : 'user', content: m.content })),
                    { role: 'user', content: userText }
                ],
                max_tokens: 800, temperature: 0.7
            })
        });

        if (!response.ok) throw new Error('API Error');
        const data = await response.json();
        return data.choices[0].message.content.trim();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    window.aria = new Chatbot();
});
