**This is my code without the local storage**

const taskInput = document.querySelector('.input');
const addBtn = document.querySelector('.addBtn');
const taskList = document.querySelector('.taskList');


const addTask = () => {
  let taskValue = taskInput.value.trim();
  taskValue = taskValue.charAt(0).toUpperCase() + taskValue.slice(1)

  if (taskValue === '') return;

  const li = document.createElement('li');
  li.className = 'task';

  const uncheckBox = document.createElement('img');
  uncheckBox.src = 'images/unchecked.png';
  uncheckBox.width = '23';
  uncheckBox.className = 'unchecked';
  uncheckBox.alt = 'Unchecked Task';

  const checkBox = document.createElement('img');
  checkBox.src = 'images/checked.png';
  checkBox.width = '23';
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

  button.addEventListener('click', () => {
    li.remove();
  });


  li.addEventListener('click', () => {
    const uncheckedImage = li.querySelector('.unchecked');
    const checkedImage = li.querySelector('.checked');
    const taskDiv = li.querySelector('div');

    if (uncheckedImage.style.display === 'none') {
      uncheckedImage.style.display = 'block';
      checkedImage.style.display = 'none';
      taskDiv.style.textDecoration = ''; 
    } else {
      uncheckedImage.style.display = 'none';
      checkedImage.style.display = 'block';
      taskDiv.style.textDecoration = 'line-through';
    }
  });
};

addBtn.addEventListener('click', addTask);


taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});
