console.log("KG is Running!")

let projects = JSON.parse(localStorage.getItem("projects")) || [];
let rowCount = JSON.parse(localStorage.getItem("rowCount")) || 0;

const projectForm = document.getElementById("project-form");
const projectList = document.getElementById("project-list");
const wipsCount = document.getElementById("wips-count");
const galleryList = document.getElementById("gallery-list");

const rowCounter = document.getElementById("row-count");
const operationButtons = document.querySelectorAll(".operation");


if (rowCounter) {
    rowCounter.textContent = rowCount;
}

if (projectForm) {
    projectForm.addEventListener ("submit", function(event) {
        
        event.preventDefault();

        const name = document.getElementById("project-name").value;
        const type = document.getElementById("craft-type").value;
        const status = document.getElementById("project-status").value;
        const description = document.getElementById("project-description").value;

        const project = {
            name: name,
            type: type,
            status: status,
            description: description,
        };

        projects.push(project);

        localStorage.setItem("projects", JSON.stringify(projects));

        displayProjects();

        projectForm.reset();

    });

}

function displayProjects() {
    
    projectList.innerHTML = "";

    projects.forEach(function(project, index) {

        if(project.status == "Completed") {
            return;
        }

        const projectCard = document.createElement("div");
        projectCard.classList.add("project-item");

        const heading = document.createElement("h3");
        heading.textContent = project.name;

        const craftType = document.createElement("p");
        craftType.textContent = project.type;

        const projectDescription = document.createElement("p");
        projectDescription.textContent = project.description;

        const projectStatus = document.createElement("select");
        projectStatus.classList.add("project-status");

        const statuses = ["Planned", "In progress", "Completed"];

        statuses.forEach(function(status) {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;

            if (project.status === status) {
                option.selected = true;
            }

            projectStatus.appendChild(option);
        });

        projectStatus.addEventListener("change", function() {
            project.status = projectStatus.value;

            localStorage.setItem("projects", JSON.stringify(projects))
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.classList.add("delete-button");
        deleteButton.setAttribute("aria-label", "Delete project");

        deleteButton.addEventListener("click", function() {
            const confirmDelete = confirm("Are you sure you want to delete this project?");

            if (confirmDelete) {
                projects.splice(index, 1);

                localStorage.setItem("projects", JSON.stringify(projects));

                displayProjects();
            }
        });

        //project cards
        projectCard.appendChild(heading);
        projectCard.appendChild(craftType);
        projectCard.appendChild(projectDescription);
        projectCard.appendChild(projectStatus);
        projectCard.appendChild(deleteButton);

        projectList.appendChild(projectCard);
    });
}

if (projectList) {
    displayProjects();
}


function displayGallery() {

    galleryList.innerHTML = "";

    projects.forEach(function(project, index) {

        if (project.status !== "Completed") {
            return;
        }

        const projectCard = document.createElement("div");
        projectCard.classList.add("project-item");

        const heading = document.createElement("h3");
        heading.textContent = project.name;

        const craftType = document.createElement("p");
        craftType.textContent = project.type;

        const projectDescription = document.createElement("p");
        projectDescription.textContent = project.description;

        const projectStatus = document.createElement("span");
        projectStatus.classList.add("project-status");
        projectStatus.textContent = project.status;

        // delete
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.classList.add("delete-button");
        deleteButton.setAttribute("aria-label", "Delete project");

        deleteButton.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Are you sure you want to delete this project?"
            );

            if (confirmDelete) {
                projects.splice(index, 1);

                localStorage.setItem(
                    "projects",
                    JSON.stringify(projects)
                );

                displayGallery();
            }
        });

        // project cards
        projectCard.appendChild(heading);
        projectCard.appendChild(craftType);
        projectCard.appendChild(projectDescription);
        projectCard.appendChild(projectStatus);
        projectCard.appendChild(deleteButton);

        galleryList.appendChild(projectCard);
    });
}

if (galleryList) {
    displayGallery();
 } 

    const toolTabs = document.querySelectorAll(".tool-tab");
    const toolPanels = document.querySelectorAll(".tool-panel");

    toolTabs.forEach(function(tab) {

        tab.addEventListener("click", function() {

            toolTabs.forEach(function(tab) {
                tab.classList.remove("active");
            });

            toolPanels.forEach(function(panel) {
                panel.classList.remove("active");
            });

            tab.classList.add("active");

            const selectedTool = tab.dataset.tool;

            document.getElementById(selectedTool).classList.add("active");

        });

    });

        operationButtons.forEach(function(button) {
        button.addEventListener("click", function() {

            const action =button.dataset.action;

            if (action === "increase") {
                rowCount++;
            } else if (action === "decrease") {
                if (rowCount > 0) {
                rowCount--;
                }
            } else if (action ==="reset") {
                rowCount = 0;
            }

            rowCounter.textContent = rowCount;
            localStorage.setItem("rowCount", JSON.stringify(rowCount))
        });
    });

