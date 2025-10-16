/**
 * Fichier de test pour les classes Adresse, Personne et ListePersonnes
 * Ce fichier démontre l'utilisation de toutes les méthodes implémentées
 * dans les classes Adresse, Personne et ListePersonnes
 */

import { Adresse } from './Adresse.js';
import { Personne } from './Personne.js';
import { ListePersonnes } from './ListePersonnes.js';

console.log("=== TEST DES CLASSES ADRESSE, PERSONNE ET LISTEPERSONNES ===");
console.log();

// ========== CRÉATION DES ADRESSES DE TEST ==========

// Création de quelques adresses pour les tests
const adresse1 = new Adresse("123 Rue de la Paix", "Paris", "75001");
const adresse2 = new Adresse("456 Avenue des Champs", "Lyon", "69001");
const adresse3 = new Adresse("789 Boulevard Saint-Germain", "Paris", "75006");
const adresse4 = new Adresse("321 Rue de Rivoli", "Marseille", "13001");
const adresse5 = new Adresse("654 Place Bellecour", "Lyon", "69002");

console.log("--- Test de la classe Adresse ---");
console.log(`Adresse 1: ${adresse1.afficherAdresse()}`);
console.log(`Adresse 2: ${adresse2.afficherAdresse()}`);
console.log();

// ========== CRÉATION DES PERSONNES DE TEST ==========

// Création de quelques personnes avec des adresses différentes
const personne1 = new Personne("Alice Martin", "F", [adresse1, adresse3]);
const personne2 = new Personne("Bob Dupont", "M", [adresse2]);
const personne3 = new Personne("Claire Bernard", "F", [adresse4, adresse5]);
const personne4 = new Personne("David Moreau", "M", [adresse1]); // Même adresse que Alice

console.log("--- Test de la classe Personne ---");
console.log("Personne 1:");
console.log(personne1.afficherPersonne());
console.log("Personne 2:");
console.log(personne2.afficherPersonne());
console.log();

// ========== CRÉATION DE LA LISTE DE PERSONNES ==========

// Création de la liste de personnes avec les personnes créées
const listePersonnes = new ListePersonnes([personne1, personne2, personne3, personne4]);

console.log("--- Test de la classe ListePersonnes ---");
console.log(`Nombre total de personnes: ${listePersonnes.getNombrePersonnes()}`);
console.log();

// ========== TEST DES MÉTHODES DE RECHERCHE ==========

// Test de la méthode findByNom() - recherche par nom
console.log("--- Test de findByNom() ---");
const recherche1 = listePersonnes.findByNom("Alice Martin");
if (recherche1) {
    console.log("Personne trouvée:");
    console.log(recherche1.afficherPersonne());
} else {
    console.log("Personne non trouvée");
}

const recherche2 = listePersonnes.findByNom("Jean Inconnu");
if (recherche2) {
    console.log("Personne trouvée:");
    console.log(recherche2.afficherPersonne());
} else {
    console.log("Personne 'Jean Inconnu' non trouvée");
}
console.log();

// Test de la méthode findByCodePostal() - recherche par code postal
console.log("--- Test de findByCodePostal() ---");
console.log(`Y a-t-il des personnes avec le code postal 75001? ${listePersonnes.findByCodePostal("75001")}`);
console.log(`Y a-t-il des personnes avec le code postal 75001? ${listePersonnes.findByCodePostal("75001")}`);
console.log(`Y a-t-il des personnes avec le code postal 13001? ${listePersonnes.findByCodePostal("13001")}`);
console.log(`Y a-t-il des personnes avec le code postal 99999? ${listePersonnes.findByCodePostal("99999")}`);
console.log();

// ========== TEST DES MÉTHODES DE COMPTAGE ==========

// Test de la méthode countPersonneVille() - comptage par ville
console.log("--- Test de countPersonneVille() ---");
console.log(`Nombre de personnes à Paris: ${listePersonnes.countPersonneVille("Paris")}`);
console.log(`Nombre de personnes à Lyon: ${listePersonnes.countPersonneVille("Lyon")}`);
console.log(`Nombre de personnes à Marseille: ${listePersonnes.countPersonneVille("Marseille")}`);
console.log(`Nombre de personnes à Toulouse: ${listePersonnes.countPersonneVille("Toulouse")}`);
console.log();

// ========== TEST DES MÉTHODES DE MODIFICATION ==========

// Test de la méthode editPersonneNom() - modification des noms
console.log("--- Test de editPersonneNom() ---");
console.log("Avant modification - Liste des noms:");
for (let i = 0; i < listePersonnes.getPersonnes().length; i++) {
    console.log(`- ${listePersonnes.getPersonnes()[i].getNom()}`);
}

// Modification du nom "Bob Dupont" en "Robert Dupont"
listePersonnes.editPersonneNom("Bob Dupont", "Robert Dupont");

console.log("\nAprès modification - Liste des noms:");
for (let i = 0; i < listePersonnes.getPersonnes().length; i++) {
    console.log(`- ${listePersonnes.getPersonnes()[i].getNom()}`);
}
console.log();

// Test de la méthode editPersonneVille() - modification des villes
console.log("--- Test de editPersonneVille() ---");
console.log("Avant modification - Villes de Alice Martin:");
const alice = listePersonnes.findByNom("Alice Martin");
if (alice) {
    const adresses = alice.getAdresses();
    for (let i = 0; i < adresses.length; i++) {
        console.log(`- ${adresses[i].getVille()}`);
    }
}

// Modification de toutes les villes de Alice Martin en "Nice"
listePersonnes.editPersonneVille("Alice Martin", "Nice");

console.log("\nAprès modification - Villes de Alice Martin:");
if (alice) {
    const adresses = alice.getAdresses();
    for (let i = 0; i < adresses.length; i++) {
        console.log(`- ${adresses[i].getVille()}`);
    }
}
console.log();

// ========== AFFICHAGE FINAL ==========

// Affichage final de toutes les personnes
console.log("--- Affichage final de toutes les personnes ---");
console.log(listePersonnes.afficherToutesPersonnes());

console.log("=== FIN DES TESTS ===");