
"use strict";

// ==========================================
// 1. DOM Elements
// ==========================================

const closeModalMobileMenu = document.querySelector(".close-modal");
const sidebar = document.querySelector(".side-bare");
const burgerMenu = document.querySelector(".berger-menu");

const addBtn = document.querySelectorAll(".add-btn");
const addTaskBody = document.querySelector("#add-task-body");
const todoBody = document.querySelector(".todo-body");
const closeModal = document.querySelectorAll(".close-modal");

const addTaskBtn = document.querySelector("#add");
const tasksBody = document.querySelector(".tasks-body");
const taskNameInput = document.querySelector("#task-name-input");

const totalBoxCount = document.querySelector(".total");
const completedBoxCount = document.querySelector(".completed");
const inProgress = document.querySelector(".inprogress");

const addModalScreen = document.querySelector(".add-modal");
const deleteModalScreen = document.querySelector(".delete-modal");
const editModalScreen = document.querySelector(".edit-modal");

const deleteBtn = document.querySelector("#delete-btn");
const editInput = document.querySelector("#edit-input");
const editBtn = document.querySelector(".edit");

const categoryModal = document.querySelector(".categorie-modal");
const categoryBtn = document.querySelector(".categori-btn");

const xMark = document.querySelectorAll(".x-mark");
const categoryItems = document.querySelectorAll(".item");

let selectedTaskId = null;


// ==========================================
// 2. Get Tasks From LocalStorage
// ==========================================

let todoList = [];

try {
  const savedTasks = JSON.parse(localStorage.getItem("task"));

  if (Array.isArray(savedTasks)) {
    todoList = savedTasks;
  }
} catch (error) {
  console.error("Could not load tasks:", error);
}


// ==========================================
// 3. Mobile Menu
// ==========================================

if (closeModalMobileMenu && sidebar) {
  closeModalMobileMenu.addEventListener("click", () => {
    sidebar.classList.add("hidden");
  });
}

if (burgerMenu && sidebar) {
  burgerMenu.addEventListener("click", () => {
    sidebar.classList.remove("hidden");
  });
}


// ==========================================
// 4. Modal Functions
// ==========================================

const openAddModal = () => {
  addModalScreen?.classList.remove("hidden");
};

const closeModalScreen = () => {
  addModalScreen?.classList.add("hidden");
  deleteModalScreen?.classList.add("hidden");
  editModalScreen?.classList.add("hidden");

  selectedTaskId = null;
};

const showCategoryModal = () => {
  categoryModal?.classList.remove("hidden");
};


// ==========================================
// 5. Render Tasks
// ==========================================

const renderTasks = () => {

  if (!tasksBody) return;

  tasksBody.innerHTML = "";

  // Total Tasks
  if (totalBoxCount) {
    totalBoxCount.textContent = todoList.length;
  }

  // Completed Tasks
  const completedTasks = todoList.filter((task) => {
    return task.isComplete === true;
  });

  if (completedBoxCount) {
    completedBoxCount.textContent = completedTasks.length;
  }

  // In Progress Tasks
  if (inProgress) {
    inProgress.textContent = todoList.length - completedTasks.length;
  }

  // Render Task Items
  todoList.forEach((task) => {
  tasksBody.insertAdjacentHTML(
    "beforeend",
    `<article
      class="border border-zinc-400 text-zinc-700 mt-3 flex items-center justify-between rounded-xl gap-3 w-full p-3 shadow"
    >
      <div class="flex items-center gap-2 min-w-0">
        <input type="checkbox" class="shrink-0" ${
          task.isComplete ? "checked" : ""
        }/>

        <span class="text-box font-bold break-words min-w-0 ${
          task.isComplete ? "line-through" : ""
        }">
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
    </article>`
  );
});


  // Empty State
  if (addTaskBody) {
    if (todoList.length === 0) {
      addTaskBody.classList.remove("hidden");
    } else {
      addTaskBody.classList.add("hidden");
    }
  }
};


// ==========================================
// 6. Create New Task
// ==========================================

