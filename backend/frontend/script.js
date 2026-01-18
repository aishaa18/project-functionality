const API = "http://localhost:5000/api/projects";

function addProject() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description })
  })
  .then(() => loadProjects());
}

function loadProjects() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("projectList");
      list.innerHTML = "";
      data.forEach(p => {
        list.innerHTML += `
          <li>
            ${p.title} - ${p.status}
            <button onclick="deleteProject('${p._id}')">Delete</button>
          </li>`;
      });
    });
}

function deleteProject(id) {
  fetch(`${API}/${id}`, { method: "DELETE" })
    .then(() => loadProjects());
}

loadProjects();
