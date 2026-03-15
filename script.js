const moonPortal = document.getElementById("moonPortal");

if (moonPortal) {
  moonPortal.addEventListener("click", () => {
    document.body.classList.add("portal-zoom");
    window.setTimeout(() => {
      window.location.href = "choose-path.html";
    }, 1100);
  });

  const updateMoonParallax = () => {
    const shift = Math.max(-window.scrollY * 0.16, -120);
    moonPortal.style.setProperty("--moon-shift", `${shift}px`);
  };

  updateMoonParallax();
  window.addEventListener("scroll", updateMoonParallax, { passive: true });
}

const choiceCards = document.querySelectorAll(".path-card");

choiceCards.forEach((card) => {
  if (card.closest(".path-grid-hands")) {
    return;
  }

  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
    card.style.transform = `translateY(-8px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

if (document.body.classList.contains("page-choice")) {
  const background = document.querySelector(".choice-background");

  const updateChoiceParallax = () => {
    if (!background) return;
    const y = window.scrollY * -0.08;
    background.style.transform = `translateY(${y}px) scale(1.04)`;
  };

  updateChoiceParallax();
  window.addEventListener("scroll", updateChoiceParallax, { passive: true });
}
