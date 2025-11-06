const btn = document.getElementById("btn");
const colorCode = document.getElementById("color-code");
const container = document.getElementById("container");

btn.addEventListener("click", () => {
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.background = randomColor;
  container.style.background = randomColor;
  colorCode.textContent = `Current Color: ${randomColor}`;
});