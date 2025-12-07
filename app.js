//Task
class Task {
  constructor(id, description = "", isCompleted = false) {
    this.id = id;
    this.description = description;
    this.isCompleted = isCompleted;
  }
}
// Manager
class TaskManager {
  constructor() {
    this.tasks = this.readFromLocalStorage();
  }
  // Add Task
  createTask(description) {
    const id = "t_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const newTask = new Task(id, description);
    this.tasks.push(newTask);
    this.saveTOLocalStorage();
  }
  // Delete Task
  deleteTask(id) {
    this.tasks = this.tasks.filter((eTask) => eTask.id != id);
    this.saveTOLocalStorage();
  }

  // Upadte Task
  toggleStatus(id) {
    const task = this.tasks.find((eTask) => eTask.id === id);
    if (task) {
      task.isCompleted = !task.isCompleted;
      this.saveTOLocalStorage();
    }
  }

  // Edit the task
  editTask(id, newDescription) {
    const task = this.tasks.find((eTask) => eTask.id === id);
    if (task && newDescription?.length > 3) {
      task.description = newDescription;
      this.saveTOLocalStorage();
    }
  }
  // Storage to Local Storage
  saveTOLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  // Read From Local Storage
  readFromLocalStorage() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  }

  // Filter Task Based On All || Completed || Pending
  filterTask(status) {
    if (status === "pending") {
      return this.tasks.filter((eTask) => eTask.isCompleted === false);
    }
    if (status === "completed") {
      return this.tasks.filter((eTask) => eTask.isCompleted === true);
    }
    // "all" shows all tasks
    return this.tasks;
  }
}

// UI Handler
class UiHandler {
  constructor(taskManager) {
    this.taskManager = taskManager;
    this.taskInput = document.getElementById("task-input");
    this.filterBtn = document.querySelectorAll(".filter-btn");
    this.taskList = document.getElementById("task-list");
    this.filteron = "all";
    this.addBaseEventListener();
    this.renderTask(); // Render tasks on initial load
  }
  addBaseEventListener() {
    // Add the taks on add btn click
    document.getElementById("add-btn").addEventListener("click", () => {
      this.addTask();
    });

    // Add task on enter keypress
    this.taskInput.addEventListener("keypress", (e) => {
      if (e.key == "Enter") {
        this.addTask();
      }
    });

    // add the event listener for filter buttons
    this.filterBtn.forEach(btn => {
        btn.addEventListener('click', ()=> {
            this.filteron = btn.dataset.filter;
            this.updateFilterBtn();
            this.renderTask();
        })
    })
  }

  updateFilterBtn(){
    this.filterBtn.forEach(btn => btn.classList.remove("active"));

    document.querySelector(`[data-filter="${this.filteron}"]`).classList.add('active');
  }

  addTask() {
    const taskDesc = this.taskInput.value.trim();
    if(!taskDesc || taskDesc.length < 3)
        return alert("Please enter a valid task !");
    
    this.taskManager.createTask(taskDesc);
    this.taskInput.value = "";

    // render task
    this.renderTask();
  }

  renderTask(){
    this.taskList.innerHTML = "";
    const tasks = this.taskManager.filterTask(this.filteron);

    tasks.forEach(eTask => {
        let li = document.createElement('li');
        li.className = `task-item ${eTask.isCompleted ? "completed" : ""}`;

        li.innerHTML = `
            <div class = "task-left">
                <input type="checkbox" ${eTask.isCompleted ? "checked" : ""} data-id="${eTask.id}" class="check">
                <span>${eTask.description}</span>
                </div>
                <div>
                <button class="btn edit" data-id="${eTask.id}">Edit</button>
                <button class="btn delete" data-id="${eTask.id}">Delete</button>
                </div>
                `

        this.taskList.appendChild(li);
    });
    this.dynamicEventListener();
  }

  dynamicEventListener(){
    document.querySelectorAll('.check').forEach(eCheckbox => {
        eCheckbox.addEventListener('change', (e) => {
            this.taskManager.toggleStatus(e.target.dataset.id);
            this.renderTask();
        });
    });

    document.querySelectorAll('.delete').forEach(eDeleteBtn => {
        eDeleteBtn.addEventListener('click', (e) => {
            this.taskManager.deleteTask(e.target.dataset.id);
            this.renderTask();
        });
    });

    document.querySelectorAll('.edit').forEach(eEditBtn => {
        eEditBtn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            let newDesc = prompt("Edit Task : ");

            if(newDesc){
                this.taskManager.editTask(id, newDesc);
                this.renderTask();
            }
        })
    })
  }
}
let myTaskManager = new TaskManager();
new UiHandler(myTaskManager);
