document.getElementById('studentForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const roll = document.getElementById('roll').value;
  const age = document.getElementById('age').value;
  const gender = document.getElementById('gender').value;

  const response = await fetch('/add-student', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, roll_number: roll, age, gender })
  });

  const data = await response.json();
  alert(data.message);
  loadStudents();
  e.target.reset();
});

async function loadStudents() {
  const res = await fetch('/students');
  const students = await res.json();

  const tbody = document.querySelector('#studentTable tbody');
  tbody.innerHTML = '';

  students.forEach(s => {
    const row = `<tr>
      <td>${s.name}</td>
      <td>${s.roll_number}</td>
      <td>${s.age}</td>
      <td>${s.gender}</td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

loadStudents();
