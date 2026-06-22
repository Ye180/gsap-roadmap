const galleryItems = gsap.utils.toArray(".gallery-item");
const resetButton = document.getElementById("resetButton");
const animateButton = document.getElementById("animateButton");

// Fonction pour initialiser les images aléatoirement et les masquer
function setupGallery() {
	gsap.set(galleryItems, {
		x: function () {
			return Math.random() * (window.innerWidth - 100);
		}, // Position X aléatoire
		y: function () {
			return Math.random() * (window.innerHeight - 100);
		}, // Position Y aléatoire
		rotation: function () {
			return Math.random() * 360 - 180;
		}, // Rotation aléatoire de -180 à 180
		scale: 0, // Taille initiale à 0 pour les masquer
		opacity: 0, // Opacité initiale à 0 pour les masquer
		transformOrigin: "center center", // Point d'origine de la transformation
	});
}

// Fonction pour animer les images
function animateGallery() {
	gsap.to(galleryItems, {
		duration: 1,
		scale: 1, // Animer à une taille normale
		opacity: 1, // Animer à une opacité normale
		rotation: 0, // Animer à une rotation de 0
		stagger: 0.1, // Décalage de 0.1 seconde entre chaque image
		ease: "back.out(1.7)", // Un easing rebondissant
	});
}

// Initialisation de la galerie au chargement de la page
setupGallery();

// Écouteurs d'événements pour les boutons
resetButton.addEventListener("click", setupGallery);
animateButton.addEventListener("click", animateGallery);
