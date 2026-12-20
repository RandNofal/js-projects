const input = document.getElementById("task");
const list = document.getElementById("list");
const button = document.getElementById("add");
const tasks = [];
function saveTasks() {
    const stringTasks = JSON.stringify(tasks);
    localStorage.setItem("arrayOfTasks", stringTasks);
}
function renderTask(task) {
    const item = document.createElement("li");
    const content = document.createElement("span");
    function ToggleTasks() {
        content.classList.toggle("done");
        task.done = !task.done;
        saveTasks();
    }
    content.textContent = task.text;
    if (task.done === true) {
        content.classList.add("done");
    }
    item.addEventListener("click", ToggleTasks);
    item.setAttribute("tabindex", "0");
    item.addEventListener("keydown", function (event) {
        if (event.target.tagName === "LI" && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            ToggleTasks();
        }
    });
    item.appendChild(content);
    const deleteItem = document.createElement("button");
    deleteItem.classList.add("delete");
    deleteItem.setAttribute("aria-label", "delete " + task.text);
    deleteItem.textContent = "X";
    deleteItem.addEventListener("click", function (event) {
        event.stopPropagation();
        const index = tasks.indexOf(task);
        item.remove();
        tasks.splice(index, 1);
        saveTasks();
    });
    item.appendChild(deleteItem);
    list.appendChild(item);
}
function addTask() {
    const trimmedValue = input.value.trim();
    if (trimmedValue === "") {
        input.value = "";
        return;
    }
    const newTask = { text: trimmedValue, done: false };
    tasks.push(newTask);
    saveTasks();
    renderTask(newTask);
    input.value = "";
}
button.addEventListener("click", addTask);
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});
const savedTasks = localStorage.getItem("arrayOfTasks");
if (savedTasks !== null) {
    const parsedTasks = JSON.parse(savedTasks);
    tasks.push(...parsedTasks);
}
for (let i = 0; i < tasks.length; i++) {
    renderTask(tasks[i]);
}