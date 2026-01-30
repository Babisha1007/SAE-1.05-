// On sélectionne la balise <main> de l'HTML
const conteneur = document.querySelector('main');

if (conteneur) {
    // 1. On vide le contenu existant pour éviter les doublons
    conteneur.innerHTML = ''; 

    // 2. On parcourt le tableau qui se trouve dans data.js
    mesPassions.forEach((passion, index) => {
        
        // On crée une section
        const section = document.createElement('section');
        section.className = 'carte';

        // On remplit la section avec le HTML
        section.innerHTML = `
            <div class="image-box">
                <img src="${passion.imagePetite}" alt="${passion.titre}">
            </div>
            <div class="info-box">
                <span class="numero">0${index + 1}</span>
                <h2>${passion.titre}</h2>
                <p>${passion.description}</p>
                <a href="${passion.playlist}" target="_blank" class="btn-playlist">
                    Écouter la playlist
                </a>
            </div>
        `;

        // On ajoute la section dans le main
        conteneur.appendChild(section);
    });

} else {
    console.error("Erreur : La balise <main> est introuvable.");
}
// --- GESTION DES MENTIONS LÉGALES ---

const modal = document.getElementById("modal-mentions");
const lien = document.getElementById("lien-mentions");
const closeBtn = document.getElementsByClassName("close")[0];

if (modal && lien && closeBtn) {
    // Quand on clique sur le lien, on affiche la modal
    lien.onclick = function(e) {
        e.preventDefault(); // Empêche de remonter en haut de page
        modal.style.display = "block";
    }

    // Quand on clique sur la croix, on ferme
    closeBtn.onclick = function() {
        modal.style.display = "none";
    }

    // Quand on clique en dehors de la boîte blanche, on ferme aussi
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
}