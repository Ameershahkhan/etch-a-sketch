const setDimensions = document.querySelector(".set-dimension");
const resetBtn = document.querySelector(".reset");
const gridContainer = document.querySelector(".grid-container");
const randomRgbBtn = document.querySelector(".random-rgb");
const sameColorBtn = document.querySelector(".random-off");
let dimensions = 16;
let generateRandomColor = false;

randomRgbBtn.addEventListener("click", () => {
    generateRandomColor = true;
});

sameColorBtn.addEventListener("click", () => {
    generateRandomColor = false;
});

// create a 16x16 grid inside the gridContainer div
function generateGrid(dimension){
        for(let i = 0; i < dimension; i++){
            // create a div per row
            const rowContainer = document.createElement("div");
            rowContainer.classList.add("row-container");

                for(let j = 0; j < dimension; j++){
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
    if (generateRandomColor){
        const red = Math.floor(Math.random() * 255);
        const green = Math.floor(Math.random() * 255);
        const blue = Math.floor(Math.random() * 255);

        targetElement.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
    }else{
        targetElement.style.backgroundColor = "#FCFCFF";
    }
    
});

// change the background color back

resetBtn.addEventListener("click", () => {
    const squareBoxes = document.querySelectorAll(".square");
    squareBoxes.forEach(box => {
        box.style.backgroundColor = "#457B9D";
    });

});


// ask the user for the number
setDimensions.addEventListener("click", (e) => {
        let userNumber = prompt("Enter a number (1-100)");
        userNumber = Number(userNumber);

    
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
