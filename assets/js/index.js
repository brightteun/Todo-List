const taskInput = document.querySelector('.input');
const addBtn = document.querySelector('.addBtn');
const taskList = document.querySelector('.taskList');

const canvas = document.querySelector('#confetti');
const jsConfetti = new JSConfetti()

//NB; This is the function to save tasks to localStorage
const saveTasksToLocalStorage = () => {
  const tasks = [];
  
  document.querySelectorAll('.task').forEach(taskItem => {
    const taskText = taskItem.querySelector('div').textContent;
    const completed = taskItem.querySelector('.checked').style.display === 'block';
    tasks.push({ value: taskText, completed });
  });

  localStorage.setItem('tasks', JSON.stringify(tasks));
};


// NB; This is the function to load tasks from local storage
const loadTasksFromLocalStorage = () => {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task';
    if (task.completed) li.classList.add('completed'); 

    const uncheckBox = document.createElement('img');
    uncheckBox.src = 'assets/images/unchecked.png';
    uncheckBox.width = '23';
    uncheckBox.className = 'unchecked';
    uncheckBox.alt = 'Unchecked Task';

    const checkBox = document.createElement('img');
    checkBox.src = 'assets/images/checked.png';
    checkBox.width = '23';
    checkBox.className = 'checked';
    checkBox.style.display = task.completed ? 'block' : 'none';
    checkBox.alt = 'Checked Task';

    const div = document.createElement('div');
    const text = document.createTextNode(task.value);

    const button = document.createElement('button');
    button.className = 'delete';
    const span = document.createElement('span');
    span.innerHTML = '&times;';
    button.appendChild(span);

    div.appendChild(text);
    li.appendChild(uncheckBox);
    li.appendChild(checkBox);
    li.appendChild(div);
    li.appendChild(button);

    taskList.appendChild(li);

    if (task.completed) {
      uncheckBox.style.display = 'none';
      checkBox.style.display = 'block';
      div.style.textDecoration = 'line-through';
    } else {
      uncheckBox.style.display = 'block';
      checkBox.style.display = 'none';
      div.style.textDecoration = '';
    }

    
    button.addEventListener('click', (e) => {
      e.stopPropagation()
      li.remove();
      saveTasksToLocalStorage(); 
    });

    
    li.addEventListener('click', () => {
      const uncheckedImage = li.querySelector('.unchecked');
      const checkedImage = li.querySelector('.checked');
      const taskDiv = li.querySelector('div');

      if (uncheckedImage.style.display === 'none') {
        uncheckedImage.style.display = 'block';
        checkedImage.style.display = 'none';
        taskDiv.style.textDecoration = '';
        taskDiv.style.color = '#292929';
      } else {
        uncheckedImage.style.display = 'none';
        checkedImage.style.display = 'block';
        taskDiv.style.textDecoration = 'line-through';
        taskDiv.style.color = '#307a45';

        jsConfetti.addConfetti()
      }

      saveTasksToLocalStorage(); 
    });
  });
};

//NB; This is the main function to add a new task
const addTask = () => {
  let taskValue = taskInput.value.trim();
  taskValue = taskValue.charAt(0).toUpperCase() + taskValue.slice(1); 

  if (taskValue.length > 36) {
    taskValue = taskValue.substring(0, 36) + '...';
  }

  if (taskValue === '') return;

  const li = document.createElement('li');
  li.className = 'task';

  const uncheckBox = document.createElement('img');
  uncheckBox.src = 'assets/images/unchecked.png';
  uncheckBox.width = '19';
  uncheckBox.className = 'unchecked';
  uncheckBox.alt = 'Unchecked Task';

  const checkBox = document.createElement('img');
  checkBox.src = 'assets/images/checked.png';
  checkBox.width = '19';
  checkBox.className = 'checked';
  checkBox.style.display = 'none';
  checkBox.alt = 'Checked Task';

  const div = document.createElement('div');
  const text = document.createTextNode(taskValue);

  const button = document.createElement('button');
  button.className = 'delete';
  const span = document.createElement('span');
  span.innerHTML = '&times;';
  button.appendChild(span);

  div.appendChild(text);
  li.appendChild(uncheckBox);
  li.appendChild(checkBox);
  li.appendChild(div);
  li.appendChild(button);

  taskList.appendChild(li);

  taskInput.value = ''; 

  button.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
    saveTasksToLocalStorage(); 
  });

  li.addEventListener('click', (e) => {
    // if (e.target.classList.contains('delete')) return; 
  
    const uncheckedImage = li.querySelector('.unchecked');
    const checkedImage = li.querySelector('.checked');
    const taskDiv = li.querySelector('div');
  
    if (uncheckedImage.style.display === 'none') {
      uncheckedImage.style.display = 'block';
      checkedImage.style.display = 'none';
      taskDiv.style.textDecoration = '';
      taskDiv.style.color = '#292929';
    } else {
      uncheckedImage.style.display = 'none';
      checkedImage.style.display = 'block';
      taskDiv.style.textDecoration = 'line-through';
      taskDiv.style.color = '#307a45';
  
      jsConfetti.addConfetti(); // This should only run when the checkbox is checked
    }
  
    saveTasksToLocalStorage(); 
  });
  

  saveTasksToLocalStorage(); 
};


addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});

// This is just here to load tasks from localStorage on page load
document.addEventListener('DOMContentLoaded', loadTasksFromLocalStorage);