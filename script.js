const setDimensions = document.querySelector(".set-dimension");
const resetBtn = document.querySelector(".reset");
const gridContainer = document.querySelector(".grid-container");


// create a 16x16 grid inside the gridContainer div

for(let i = 0; i < 16; i++){
    for(let j = 0; j< 16; j++){
        // create a square and add a class
        const square = document.createElement("div");
        square.classList.add("square");

        // append the square inside the grid container
        gridContainer.appendChild(square);
    }
}