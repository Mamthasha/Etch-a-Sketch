const gridcontainer = document.getElementById("grid");
const btn = document.getElementById("btn");

//function to create grid
function createGrid(num) {
  gridcontainer.innerHTML = "";
  gridcontainer.style.gridTemplateColumns = `repeat(${num}, 1fr)`;
  gridcontainer.style.gridTemplateRows = `repeat(${num}, 1fr)`;

  for (let i = 0; i < num * num; i++) {
    const square = document.createElement("div");
    square.classList.add("gridsquare");

    //add hover effect
    square.addEventListener("mouseover", () => {
      square.classList.add("colored");
    });

    gridcontainer.appendChild(square);
  }
}

//initial grid (16x16)
createGrid(16);

//button click to change size
btn.addEventListener("click", () => {
  let num = prompt("Enter number of squares per side for the new grid");
  if (num > 100) {
    alert("Give numbers within 100");
    return;
  }
  createGrid(num);
});
