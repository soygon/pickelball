let currentPlayers = [];
let currentMatches = [];
let currentLeagueId = null;

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function showModal(message, onConfirm) {
    const modal = document.getElementById('modal');
    const modalMessage = document.getElementById('modal-message');
    const confirmBtn = document.getElementById('modal-confirm');
    const cancelBtn = document.getElementById('modal-cancel');

    modalMessage.textContent = message;
    modal.classList.add('active');

    confirmBtn.onclick = () => {
        modal.classList.remove('active');
        if (onConfirm) onConfirm();
    };

    cancelBtn.onclick = () => {
        modal.classList.remove('active');
    };
}

function renderNamesForm(count) {
    const container = document.getElementById('names-inputs');
    container.innerHTML = '';

    for (let i = 1; i <= count; i++) {
        const div = document.createElement('div');
        div.className = 'name-input-group';
        
        const label = document.createElement('label');
        label.textContent = `Jugador ${i}:`;
        
        const input = document.createElement('input');
        input.type = 'text';
        input.required = true;
        input.placeholder = `Nombre jugador ${i}`;
        input.dataset.index = i;
        
        div.appendChild(label);
        div.appendChild(input);
        container.appendChild(div);
    }
}

function renderMatches() {
    const container = document.getElementById('matches-list');
    container.innerHTML = '';

    currentMatches.forEach(match => {
        const div = document.createElement('div');
        div.className = 'match-item';
        if (match.scoreA !== null && match.scoreB !== null) {
            div.classList.add('completed');
        }

        const header = document.createElement('div');
        header.className = 'match-header';
        header.textContent = `Ronda ${match.round} - Partido ${match.id}`;

        const teams = document.createElement('div');
        teams.className = 'match-teams';

        const teamA = document.createElement('div');
        teamA.className = 'team';
        teamA.textContent = `${match.teamA[0]} + ${match.teamA[1]}`;

        const scoreInputs = document.createElement('div');
        scoreInputs.className = 'score-inputs';

        const inputA = document.createElement('input');
        inputA.type = 'number';
        inputA.min = '0';
        inputA.placeholder = '0';
        inputA.value = match.scoreA !== null ? match.scoreA : '';
        inputA.dataset.matchId = match.id;
        inputA.dataset.team = 'A';

        const separator = document.createElement('span');
        separator.className = 'score-separator';
        separator.textContent = '-';

        const inputB = document.createElement('input');
        inputB.type = 'number';
        inputB.min = '0';
        inputB.placeholder = '0';
        inputB.value = match.scoreB !== null ? match.scoreB : '';
        inputB.dataset.matchId = match.id;
        inputB.dataset.team = 'B';

        scoreInputs.appendChild(inputA);
        scoreInputs.appendChild(separator);
        scoreInputs.appendChild(inputB);

        const teamB = document.createElement('div');
        teamB.className = 'team';
        teamB.textContent = `${match.teamB[0]} + ${match.teamB[1]}`;

        teams.appendChild(teamA);
        teams.appendChild(scoreInputs);
        teams.appendChild(teamB);

        div.appendChild(header);
        div.appendChild(teams);
        container.appendChild(div);

        inputA.addEventListener('change', handleScoreChange);
        inputB.addEventListener('change', handleScoreChange);
    });
}

function handleScoreChange(event) {
    const matchId = parseInt(event.target.dataset.matchId);
    const team = event.target.dataset.team;
    const value = event.target.value ? parseInt(event.target.value) : null;

    const match = currentMatches.find(m => m.id === matchId);
    if (match) {
        if (team === 'A') {
            match.scoreA = value;
        } else {
            match.scoreB = value;
        }
        
        renderMatches();
        renderStandings();
    }
}

