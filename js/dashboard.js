const savedUser = JSON.parse(
    localStorage.getItem("nexusUser")
);

const username = document.querySelector(".username");
const welcomeName = document.querySelector(".welcome-name");


if (savedUser) {

    username.textContent = savedUser.username;

    welcomeName.textContent = savedUser.username;

} else {

    window.location.replace("./login.html");

}


// PROFILE MENU 

const profileButton = document.querySelector("#profile-button");

const profileMenu = document.querySelector(".profile-menu");


// ABRIR / CERRAR MENU

profileButton.addEventListener("click", () => {

    profileMenu.classList.toggle("active");

    profileButton.classList.toggle("active");

});


// CERRAR EL MENU SI SE HACE CLICK FUERA

document.addEventListener("click", (event) => {

    if (!event.target.closest(".user-profile")) {

        profileMenu.classList.remove("active");

        profileButton.classList.remove("active");

    }

});

// LOG OUT 

const logoutButton = document.querySelector(".logout-button");


logoutButton.addEventListener("click", () => {

    // Volver a la página principal

    window.location.replace("../index.html");

});

