import './styles.css';
import Task from './model/task.js';

const ul = document.querySelector('ul');
const fragment = document.createDocumentFragment();
const dialog = document.querySelector('dialog');
const form = document.getElementById('dialog-form');
const openDialogBtn = document.getElementById('open-dialog-btn');
const cancelDialogBtn = document.getElementById('cancel');
let taskArr = [
  new Task(
    '1. Ajuste en el Contenedor .content',
    'Primero, debemos asegurar que el contenedor de texto ocupe todo el espacio disponible pero no empuje a los botones hacia afuera. Usaremos min-width: 0 para evitar que los elementos flexibles se desborden.'
  ),
];

openDialogBtn.addEventListener('click', () => {
  openDialog();
});

cancelDialogBtn.addEventListener('click', () => {
  clearDialogForm();
});

ul.addEventListener('click', (e) => {
  const deleteBtn = e.target.closest('.delete-btn');
  const updateBtn = e.target.closest('.update-btn');
  const card = e.target.closest('.card');

  if (card) {
    const taskId = card.dataset.id;
    if (deleteBtn) deleteTask(taskId);
    else if (updateBtn) updateTask(taskId);
  }
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const title = formData.get('title');
  const description = formData.get('description');
  const editId = form.dataset.editId;

  if (editId) {
    const task = taskArr.find((t) => t.id === Number(editId));
    task.title = title;
    task.description = description;
  } else {
    taskArr.push(new Task(title, description));
  }
  showTasks();
  clearDialogForm();
});

showTasks();

function showTasks() {
  ul.innerHTML = taskArr
    .map(
      (t) =>
        `
    <li class="card" data-id=${t.id}> 
    <div class="content">
      <span class="title">${t.title}</span>
      <span class="description">${t.description}</span>
    </div>
    <div class="buttons">
      <button class="update-btn">
        <span class="material-symbols-outlined">edit</span>
      </button>
      <button class="delete-btn">
        <span class="material-symbols-outlined">delete</span>
      </button>
    </div>
  `
    )
    .join('');
}

function deleteTask(taskId) {
  taskArr = taskArr.filter((t) => t.id !== Number(taskId));
  showTasks();
}

function updateTask(taskId) {
  const task = taskArr.find((t) => t.id === Number(taskId));
  form.elements['title'].value = task.title;
  form.elements['description'].value = task.description;
  form.dataset.editId = taskId;
  openDialog();
}

function clearDialogForm() {
  delete form.dataset.editId;
  form.reset();
  closeDialog();
}

function openDialog() {
  dialog.showModal();
}

function closeDialog() {
  dialog.close();
}
