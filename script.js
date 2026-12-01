"use strict";

const closeModalMobileMenue = document.querySelector(".close-modal");
const sideBare = document.querySelector(".side-bare");
const bergerMenu = document.querySelector(".berger-menu");
const addBtn = document.querySelectorAll(".add-btn");
const addTaskBody = document.querySelector("#add-task-body");
const todoBody = document.querySelector(".todo-body");
const closeModal = document.querySelectorAll(".close-modal");
const addTaskBtn = document.querySelector("#add");
const tasksBody = document.querySelector(".tasks-body");
const taskNameInput = document.querySelector("#task-name-input");
const totalBoxCount = document.querySelector(".total");
const completedBoxCount = document.querySelector(".completed");
const addModalScreen = document.querySelector(".add-modal");
const deleteModalScreen = document.querySelector(".delete-modal");
const editModalScreen = document.querySelector(".edit-modal");
const deleteBtn = document.querySelector("#delete-btn");
const editInput = document.querySelector("#edit-input");
const editBtn = document.querySelector(".edit");
const categorieModal = document.querySelector(".categorie-modal");
const categoriBtn = document.querySelector(".categori-btn");
const xMark = document.querySelectorAll(".x-mark");
const categoriItem = document.querySelectorAll(".item")
let selectedTaskId = null;

// 1. Get saved tasks from LocalStorage
let todoList = JSON.parse(localStorage.getItem("task")) || [];

//2. Mobile Menu
closeModalMobileMenue.addEventListener("click", () => {
  sideBare.classList.add("hidden");
});

bergerMenu.addEventListener("click", () => {
  sideBare.classList.remove("hidden");
});

// 3. Add Tasks Button
const addtasks = () => {
  addModalScreen.classList.remove("hidden");
};

// Close Modal
const closeModalScreen = () => {
  addModalScreen.classList.add("hidden");
  deleteModalScreen.classList.add("hidden");
  editModalScreen.classList.add("hidden");
};

// 4. Render Tasks
const renderTasks = () => {
  tasksBody.innerHTML = "";
  totalBoxCount.textContent = todoList.length;
  const completedTasks = todoList.filter((task) => {
    return task.isComplete === true;
  });
  completedBoxCount.textContent = completedTasks.length;

  todoList.forEach((task) => {
    tasksBody.insertAdjacentHTML(
      "beforeend",
      `<article
            class="border border-zinc-400 text-zinc-700 mt-3 flex items-center justify-between rounded-xl gap-3 w-full p-3 shadow"
          >
            <div class="flex items-center gap-2 min-w-0">
              <input type="checkbox" class="shrink-0" ${task.isComplete ? "checked" : ""}/>

              <span class="text-box font-bold break-words min-w-0 ${task.isComplete ? "line-through" : ""}">
                ${task.name}
              </span>
            </div>

            <div class="flex gap-x-3">
              <svg class="delete-btn h-5 w-5 shrink-0 cursor-pointer" data-id="${task.id}">
                <use href="#trash"></use>
              </svg>
              <svg class="edit-btn h-5 w-5 shrink-0 cursor-pointer" data-id="${task.id}">
                <use href="#pencil"></use>
              </svg>
            </div>
            
          </article>`,
    );
  });

  if (todoList.length === 0) {
    addTaskBody.classList.remove("hidden");
  } else {
    addTaskBody.classList.add("hidden");
  }
};

// 5. Create New Task
const creatNewTask = () => {
  const taskName = taskNameInput.value.trim();
  if (!taskName) {
    return;
  }

  const newTask = {
    id: Date.now(),
    name: taskName,
    isComplete: false,
  };

  todoList.push(newTask);
  localStorage.setItem("task", JSON.stringify(todoList));
  renderTasks();
  taskNameInput.value = "";
  addModalScreen.classList.add("hidden");
};

// 6. Initial render
renderTasks();

tasksBody.addEventListener("click", (event) => {
  const deleteBtnIcon = event.target.closest(".delete-btn");
  const editBtnIcon = event.target.closest(".edit-btn");

  // Check box
  if (event.target.matches('input[type="checkbox"]')) {
    const checkBox = event.target;
    const textBox = checkBox.nextElementSibling;

    const taskElement = checkBox.closest("article");
    const taskId = +taskElement.querySelector(".delete-btn").dataset.id;
    const selectedTask = todoList.find((task) => {
      return task.id === taskId;
    });
    selectedTask.isComplete = checkBox.checked;

    localStorage.setItem("task", JSON.stringify(todoList));
    renderTasks();

    textBox.classList.toggle("line-through", selectedTask.isComplete);
  }

  if (deleteBtnIcon) {
    deleteModalScreen.classList.remove("hidden");
    selectedTaskId = Number(deleteBtnIcon.dataset.id);
  }

  if (editBtnIcon) {
    editModalScreen.classList.remove("hidden");
    selectedTaskId = Number(editBtnIcon.dataset.id);
    todoList.forEach((task) => {
      if (task.id === selectedTaskId) {
        editInput.value = task.name;
      }
    });
  }
});

// Delete task
deleteBtn.addEventListener("click", () => {
  if (selectedTaskId === null) {
    return;
  } else {
    todoList = todoList.filter((task) => {
      return task.id !== selectedTaskId;
    });
    localStorage.setItem("task", JSON.stringify(todoList));
    renderTasks();
    selectedTaskId = null;
    deleteModalScreen.classList.add("hidden");
  }
});

// Edit task
editBtn.addEventListener("click", () => {
  if (selectedTaskId === null) {
    return;
  } else {
    const editTaskName = editInput.value.trim();
    if (!editTaskName) return;

    const selectedTask = todoList.find((task) => {
      return task.id === selectedTaskId;
    });

    if (!selectedTask) return;
    selectedTask.name = editTaskName;
    localStorage.setItem("task", JSON.stringify(todoList));
    renderTasks();
    selectedTaskId = null;
    editInput.value = "";
    editModalScreen.classList.add("hidden");
  }
});
// Categori
const showCategoriModal = () => {
  categorieModal.classList.remove("hidden");
};

// Close modal whith x-mark
xMark.forEach((closeBtn) => {
  closeBtn.addEventListener("click", () => {
    addModalScreen.classList.add("hidden")
    deleteModalScreen.classList.add("hidden")
    editModalScreen.classList.add("hidden")
    categorieModal.classList.add("hidden")
  });
});

categoriItem.forEach((item)=>{
  item.addEventListener("click",()=>{
    categorieModal.classList.add("hidden")
  })
})
//Functions
addBtn.forEach((btn) => {
  btn.addEventListener("click", addtasks);
});
closeModal.forEach((closeBtn) => {
  closeBtn.addEventListener("click", closeModalScreen);
});
addTaskBtn.addEventListener("click", creatNewTask);
categoriBtn.addEventListener("click", showCategoriModal);
