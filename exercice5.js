

let panier = [
    {id: 1, nom: "Clavier", prix: 250},
    {id: 2, nom: "Souris", prix: 150},
    {id: 3, nom: "Ecran", prix: 1800}
];


console.log("Nombre de produits :", panier.length);

console.log("Premier produit :", panier[0]);
console.log("Dernier produit :", panier[panier.length - 1]);

panier.push({id: 4, nom: "Casque", prix: 350});
console.log(panier);


panier.unshift({id: 5, nom: "Webcam", prix: 400});
console.log(panier);

panier.pop();
console.log(panier);

panier.shift();
console.log(panier);


panier.splice(1, 1);
console.log(panier);

panier.reverse();
console.log(panier);


let copie = [...panier];
console.log("Copie :", copie);


copie[0].prix = 500;

console.log("Panier original :", panier);
console.log("Panier copie :", copie);
