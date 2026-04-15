// Estados Globais
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
    renderAgenda();
});

// Alternar Abas
function switchTab(tab) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(`tab-${tab}`).classList.add('active');
    document.getElementById(`btn-tab-${tab}`).classList.add('active');
}

// --- GESTÃO DE TAREFAS ---

const todoForm = document.getElementById('todo-form');

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    
    const newTask = {
        id: Date.now(),
        text: document.getElementById('task-input').value,
        deadline: document.getElementById('task-deadline').value,
        priority: document.getElementById('priority-select').value,
        completed: false
    };

    tasks.push(newTask);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    todoForm.reset();
    renderTasks();
});

function renderTasks() {
    const taskList = document.getElementById('task-list');
    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

    // Ordenar por data (mais próximas primeiro)
    tasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

    // Aplicar Filtro
    if (currentFilter === 'pending') tasks = tasks.filter(t => !t.completed);
    if (currentFilter === 'completed') tasks = tasks.filter(t => t.completed);

    taskList.innerHTML = tasks.map(task => `
        <li class="task-item task-item--${task.priority} ${task.completed ? 'task-item--completed' : ''}">
            <div class="task-info" onclick="toggleTask(${task.id})">
                <span class="task-date">${formatDate(task.deadline)}</span>
                <span class="task-text">${task.text}</span>
            </div>
            <button onclick="deleteTask(${task.id})" class="btn-danger" title="Excluir">✕</button>
        </li>
    `).join('');
}

function filterTasks(filter) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText.toLowerCase().includes(filter) || (filter === 'all' && btn.innerText === 'Todas'));
    });
    renderTasks();
}

function toggleTask(id) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

function deleteTask(id) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    tasks = tasks.filter(t => t.id !== id);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// --- GESTÃO DE AGENDA ---

function saveAgenda() {
    const date = document.getElementById('agenda-date').value;
    const notes = document.getElementById('agenda-notes').value;
    
    if(!date || !notes) return alert("Por favor, preencha a data e a anotação.");

    const agenda = JSON.parse(localStorage.getItem('agenda') || '[]');
    agenda.push({ id: Date.now(), date, notes });
    localStorage.setItem('agenda', JSON.stringify(agenda));
    
    document.getElementById('agenda-notes').value = "";
    renderAgenda();
}

function renderAgenda() {
    const display = document.getElementById('agenda-display');
    const agenda = JSON.parse(localStorage.getItem('agenda') || '[]');
    
    display.innerHTML = agenda
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .map(item => `
            <div class="agenda-item">
                <strong>📅 ${formatDate(item.date)}</strong>
                <p>${item.notes}</p>
            </div>
        `).join('');
}

// Auxiliares
function formatDate(dateStr) {
    if(!dateStr) return "";
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
}

function clearAll() {
    if(confirm("Isso apagará todas as tarefas e notas permanentemente. Continuar?")) {
        localStorage.clear();
        location.reload();
    }
}