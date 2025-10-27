// On attend que le DOM (la structure HTML) soit complètement chargé avant d'exécuter notre script
document.addEventListener("DOMContentLoaded", function () {

  // On sélectionne l'élément qui affichera le total de la commande
  const totalElement = document.querySelector(".total");

  // On sélectionne le conteneur de tous les produits (pour la délégation d'événements)
  const listProducts = document.querySelector(".list-products");

  // Fonction pour recalculer le total de tous les produits
  function updateTotal() {
    let total = 0; // Initialisation de la variable total

    // On sélectionne tous les produits actuellement présents dans la liste
    const products = document.querySelectorAll(".card");

    // Pour chaque produit, on récupère le prix unitaire et la quantité
    products.forEach((product) => {
      const priceText = product.querySelector(".unit-price").textContent; // Récupère le texte du prix (ex: "$10")
      const quantity = parseInt(product.querySelector(".quantity").textContent); // Récupère la quantité et la convertit en nombre
      const price = parseFloat(priceText.replace("$", "").trim()); // Supprime le "$" et convertit en nombre flottant

      // On ajoute au total le prix du produit multiplié par sa quantité
      total += price * quantity;
    });

    // On met à jour l'affichage du total dans l'élément prévu à cet effet
    totalElement.textContent = total + " $";
  }

  // Délégation d'événements : on écoute tous les clics sur le conteneur des produits
  listProducts.addEventListener("click", function (e) {
    const target = e.target; // L'élément exact sur lequel l'utilisateur a cliqué

    // --- Gestion du bouton "+" (augmentation de la quantité) ---
    if (target.classList.contains("fa-plus-circle")) {
      const qty = target.parentElement.querySelector(".quantity"); // Sélection de la quantité du produit
      qty.textContent = parseInt(qty.textContent) + 1; // On ajoute 1 à la quantité
      updateTotal(); // On recalcul le total après modification
    }

    // --- Gestion du bouton "-" (diminution de la quantité) ---
    if (target.classList.contains("fa-minus-circle")) {
      const qty = target.parentElement.querySelector(".quantity"); // Sélection de la quantité
      if (parseInt(qty.textContent) > 0) { // On s'assure que la quantité ne devient pas négative
        qty.textContent = parseInt(qty.textContent) - 1; // On retire 1 à la quantité
        updateTotal(); // Recalcul du total
      }
    }

    // --- Gestion du bouton "supprimer" (icône poubelle) ---
    if (target.classList.contains("fa-trash-alt")) {
      const cardBody = target.closest(".card"); // On remonte jusqu'à la carte du produit
      cardBody.remove(); // On supprime complètement le produit du DOM
      updateTotal(); // On recalcul le total après suppression
    }

    // --- Gestion du bouton "cœur" (like/favori) ---
    if (target.classList.contains("fa-heart")) {
      target.classList.toggle("liked"); // On ajoute ou retire la classe "liked" pour changer l'apparence du cœur
    }
  });

  // Calcul initial du total au chargement de la page
  updateTotal();
});

