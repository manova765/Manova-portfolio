// Animate skills on page load

document.addEventListener("DOMContentLoaded", () => {

  const skills = document.querySelectorAll(".skill-card");

  skills.forEach((card, index) => {

    setTimeout(() => {

      card.style.opacity = "1";

      card.style.transform = "scale(1)";

    }, index * 300); // Stagger animation

  });

});