console.log("KG is Running!")

let projects = JSON.parse(localStorage.getItem("projects")) || [];
let rowCount = JSON.parse(localStorage.getItem("rowCount")) || 0;
let savedPatterns = JSON.parse(localStorage.getItem("savedPatterns")) || [];
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let editingPatternIndex = null;
let selectedColor = null;


const projectForm = document.getElementById("project-form");
const projectList = document.getElementById("project-list");
const wipsCount = document.getElementById("wips-count");
const completedCount = document.getElementById("completed-count");

const todoList = document.getElementById("todo-list");
const todoInput = document.getElementById("to-do");
const addTodoButton = document.getElementById("add-todo");

const galleryList = document.getElementById("gallery-list");

const rowCounter = document.getElementById("row-count");
const operationButtons = document.querySelectorAll(".operation");

const gridRows = document.getElementById("grid-rows");
const gridColumns = document.getElementById("grid-columns");
const createGrid = document.getElementById("create-grid");
const gridContainer = document.getElementById("stitch-grid")
const columnNumbers = document.getElementById("column-numbers");
const rowNumbersRight = document.getElementById("row-numbers-right");
const resetGrid = document.getElementById("reset-grid");
const patternName = document.getElementById("pattern-name");
const savePattern = document.getElementById("save-pattern");
const savedPatternList = document.getElementById("saved-pattern-list");

const gridPalette = document.querySelector(".grid-palette");
const colorOptions = document.querySelectorAll(".color-option");


function updateDashboardCounts() {

    if (wipsCount) {
        wipsCount.textContent = projects.filter(function(project) {
            return project.status === "In progress";
        }).length;
    }

    if (completedCount) {
        completedCount.textContent = projects.filter(function(project) {
            return project.status === "Completed";
        }).length;
    }

}

todos = todos.filter(function(todo) {
    return !todo.completed;
});

localStorage.setItem("todos", JSON.stringify(todos));

function displayTodos() {

    todoList.innerHTML = "";

    todos.forEach(function(todo, index) {

        const listItem = document.createElement("li");
        listItem.textContent = todo.text;

        if (todo.completed) {
            listItem.classList.add("completed");
        }

        listItem.addEventListener("click", function() {

            if (todo.completed) {
                todos.splice(index, 1);
            } else {
                todo.completed = true;
            }

            localStorage.setItem("todos", JSON.stringify(todos));

            displayTodos();
        });

        todoList.appendChild(listItem);
    });
}



    function addTodo() {

        const taskText = todoInput.value.trim();

        if (taskText === "") {
            return;
        }

        const newTodo = {
            text: taskText,
            completed: false
        };

        todos.push(newTodo);

        localStorage.setItem("todos", JSON.stringify(todos));

        todoInput.value = "";

        displayTodos();
    }


    //button

    if (addTodoButton && todoInput && todoList) {

        addTodoButton.addEventListener("click", addTodo);

        //enter-option

        todoInput.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {
                addTodo();
            }

        });

        displayTodos();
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

            localStorage.setItem("projects", JSON.stringify(projects));

            updateDashboardCounts();
            displayProjects();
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

                updateDashboardCounts();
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

updateDashboardCounts();

//gallery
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

 //tools-tab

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

//row counter
if (rowCounter) {
    rowCounter.textContent = rowCount;
}

if (rowCounter) {
    operationButtons.forEach(function(button) {
        button.addEventListener("click", function() {

            const action = button.dataset.action;

            if (action === "increase") {
                rowCount++;
            } else if (action === "decrease") {
                if (rowCount > 0) {
                    rowCount--;
                }
            } else if (action === "reset") {
                rowCount = 0;
            }

            rowCounter.textContent = rowCount;
            localStorage.setItem("rowCount", JSON.stringify(rowCount));

        });
    });
}

