let task = [];

function addtask() {
    let taskinput = document.getElementById("taskinput");
    let tasktext = taskinput.value;

    if (tasktext == "") {
        alert("please enter a task");
        return;
    }

    task.push(tasktext);
    taskinput.value = "";
    showtask();
}

function showtask() {
    let list = document.getElementById("tasklist");
    list.innerHTML = "";

    for (let i = 0; i < task.length; i++) {
        list.innerHTML +=
            "<li>" +
            task[i] +
            " <button onclick='completetask(this)'>Complete</button>" +
            " <button onclick='deletetask(" + i + ")'>Delete</button>" +
            "</li>";
    }
}

function deletetask(index) {
    task.splice(index, 1);
    showtask();
}

function completetask(button) {

    button.parentElement.style.textDecoration = "line-through";
}
button:hover
