const setDimensions = document.querySelector(".set-dimension");
const resetBtn = document.querySelector(".reset");
const gridContainer = document.querySelector(".grid-container");


// create a 16x16 grid inside the gridContainer div

for(let i = 0; i < 50; i++){
    // create a div per row
    const rowContainer = document.createElement("div");
    rowContainer.classList.add("row-container");

    for(let j = 0; j< 50; j++){
        // create a square and add a class
        const square = document.createElement("div");
        square.classList.add("square");

        // append the square inside the rowContainer div
        rowContainer.appendChild(square);
    }

    // append the row inside the gridContainer
    gridContainer.appendChild(rowContainer);
}

// apply hover effect on each square using the event-delegation

gridContainer.addEventListener("mouseover", (e) => {
    const targetElement = e.target;
    targetElement.classList.add("change-bg-of-square");
});



