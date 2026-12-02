// Глобальний масив, де зберігаються всі завдання
const taskList = [];

// Повертає поточну дату у форматі "2026-01-01 22:22"
function getCurrentDate() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');

  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ` +
         `${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

// ===== Клас одного завдання =====
class ToDoItem {
  constructor(title) {
    this.title = title;
    this.status = 'todo';
    this.startDate = getCurrentDate();
    this.endDate = '';
  }

  // Позначити завдання як виконане
  markDone() {
    if (this.status === 'done') return; // вже виконане — нічого не робимо
    this.status = 'done';
    this.endDate = getCurrentDate();
  }
}

// ===== Клас усього застосунку =====
class ToDoApp {
  constructor(tasks) {
    this.tasks = tasks; // посилання на глобальний масив taskList

    // знаходимо потрібні елементи на сторінці
    this.input = document.getElementById('taskInput');
    this.addBtn = document.getElementById('addBtn');
    this.listEl = document.getElementById('taskList');

    // клік по кнопці ADD
    this.addBtn.addEventListener('click', () => this.addTask());
  }

  // Додати нове завдання
  addTask() {
    const title = this.input.value.trim();
    if (title === '') return; // порожнє не додаємо

    this.tasks.push(new ToDoItem(title));
    this.input.value = '';
    this.render();
  }

  // Позначити завдання з індексом index як виконане
  completeTask(index) {
    this.tasks[index].markDone();
    this.render();
  }

  // Перемалювати список на сторінці
  render() {
    this.listEl.innerHTML = '';

    this.tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.className = 'list-group-item list-group-item-action';
      li.setAttribute('role', 'button');
      li.textContent = task.title;

      if (task.status === 'done') {
        li.classList.add('text-decoration-line-through', 'text-muted');
      }

      li.addEventListener('click', () => this.completeTask(index));
      this.listEl.appendChild(li);
    });
  }
}

// Запуск застосунку
const app = new ToDoApp(taskList);
