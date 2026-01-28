const addBtn = document.getElementById("add-task-btn") as HTMLButtonElement;
const modal = document.getElementById("modal-overlay") as HTMLElement;
const closeBtn = document.getElementById(
  "close-modal-btn",
) as HTMLButtonElement;
const cancelBtn = document.getElementById("cancel-btn") as HTMLButtonElement;
const form = document.getElementById("task-form") as HTMLFormElement;

const titleInput = document.getElementById("task-title") as HTMLInputElement;
const descInput = document.getElementById(
  "task-description",
) as HTMLTextAreaElement;

const priorityInput = document.getElementById(
  "task-priority",
) as HTMLSelectElement;
const dateInput = document.getElementById("task-due-date") as HTMLInputElement;

addBtn.onclick = () => modal.classList.remove("hidden");

closeBtn.onclick = closemodal;
cancelBtn.onclick = closemodal;

function closemodal() {
  modal.classList.add("hidden");
  form.reset();
}

type column = "todo" | "in-progress" | "completed";

interface Task {
  id: number;
  title: string;
  description: string;
  priority: string;
  date: string;
}

interface Tasks {
  todo: Task[];
  "in-progress": Task[];
  completed: Task[];
}

let tasks: Tasks = {
  todo: [],
  "in-progress": [],
  completed: [],
};

let nextTaskId = 1;

function addTask() {
  const task: Task = {
    id: nextTaskId++,
    title: titleInput.value,
    description: descInput.value,
    priority: priorityInput.value,
    date: dateInput.value,
  };
  tasks.todo.push(task);
  saveTasks();
  render();
  closemodal();
}

// Add Task Form Submission
form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask();
});

function moveTask(from: column, to: column, id: number): void {
  const index = tasks[from].findIndex((task) => task.id === id);
  if (index === -1) return;

  const [task] = tasks[from].splice(index, 1);
  tasks[to].push(task!);

  saveTasks();
  render();
}

function render(): void {
  ["todo", "in-progress", "completed"].forEach((col) => {
    const container = document.getElementById(`tasks-${col}`) as HTMLDivElement;
    container.innerHTML = "";
    const countEL = document.querySelector(`[data-count='${col}'] p`);
    if (countEL) countEL.textContent = `${tasks[col as column].length} Tasks`;
    tasks[col as column].forEach((task) => {
      container.innerHTML += `
     <div
                class="group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 ring-2 ring-red-100 border-red-200"
                
                data-task-id="task-${task.id}"
              >
                <!-- Top Bar -->
                <div class="flex items-center justify-between mb-3">
                  <div class="flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                    <span
                      class="text-[10px] font-medium text-slate-400 uppercase tracking-wider"
                      >${task.id}</span
                    >
                  </div>
                  <div
                    class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <button
                    onclick="editTask('${col}',${task.id})"
                      class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                      data-task-id="task-1768976206449-fupvo25"
                      title="Edit task"
                    >
                      <i
                        class="fa-solid fa-pen text-xs pointer-events-none"
                      ></i>
                    </button>
                    <button
                    onclick="deleteTask('${col}',${task.id})"
                      class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                      data-task-id="task-1768976206449-fupvo25"
                      title="Delete task"
                    >
                      <i
                        class="fa-solid fa-trash-can text-xs pointer-events-none"
                      ></i>
                    </button>
                  </div>
                </div>

                <!-- Title -->
                <h3 class="font-semibold text-slate-800 mb-2 leading-snug">
                  ${task.title}
                </h3>

                <!-- Description -->

                <p
                  class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2"
                >
                  ${task.description}
                </p>

                <!-- Tags Row -->
                <div class="flex flex-wrap items-center gap-2 mb-4">
                  <!-- Priority Badge -->
                  <span
                    class="bg-blue-50 text-blue-600 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide"
                  >
                    <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    ${task.priority}
                  </span>

                  <span
                    class="bg-red-100 text-red-600 text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1"
                  >
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    Overdue
                  </span>
                </div>

                <!-- Meta Info -->
                <div
                  class="flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100"
                >
                  <div class="flex items-center gap-1.5 text-red-500">
                    <i class="fa-regular fa-calendar"></i>
                    <span>Jan 21</span>
                  </div>

                  <div
                    class="flex items-center gap-1.5"
                    title="Created 1/21/2026, 8:16:46 AM"
                  >
                    <i class="fa-regular fa-clock"></i>
                    <span>1m ago</span>
                  </div>
                </div>

                <!-- Action Buttons -->
          <!-- Action Buttons -->
<div class="flex flex-wrap gap-2">
  ${
    col === "todo"
      ? `
    <button
      onclick="moveTask('todo','in-progress', ${task.id})"
      class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
      data-task-id="task-${task.id}"
      data-status="in-progress"
    >
      <i class="fa-solid fa-play pointer-events-none"></i>
      <span class="pointer-events-none">Start</span>
    </button>
  `
      : col === "in-progress"
        ? `
    <button
      onclick="moveTask('in-progress','completed', ${task.id})"
      class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
      data-task-id="task-${task.id}"
      data-status="completed"
    >
      <i class="fa-solid fa-check pointer-events-none"></i>
      <span class="pointer-events-none">Complete</span>
    </button>
  `
        : ""
  }
</div>

    `;
    });
  });
}

function deleteTask(column: column, id: number): void {
  const index = tasks[column].findIndex((task) => task.id === id);
  if (index === -1) return;

  tasks[column].splice(index, 1);
  saveTasks();
  render();
}

function editTask(column: column, id: number): void {
  const task = tasks[column].find((t) => t.id === id);
  if (!task) return;

  const card = document.querySelector(
    `[data-task-id="task-${task.id}"]`,
  ) as HTMLDivElement;
  if (!card) return;

  titleInput.value = task.title;
  descInput.value = task.description;
  priorityInput.value = task.priority;
  dateInput.value = task.date;

  modal.classList.remove("hidden");

  const handleSubmit = (e: Event) => {
    e.preventDefault();

    task.title = titleInput.value;
    task.description = descInput.value;
    task.priority = priorityInput.value;
    task.date = dateInput.value;

    saveTasks();

    const titleEl = card.querySelector("h3");
    if (titleEl) titleEl.textContent = task.title;

    const descEl = card.querySelector("p");
    if (descEl) descEl.textContent = task.description;

    const priorityEl = card.querySelector(".bg-blue-50");
    if (priorityEl) {
      priorityEl.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>${task.priority}`;
    }

    closemodal();
    form.removeEventListener("submit", handleSubmit);
  };

  form.addEventListener("submit", handleSubmit);
}

function saveTasks(): void {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
