// ==================== Translations ====================
const translations = {
    zh: {
        focus: '专注',
        break: '休息',
        readyToStart: '准备开始',
        paused: '已暂停',
        focusing: '专注中...',
        resting: '休息中...',
        focusComplete: '专注完成！',
        breakComplete: '休息结束！',
        start: '开始',
        pause: '暂停',
        reset: '重置',
        taskList: '任务列表',
        taskPlaceholder: '输入任务内容...',
        total: '总计',
        completed: '已完成',
        pending: '未完成',
        emptyTask: '暂无任务，添加一个吧！',
        themeAuto: '跟随系统',
        themeLight: '浅色',
        themeDark: '深色',
        themeBlue: '蓝色',
        themePink: '粉色'
    },
    en: {
        focus: 'Focus',
        break: 'Break',
        readyToStart: 'Ready to start',
        paused: 'Paused',
        focusing: 'Focusing...',
        resting: 'Resting...',
        focusComplete: 'Focus complete!',
        breakComplete: 'Break over!',
        start: 'Start',
        pause: 'Pause',
        reset: 'Reset',
        taskList: 'Task List',
        taskPlaceholder: 'Enter a task...',
        total: 'Total',
        completed: 'Completed',
        pending: 'Pending',
        emptyTask: 'No tasks yet, add one!',
        themeAuto: 'System',
        themeLight: 'Light',
        themeDark: 'Dark',
        themeBlue: 'Blue',
        themePink: 'Pink'
    }
};

// ==================== Configuration ====================
const TIMER_CONFIG = {
    focus: 25 * 60,
    break: 5 * 60
};

// ==================== State ====================
let state = {
    timerType: 'focus',
    timeLeft: TIMER_CONFIG.focus,
    isRunning: false,
    intervalId: null,
    tasks: [],
    lang: 'zh',
    theme: 'auto'
};

// ==================== DOM Elements ====================
const timerText = document.getElementById('timerText');
const timerStatus = document.getElementById('timerStatus');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const tabs = document.querySelectorAll('.tab');
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');
const pendingCount = document.getElementById('pendingCount');
const langDropdown = document.getElementById('langDropdown');
const themeDropdown = document.getElementById('themeDropdown');

// ==================== i18n Functions ====================
function t(key) {
    return translations[state.lang][key] || key;
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });

    const emptyAttr = document.querySelector('.task-list');
    if (emptyAttr) {
        emptyAttr.setAttribute('data-i18n-empty', t('emptyTask'));
    }

    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
}

function updateStartButton() {
    const span = startBtn.querySelector('[data-i18n]') || startBtn.querySelector('span');
    if (span) {
        if (state.isRunning) {
            span.textContent = t('pause');
        } else {
            span.textContent = t('start');
        }
    }
}

// ==================== Theme Functions ====================
function applyTheme() {
    let theme = state.theme;

    if (theme === 'auto') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        theme = prefersDark ? 'dark' : 'light';
    }

    document.documentElement.setAttribute('data-theme', theme);
}

// ==================== Initialization ====================
function init() {
    loadFromStorage();
    applyTheme();
    applyTranslations();
    setDropdownValue(langDropdown, state.lang);
    setDropdownValue(themeDropdown, state.theme);
    renderTasks();
    updateTimerDisplay();
    updateTimerStatus();
    updateStartButton();
    bindEvents();
}

// ==================== Dropdown Functions ====================
function setDropdownValue(dropdown, value) {
    const items = dropdown.querySelectorAll('.dropdown-item');
    const label = dropdown.querySelector('.dropdown-label');
    items.forEach(item => {
        const isActive = item.dataset.value === value;
        item.classList.toggle('active', isActive);
        if (isActive) {
            label.textContent = item.textContent;
        }
    });
}

function initDropdown(dropdown, onChange) {
    const trigger = dropdown.querySelector('.dropdown-trigger');
    const items = dropdown.querySelectorAll('.dropdown-item');

    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dropdown.classList.contains('open');
        closeAllDropdowns();
        if (!isOpen) {
            dropdown.classList.add('open');
        }
    });

    items.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            const value = item.dataset.value;
            items.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            dropdown.querySelector('.dropdown-label').textContent = item.textContent;
            dropdown.classList.remove('open');
            onChange(value);
        });
    });
}

function closeAllDropdowns() {
    document.querySelectorAll('.custom-dropdown').forEach(d => d.classList.remove('open'));
}

// ==================== Timer Functions ====================
function updateTimerDisplay() {
    const minutes = Math.floor(state.timeLeft / 60);
    const seconds = state.timeLeft % 60;
    timerText.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.title = `${timerText.textContent} - PomoFlow`;
}

function updateTimerStatus() {
    if (state.isRunning) {
        timerStatus.textContent = state.timerType === 'focus' ? t('focusing') : t('resting');
    } else {
        timerStatus.textContent = state.timeLeft === TIMER_CONFIG[state.timerType] ? t('readyToStart') : t('paused');
    }
}

