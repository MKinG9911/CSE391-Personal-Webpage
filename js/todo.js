var tasks = [];
var storageName = "mahtabTodoTasks";

/* Load saved tasks from local storage */
function loadTasks() {
    var savedTasks = localStorage.getItem(storageName);

    if (savedTasks !== null) {
        try {
            tasks = JSON.parse(savedTasks);
        } catch (error) {
            tasks = [];
        }
    }

    displayTasks();
}


function saveTasks() {
    localStorage.setItem(storageName, JSON.stringify(tasks));
}


function addTask(event) {
    event.preventDefault();

    var taskInput = document.getElementById("task-input");
    var message = document.getElementById("todo-message");
    var taskText = taskInput.value.trim();

    if (taskText === "") {
        message.innerHTML = "Please enter a task.";
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
    message.innerHTML = "";
}


function changeTaskStatus() {
    var taskIndex = this.taskIndex;

    tasks[taskIndex].completed = this.checked;

    saveTasks();
    displayTasks();
}


function deleteTask() {
    var taskIndex = this.taskIndex;

    tasks.splice(taskIndex, 1);

    saveTasks();
    displayTasks();
}


function displayTasks() {
    var taskList = document.getElementById("todo-list");

    while (taskList.firstChild) {
        taskList.removeChild(taskList.firstChild);
    }

    for (var i = 0; i < tasks.length; i++) {
        var listItem = document.createElement("li");
        var checkbox = document.createElement("input");
        var taskText = document.createElement("span");
        var deleteButton = document.createElement("button");

        checkbox.type = "checkbox";
        checkbox.checked = tasks[i].completed;
        checkbox.taskIndex = i;

        checkbox.addEventListener(
            "change",
            changeTaskStatus
        );

        taskText.className = "todo-text";
        taskText.appendChild(
            document.createTextNode(tasks[i].text)
        );

        if (tasks[i].completed) {
            taskText.className =
                "todo-text completed-task";
        }

        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.appendChild(
            document.createTextNode("Delete")
        );

        deleteButton.taskIndex = i;

        deleteButton.addEventListener(
            "click",
            deleteTask
        );

        listItem.appendChild(checkbox);
        listItem.appendChild(taskText);
        listItem.appendChild(deleteButton);

        taskList.appendChild(listItem);
    }
}

/* Start the to-do application */
document.addEventListener("DOMContentLoaded", function () {
    var todoForm = document.getElementById("todo-form");

    todoForm.addEventListener("submit", addTask);

    loadTasks();
});