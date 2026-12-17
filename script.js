document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("demoButton").addEventListener("click", function () {
  document.getElementById("message").textContent =
    "It works! Your static website JavaScript is running.";
});
