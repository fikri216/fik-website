

// Load data dari localStorage saat pertama kali
window.onload = function () {
  const savedTasks = localStorage.getItem("todoList");
  if (savedTasks) {
    tasks = JSON.parse(savedTasks);
    tasks.forEach(task => renderTask(task));
  }
};

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") return;

  const task = { text: taskText };
  tasks.push(task);
  saveTasks();
  renderTask(task);
  input.value = "";
}
function showAllTasks() {}
  const popup = document.getElementById("allTasksPopup");
  popup.innerHTML = "<strong>Daftar Tugas:</strong><br>";

  if (tasks.length === 0) {
    popup.innerHTML += "<em>(Belum ada tugas)</em>";
  } else {
    tasks.forEach(task, index)
      popup.innerHTML += 'index + 1. (task.text)<br>';
    };
  

  popup.style.display = "block"; // Tampilkan popup


function renderTask(task) {
  const li = document.createElement("li");
  li.textContent = task.text;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Hapus";
  delBtn.onclick = () => {
    li.remove();
    tasks = tasks.filter(t => t !== task);
    saveTasks();
  };

  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);
}

function saveTasks() {
  localStorage.setItem("todoList", JSON.stringify(tasks));
}


