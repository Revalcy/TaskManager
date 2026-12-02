//Define the Spring Boot API URL
const API_URL = "http://localhost:8080/tasks";

//Write a function to fetch tasks from the backend
async function getTasks(){
    console.log("Fetching tasks from Spring Boot...");

    try {
        const response = await fetch(API_URL);
        const tasks = await response.json();
        console.log("Tasks received:", tasks);

        const taskList = document.getElementById("task-list");
        taskList.innerHTML = "";

        if(tasks.length === 0){
            taskList.innerHTML = "<li><em>No tasks found in the database.</em></li>";
            return;
        }

        tasks.forEach(task => {
            const li = document.createElement("li");

            const status = task.completed ? "✅ Completed" : "⏳ Pending";

            const safeTitle = task.title.replace(/'/g, "\\\\'"); 
            const safeDesc = (task.description || "").replace(/'/g, "\\\\'");

            li.innerHTML = `
                <input type="checkbox" ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${task.id}, '${safeTitle}', '${safeDesc}', this.checked)" />
                <strong>${task.title}</strong> - ${task.description || "No description"} [${status}]
                <button onclick="deleteTask(${task.id})">Delete</button>
            `;

            taskList.appendChild(li);
        })

    } catch (error){
        console.log("Failed to load tasks:", error);
    }
}

//Connect the button click to the function
const loadButton = document.getElementById("load-btn");
loadButton.addEventListener("click", getTasks);


//creatting new Task
async function createTask(event){
    event.preventDefault();

    const titleInput = document.getElementById("title-input");
    const descriptionInput = document.getElementById("description-input");

    const newTask = {
        title: titleInput.value,
        description: descriptionInput.value
    };

    try{
        const response = await fetch(API_URL, {
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(newTask)
        });

        if(response.ok){
            console.log("Task created successfully!");
            titleInput.value = "";
            descriptionInput.value = "";
            getTasks();
        } else {
            console.log("Failed to create task");
        }
    } catch (error){
        console.log("Error creating task: ", error);
    }
}

const taskForm = document.getElementById("task-form");
taskForm.addEventListener("submit", createTask);


//Deleting new Task
async function deleteTask(id){
    console.log("Deleting task ID:", id);

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method : "DELETE"
        });

        if(response.ok || response.status === 204){
            console.log("Task deleted successfully!");
            getTasks();
        } else {
            console.log("Failed to delete task");
        }
    } catch (error){
        console.log("Error deleting task: ", error);
    }
}

//Completion Status
async function toggleTask(id, title, description, completed){
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method : "PUT",
            headers : {"Content-Type" : "application/json"},
            body : JSON.stringify({title, description, completed})
        });

        if(response.ok){
            getTasks();
        }

    } catch (error){
        console.log("Error updating task: ", error);
    }
}