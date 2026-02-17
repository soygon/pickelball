function generateMatches(players) {
    const numPlayers = players.length;
    const matches = [];
    let matchId = 1;

    if (numPlayers === 4) {
        const combinations = [
            [[0,1], [2,3]],
            [[0,2], [1,3]],
            [[0,3], [1,2]]
        ];
        
        combinations.forEach((combo, round) => {
            matches.push({
                id: matchId++,
                round: round + 1,
                teamA: [players[combo[0][0]], players[combo[0][1]]],
                teamB: [players[combo[1][0]], players[combo[1][1]]],
                scoreA: null,
                scoreB: null
            });
        });
    } else if (numPlayers === 5) {
        const matchConfigs = [
            [[0,1], [2,3]],
            [[0,2], [3,4]],
            [[0,3], [1,4]],
            [[0,4], [2,3]],
            [[1,2], [3,4]],
            [[1,3], [0,2]],
            [[1,4], [2,3]],
            [[2,4], [0,1]]
        ];
        
        matchConfigs.forEach((combo, round) => {
            matches.push({
                id: matchId++,
                round: round + 1,
                teamA: [players[combo[0][0]], players[combo[0][1]]],
                teamB: [players[combo[1][0]], players[combo[1][1]]],
                scoreA: null,
                scoreB: null
            });
        });
    } else if (numPlayers === 6) {
        const matchConfigs = [
            [[0,1], [2,3]],
            [[4,5], [0,2]],
            [[1,3], [4,5]],
            [[0,3], [1,4]],
            [[2,5], [0,4]],
            [[1,2], [3,5]],
            [[0,5], [1,4]],
            [[2,3], [0,1]],
            [[4,5], [2,4]]
        ];
        
        matchConfigs.forEach((combo, round) => {
            matches.push({
                id: matchId++,
                round: round + 1,
                teamA: [players[combo[0][0]], players[combo[0][1]]],
                teamB: [players[combo[1][0]], players[combo[1][1]]],
                scoreA: null,
                scoreB: null
            });
        });
    } else if (numPlayers === 7) {
        const matchConfigs = [
            [[0,1], [2,3]],
            [[4,5], [0,6]],
            [[1,2], [3,4]],
            [[5,6], [0,2]],
            [[1,3], [4,6]],
            [[0,4], [2,5]],
            [[1,6], [3,5]],
            [[0,3], [2,6]],
            [[1,4], [5,6]],
            [[0,5], [2,4]]
        ];
        
        matchConfigs.forEach((combo, round) => {
            matches.push({
                id: matchId++,
                round: round + 1,
                teamA: [players[combo[0][0]], players[combo[0][1]]],
                teamB: [players[combo[1][0]], players[combo[1][1]]],
                scoreA: null,
                scoreB: null
            });
        });
    } else if (numPlayers === 8) {
        const matchConfigs = [
            [[0,1], [2,3]],
            [[4,5], [6,7]],
            [[0,2], [4,6]],
            [[1,3], [5,7]],
            [[0,4], [2,6]],
            [[1,5], [3,7]],
            [[0,6], [1,7]],
            [[2,4], [3,5]],
            [[0,3], [4,7]],
            [[1,2], [5,6]],
            [[0,5], [2,7]],
            [[1,4], [3,6]]
        ];
        
        matchConfigs.forEach((combo, round) => {
            matches.push({
                id: matchId++,
                round: round + 1,
                teamA: [players[combo[0][0]], players[combo[0][1]]],
                teamB: [players[combo[1][0]], players[combo[1][1]]],
                scoreA: null,
                scoreB: null
            });
        });
    }

    return matches;
}

function calculateStandings(players, matches) {
    const standings = {};
    
    players.forEach(player => {
        standings[player] = {
            player: player,
            played: 0,
            won: 0,
            lost: 0,
            pointsFor: 0,
            pointsAgainst: 0,
            pointsDiff: 0,
            winPercentage: 0
        };
    });

    matches.forEach(match => {
        if (match.scoreA !== null && match.scoreB !== null) {
            const scoreA = parseInt(match.scoreA);
            const scoreB = parseInt(match.scoreB);
            
            match.teamA.forEach(player => {
                standings[player].played++;
                standings[player].pointsFor += scoreA;
                standings[player].pointsAgainst += scoreB;
                
                if (scoreA > scoreB) {
                    standings[player].won++;
                } else {
                    standings[player].lost++;
                }
            });
            
            match.teamB.forEach(player => {
                standings[player].played++;
                standings[player].pointsFor += scoreB;
                standings[player].pointsAgainst += scoreA;
                
                if (scoreB > scoreA) {
                    standings[player].won++;
                } else {
                    standings[player].lost++;
                }
            });
        }
    });

    Object.values(standings).forEach(stat => {
        stat.pointsDiff = stat.pointsFor - stat.pointsAgainst;
        stat.winPercentage = stat.played > 0 ? ((stat.won / stat.played) * 100).toFixed(1) : 0;
    });

    return Object.values(standings).sort((a, b) => {
        if (b.won !== a.won) return b.won - a.won;
        if (b.pointsDiff !== a.pointsDiff) return b.pointsDiff - a.pointsDiff;
        return b.pointsFor - a.pointsFor;
    });
}

function calculateGlobalStats(leagues, monthFilter = null) {
    const stats = {};

    leagues.forEach(league => {
        if (monthFilter) {
            const leagueMonth = league.date.substring(0, 7);
            if (leagueMonth !== monthFilter) return;
        }

        league.standings.forEach(standing => {
            if (!stats[standing.player]) {
                stats[standing.player] = {
                    player: standing.player,
                    totalPlayed: 0,
                    totalWon: 0,
                    totalLost: 0,
                    totalPointsFor: 0,
                    totalPointsAgainst: 0,
                    totalPointsDiff: 0,
                    winPercentage: 0,
                    avgPointsPerMatch: 0
                };
            }

            stats[standing.player].totalPlayed += standing.played;
            stats[standing.player].totalWon += standing.won;
            stats[standing.player].totalLost += standing.lost;
            stats[standing.player].totalPointsFor += standing.pointsFor;
            stats[standing.player].totalPointsAgainst += standing.pointsAgainst;
        });
    });

    Object.values(stats).forEach(stat => {
        stat.totalPointsDiff = stat.totalPointsFor - stat.totalPointsAgainst;
        stat.winPercentage = stat.totalPlayed > 0 ? ((stat.totalWon / stat.totalPlayed) * 100).toFixed(1) : 0;
        stat.avgPointsPerMatch = stat.totalPlayed > 0 ? (stat.totalPointsFor / stat.totalPlayed).toFixed(1) : 0;
    });

    return Object.values(stats).sort((a, b) => {
        if (b.totalWon !== a.totalWon) return b.totalWon - a.totalWon;
        if (b.totalPointsDiff !== a.totalPointsDiff) return b.totalPointsDiff - a.totalPointsDiff;
        return b.totalPointsFor - a.totalPointsFor;
    });
}

function getAvailableMonths(leagues) {
    const months = new Set();
    leagues.forEach(league => {
        const month = league.date.substring(0, 7);
        months.add(month);
    });
    return Array.from(months).sort().reverse();
}

function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

function getCurrentDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
