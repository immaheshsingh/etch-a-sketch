const container = document.querySelector("#grid-container");

const button = document.querySelector("#size-btn");
button.addEventListener("click",function(){

    
    let size = prompt("Enter grid size:");
    let gridSize = Number(size);

    if (
    !Number.isInteger(gridSize)||
    size === null ||
    isNaN(gridSize) ||
    gridSize < 1 ||
    gridSize > 100
) {
    alert("Please enter a number between 1 and 100");
    return;
}

    container.innerHTML = "";

    let squareSize = 396/gridSize; 
    for (let i = 0; i < gridSize*gridSize; i++) {

    const square = document.createElement("div");
    square.style.width = `${squareSize}px`
    square.style.height = `${squareSize}px`
    square.style.backgroundColor = "red";
    container.appendChild(square);

    let hoverCount = 0;

        let red = Math.floor(Math.random() * 256);
        let green = Math.floor(Math.random() * 256);
        let blue = Math.floor(Math.random() * 256);
        let randomColor = `rgb(${red}, ${green}, ${blue})`;

     square.addEventListener("mouseenter",function(){
        
        red = Math.floor(red * 0.9);
        green = Math.floor(green * 0.9);
        blue = Math.floor(blue * 0.9);
        let darkenColor = `rgb(${red}, ${green}, ${blue})`;
        square.style.backgroundColor = darkenColor;
        hoverCount++;


     });

}

});