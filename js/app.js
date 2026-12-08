(() => {
  function setupAccordion(id) {
    const group = document.getElementById(id);
    if (!group) return;
    const cards = [...group.querySelectorAll(".accordion-card")];

    function activateCard(selectedIndex) {
      cards.forEach((card, index) => {
        const active = index === selectedIndex;
        card.classList.toggle("active", active);
        card.setAttribute("aria-expanded", String(active));
      });
    }

    cards.forEach((card, index) => {
      card.addEventListener("click", () => activateCard(index));
      card.addEventListener("keydown", event => {
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          event.preventDefault();
          const next = (index + 1) % cards.length;
          cards[next].focus();
          activateCard(next);
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          event.preventDefault();
          const previous = (index - 1 + cards.length) % cards.length;
          cards[previous].focus();
          activateCard(previous);
        }
        if (event.key === "Home") {
          event.preventDefault();
          cards[0].focus();
          activateCard(0);
        }
        if (event.key === "End") {
          event.preventDefault();
          cards[cards.length - 1].focus();
          activateCard(cards.length - 1);
        }
      });
    });
  }

  setupAccordion("basic-accordion");
  setupAccordion("premium-accordion");
})();
