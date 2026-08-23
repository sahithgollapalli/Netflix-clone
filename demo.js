// 1. Select the core elements based on our Contract
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskContainer = document.getElementById('task-container');

// 2. Function to create and add a new task
function addTask() {
  const taskText = taskInput.value.trim();
  
  // Stop if the input is empty
  if (taskText === "") return; 

  // IMPORTANT: This is a placeholder structure. 
  // Once your buddy finishes the UI, replace the HTML inside these backticks
  // with his exact inline-styled HTML for a single task row.
  const taskHTML = `
    <div class="task-item" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; padding: 10px; background-color: #f9f9f9;">
        <span class="task-text" style="color: black; text-decoration: none;">${taskText}</span>
        <div>
            <button class="complete-toggle" style="background: green; color: white; padding: 5px;">Done</button>
            <button class="delete-btn" style="background: red; color: white; padding: 5px;">Delete</button>
        </div>
    </div>
  `;

  // Inject the new task into the container
  taskContainer.insertAdjacentHTML('beforeend', taskHTML);
  
  // Clear the input field for the next task
  taskInput.value = ""; 
}

// 3. Listen for clicks on the Add Button
addBtn.addEventListener('click', addTask);

// 4. (Bonus) Allow pressing "Enter" on the keyboard to add a task
taskInput.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    addTask();
  }
});

// 5. Event Delegation: Listen for clicks inside the whole container
taskContainer.addEventListener('click', function(event) {
  const clickedElement = event.target;

  // HANDLE DELETE: If they clicked a delete button
  if (clickedElement.classList.contains('delete-btn')) {
    // Find the parent wrapper and remove it
    const taskItem = clickedElement.closest('.task-item');
    taskItem.remove();
  }

  // HANDLE COMPLETE: If they clicked a complete toggle
  if (clickedElement.classList.contains('complete-toggle')) {
    const taskItem = clickedElement.closest('.task-item');
    const textElement = taskItem.querySelector('.task-text');

    // Toggle the inline CSS styles to strike-through or reset
    if (textElement.style.textDecoration === 'line-through') {
      textElement.style.textDecoration = 'none';
      textElement.style.color = 'black'; 
    } else {
      textElement.style.textDecoration = 'line-through';
      textElement.style.color = 'gray'; 
    }
  }
});