const createNewTask = () => {

  if (!taskNameInput) return;

  const taskName = taskNameInput.value.trim();

  if (!taskName) return;

  const newTask = {
    id: Date.now(),
    name: taskName,
    isComplete: false,
  };

  todoList.push(newTask);

  localStorage.setItem("task", JSON.stringify(todoList));

  renderTasks();

  taskNameInput.value = "";

  addModalScreen?.classList.add("hidden");
};


// ==========================================
// 7. Initial Render
// ==========================================

renderTasks();


// ==========================================
// 8. Task Event Delegation
// ==========================================

if (tasksBody) {

  tasksBody.addEventListener("click", (event) => {

    // Checkbox
    if (event.target.matches('input[type="checkbox"]')) {

      const checkBox = event.target;

      const taskElement = checkBox.closest("article");

      if (!taskElement) return;

      const deleteIcon = taskElement.querySelector(".delete-btn");

      if (!deleteIcon) return;

      const taskId = Number(deleteIcon.dataset.id);

      const selectedTask = todoList.find((task) => {
        return task.id === taskId;
      });

      if (!selectedTask) return;

      selectedTask.isComplete = checkBox.checked;

      localStorage.setItem("task", JSON.stringify(todoList));

      renderTasks();

      return;
    }


    // Delete Task
    const deleteBtnIcon = event.target.closest(".delete-btn");

    if (deleteBtnIcon) {

      if (!deleteModalScreen) return;

      selectedTaskId = Number(deleteBtnIcon.dataset.id);

      deleteModalScreen.classList.remove("hidden");

      return;
    }


    // Edit Task
    const editBtnIcon = event.target.closest(".edit-btn");

    if (editBtnIcon) {

      if (!editModalScreen || !editInput) return;

      selectedTaskId = Number(editBtnIcon.dataset.id);

      const selectedTask = todoList.find((task) => {
        return task.id === selectedTaskId;
      });

      if (!selectedTask) return;

      editInput.value = selectedTask.name;

      editModalScreen.classList.remove("hidden");
    }

  });

}


// ==========================================
// 9. Delete Task
// ==========================================

if (deleteBtn) {

  deleteBtn.addEventListener("click", () => {

    if (selectedTaskId === null) return;

    todoList = todoList.filter((task) => {
      return task.id !== selectedTaskId;
    });

    localStorage.setItem("task", JSON.stringify(todoList));

    renderTasks();

    closeModalScreen();

  });

}


// ==========================================
// 10. Edit Task
// ==========================================

if (editBtn && editInput) {

  editBtn.addEventListener("click", () => {

    if (selectedTaskId === null) return;

    const editTaskName = editInput.value.trim();

    if (!editTaskName) return;

    const selectedTask = todoList.find((task) => {
      return task.id === selectedTaskId;
    });

    if (!selectedTask) return;

    selectedTask.name = editTaskName;

    localStorage.setItem("task", JSON.stringify(todoList));

    renderTasks();

    editInput.value = "";

    closeModalScreen();

  });

}


// ==========================================
// 11. Close Modals With X
// ==========================================

xMark.forEach((closeBtn) => {

  closeBtn.addEventListener("click", () => {

    closeModalScreen();

    categoryModal?.classList.add("hidden");

  });

});


// ==========================================
// 12. Category Modal
// ==========================================

categoryItems.forEach((item) => {

  item.addEventListener("click", () => {

    categoryModal?.classList.add("hidden");

  });

});


// ==========================================
// 13. Add Buttons
// ==========================================

addBtn.forEach((btn) => {

  btn.addEventListener("click", openAddModal);

});


// ==========================================
// 14. Close Modal Buttons
// ==========================================

closeModal.forEach((closeBtn) => {

  closeBtn.addEventListener("click", closeModalScreen);

});


// ==========================================
// 15. Add Task Button
// ==========================================

if (addTaskBtn) {

  addTaskBtn.addEventListener("click", createNewTask);

}


// ==========================================
// 16. Category Button
// ==========================================

if (categoryBtn) {

  categoryBtn.addEventListener("click", showCategoryModal);

}
