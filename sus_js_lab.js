let myName = "Christian";
let myAge = 22;

function greetUser(name, age) {
  return `Hello, I am ${name} and I am ${age} years old.`;
}

console.log(greetUser(myName, myAge));
document.getElementById("greeting").textContent = greetUser(myName, myAge);

const button = document.getElementById("colorBtn");
const colorLabel = document.getElementById("colorText");

function makeRandomColor() {
  return "#" + Math.floor(Math.random() * 16777215).toString(16);
}

button.addEventListener("click", () => {
  console.log("Button clicked! Making a new color...");
  const newColor = makeRandomColor();
  console.log("New color is:", newColor);
  document.body.style.backgroundColor = newColor;
  colorLabel.textContent = "Current Color: " + newColor;
  console.log("Background updated to", newColor);
});
