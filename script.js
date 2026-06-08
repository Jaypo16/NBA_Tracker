const form = document.getElementById("statForm");
const statsTable = document.getElementById("statsTable");
const searchPlayer = document.getElementById("searchPlayer");
const nbaSearch = document.getElementById("nbaSearch");
const nbaResult = document.getElementById("nbaResult");

let players = [];

// Search your added players
searchPlayer.addEventListener("input", function () {
  displayPlayers(searchPlayer.value);
});

// Search NBA players from playersData.js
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
        <h3>${foundPlayer.name}</h3>
        <p><strong>Team:</strong> ${foundPlayer.team}</p>
        <p><strong>PTS:</strong> ${foundPlayer.points}</p>
        <p><strong>REB:</strong> ${foundPlayer.rebounds}</p>
        <p><strong>AST:</strong> ${foundPlayer.assists}</p>
        <p><strong>STL:</strong> ${foundPlayer.steals}</p>
        <p><strong>BLK:</strong> ${foundPlayer.blocks}</p>
      </div>
    `;
  } else {
    nbaResult.innerHTML = "<p>No player found.</p>";
  }
});

// Add player stats
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const player = {
    name: document.getElementById("playerName").value,
    points: Number(document.getElementById("points").value) || 0,
    rebounds: Number(document.getElementById("rebounds").value) || 0,
    assists: Number(document.getElementById("assists").value) || 0,
    steals: Number(document.getElementById("steals").value) || 0,
    blocks: Number(document.getElementById("blocks").value) || 0
  };

  players.push(player);

  displayPlayers(searchPlayer.value);

  form.reset();
});

// Display your added players
function displayPlayers(searchTerm = "") {
  statsTable.innerHTML = "";

  const filteredPlayers = players.filter(function (player) {
    return player.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
  });

  filteredPlayers.forEach(function (player, index) {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${player.name}</td>
      <td>${player.points}</td>
      <td>${player.rebounds}</td>
      <td>${player.assists}</td>
      <td>${player.steals}</td>
      <td>${player.blocks}</td>
      <td>
        <button onclick="deletePlayer(${index})">
          Delete
        </button>
      </td>
    `;

    statsTable.appendChild(row);
  });
}

// Delete your added player
function deletePlayer(index) {
  const confirmDelete = confirm(
    "Are you sure you want to delete this player?"
  );

  if (confirmDelete) {
    players.splice(index, 1);
    displayPlayers(searchPlayer.value);
  }
}