function startTimer() {
    if (state.isRunning) {
        pauseTimer();
        return;
    }

    state.isRunning = true;
    updateStartButton();
    updateTimerStatus();

    state.intervalId = setInterval(() => {
        state.timeLeft--;
        updateTimerDisplay();
        updateTimerStatus();

        if (state.timeLeft <= 0) {
            clearInterval(state.intervalId);
            state.isRunning = false;
            state.intervalId = null;
            playNotificationSound();
            updateStartButton();
            timerStatus.textContent = state.timerType === 'focus' ? t('focusComplete') : t('breakComplete');

            setTimeout(() => {
                if (state.timerType === 'focus') {
                    switchTab('break');
                } else {
                    switchTab('focus');
                }
            }, 2000);
        }
    }, 1000);
}

function pauseTimer() {
    state.isRunning = false;
    clearInterval(state.intervalId);
    state.intervalId = null;
    updateStartButton();
    updateTimerStatus();
}

function resetTimer() {
    pauseTimer();
    state.timeLeft = TIMER_CONFIG[state.timerType];
    updateTimerDisplay();
    updateTimerStatus();
}

function switchTab(type) {
    state.timerType = type;
    state.timeLeft = TIMER_CONFIG[type];
    pauseTimer();
    updateTimerDisplay();
    updateTimerStatus();

    tabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.type === type);
    });
}

function playNotificationSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 800;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);

        setTimeout(() => {
            const osc2 = audioContext.createOscillator();
            const gain2 = audioContext.createGain();
            osc2.connect(gain2);
            gain2.connect(audioContext.destination);
            osc2.frequency.value = 800;
            osc2.type = 'sine';
            gain2.gain.setValueAtTime(0.3, audioContext.currentTime);
            gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            osc2.start(audioContext.currentTime);
            osc2.stop(audioContext.currentTime + 0.5);
        }, 600);

        setTimeout(() => {
            const osc3 = audioContext.createOscillator();
            const gain3 = audioContext.createGain();
            osc3.connect(gain3);
            gain3.connect(audioContext.destination);
            osc3.frequency.value = 1000;
            osc3.type = 'sine';
            gain3.gain.setValueAtTime(0.3, audioContext.currentTime);
            gain3.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);
            osc3.start(audioContext.currentTime);
            osc3.stop(audioContext.currentTime + 0.8);
        }, 1200);
    } catch (e) {
        console.log('Audio not supported');
    }
}

// ==================== Task Functions ====================
function addTask(text) {
    text = text.trim();
    if (!text) return;

    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    state.tasks.push(task);
    saveToStorage();
    renderTasks();
    taskInput.value = '';
}

function toggleTask(id) {
    const task = state.tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveToStorage();
        renderTasks();
    }
}

function deleteTask(id) {
    state.tasks = state.tasks.filter(t => t.id !== id);
    saveToStorage();
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = '';

    state.tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item${task.completed ? ' completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}">
            <span class="task-text">${escapeHtml(task.text)}</span>
            <button class="btn btn-danger" data-id="${task.id}"><i class="fa-solid fa-trash"></i></button>
        `;
        taskList.appendChild(li);
    });

    updateTaskStats();
}

function updateTaskStats() {
    const total = state.tasks.length;
    const completed = state.tasks.filter(t => t.completed).length;
    const pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ==================== LocalStorage Functions ====================
function saveToStorage() {
    localStorage.setItem('pomoflow_tasks', JSON.stringify(state.tasks));
    localStorage.setItem('pomoflow_lang', state.lang);
    localStorage.setItem('pomoflow_theme', state.theme);
}

function loadFromStorage() {
    try {
        const savedTasks = localStorage.getItem('pomoflow_tasks');
        if (savedTasks) {
            state.tasks = JSON.parse(savedTasks);
        }

        const savedLang = localStorage.getItem('pomoflow_lang');
        if (savedLang && (savedLang === 'zh' || savedLang === 'en')) {
            state.lang = savedLang;
        }

        const savedTheme = localStorage.getItem('pomoflow_theme');
        if (savedTheme && ['auto', 'light', 'dark', 'blue', 'pink'].includes(savedTheme)) {
            state.theme = savedTheme;
        }
    } catch (e) {
        console.error('Failed to load from storage:', e);
        state.tasks = [];
    }
}

// ==================== Event Binding ====================
function bindEvents() {
    startBtn.addEventListener('click', startTimer);
    resetBtn.addEventListener('click', resetTimer);

    tabs.forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.type));
    });

    addTaskBtn.addEventListener('click', () => addTask(taskInput.value));
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask(taskInput.value);
        }
    });

    taskList.addEventListener('click', (e) => {
        const deleteBtn = e.target.closest('.btn-danger');
        if (deleteBtn) {
            deleteTask(Number(deleteBtn.dataset.id));
            return;
        }

        const checkbox = e.target.closest('input[type="checkbox"]');
        if (checkbox) {
            toggleTask(Number(checkbox.dataset.id));
        }
    });

    initDropdown(langDropdown, (value) => {
        state.lang = value;
        applyTranslations();
        updateTimerStatus();
        updateStartButton();
        saveToStorage();
    });

    initDropdown(themeDropdown, (value) => {
        state.theme = value;
        applyTheme();
        saveToStorage();
    });

    document.addEventListener('click', () => {
        closeAllDropdowns();
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (state.theme === 'auto') {
            applyTheme();
        }
    });
}

// ==================== Start App ====================
init();
