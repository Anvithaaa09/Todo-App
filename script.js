const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

addBtn.addEventListener("click", () => {

    const task = taskInput.value.trim();

    if(task === "") return;

    tasks.push({
        text: task,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
});

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <div class="task-left">
                <div class="circle ${task.completed ? 'checked' : ''}"></div>
                <span>${task.text}</span>
            </div>

            <button class="delete-btn">Delete</button>
        `;

        if(task.completed){
            li.classList.add("completed");
        }

        const circle = li.querySelector(".circle");
        const deleteBtn = li.querySelector(".delete-btn");

        circle.addEventListener("click", () => {

            tasks[index].completed =
            !tasks[index].completed;

            saveTasks();
            displayTasks();
        });

        deleteBtn.addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();
        });

        taskList.appendChild(li);
    });
}

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}