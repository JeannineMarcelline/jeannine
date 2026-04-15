// 1. Message de bienvenue au chargement de la page
alert('Bienvenue sur mon site DevOps !');

// 2. Changer le titre au clic sur le lien ETUDIANT
function changerTitre() {
    document.querySelector('h1').innerHTML = 'Bienvenue étudiant !';
    document.querySelector('h1').style.color = 'blue';
}

// 3. Double-clic sur le titre pour le remettre
function remettreTitre() {
    document.querySelector('h1').innerHTML = 'Devops!';
    document.querySelector('h1').style.color = 'black';
}

// 4. Survol du paragraphe
function survolParagraphe() {
    document.querySelector('p').style.backgroundColor = 'yellow';
    document.querySelector('p').style.padding = '10px';
}

function quitterParagraphe() {
    document.querySelector('p').style.backgroundColor = 'transparent';
    document.querySelector('p').style.padding = '0';
}

// 5. Compter les clics sur le lien ETUDIANT
let compteur = 0;
function compterClics() {
    compteur++;
    alert('Vous avez cliqué ' + compteur + ' fois sur ÉTUDIANT');
}