function renderStandings() {
    const container = document.getElementById('standings-table');
    const standings = calculateStandings(currentPlayers, currentMatches);

    let html = `
        <table>
            <thead>
                <tr>
                    <th>Pos</th>
                    <th>Jugador</th>
                    <th>PJ</th>
                    <th>PG</th>
                    <th>PP</th>
                    <th>PF</th>
                    <th>PC</th>
                    <th>Dif</th>
                    <th>%</th>
                </tr>
            </thead>
            <tbody>
    `;

    standings.forEach((stat, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${stat.player}</strong></td>
                <td>${stat.played}</td>
                <td>${stat.won}</td>
                <td>${stat.lost}</td>
                <td>${stat.pointsFor}</td>
                <td>${stat.pointsAgainst}</td>
                <td>${stat.pointsDiff > 0 ? '+' : ''}${stat.pointsDiff}</td>
                <td>${stat.winPercentage}%</td>
            </tr>
        `;
    });

    html += '</tbody></table>';
    container.innerHTML = html;
}

function renderHistory() {
    getAllLeagues().then(leagues => {
        const container = document.getElementById('history-list');
        
        if (leagues.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>No hay liguillas guardadas</p></div>';
            return;
        }

        leagues.sort((a, b) => new Date(b.date) - new Date(a.date));

        let html = '';
        leagues.forEach(league => {
            html += `
                <div class="history-item">
                    <div class="history-info">
                        <h3>${formatDate(league.date)}</h3>
                        <p>${league.players.length} jugadores - ${league.matches.length} partidos</p>
                    </div>
                    <div class="history-actions">
                        <button class="btn btn-info" onclick="viewLeagueDetail(${league.id})">Ver detalle</button>
                        <button class="btn btn-danger" onclick="confirmDeleteLeague(${league.id})">Eliminar</button>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    });
}

function viewLeagueDetail(leagueId) {
    getLeagueById(leagueId).then(league => {
        const container = document.getElementById('detail-content');
        
        let matchesHtml = '<div class="detail-section"><h3>Partidos</h3>';
        league.matches.forEach(match => {
            matchesHtml += `
                <div class="match-item completed">
                    <div class="match-header">Ronda ${match.round} - Partido ${match.id}</div>
                    <div class="match-teams">
                        <div class="team">${match.teamA[0]} + ${match.teamA[1]}</div>
                        <div><strong>${match.scoreA} - ${match.scoreB}</strong></div>
                        <div class="team">${match.teamB[0]} + ${match.teamB[1]}</div>
                    </div>
                </div>
            `;
        });
        matchesHtml += '</div>';

        let standingsHtml = '<div class="detail-section"><h3>Clasificación final</h3>';
        standingsHtml += `
            <table>
                <thead>
                    <tr>
                        <th>Pos</th>
                        <th>Jugador</th>
                        <th>PJ</th>
                        <th>PG</th>
                        <th>PP</th>
                        <th>PF</th>
                        <th>PC</th>
                        <th>Dif</th>
                        <th>%</th>
                    </tr>
                </thead>
                <tbody>
        `;

        league.standings.forEach((stat, index) => {
            standingsHtml += `
                <tr>
                    <td>${index + 1}</td>
                    <td><strong>${stat.player}</strong></td>
                    <td>${stat.played}</td>
                    <td>${stat.won}</td>
                    <td>${stat.lost}</td>
                    <td>${stat.pointsFor}</td>
                    <td>${stat.pointsAgainst}</td>
                    <td>${stat.pointsDiff > 0 ? '+' : ''}${stat.pointsDiff}</td>
                    <td>${stat.winPercentage}%</td>
                </tr>
            `;
        });

        standingsHtml += '</tbody></table></div>';

        container.innerHTML = matchesHtml + standingsHtml;
        showScreen('screen-detail');
    });
}

function confirmDeleteLeague(leagueId) {
    showModal('¿Estás seguro de que quieres eliminar esta liguilla?', () => {
        deleteLeague(leagueId).then(() => {
            renderHistory();
        });
    });
}

