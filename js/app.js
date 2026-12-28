
// ===================================
// TASKFLOW - MAIN JAVASCRIPT FILE
// ===================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("TaskFlow application initialized successfully!");

    // ===================================
    // TASK MANAGEMENT
    // ===================================

    const taskForm = document.getElementById("taskForm");
    const tasksList = document.getElementById("tasksList");
    const taskName = document.getElementById("taskName");
    const taskDeadline = document.getElementById("taskDeadline");

    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskFormContainer = document.getElementById("taskFormContainer");
    const cancelTaskBtn = document.getElementById("cancelTaskBtn");

    // LOAD SAVED TASKS
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // DISPLAY TASKS
    function displayTasks() {

        if (!tasksList) return;

        tasksList.innerHTML = "";

        tasks.forEach((task, index) => {

            const row = document.createElement("tr");
            row.className = "border-b";

            row.innerHTML = `
                <td class="px-4 py-4 font-medium">
                    ${task.name}
                </td>

                <td class="px-4 py-4 text-slate-500">
                    Personal
                </td>

                <td class="px-4 py-4">
                    <select onchange="updateTaskStatus(${index}, this.value)"
                        class="rounded-lg border border-slate-300 px-3 py-2 text-sm">

                        <option value="Pending" ${task.status === "Pending" ? "selected" : ""}>
                            Pending
                        </option>

                        <option value="In Progress" ${task.status === "In Progress" ? "selected" : ""}>
                            In Progress
                        </option>

                        <option value="Completed" ${task.status === "Completed" ? "selected" : ""}>
                            Completed
                        </option>

                    </select>
                </td>

                <td class="px-4 py-4 text-slate-500">
                    ${task.deadline}
                </td>

                <td class="px-4 py-4">
                    <button onclick="deleteTask(${index})"
                        class="rounded-lg bg-red-100 px-3 py-1 text-red-600 hover:bg-red-200">
                        Delete
                    </button>
                </td>
            `;

            tasksList.appendChild(row);
        });
    }

    // ===================================
// DISPLAY RECENT TASKS ON DASHBOARD
// ===================================

function displayRecentTasks() {

    const recentTasksList = document.getElementById("recentTasksList");

    if (!recentTasksList) return;

    recentTasksList.innerHTML = "";

    const recentTasks = tasks.slice(-3).reverse();

    recentTasks.forEach(task => {

        const row = document.createElement("tr");

        row.className = "border-b";

        row.innerHTML = `
            <td class="px-4 py-4 font-medium text-slate-800">
                ${task.name}
            </td>

            <td class="px-4 py-4 text-slate-500">
                Personal
            </td>

            <td class="px-4 py-4">
                <span class="rounded-full px-3 py-1 ${
                    task.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : task.status === "In Progress"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-orange-100 text-orange-700"
                }">
                    ${task.status}
                </span>
            </td>

            <td class="px-4 py-4 text-slate-500">
                ${task.deadline || "No deadline"}
            </td>
        `;

        recentTasksList.appendChild(row);

    });
}
    // ===================================
    // DASHBOARD STATISTICS
    // ===================================

    function updateStatistics() {

        const totalTasksElement = document.getElementById("totalTasks");
        const completedTasksElement = document.getElementById("completedTasks");
        const inProgressTasksElement = document.getElementById("inProgressTasks");
        const pendingTasksElement = document.getElementById("pendingTasks");

        if (!totalTasksElement) return;

        totalTasksElement.textContent = tasks.length;

        completedTasksElement.textContent =
            tasks.filter(task => task.status === "Completed").length;

        inProgressTasksElement.textContent =
            tasks.filter(task => task.status === "In Progress").length;

        pendingTasksElement.textContent =
            tasks.filter(task => task.status === "Pending").length;
    }

    // DELETE TASK
    window.deleteTask = function(index) {

        tasks.splice(index, 1);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        displayTasks();
        displayRecentTasks();
        updateStatistics();
    };

    // UPDATE TASK STATUS
    window.updateTaskStatus = function(index, newStatus) {

        tasks[index].status = newStatus;

        localStorage.setItem("tasks", JSON.stringify(tasks));

        displayTasks();
        displayRecentTasks();
        updateStatistics();
    };

    // SAVE NEW TASK
    if (taskForm && tasksList) {

        taskForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const newTask = {
                name: taskName.value.trim(),
                deadline: taskDeadline.value,
                status: "Pending"
            };

            tasks.push(newTask);

            localStorage.setItem("tasks", JSON.stringify(tasks));

            displayTasks();
            displayRecentTasks();
            updateStatistics();

            taskForm.reset();

            taskFormContainer.classList.add("hidden");
        });
    }

    // ===================================
    // TASK FORM CONTROLS
    // ===================================

    // OPEN FORM
    if (addTaskBtn && taskFormContainer) {

        addTaskBtn.addEventListener("click", () => {
            taskFormContainer.classList.remove("hidden");
        });
    }

    // CLOSE FORM
    if (cancelTaskBtn && taskFormContainer && taskForm) {

        cancelTaskBtn.addEventListener("click", () => {

            taskFormContainer.classList.add("hidden");
            taskForm.reset();
        });
    }

    // ===================================
    // INITIALIZE TASKS AND STATISTICS
    // ===================================

    displayTasks();
    displayRecentTasks();
    updateStatistics();

    // ===================================
    // SETTINGS MANAGEMENT
    // ===================================

    const profileForm = document.getElementById("profileForm");

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");

    const emailNotifications = document.getElementById("emailNotifications");
    const weeklyReports = document.getElementById("weeklyReports");

    // LOAD SAVED PROFILE
    const savedProfile = JSON.parse(localStorage.getItem("profile")) || {};

    // UPDATE DASHBOARD USER PROFILE

