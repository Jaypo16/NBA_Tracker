const nbaSearch = document.getElementById("nbaSearch");
const nbaResult = document.getElementById("nbaResult");

nbaSearch.addEventListener("input", function () {
  const searchTerm = nbaSearch.value.toLowerCase();

  if (searchTerm === "") {
    nbaResult.innerHTML = "";
    return;
  }

  const foundPlayer = nbaPlayers.find(function (player) {
    return player.name.toLowerCase().includes(searchTerm);
  });

  if (foundPlayer) {
    nbaResult.innerHTML = `
      <div class="player-card">
        <img
          src="${foundPlayer.image}"
          alt="${foundPlayer.name}"
          class="player-img"
        >

        <h3>${foundPlayer.name}</h3>

        <p><strong>Current Team:</strong> ${foundPlayer.team}</p>

        <p><strong>Career Teams:</strong></p>

        <ul class="career-teams">
          ${foundPlayer.careerTeams
            .map(function (team) {
              return `<li>${team}</li>`;
            })
            .join("")}
        </ul>

        <div class="stats-grid">
          <div class="stat-box">
            <strong>PTS</strong>
            <span>${foundPlayer.points}</span>
          </div>

          <div class="stat-box">
            <strong>REB</strong>
            <span>${foundPlayer.rebounds}</span>
          </div>

          <div class="stat-box">
            <strong>AST</strong>
            <span>${foundPlayer.assists}</span>
          </div>

          <div class="stat-box">
            <strong>STL</strong>
            <span>${foundPlayer.steals}</span>
          </div>

          <div class="stat-box">
            <strong>BLK</strong>
            <span>${foundPlayer.blocks}</span>
          </div>
        </div>
      </div>
    `;
  } else {
    nbaResult.innerHTML = "<p>No player found.</p>";
  }
});