function renderStats() {
    getAllLeagues().then(leagues => {
        const monthFilter = document.getElementById('month-filter').value;
        const stats = calculateGlobalStats(leagues, monthFilter);
        const container = document.getElementById('stats-table');

        if (stats.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>No hay estadísticas disponibles</p></div>';
            return;
        }

        let html = `
            <table>
                <thead>
                    <tr>
                        <th>Pos</th>
                        <th>Jugador</th>
                        <th>PJ</th>
                        <th>PG</th>
                        <th>PP</th>
                        <th>PF</th>
                        <th>PC</th>
                        <th>Dif</th>
                        <th>%</th>
                        <th>Media PF</th>
                    </tr>
                </thead>
                <tbody>
        `;

        stats.forEach((stat, index) => {
            html += `
                <tr>
                    <td>${index + 1}</td>
                    <td><strong>${stat.player}</strong></td>
                    <td>${stat.totalPlayed}</td>
                    <td>${stat.totalWon}</td>
                    <td>${stat.totalLost}</td>
                    <td>${stat.totalPointsFor}</td>
                    <td>${stat.totalPointsAgainst}</td>
                    <td>${stat.totalPointsDiff > 0 ? '+' : ''}${stat.totalPointsDiff}</td>
                    <td>${stat.winPercentage}%</td>
                    <td>${stat.avgPointsPerMatch}</td>
                </tr>
            `;
        });

        html += '</tbody></table>';
        container.innerHTML = html;
    });
}

function populateMonthFilter() {
    getAllLeagues().then(leagues => {
        const select = document.getElementById('month-filter');
        const months = getAvailableMonths(leagues);
        
        select.innerHTML = '<option value="">Todos</option>';
        
        months.forEach(month => {
            const option = document.createElement('option');
            option.value = month;
            const [year, monthNum] = month.split('-');
            const date = new Date(year, monthNum - 1);
            option.textContent = date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long' });
            select.appendChild(option);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initDB().then(() => {
        document.getElementById('form-players-count').addEventListener('submit', (e) => {
            e.preventDefault();
            const count = parseInt(document.getElementById('players-count').value);
            
            if (count < 4 || count > 8) {
                alert('El número de jugadores debe estar entre 4 y 8');
                return;
            }

            renderNamesForm(count);
            showScreen('screen-names');
        });

        document.getElementById('form-names').addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = document.querySelectorAll('#names-inputs input');
            const players = [];
            const names = new Set();

            inputs.forEach(input => {
                const name = input.value.trim();
                if (!name) {
                    alert('Todos los nombres son obligatorios');
                    return;
                }
                if (names.has(name.toLowerCase())) {
                    alert('No se pueden repetir nombres');
                    return;
                }
                players.push(name);
                names.add(name.toLowerCase());
            });

            if (players.length !== inputs.length) return;

            currentPlayers = players;
            currentMatches = generateMatches(players);
            
            renderMatches();
            renderStandings();
            showScreen('screen-matches');
        });

        document.getElementById('btn-back-initial').addEventListener('click', () => {
            showScreen('screen-initial');
        });

        document.getElementById('btn-new-league').addEventListener('click', () => {
            showModal('¿Quieres iniciar una nueva liguilla?', () => {
                currentPlayers = [];
                currentMatches = [];
                document.getElementById('form-players-count').reset();
                document.getElementById('form-names').reset();
                showScreen('screen-initial');
            });
        });

        document.getElementById('btn-save-league').addEventListener('click', () => {
            const completedMatches = currentMatches.filter(m => m.scoreA !== null && m.scoreB !== null);
            
            if (completedMatches.length === 0) {
                alert('Debes completar al menos un partido para guardar la liguilla');
                return;
            }

            const leagueData = {
                date: getCurrentDate(),
                players: currentPlayers,
                matches: currentMatches,
                standings: calculateStandings(currentPlayers, currentMatches)
            };

            saveLeague(leagueData).then(() => {
                alert('Liguilla guardada correctamente');
            }).catch(err => {
                alert('Error al guardar la liguilla: ' + err);
            });
        });

        document.getElementById('btn-show-history').addEventListener('click', () => {
            renderHistory();
            showScreen('screen-history');
        });

        document.getElementById('btn-back-history').addEventListener('click', () => {
            showScreen('screen-initial');
        });

        document.getElementById('btn-show-stats').addEventListener('click', () => {
            populateMonthFilter();
            renderStats();
            showScreen('screen-stats');
        });

        document.getElementById('btn-back-stats').addEventListener('click', () => {
            showScreen('screen-initial');
        });

        document.getElementById('btn-back-detail').addEventListener('click', () => {
            showScreen('screen-history');
        });

        document.getElementById('month-filter').addEventListener('change', () => {
            renderStats();
        });
    });
});
