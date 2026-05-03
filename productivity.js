// Utility for Toasts (if not already present)
function notify(msg) {
    if (typeof showToast === 'function') {
        showToast(msg);
    } else {
        console.log('NOTIF:', msg);
    }
}

// Notepad (To-Do List) Logic
class Notepad {
    constructor() {
        this.todos = JSON.parse(localStorage.getItem('roadmap_todos')) || [];
        this.input = document.getElementById('todo-input');
        this.list = document.getElementById('todo-list');
        this.addBtn = document.getElementById('add-todo-btn');

        if (this.addBtn) {
            this.addBtn.addEventListener('click', () => this.addTodo());
        }
        if (this.input) {
            this.input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addTodo();
            });
        }

        this.render();
    }

    addTodo() {
        const text = this.input.value.trim();
        if (text) {
            this.todos.push({
                id: Date.now(),
                text: text,
                completed: false
            });
            this.input.value = '';
            this.save();
            this.render();
            notify('Task added successfully.');
        }
    }

    toggleTodo(id) {
        this.todos = this.todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        this.save();
        this.render();
    }

    deleteTodo(id) {
        if (confirm('Permanently remove this task?')) {
            this.todos = this.todos.filter(todo => todo.id !== id);
            this.save();
            this.render();
            notify('Task deleted.');
        }
    }

    save() {
        localStorage.setItem('roadmap_todos', JSON.stringify(this.todos));
    }

    render() {
        if (!this.list) return;
        this.list.innerHTML = '';
        this.todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `flex items-center justify-between p-3 rounded-xl bg-white/03 border border-white/05 group hover:border-cyan-500/20 transition-all ${todo.completed ? 'opacity-50' : ''}`;
            li.innerHTML = `
                <div class="flex items-center gap-3 flex-1 cursor-pointer" onclick="notepad.toggleTodo(${todo.id})">
                    <div class="w-5 h-5 rounded border-2 border-cyan-500/30 flex items-center justify-center ${todo.completed ? 'bg-cyan-500 border-cyan-500' : ''}">
                        ${todo.completed ? '<i data-lucide="check" class="w-3 h-3 text-white"></i>' : ''}
                    </div>
                    <span class="text-sm ${todo.completed ? 'line-through text-slate-500' : 'text-slate-200'}">${todo.text}</span>
                </div>
                <button onclick="notepad.deleteTodo(${todo.id})" class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
            `;
            this.list.appendChild(li);
        });
        if (window.lucide) lucide.createIcons();
    }
}

// Calendar Logic with Reminders
class CustomCalendar {
    constructor() {
        this.date = new Date();
        this.currentMonth = this.date.getMonth();
        this.currentYear = this.date.getFullYear();
        this.selectedDate = null; 
        this.reminders = JSON.parse(localStorage.getItem('roadmap_reminders')) || {};

        this.monthDisplay = document.getElementById('calendar-month');
        this.daysContainer = document.getElementById('calendar-days');
        this.prevBtn = document.getElementById('prev-month');
        this.nextBtn = document.getElementById('next-month');
        
        this.reminderInput = document.getElementById('reminder-input');
        this.addReminderBtn = document.getElementById('add-reminder-btn');
        this.remindersList = document.getElementById('reminders-list');
        this.dateLabel = document.getElementById('selected-date-label');

        if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.changeMonth(-1));
        if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.changeMonth(1));
        
        if (this.addReminderBtn) {
            this.addReminderBtn.addEventListener('click', () => this.addReminder());
        }
        if (this.reminderInput) {
            this.reminderInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addReminder();
            });
        }

        const today = new Date();
        this.selectedDate = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;

        this.render();
    }

    changeMonth(delta) {
        this.currentMonth += delta;
        if (this.currentMonth > 11) {
            this.currentMonth = 0;
            this.currentYear++;
        } else if (this.currentMonth < 0) {
            this.currentMonth = 11;
            this.currentYear--;
        }
        this.render();
    }

    selectDate(day) {
        this.selectedDate = `${this.currentYear}-${this.currentMonth + 1}-${day}`;
        this.render();
    }

    addReminder() {
        if (!this.selectedDate) return;
        const text = this.reminderInput.value.trim();
        if (text) {
            if (!this.reminders[this.selectedDate]) {
                this.reminders[this.selectedDate] = [];
            }
            this.reminders[this.selectedDate].push({
                id: Date.now(),
                text: text
            });
            this.reminderInput.value = '';
            this.save();
            this.render();
            notify('Reminder set.');
        }
    }

    deleteReminder(id) {
        if (confirm('Remove this reminder?')) {
            if (!this.selectedDate) return;
            this.reminders[this.selectedDate] = this.reminders[this.selectedDate].filter(r => r.id !== id);
            if (this.reminders[this.selectedDate].length === 0) {
                delete this.reminders[this.selectedDate];
            }
            this.save();
            this.render();
            notify('Reminder removed.');
        }
    }

    save() {
        localStorage.setItem('roadmap_reminders', JSON.stringify(this.reminders));
    }

    render() {
        if (!this.daysContainer) return;

        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        if (this.monthDisplay) {
            this.monthDisplay.innerText = `${months[this.currentMonth]} ${this.currentYear}`;
        }

        this.daysContainer.innerHTML = '';
        
        const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
        const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();

        for (let i = 0; i < firstDay; i++) {
            const div = document.createElement('div');
            div.className = 'text-center p-2 text-slate-800 text-xs';
            this.daysContainer.appendChild(div);
        }

        const today = new Date();
        const todayStr = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;

        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${this.currentYear}-${this.currentMonth + 1}-${day}`;
            const isToday = dateStr === todayStr;
            const isSelected = dateStr === this.selectedDate;
            
            const div = document.createElement('div');
            div.className = `relative text-center p-2 text-sm rounded-lg transition-all cursor-pointer 
                ${isSelected ? 'bg-purple-500 text-white font-bold shadow-[0_0_15px_rgba(168,85,247,0.4)]' : 
                  isToday ? 'bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/30' : 'text-slate-300 hover:bg-white/5'}`;
            
            div.innerText = day;
            div.onclick = () => this.selectDate(day);
            
            if (this.reminders[dateStr]) {
                const dot = document.createElement('span');
                dot.className = `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-purple-400'}`;
                div.appendChild(dot);
            }

            this.daysContainer.appendChild(div);
        }

        if (this.remindersList && this.dateLabel) {
            const [y, m, d] = this.selectedDate.split('-');
            this.dateLabel.innerText = `${months[m-1]} ${d}, ${y}`;
            
            this.remindersList.innerHTML = '';
            const dayReminders = this.reminders[this.selectedDate] || [];
            
            if (dayReminders.length === 0) {
                this.remindersList.innerHTML = '<li class="text-[10px] text-slate-600 italic py-2">No active reminders.</li>';
            } else {
                dayReminders.forEach(reminder => {
                    const li = document.createElement('li');
                    li.className = 'flex items-center justify-between p-2.5 rounded-xl bg-white/03 border border-white/05 group hover:border-purple-500/20 transition-all';
                    li.innerHTML = `
                        <span class="text-xs text-slate-300">${reminder.text}</span>
                        <button onclick="calendar.deleteReminder(${reminder.id})" class="w-7 h-7 rounded-lg flex items-center justify-center text-slate-600 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100">
                            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                        </button>
                    `;
                    this.remindersList.appendChild(li);
                });
            }
        }

        if (window.lucide) lucide.createIcons();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.notepad = new Notepad();
    window.calendar = new CustomCalendar();
});
