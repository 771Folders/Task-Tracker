const headerTitle = document.getElementById("header-title");
const content = document.getElementById("main-content");
const homeLink = document.getElementById("home-link");
const homeLinkText = document.getElementById("home-link-text");
const taskListLink = document.getElementById("task-list-link");
const createTaskLinkText = document.getElementById("create-task-link-text");
const createTaskLink = document.getElementById("create-task-link");
const taskListLinkText = document.getElementById("task-list-link-text");

loadPage("home.html");

function loadPage(page) {
    switch (page) {
        case "home.html":
            removeClassCurrent();
            addCLassCurrent(homeLink, homeLinkText);
            break;
        case "task-list.html":
            removeClassCurrent();
            addCLassCurrent(taskListLink, taskListLinkText);
            break;
        case "create-task.html":
            removeClassCurrent();
            addCLassCurrent(createTaskLink, createTaskLinkText);
            break;
        default:
            break;
    }

    fetch(page)
    .then(response => response.text())
    .then(data => content.innerHTML = data)
    .catch(error => content.innerHTML = "<p>Error loading page.</p>");
}

function removeClassCurrent() {
            homeLink.classList.remove("current-page-section");
            homeLinkText.classList.remove("current-page");
            taskListLink.classList.remove("current-page-section");
            taskListLinkText.classList.remove("current-page");
            createTaskLink.classList.remove("current-page-section");
            createTaskLinkText.classList.remove("current-page");
}

function addCLassCurrent(link, linkText) {
    link.classList.add("current-page-section");
    linkText.classList.add("current-page");
}

headerTitle.addEventListener("click", () => loadPage("home.html"));

homeLink.addEventListener("click", () => loadPage("home.html"));

taskListLink.addEventListener("click", () => loadPage("task-list.html"));

createTaskLink.addEventListener("click", () => loadPage("create-task.html"));