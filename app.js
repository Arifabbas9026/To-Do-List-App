let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click" , addTask);

function addTask() {
    if (taskInput.value.trim() === "") {
        alert("please enter a task ");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `
    ${taskInput.value}
    <span class="delete">X</span>
    `;

    li.addEventListener("click" , function () {
        li.classList.toggle("completed");
    });

    li.querySelector(".delete").addEventListener("click" , function (e) {
        e.stopPropagation();
        li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = "";

}
