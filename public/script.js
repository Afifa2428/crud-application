const API = "http://localhost:3000/students";
let selectedId = null;

function addStudent() {
  fetch(API, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      course: course.value
    })
  }).then(() => {
    name.value = "";
    email.value = "";
    course.value = "";
    loadStudents();
  });
}

function loadStudents() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      list.innerHTML = "";
      data.forEach(s => {
        list.innerHTML += `
          <li>
            <span>${s.name} (${s.course})</span>
            <div>
              <button onclick="editStudent('${s._id}')">Edit</button>
              <button onclick="deleteStudent('${s._id}')">Delete</button>
            </div>
          </li>
        `;
      });
    });
}


function editStudent(id) {
  fetch(`${API}`)
    .then(res => res.json())
    .then(data => {
      const student = data.find(s => s._id === id);

      selectedId = id;
      name.value = student.name;
      email.value = student.email;
      course.value = student.course;

      document.getElementById("updateBtn").disabled = false;
    });
}


function updateStudent() {
  if (!selectedId) return;

  fetch(`${API}/${selectedId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      course: course.value
    })
  }).then(() => {
    name.value = "";
    email.value = "";
    course.value = "";
    selectedId = null;
    document.getElementById("updateBtn").disabled = true;
    loadStudents();
  });
}


function deleteStudent(id) {
  fetch(`${API}/${id}`, { method: "DELETE" })
    .then(() => loadStudents());
}

loadStudents();
