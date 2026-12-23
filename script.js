
const candidates = [
    "Kiliyo Ono Bellingham",
    "Isaac Kabakaba",
    "Leo Messi",
    "Goliath Daniel",
    "Neymar Mbata",
    "Maradona",
    "Sierra Kongolo",
    "Demiqwata Solo",
    "General Bamba",
    "Capo Marcelo",
    "Gigoro Bheso",
    "Lamine Yamal",
    "Rei Tichick",
    "Yalah Uchimata",
    "International Kebano",
    "Zibiyou Force",
    "Tantine Mamie",
    "Ya Djo Lofimbo",
    "Vuze Nkoyi",
    "207"
];

const voteStorageKey = "kimoDorVotes2026";
const alreadyVotedKey = "kimoDorAlreadyVoted2026";

function getVotes() {
    return JSON.parse(localStorage.getItem(voteStorageKey)) || {};
}

function saveVotes(votes) {
    localStorage.setItem(voteStorageKey, JSON.stringify(votes));
}

// Préparer les points de chaque candidat.
function initializeVotes() {
    const votes = getVotes();

    candidates.forEach(candidate => {
        if (typeof votes[candidate] !== "number") {
            votes[candidate] = 0;
        }
    });

    saveVotes(votes);
}

// Remplir les listes de vote.
function populateVoteLists() {
    const selects = [
        document.getElementById("firstChoice"),
        document.getElementById("secondChoice"),
        document.getElementById("thirdChoice")
    ];

    selects.forEach(select => {
        if (!select) return;

        candidates.forEach((candidate, index) => {
            const option = document.createElement("option");
            option.value = candidate;
            option.textContent = `${index + 1}. ${candidate}`;
            select.appendChild(option);
        });
    });
}

// Enregistrer le bulletin.
function handleVote(event) {
    event.preventDefault();

    const first = document.getElementById("firstChoice").value;
    const second = document.getElementById("secondChoice").value;
    const third = document.getElementById("thirdChoice").value;
    const message = document.getElementById("voteMessage");

    if (!first || !second || !third) {
        message.textContent = "Veuillez choisir trois candidats.";
        return;
    }

    if (new Set([first, second, third]).size !== 3) {
        message.textContent = "Vous devez choisir trois candidats différents.";
        return;
    }

    if (localStorage.getItem(alreadyVotedKey) === "true") {
        message.textContent = "Un vote a déjà été enregistré sur ce navigateur.";
        return;
    }

    const votes = getVotes();

    votes[first] = (votes[first] || 0) + 10;
    votes[second] = (votes[second] || 0) + 5;
    votes[third] = (votes[third] || 0) + 3;

    saveVotes(votes);
    localStorage.setItem(
        "kimoDorTotalBallots2026",
        String(Number(localStorage.getItem("kimoDorTotalBallots2026") || 0) + 1)
    );
    localStorage.setItem(alreadyVotedKey, "true");

    message.textContent = "Votre bulletin a été enregistré avec succès !";
    document.getElementById("voteForm").reset();
}

// Afficher les résultats.
function displayResults() {
    const resultsList = document.getElementById("resultsList");
    const totalVotesElement = document.getElementById("totalVotes");

    if (!resultsList) return;

    const votes = getVotes();

    const sortedCandidates = candidates
        .map(candidate => ({
            name: candidate,
            points: votes[candidate] || 0
        }))
        .sort((a, b) => b.points - a.points);

    resultsList.innerHTML = "";

    sortedCandidates.forEach((candidate, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${candidate.name}</td>
            <td>${candidate.points}</td>
        `;

        resultsList.appendChild(row);
    });

    const totalBulletins = Number(
        localStorage.getItem("kimoDorTotalBallots2026") || 0
    );

    if (totalVotesElement) {
        totalVotesElement.textContent =
            `Total des bulletins : ${totalBulletins}`;
    }
}

// Initialisation.
document.addEventListener("DOMContentLoaded", () => {
    initializeVotes();
    populateVoteLists();

    const voteForm = document.getElementById("voteForm");

    if (voteForm) {
        voteForm.addEventListener("submit", handleVote);
    }

    displayResults();
});
