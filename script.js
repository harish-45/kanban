let taskData = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
let columns = [todo, progress, done];
let dragElement = null;

const tasks = document.querySelectorAll(".task");

function addTask(title, desc, column) {
 const div = document.createElement("div");
  div.classList.add("task");
  div.setAttribute("draggable", "true");

  div.innerHTML = `
                <h2>${title}</h2>
                <p>${desc}</p>
                <button>Delete</button>
    `;
    column.appendChild(div);

  div.addEventListener("drag", () => {
    dragElement = div;
  });

  const DeleteButton = div.querySelector("button");
  DeleteButton.addEventListener("click", () => {
    div.remove();
    updateTaskCount();
  })

  return div;

}

function updateTaskCount(){
   columns.forEach((colm) => {
    const tasks = colm.querySelectorAll(".task");
    const count = colm.querySelector(".right");

    taskData[colm.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").innerText,
        desc: t.querySelector("p").innerText,
      };
    });

    localStorage.setItem("tasks", JSON.stringify(taskData));
    count.textContent = tasks.length;
  });
}

if (localStorage.getItem("tasks")) {
  const data = JSON.parse(localStorage.getItem("tasks"));

  for (const colm in data) {
    const column = document.querySelector(`#${colm}`);

    data[colm].forEach((task) => {
      addTask(task.title, task.desc, column);
    });
  }
  updateTaskCount()

}




tasks.forEach((task) => {
  task.addEventListener("drag", (e) => {
    dragElement = task;
  });
});

function addDragEventOnColumn(column) {
  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-over");
  });
  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-over");
  });
  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
  column.addEventListener("drop", (e) => {
    e.preventDefault();

    column.appendChild(dragElement);
    column.classList.remove("hover-over");

 
    
    updateTaskCount();
    

  });
}

addDragEventOnColumn(todo);
addDragEventOnColumn(progress);
addDragEventOnColumn(done);

// modal related logic

const toggleModalBtn = document.querySelector("#toggle-modal");
const addTaskBtn = document.querySelector("#add-new-task");
const modal = document.querySelector(".modal");
const bg = document.querySelector(".modal .bg");

toggleModalBtn.addEventListener("click", () => {
  modal.classList.add("active");
});
bg.addEventListener("click", () => {
  modal.classList.remove("active");
});

addTaskBtn.addEventListener("click", () => {
  let taskTitle = document.querySelector("#task-title-input").value;
  let taskDesc = document.querySelector("#task-desc-input").value;

  addTask(taskTitle, taskDesc, todo);
  updateTaskCount();
document.querySelector("#task-title-input").value = ""
document.querySelector("#task-desc-input").value = ""
  modal.classList.remove("active");

});

// modal related logic
