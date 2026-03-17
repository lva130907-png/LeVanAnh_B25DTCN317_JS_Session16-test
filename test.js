const tasks = ["Quét nhà", "Giặt quần áo", "Nấu cơm"];

const taskInput = document.querySelector("#taskInput");
const addButton = document.querySelector("button");
const listContainer = document.querySelector("#taskList");

const renderTasks = () => {
    let listHtml = "";
    for (let i = 0; i < tasks.length; i++) {
        listHtml += "<li>" + tasks[i] + "</li>";
    }
    listContainer.innerHTML = listHtml;
};

renderTasks();

addButton.onclick = () => {
    const inputValue = taskInput.value;

    if (inputValue.trim() === "") {
        alert("Vui lòng nhập tên công việc!");
        return;
    }

    tasks.push(inputValue);
    
    renderTasks();

    taskInput.value = "";
};