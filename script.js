const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// addTask function: needs saveData()
function addTask() {
  if (inputBox.value.trim() === "") {
    alert("You must write something!");
    return;
  }
  const li = document.createElement("li");
  li.textContent = inputBox.value;

  const span = document.createElement("span");
  span.innerHTML = "\u00d7";
  li.appendChild(span);

  listContainer.appendChild(li);
  inputBox.value = "";

  saveData(); // ✅ Save after adding
}

// event listener: modify DOM => save
listContainer.addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveData(); // ✅ Save after toggling
  }
  else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData(); // ✅ Save after deleting
  }
}, false);

// storage routines – no extra calls
function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}
function showTask() {
  const data = localStorage.getItem("data");
  if (data) {
    listContainer.innerHTML = data;
  }
}

showTask(); // only load saved data, do NOT save here
