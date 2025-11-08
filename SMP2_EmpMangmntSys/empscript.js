const list = document.getElementById('list');
const form = document.getElementById('employee-form');
const nameInput = document.getElementById('name');
const positionInput = document.getElementById('position');

let employees = [];
async function fetchEmployees() {
  try {
    const res = await fetch('employees.json');
    employees = await res.json();
    displayEmployees();
  } catch (err) {
    console.error('Error fetching employees:', err);
  }
}
function displayEmployees() {
  list.innerHTML = '';
  employees.forEach(emp => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${emp.name} - ${emp.position}</span>
      <button onclick="deleteEmployee(${emp.id})">Delete</button>
    `;
    list.appendChild(li);
  });
}
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const newEmployee = {
    id: Date.now(),
    name: nameInput.value,
    position: positionInput.value
  };
  employees.push(newEmployee);
  displayEmployees();
  await updateJSON();
  form.reset();
});
async function deleteEmployee(id) {
  employees = employees.filter(emp => emp.id !== id);
  displayEmployees();
  await updateJSON();
}

async function updateJSON() {
      console.log('Updated employees:', employees);
}
fetchEmployees();