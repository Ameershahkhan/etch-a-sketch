const setDimensions = document.querySelector(".set-dimension");
const resetBtn = document.querySelector(".reset");
const gridContainer = document.querySelector(".grid-container");
let dimensions = 16;

// create a 16x16 grid inside the gridContainer div
function generateGrid(dimension){
        for(let i = 0; i < dimensions; i++){
            // create a div per row
            const rowContainer = document.createElement("div");
            rowContainer.classList.add("row-container");

                for(let j = 0; j < dimensions; j++){
                    // create a square and add a class
                    const square = document.createElement("div");
                    square.classList.add("square");

                    // append the square inside the rowContainer div
                    rowContainer.appendChild(square);
                }

            // append the row inside the gridContainer
            gridContainer.appendChild(rowContainer);
    }

}

generateGrid(dimensions);

// apply hover effect on each square using the event-delegation

gridContainer.addEventListener("mouseover", (e) => {
    const targetElement = e.target;
    targetElement.classList.add("change-bg-of-square");
});

// change the background color back

resetBtn.addEventListener("click", () => {
    const squareBoxes = document.querySelectorAll(".square");
    squareBoxes.forEach(box => {
        box.classList.remove("change-bg-of-square");
    });

});


// ask the user for the number
setDimensions.addEventListener("click", (e) => {
        let userNumber = prompt("Enter a number (1-100)");
        userNumber = Number(userNumber);

        console.log(userNumber);
        while ( userNumber === 0 
            || (!Number.isFinite(userNumber)) 
            || userNumber < 0 || userNumber > 100
        ){
            userNumber = +prompt("Please Enter the valid number (1-100)");
        }
        gridContainer.replaceChildren();
        dimensions = userNumber;
        generateGrid(dimensions);
        
});
