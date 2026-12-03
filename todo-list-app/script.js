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
