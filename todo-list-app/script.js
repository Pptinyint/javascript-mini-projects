// Todo List App
// Tasks are saved in localStorage, so they stay after page refresh.
// A task is a small object: { id, text, done }

// Key used in localStorage
const STORAGE_KEY = "pptinyint-todos";

// Get the elements from the page
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const emptyMsg = document.getElementById("emptyMsg");
const countText = document.getElementById("countText");
const clearBtn = document.getElementById("clearBtn");
const filterBtns = document.querySelectorAll(".filter-btn");

// Our list of tasks. Load saved tasks first, or start with an empty list.
let todos = loadTodos();

// Which filter is active now: "all", "active" or "completed"
let filter = "all";

// Which task is being edited now (its id), or null when no task is edited
let editingId = null;

// Read tasks from localStorage
function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    // If saved data is broken, start fresh
  }
  return [];
}

// Save tasks to localStorage
function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    // Storage is not available (for example private mode), tasks still work for now
  }
}

// Show the task list on the screen
function showTodos() {
  // Clear the old list
  todoList.innerHTML = "";

  // Keep only the tasks for the active filter
  const shown = todos.filter(function (todo) {
    if (filter === "active") {
      return !todo.done;
    }
    if (filter === "completed") {
      return todo.done;
    }
    return true;
  });

  // Show or hide the empty message
  emptyMsg.style.display = shown.length === 0 ? "block" : "none";

  // Make one list item for each task
  shown.forEach(function (todo) {
    const li = document.createElement("li");
    if (todo.done) {
      li.className = "done";
    }

    // Edit mode: this task shows an input with Save and Cancel
    if (todo.id === editingId) {
      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.className = "edit-input";
      editInput.value = todo.text;
      editInput.maxLength = 120;

      // Save the edited text
      function saveEdit() {
        const newText = editInput.value.trim();
        if (newText !== "") {
          todo.text = newText;
          saveTodos(); // Edited text is saved, so it stays after refresh
        }
        editingId = null;
        showTodos();
      }

      // Cancel: close edit mode without saving
      function cancelEdit() {
        editingId = null;
        showTodos();
      }

      const saveBtn = document.createElement("button");
      saveBtn.className = "save-btn";
      saveBtn.type = "button";
      saveBtn.textContent = "Save";
      saveBtn.addEventListener("click", saveEdit);

      const cancelBtn = document.createElement("button");
      cancelBtn.className = "cancel-btn";
      cancelBtn.type = "button";
      cancelBtn.textContent = "Cancel";
      cancelBtn.addEventListener("click", cancelEdit);

      // Enter saves, Escape cancels
      editInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          saveEdit();
        }
        if (event.key === "Escape") {
          cancelEdit();
        }
      });

      li.appendChild(editInput);
      li.appendChild(saveBtn);
      li.appendChild(cancelBtn);
      todoList.appendChild(li);
      editInput.focus();
      editInput.select();
      return;
    }

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = todo.done;
    check.setAttribute("aria-label", "Mark task done");
    // Tick the box to mark done or not done
    check.addEventListener("change", function () {
      todo.done = check.checked;
      saveTodos();
      showTodos();
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = todo.text;

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.type = "button";
    editBtn.textContent = "Edit";
    editBtn.setAttribute("aria-label", "Edit task");
    // Edit button opens edit mode for this task
    editBtn.addEventListener("click", function () {
      editingId = todo.id;
      showTodos();
    });

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.type = "button";
    delBtn.textContent = "X";
    delBtn.setAttribute("aria-label", "Delete task");
    // Delete button removes this task
    delBtn.addEventListener("click", function () {
      todos = todos.filter(function (t) {
        return t.id !== todo.id;
      });
      saveTodos();
      showTodos();
    });

    li.appendChild(check);
    li.appendChild(text);
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    todoList.appendChild(li);
  });

  // Count tasks that are not done yet
  const left = todos.filter(function (t) {
    return !t.done;
  }).length;
  countText.textContent = left + (left === 1 ? " task left" : " tasks left");
}

// Add a new task from the form
todoForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop the page from reloading
  const text = todoInput.value.trim();
  if (text === "") {
    return; // Empty task, do nothing
  }
  todos.push({ id: Date.now(), text: text, done: false });
  saveTodos();
  showTodos();
  todoInput.value = "";
  todoInput.focus();
});

// Filter buttons: All, Active, Completed
filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filter = btn.getAttribute("data-filter");
    filterBtns.forEach(function (b) {
      b.classList.toggle("active", b === btn);
    });
    showTodos();
  });
});

// Clear completed: remove all done tasks
clearBtn.addEventListener("click", function () {
  todos = todos.filter(function (t) {
    return !t.done;
  });
  saveTodos();
  showTodos();
});

showTodos();
