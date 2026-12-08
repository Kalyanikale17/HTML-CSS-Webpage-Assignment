
function createDiv(width, height, text) {

    // Create a new div element
    let newDiv = document.createElement("div");

    // Set width and height in pixels
    newDiv.style.width = width + "px";
    newDiv.style.height = height + "px";

    // Set text inside the div
    newDiv.textContent = text;

    // Add new div inside container
    let container = document.getElementById("container");
    container.appendChild(newDiv);
}

// Function calling example
createDiv(200, 100, "Hello! I am a new Div");