const dashboardUserName = document.getElementById("dashboardUserName");
const dashboardUserInitials = document.getElementById("dashboardUserInitials");

if (dashboardUserName) {
    dashboardUserName.textContent = savedProfile.name || "User";
}

if (dashboardUserInitials) {
    const name = savedProfile.name || "User";

    const initials = name
        .trim()
        .split(/\s+/)
        .map(part => part[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

    dashboardUserInitials.textContent = initials;
}

    if (nameInput) {
        nameInput.value = savedProfile.name || "";
    }

    if (emailInput) {
        emailInput.value = savedProfile.email || "";
    }

    // SAVE PROFILE
    if (profileForm) {

        profileForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const profile = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim()
            };

            localStorage.setItem("profile", JSON.stringify(profile));

            alert("Profile updated successfully!");
        });
    }

    // LOAD PREFERENCES
    const savedPreferences = JSON.parse(
        localStorage.getItem("preferences")
    ) || {};

    if (emailNotifications) {
        emailNotifications.checked =
            savedPreferences.emailNotifications ?? true;
    }

    if (weeklyReports) {
        weeklyReports.checked =
            savedPreferences.weeklyReports ?? false;
    }

    // SAVE PREFERENCES
    function savePreferences() {

        const preferences = {
            emailNotifications: emailNotifications.checked,
            weeklyReports: weeklyReports.checked
        };

        localStorage.setItem("preferences", JSON.stringify(preferences));
    }

    if (emailNotifications) {
        emailNotifications.addEventListener("change", savePreferences);
    }

    if (weeklyReports) {
        weeklyReports.addEventListener("change", savePreferences);
    }

    // ===================================
    // PROJECT MANAGEMENT
    // ===================================

    const projectForm = document.getElementById("projectForm");
    const projectsList = document.getElementById("projectsList");

    const projectName = document.getElementById("projectName");
    const projectDescription = document.getElementById("projectDescription");

    const addProjectBtn = document.getElementById("addProjectBtn");
    const projectFormContainer = document.getElementById("projectFormContainer");
    const cancelProjectBtn = document.getElementById("cancelProjectBtn");

    // LOAD PROJECTS
    let projects = JSON.parse(localStorage.getItem("projects")) || [];

    // DISPLAY PROJECTS
    function displayProjects() {

        if (!projectsList) return;

        projectsList.innerHTML = "";

        projects.forEach((project, index) => {

            const card = document.createElement("div");

            card.className = "rounded-xl bg-white p-6 shadow-sm";

            const title = document.createElement("h3");
            title.className = "mb-2 text-xl font-bold";
            title.textContent = project.name;

            const description = document.createElement("p");
            description.className = "mb-5 text-sm text-slate-500";
            description.textContent = project.description;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.className =
                "rounded-lg bg-red-100 px-3 py-2 text-sm text-red-600 hover:bg-red-200";

            deleteButton.addEventListener("click", () => {
                deleteProject(index);
            });

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(deleteButton);

            projectsList.appendChild(card);
        });
    }

    // ADD PROJECT
    if (projectForm) {

        projectForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const newProject = {
                name: projectName.value.trim(),
                description: projectDescription.value.trim()
            };

            projects.push(newProject);

            localStorage.setItem("projects", JSON.stringify(projects));

            displayProjects();

            projectForm.reset();

            projectFormContainer.classList.add("hidden");
        });
    }

    // DELETE PROJECT
    function deleteProject(index) {

        projects.splice(index, 1);

        localStorage.setItem("projects", JSON.stringify(projects));

        displayProjects();
    }

    // OPEN PROJECT FORM
    if (addProjectBtn && projectFormContainer) {

        addProjectBtn.addEventListener("click", () => {
            projectFormContainer.classList.remove("hidden");
        });
    }

    // CLOSE PROJECT FORM
    if (cancelProjectBtn && projectFormContainer && projectForm) {

        cancelProjectBtn.addEventListener("click", () => {

            projectFormContainer.classList.add("hidden");
            projectForm.reset();
        });
    }

    // DISPLAY PROJECTS ON PAGE LOAD
    displayProjects();

});
