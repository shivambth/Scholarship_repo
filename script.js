
let apps = JSON.parse(
  localStorage.getItem("owlApps") || "[]"
);

function updateDashboard() {
  document.getElementById("total").textContent =
    apps.filter(a => a.status !== "Won").length;

  document.getElementById("submitted").textContent =
    apps.filter(a => a.status === "Submitted").length;

  document.getElementById("won").textContent =
    apps.filter(a => a.status === "Won").length;

  localStorage.setItem("owlApps", JSON.stringify(apps));
}

function openApplications() {
  document.getElementById("modal").style.display = "flex";
  renderApplications();
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function apply(name) {
  document.getElementById("modal").style.display = "flex";
  document.getElementById("appName").value = name;
  renderApplications();
}

function saveApplication() {
  const name = document.getElementById("appName").value.trim();
  const status = document.getElementById("appStatus").value;

  if (!name) {
    alert("Please enter scholarship name");
    return;
  }

  apps.push({ name, status });

  document.getElementById("appName").value = "";

  renderApplications();
  updateDashboard();
}

function renderApplications() {
  const list = document.getElementById("applicationList");
  list.innerHTML = "";

  apps.forEach((app, index) => {
    const item = document.createElement("div");
    const title = document.createElement("b");
    const status = document.createElement("p");
    const remove = document.createElement("button");

    title.textContent = app.name;
    status.textContent = app.status;
    remove.textContent = "Remove";

    remove.onclick = () => {
      apps.splice(index, 1);
      renderApplications();
      updateDashboard();
    };

    item.append(title, status, remove);
    list.appendChild(item);
  });
}

document.getElementById("search").addEventListener("input", function() {
  const query = this.value.toLowerCase();

  document.querySelectorAll("#scholarships .card").forEach(card => {
    card.style.display =
      card.textContent.toLowerCase().includes(query)
      ? "block" : "none";
  });
});

updateDashboard();
