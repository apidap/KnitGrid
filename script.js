let projects = [];

const projectForm = document.getElementById("project-form");
const projectList = document.getElementById("project-list");
const wipsCount = document.getElementById("wips-count");

projectForm.addEventListener ("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("project-name").value;
    const type = document.getElementById("project-type").value;
    const description = DocumentFragment.getElementById("project-description").value;

    const project = {
        name: name,
        type: type,
        description: description,
    };

    projects.push(project);

    dispaly.projects();

    projectForm.reset();

});

function displayProjects {
    projectList.innerHTML = "";

    projects.forEach(function(project) {

        const projectCard = document.createElement("div");
        projectCard.classList.add("project-item");

        const heading = document.createElement("h3");
        heading.textContent = project.name;

        const craftType = document.createElement("p");
    });

}