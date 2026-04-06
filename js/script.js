const searchIcon = document.getElementById("searchIcon");
const searchbox = document.getElementById("searchbox");

searchIcon.addEventListener("click", () => {
    if (searchbox.style.display === "block") {
        searchbox.style.display = "none";
    } else {
        searchbox.style.display = "block";
    }
});

const userIcon = document.getElementById("userIcon");
const userMenu = document.getElementById("userMenu");
const modalBackdrop = document.getElementById("modalBackdrop");

userIcon.addEventListener("click", () => {
    const isShowing = userMenu.classList.contains("show");
    if (isShowing) {
        userMenu.classList.remove("show");
        setTimeout(() => userMenu.style.display = "none", 300); // Attendre la transition
        modalBackdrop.style.display = "none";
    } else {
        userMenu.style.display = "block";
        setTimeout(() => userMenu.classList.add("show"), 10); // Petit délai pour l'animation
        modalBackdrop.style.display = "block";
    }
});

// Fermer le menu si on clique ailleurs
document.addEventListener("click", (event) => {
    if (!userIcon.contains(event.target) && !userMenu.contains(event.target) && userMenu.classList.contains("show")) {
        userMenu.classList.remove("show");
        setTimeout(() => userMenu.style.display = "none", 300);
        modalBackdrop.style.display = "none";
    }
});

// Actions pour les éléments du menu
const loginOption = userMenu.querySelector("p:first-child"); // Se connecter
const signupOption = userMenu.querySelector("p:last-child"); // Créer un compte

loginOption.addEventListener("click", () => {
    window.location.href = "login.html";
});

signupOption.addEventListener("click", () => {
    window.location.href = "signup.html";
});

const favoriteButtons = document.querySelectorAll('.favorite-btn');

favoriteButtons.forEach(btn => {
    btn.addEventListener('click', (event) => {
        event.stopPropagation();
        btn.classList.toggle('active');
        btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
    });
});

const detailButtons = document.querySelectorAll('.annonce-card button:not(.favorite-btn)');
detailButtons.forEach(button => {
    button.addEventListener('click', () => {
        window.location.href = 'annonce-details.html';
    });
});