// Attendre que le contenu DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    // Sélectionner les éléments
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');
    
    // Fonction pour générer une couleur aléatoire
    function getRandomColor() {
        // Générer des valeurs RGB aléatoires
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        
        // Convertir en hexadécimal
        const hexR = r.toString(16).padStart(2, '0');
        const hexG = g.toString(16).padStart(2, '0');
        const hexB = b.toString(16).padStart(2, '0');
        
        return `#${hexR}${hexG}${hexB}`;
    }
    
    // Fonction alternative pour générer une couleur hexadécimale directement
    function getRandomHexColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }
    
    // Ajouter un écouteur d'événements au bouton
    changeColorBtn.addEventListener('click', function() {
        // Générer une nouvelle couleur aléatoire
        const newColor = getRandomColor();
        
        // Changer la couleur d'arrière-plan de la boîte
        colorBox.style.backgroundColor = newColor;
        
        // Ajouter un petit effet d'animation
        colorBox.style.transform = 'scale(0.95)';
        setTimeout(() => {
            colorBox.style.transform = 'scale(1)';
        }, 150);
        
        // Optionnel : afficher la couleur dans la console pour le débogage
        console.log('Nouvelle couleur:', newColor);
    });
    
    // Initialiser avec une couleur aléatoire au chargement
    const initialColor = getRandomColor();
    colorBox.style.backgroundColor = initialColor;
    console.log('Couleur initiale:', initialColor);
});