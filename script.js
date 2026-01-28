let tasks = JSON.parse(localStorage.getItem('premium_zenith_tasks')) || [];
let isPriorityActive = false;

const taskInput = document.querySelector('#task-input');
const categoryInput = document.querySelector('#category-input');
const priorityBtn = document.querySelector('#priority-toggle');
const addBtn = document.querySelector('#add-btn');
const taskList = document.querySelector('#task-list');
const progressFill = document.querySelector('#progress-fill');
const progressText = document.querySelector('#progress-text');

function render() {
    taskList.innerHTML = '';

    const displayTasks = [...tasks].sort((a, b) => {
        if (a.priority !== b.priority) return b.priority - a.priority;
        return a.completed - b.completed;
    });

    const completedCount = tasks.filter(t => t.completed).length;
    const totalCount = tasks.length;
    const percent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
    
    progressFill.style.width = `${percent}%`;
    progressText.innerText = `${percent}%`;

    displayTasks.forEach((task) => {
        const originalIndex = tasks.indexOf(task);
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''} ${task.priority ? 'is-priority' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${originalIndex})">
            <span>
                <span class="badge">${task.category}</span>
                ${task.text}
            </span>
            <button class="delete-btn" onclick="deleteTask(event, ${originalIndex})">&times;</button>
        `;
        
        
        li.onclick = (e) => {
            if(e.target.type !== 'checkbox' && !e.target.classList.contains('delete-btn')) {
                toggleTask(originalIndex);
            }
        };

        taskList.appendChild(li);
    });

    localStorage.setItem('premium_zenith_tasks', JSON.stringify(tasks));
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({
        text,
        category: categoryInput.value,
        priority: isPriorityActive,
        completed: false
    });

    taskInput.value = '';
    isPriorityActive = false;
    priorityBtn.classList.remove('active');
    render();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    render();
}

function deleteTask(event, index) {
    event.stopPropagation();
    tasks.splice(index, 1);
    render();
}

priorityBtn.addEventListener('click', () => {
    isPriorityActive = !isPriorityActive;
    priorityBtn.classList.toggle('active');
});

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addTask(); });

render();