const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile menu toggle
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Card click animation
const cards = document.querySelectorAll(".card, .pack");

cards.forEach(card => {
  card.addEventListener("click", () => {
    // Add "active" class for animation
    card.classList.add("active");

    // Remove class after 500ms for a smooth effect
    setTimeout(() => {
      card.classList.remove("active");
    }, 500);
  });
});
