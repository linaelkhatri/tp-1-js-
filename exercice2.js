

let prix = "250";
let quantite = "3";
const tauxTVA = 0.20;


console.log("Type de prix :", typeof prix);
console.log("Type de quantite :", typeof quantite);
console.log("Type de tauxTVA :", typeof tauxTVA);

console.log("prix + quantite :", prix + quantite);

console.log("prix * quantite :", prix * quantite);


prix = Number(prix);
quantite = Number(quantite);

console.log("Prix converti :", prix);
console.log("Quantite convertie :", quantite);


let montantHT = prix * quantite;
let montantTVA = montantHT * tauxTVA;
let montantTTC = montantHT + montantTVA;

console.log("Montant HT :", montantHT);
console.log("Montant TVA :", montantTVA);
console.log("Montant TTC :", montantTTC);
