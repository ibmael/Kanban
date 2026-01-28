var addBtn = document.getElementById("add-task-btn");
var modal = document.getElementById("modal-overlay");
var closeBtn = document.getElementById("close-modal-btn");
var cancelBtn = document.getElementById("cancel-btn");
var form = document.getElementById("task-form");
var titleInput = document.getElementById("task-title");
var descInput = document.getElementById("task-description");
var priorityInput = document.getElementById("task-priority");
var dateInput = document.getElementById("task-due-date");
addBtn.onclick = function () { return modal.classList.remove("hidden"); };
closeBtn.onclick = closemodal;
cancelBtn.onclick = closemodal;
function closemodal() {
    modal.classList.add("hidden");
    form.reset();
}
var tasks = {
    todo: [],
    "in-progress": [],
    completed: [],
};
var nextTaskId = 1;
function addTask() {
    var task = {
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
form.addEventListener("submit", function (e) {
    e.preventDefault();
    addTask();
});
function moveTask(from, to, id) {
    var index = tasks[from].findIndex(function (task) { return task.id === id; });
    if (index === -1)
        return;
    var task = tasks[from].splice(index, 1)[0];
    tasks[to].push(task);
    saveTasks();
    render();
}
function render() {
    ["todo", "in-progress", "completed"].forEach(function (col) {
        var container = document.getElementById("tasks-".concat(col));
        container.innerHTML = "";
        var countEL = document.querySelector("[data-count='".concat(col, "'] p"));
        if (countEL)
            countEL.textContent = "".concat(tasks[col].length, " Tasks");
        tasks[col].forEach(function (task) {
            container.innerHTML += "\n     <div\n                class=\"group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 ring-2 ring-red-100 border-red-200\"\n                \n                data-task-id=\"task-".concat(task.id, "\"\n              >\n                <!-- Top Bar -->\n                <div class=\"flex items-center justify-between mb-3\">\n                  <div class=\"flex items-center gap-2\">\n                    <span class=\"w-2 h-2 rounded-full bg-slate-300\"></span>\n                    <span\n                      class=\"text-[10px] font-medium text-slate-400 uppercase tracking-wider\"\n                      >").concat(task.id, "</span\n                    >\n                  </div>\n                  <div\n                    class=\"flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity\"\n                  >\n                    <button\n                    onclick=\"editTask('").concat(col, "',").concat(task.id, ")\"\n                      class=\"edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors\"\n                      data-task-id=\"task-1768976206449-fupvo25\"\n                      title=\"Edit task\"\n                    >\n                      <i\n                        class=\"fa-solid fa-pen text-xs pointer-events-none\"\n                      ></i>\n                    </button>\n                    <button\n                    onclick=\"deleteTask('").concat(col, "',").concat(task.id, ")\"\n                      class=\"delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors\"\n                      data-task-id=\"task-1768976206449-fupvo25\"\n                      title=\"Delete task\"\n                    >\n                      <i\n                        class=\"fa-solid fa-trash-can text-xs pointer-events-none\"\n                      ></i>\n                    </button>\n                  </div>\n                </div>\n\n                <!-- Title -->\n                <h3 class=\"font-semibold text-slate-800 mb-2 leading-snug\">\n                  ").concat(task.title, "\n                </h3>\n\n                <!-- Description -->\n\n                <p\n                  class=\"text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2\"\n                >\n                  ").concat(task.description, "\n                </p>\n\n                <!-- Tags Row -->\n                <div class=\"flex flex-wrap items-center gap-2 mb-4\">\n                  <!-- Priority Badge -->\n                  <span\n                    class=\"bg-blue-50 text-blue-600 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide\"\n                  >\n                    <span class=\"w-1.5 h-1.5 rounded-full bg-blue-500\"></span>\n                    ").concat(task.priority, "\n                  </span>\n\n                  <span\n                    class=\"bg-red-100 text-red-600 text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1\"\n                  >\n                    <i class=\"fa-solid fa-triangle-exclamation\"></i>\n                    Overdue\n                  </span>\n                </div>\n\n                <!-- Meta Info -->\n                <div\n                  class=\"flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100\"\n                >\n                  <div class=\"flex items-center gap-1.5 text-red-500\">\n                    <i class=\"fa-regular fa-calendar\"></i>\n                    <span>Jan 21</span>\n                  </div>\n\n                  <div\n                    class=\"flex items-center gap-1.5\"\n                    title=\"Created 1/21/2026, 8:16:46 AM\"\n                  >\n                    <i class=\"fa-regular fa-clock\"></i>\n                    <span>1m ago</span>\n                  </div>\n                </div>\n\n                <!-- Action Buttons -->\n          <!-- Action Buttons -->\n<div class=\"flex flex-wrap gap-2\">\n  ").concat(col === "todo"
                ? "\n    <button\n      onclick=\"moveTask('todo','in-progress', ".concat(task.id, ")\"\n      class=\"status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-yellow-100 text-yellow-700 hover:bg-yellow-200\"\n      data-task-id=\"task-").concat(task.id, "\"\n      data-status=\"in-progress\"\n    >\n      <i class=\"fa-solid fa-play pointer-events-none\"></i>\n      <span class=\"pointer-events-none\">Start</span>\n    </button>\n  ")
                : col === "in-progress"
                    ? "\n    <button\n      onclick=\"moveTask('in-progress','completed', ".concat(task.id, ")\"\n      class=\"status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200\"\n      data-task-id=\"task-").concat(task.id, "\"\n      data-status=\"completed\"\n    >\n      <i class=\"fa-solid fa-check pointer-events-none\"></i>\n      <span class=\"pointer-events-none\">Complete</span>\n    </button>\n  ")
                    : "", "\n</div>\n\n    ");
        });
    });
}
function deleteTask(column, id) {
    var index = tasks[column].findIndex(function (task) { return task.id === id; });
    if (index === -1)
        return;
    tasks[column].splice(index, 1);
    saveTasks();
    render();
}
function editTask(column, id) {
    var task = tasks[column].find(function (t) { return t.id === id; });
    if (!task)
        return;
    var card = document.querySelector("[data-task-id=\"task-".concat(task.id, "\"]"));
    if (!card)
        return;
    titleInput.value = task.title;
    descInput.value = task.description;
    priorityInput.value = task.priority;
    dateInput.value = task.date;
    modal.classList.remove("hidden");
    var handleSubmit = function (e) {
        e.preventDefault();
        task.title = titleInput.value;
        task.description = descInput.value;
        task.priority = priorityInput.value;
        task.date = dateInput.value;
        saveTasks();
        var titleEl = card.querySelector("h3");
        if (titleEl)
            titleEl.textContent = task.title;
        var descEl = card.querySelector("p");
        if (descEl)
            descEl.textContent = task.description;
        var priorityEl = card.querySelector(".bg-blue-50");
        if (priorityEl) {
            priorityEl.innerHTML = "<span class=\"w-1.5 h-1.5 rounded-full bg-blue-500\"></span>".concat(task.priority);
        }
        closemodal();
        form.removeEventListener("submit", handleSubmit);
    };
    form.addEventListener("submit", handleSubmit);
}
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
