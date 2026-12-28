
"use strict";

// ==========================================
// 1. DOM Elements
// ==========================================

const $ = document;
const appBaseUrl = new URL("./", document.currentScript.src);

const closeModalMobileMenu = $.querySelector(".close-modal");
const sidebar = $.querySelector(".side-bare");
const burgerMenu = $.querySelector(".berger-menu");

const addBtn = $.querySelectorAll(".add-btn");
const addTaskBody = $.querySelector("#add-task-body");
const todoBody = $.querySelector(".todo-body");
const closeModal = $.querySelectorAll(".close-modal");

const addTaskBtn = $.querySelector("#add");
const tasksBody = $.querySelector(".tasks-body");
const taskNameInput = $.querySelector("#task-name-input");

const totalBoxCount = $.querySelector(".total");
const completedBoxCount = $.querySelector(".completed");
const inProgress = $.querySelector(".inprogress");

const addModalScreen = $.querySelector(".add-modal");
const deleteModalScreen = $.querySelector(".delete-modal");
const editModalScreen = $.querySelector(".edit-modal");

const deleteBtn = $.querySelector("#delete-btn");
const editInput = $.querySelector("#edit-input");
const editBtn = $.querySelector(".edit");

const categoryModal = $.querySelector(".categorie-modal");
const categoryBtn = $.querySelector(".categori-btn");

const xMark = $.querySelectorAll(".x-mark");
const categoryItems = $.querySelectorAll(".item");

const logoutBtns = $.querySelectorAll(".logout-btn");
const loginForm = $.querySelector("#login-form");

const emailInput = $.querySelector("#email");
const passwordInput = $.querySelector("#password");

const loginMessage = $.querySelector("#login-message");

const profileEditModal = $.querySelector(".profile-edit-modal");
const editProfileBtn = $.querySelector("#edit-profile");
const saveProfileBtn = $.querySelector(".save-profile-btn");

const usernameInputProfile = $.querySelector("#username-input");
const emailInputProfile = $.querySelector("#email-input");
const locationInputProfile = $.querySelector("#location-input");

const userNameProfile = $.querySelectorAll(".user-name");
const userEmailProfile = $.querySelectorAll(".user-email");
const userLocationProfile = $.querySelectorAll(".location");

let selectedTaskId = null;


// ==========================================
// User
// ==========================================

const user = {
  name: "Elaheh Bafandeh",
  email: "elahehbafandeh18@gmail.com",
  password: 123456,
  location: "Tehran-Tehran",
};
// ==========================================
// Load Saved User Information
// ==========================================

try {
  const savedProfile = JSON.parse(localStorage.getItem("profile"));

  if (savedProfile && typeof savedProfile === "object") {
    if (typeof savedProfile.name === "string") {
      user.name = savedProfile.name;
    }

    if (typeof savedProfile.email === "string") {
      user.email = savedProfile.email;
    }

    if (typeof savedProfile.location === "string") {
      user.location = savedProfile.location;
    }
  }
} catch (error) {
  console.error("Could not load profile:", error);
}

// ==========================================
// Save User Information
// ==========================================

const renderProfile = () => {
  userNameProfile.forEach((element) => {
    element.textContent = user.name;
  });

  userEmailProfile.forEach((element) => {
    element.textContent = user.email;
  });

  userLocationProfile.forEach((element) => {
    element.textContent = user.location;
  });
};

renderProfile();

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
  profileEditModal?.classList.add("hidden");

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

// ==========================================
// 17. LogOut & Login Buttons
// ==========================================

logoutBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    sessionStorage.removeItem("isLoggedIn");

    const loginUrl = new URL(
      "Login-Sign%20in/login.html",
      appBaseUrl
    );

    window.location.href = loginUrl.href;
  });
});

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (
      emailInput.value.trim() === user.email &&
      passwordInput.value === String(user.password)
    ) {
      sessionStorage.setItem("isLoggedIn", "true");

      window.location.replace("../index.html");
    } else {
      loginMessage.textContent = "Email or Password is incorrect";
    }
  });
}


// ==========================================
// 18. Edit Profile
// ==========================================

// Open Profile Modal
if (editProfileBtn && profileEditModal) {
  editProfileBtn.addEventListener("click", () => {
    usernameInputProfile.value = user.name;
    emailInputProfile.value = user.email;
    locationInputProfile.value = user.location;

    profileEditModal.classList.remove("hidden");
  });
}
// Save Profile Changes
if (saveProfileBtn) {
  saveProfileBtn.addEventListener("click", () => {

    const newName = usernameInputProfile.value.trim();
    const newEmail = emailInputProfile.value.trim();
    const newLocation = locationInputProfile.value.trim();

    if (!newName || !newEmail || !newLocation) {
      alert("Please fill in all fields");
      return;
    }

    if (!emailInputProfile.checkValidity()) {
      alert("Please enter a valid email address");
      return;
    }

    // Update user information
    user.name = newName;
    user.email = newEmail;
    user.location = newLocation;

    // Save in LocalStorage
    localStorage.setItem(
      "profile",
      JSON.stringify({
        name: user.name,
        email: user.email,
        location: user.location,
      })
    );

    // Update Profile UI
    userNameProfile.forEach((element) => {
      element.textContent = user.name;
    });

    userEmailProfile.forEach((element) => {
      element.textContent = user.email;
    });

    userLocationProfile.forEach((element) => {
      element.textContent = user.location;
    });

    // Close Modal
    profileEditModal.classList.add("hidden");
  });
}