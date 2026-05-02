// Smooth scroll
document.querySelectorAll(".btn[data-target]").forEach(button => {
  button.addEventListener("click", () => {
    const target = button.getAttribute("data-target");
    document.getElementById(target).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Reveal hidden message
const revealBtn = document.getElementById("revealBtn");
const hiddenMessage = document.getElementById("hiddenMessage");

revealBtn.addEventListener("click", () => {
  hiddenMessage.style.display = "block";
  revealBtn.style.display = "none";
});