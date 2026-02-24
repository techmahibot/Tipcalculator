const button = document.getElementById("calculate");

button.addEventListener("click", function () {
  const bill = document.getElementById("bill").value;
  const tip = document.getElementById("tip").value;

  const total = bill * (1 + tip / 100);

  document.getElementById("total").innerText = total.toFixed(2);
});