function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="completeTask(this)">
            ${taskText}
        </span>
        <button onclick="deleteTask(this)" style="float:right;">❌</button>
    `;

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}

function deleteTask(button) {
    button.parentElement.remove();
}

function completeTask(task) {
    task.style.textDecoration = "line-through";
    task.style.color = "gray";
}