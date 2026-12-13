
// Creation de l'objet produit
let produit = {
    id: 1,
    nom: "Clavier",
    prix: 250,
    quantite: 2,
    categorie: "Informatique"
};

console.log(produit);


produit.prix = 280;
console.log(produit);


produit.disponible = true;
console.log(produit);


produit.description = null;
console.log(produit);

delete produit.categorie;
console.log(produit);


console.log(produit.marque);
