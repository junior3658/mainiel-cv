const lamps = {
    red: document.getElementById('red'),
    orange: document.getElementById('orange'),
    green: document.getElementById('green')
};
const statusBox = document.getElementById('status');

// Configuration : Durée constante de 3 secondes
const DUREE = 1500; 
let step = 0;

function updateLights() {
    // Éteindre tout
    Object.values(lamps).forEach(l => l.classList.remove('active'));

    // Cycle : Vert -> Orange -> Rouge -> Orange...
    const sequence = ['green', 'orange', 'red', 'orange'];
    const active = sequence[step];

    lamps[active].classList.add('active');
    statusBox.innerText = `SYSTEM: ${active.toUpperCase()}`;

    step = (step + 1) % sequence.length;
}

// Intervalle constant
setInterval(updateLights, DUREE);
updateLights(); // Init