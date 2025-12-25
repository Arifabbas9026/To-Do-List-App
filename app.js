// let a = 10;
// let b = 15;
// let sum = a + b;
// console.log(sum);

// let age = 19;
// if(age >= 18) {
// console.log("adult");
// } else {
//     console.log("not adult");
// }
// // 
// let num = 7;
// if (num % 2 === 0) {
//     console.log("even");
// } else {
//     console.log("odd");
// }

// let y = 15;
// let x = 25;
// if(x > y) {
//     console.log("x is big");
// } else {
//     console.log("y is small");
// }


// let c = 10;
// let d = 15;
// let e = 25;

// if ( c > d &&  c > e) {
//     console.log("c is largest");
// } else  if (d > c && d > e){
// console.log("d is largest");
// } else {
//     console.log("e is largest");
// }

// let name1 = "Arif";
// let name2 = "Arif";

// if (name1 === name2) {
//     console.log("equal");
// } else {
//     console.log("not equal");
// }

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