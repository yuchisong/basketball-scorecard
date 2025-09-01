(() => {
  // State
  const scores = {
    home: 0,
    guest: 0
  };

  // Elements
  const $home = document.getElementById("homeScore");
  const $guest = document.getElementById("guestScore");
  const $reset = document.getElementById("resetBtn");
  const $buttons = document.querySelectorAll(".btn-add");

  // Render helper
  function render() {
    $home.textContent = scores.home;
    $guest.textContent = scores.guest;
  }

  // Update helper
  function addPoints(team, pts) {
    if (!["home", "guest"].includes(team)) return;
    const delta = Number(pts) || 0;
    scores[team] += delta;
    render();
  }

  // Wire buttons
  $buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const team = btn.dataset.team;      // "home" | "guest"
      const points = btn.dataset.points;  // "1" | "2" | "3"
      addPoints(team, points);
    });
  });

  // Reset
  $reset.addEventListener("click", () => {
    scores.home = 0;
    scores.guest = 0;
    render();
  });

  // Initial paint
  render();
})();
