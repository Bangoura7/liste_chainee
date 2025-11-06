const ListeChainee = require('./LinkedList');

// Créer une instance de ListeChainee
const liste = new ListeChainee();

// Remplir la liste avec des nœuds
liste.ajouterALaFin("chien");
liste.ajouterALaFin("chat");
liste.ajouterALaFin("perroquet");
liste.ajouterALaFin("hamster");
liste.ajouterALaFin("serpent");
liste.ajouterALaFin("tortue");

// Afficher la liste
console.log(liste.versChaine());

// Tests supplémentaires pour démontrer les fonctionnalités
console.log('\n--- Tests des fonctionnalités ---');

console.log('Taille de la liste:', liste.taille());
console.log('Premier nœud (tête):', liste.tete().valeur);
console.log('Dernier nœud (queue):', liste.queue().valeur);
console.log('Nœud à l\'index 2:', liste.a(2).valeur);
console.log('La liste contient "chat"?', liste.contient("chat"));
console.log('La liste contient "oiseau"?', liste.contient("oiseau"));
console.log('Index de "hamster":', liste.trouver("hamster"));
console.log('Index de "oiseau":', liste.trouver("oiseau"));

console.log('\n--- Test de ajouterAuDebut ---');
liste.ajouterAuDebut("poisson");
console.log(liste.versChaine());

console.log('\n--- Test de retirerDernier ---');
liste.retirerDernier();
console.log(liste.versChaine());

console.log('\n--- Test de insererA (index 3) ---');
liste.insererA("lapin", 3);
console.log(liste.versChaine());

console.log('\n--- Test de retirerA (index 2) ---');
liste.retirerA(2);
console.log(liste.versChaine());
