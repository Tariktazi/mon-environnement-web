
const testButton = document.getElementById("testButton");
const message = document.getElementById("message");

testButton.addEventListener("click", () => {
  message.textContent = "Bravo ! Ton application fonctionne correctement.";
  message.style.color = "#16a085";
});