//pattern grid
if (createGrid) {
    createGrid.addEventListener("click", function() {

        const rows = Number(gridRows.value);
        const columns = Number(gridColumns.value);

        gridContainer.innerHTML = "";
        columnNumbers.innerHTML = "";
        rowNumbersRight.innerHTML = "";

        gridContainer.style.gridTemplateColumns = `repeat(${columns}, 25px)`;
        columnNumbers.style.gridTemplateColumns = `repeat(${columns}, 25px)`;
        rowNumbersRight.style.gridTemplateRows = `repeat(${rows}, 25px)`;

        for (let column = columns; column >= 1; column--) {
            const number = document.createElement("span");
            number.textContent = column;
            columnNumbers.appendChild(number);
        }

        for (let row = rows; row >= 1; row--) {
            const number = document.createElement("span");
            number.textContent = row;
            rowNumbersRight.appendChild(number);
        }

        for (let row = 0; row < rows; row++) {
            for (let column = 0; column < columns; column++) {

                const cell = document.createElement("div");
                cell.classList.add("grid-cell");

                cell.addEventListener("click", function() {
                    if (selectedColor !== null) {
                        cell.style.backgroundColor = selectedColor;
                    }
                });

                cell.addEventListener("click", function() {

                    if (selectedColor === null) {
                        return;
                    }

                    if (cell.dataset.color === selectedColor) {
                        cell.style.backgroundColor = "";
                        delete cell.dataset.color;
                    } else {
                        cell.style.backgroundColor = selectedColor;
                        cell.dataset.color = selectedColor;
                    }

                });

                gridContainer.appendChild(cell);

            }
        }

        gridPalette.style.display = "flex";

    });
}

if (resetGrid) {
    resetGrid.addEventListener("click", function() {
        gridContainer.innerHTML = "";
        columnNumbers.innerHTML = "";
        rowNumbersRight.innerHTML = "";

        gridPalette.style.display = "none";
    });
}

if (savePattern) {
    savePattern.addEventListener("click", function() {

        const pattern = {
            name: patternName.value,
            rows: Number(gridRows.value),
            columns: Number(gridColumns.value),
            cells: Array.from(gridContainer.children).map(function(cell) {
                return cell.dataset.color || null;
            })
        };

        console.log("Pattern:", pattern);
        console.log("Saved patterns:", savedPatterns);

        if (editingPatternIndex === null) {
            savedPatterns.push(pattern);
        } else {
            savedPatterns[editingPatternIndex] = pattern;
        }

        localStorage.setItem("savedPatterns", JSON.stringify(savedPatterns));

        editingPatternIndex = null;

        console.log("Saved patterns after editing:", savedPatterns);

        displaySavedPatterns();

    });
}

function displaySavedPatterns() {

    savedPatternList.innerHTML = "";

    savedPatterns.forEach(function(pattern, index) {

        const patternCard = document.createElement("div");
        patternCard.classList.add("saved-pattern-card");

        const patternTitle = document.createElement("h4");
        patternTitle.textContent = pattern.name;

        const patternDetails = document.createElement("p");
        patternDetails.textContent = `${pattern.rows} rows × ${pattern.columns} columns`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.classList.add("delete-pattern-button");

        deleteButton.addEventListener("click", function() {

            event.stopPropagation();

            savedPatterns.splice(index, 1);

            localStorage.setItem("savedPatterns", JSON.stringify(savedPatterns));

            displaySavedPatterns();
        });

        patternCard.appendChild(patternTitle);
        patternCard.appendChild(patternDetails);
        patternCard.appendChild(deleteButton);

        patternCard.addEventListener("click", function() {
            loadSavedPattern(index);
        });

        savedPatternList.appendChild(patternCard);

    });

}

displaySavedPatterns();

function loadSavedPattern(index) {
    const pattern = savedPatterns[index];

    // pattern details
    patternName.value = pattern.name;
    gridRows.value = pattern.rows;
    gridColumns.value = pattern.columns;

    editingPatternIndex = index;

    createGrid.click();

    const cells = document.querySelectorAll("#stitch-grid .grid-cell");

    if (pattern.cells) {
        pattern.cells.forEach(function(color, index) {
            if (color && cells[index]) {
                cells[index].style.backgroundColor = color;
                cells[index].dataset.color = color;
            }
        });
    }
}

colorOptions.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedColor = button.dataset.color;

        colorOptions.forEach(function(option) {
            option.classList.remove("active");
        });

        button.classList.add("active");

    });

});