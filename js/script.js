// Validation du formulaire de contact

const formulaire = document.getElementById("formulaire-contact");
const confirmation = document.getElementById("confirmation");

formulaire.addEventListener("submit", function (event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const courriel = document.getElementById("courriel").value.trim();
    const message = document.getElementById("message").value.trim();

    if (nom === "" || courriel === "" || message === "") {

        confirmation.textContent = "Veuillez remplir tous les champs.";
        confirmation.style.color = "red";

    } else if (!document.getElementById("courriel").validity.valid) {

        confirmation.textContent = "Veuillez saisir un courriel valide.";
        confirmation.style.color = "red";

    } else {

        confirmation.textContent = "Merci " + nom + " ! Votre formulaire a été validé. Aucun courriel réel n'a été envoyé.";
        confirmation.style.color = "green";

        formulaire.reset();
    }
});
// Filtrage des projets

const filtre = document.getElementById("filtre-projets");
const projets = document.querySelectorAll(".projet");

filtre.addEventListener("change", function () {

    const choix = filtre.value;

    projets.forEach(function (projet) {

        const categorie = projet.querySelector(".categorie").textContent.trim();

        if (choix === "tous" || choix === categorie) {
            projet.style.display = "";
        } else {
            projet.style.display = "none";
        }
    });
});
// Filtrage des compétences

const filtreCompetences = document.getElementById("filtre-competences");
const groupesCompetences = document.querySelectorAll(".groupe-competences");

filtreCompetences.addEventListener("change", function () {

    const choix = filtreCompetences.value;

    groupesCompetences.forEach(function (groupe) {

        const categorie = groupe.dataset.categorie;

        if (choix === "tous") {
            groupe.style.display = "";
            groupe.open = false;
        } else if (choix === categorie) {
            groupe.style.display = "";
            groupe.open = true;
        } else {
            groupe.style.display = "none";
            groupe.open = false;
        }

    });
});