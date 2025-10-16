/**
 * Classe ListePersonnes représentant une collection de personnes
 * Cette classe permet de gérer un ensemble de personnes et d'effectuer
 * des opérations de recherche, comptage et modification sur cette collection
 */
var ListePersonnes = /** @class */ (function () {
    /**
     * Constructeur de la classe ListePersonnes
     * @param personnes - Le tableau des personnes (optionnel, vide par défaut)
     */
    function ListePersonnes(personnes) {
        if (personnes === void 0) { personnes = []; }
        this.personnes = personnes;
    }
    // ========== GETTERS ET SETTERS ==========
    /**
     * Getter pour récupérer la liste des personnes
     * @returns Le tableau des personnes
     */
    ListePersonnes.prototype.getPersonnes = function () {
        return this.personnes;
    };
    /**
     * Setter pour modifier la liste des personnes
     * @param personnes - Le nouveau tableau des personnes
     */
    ListePersonnes.prototype.setPersonnes = function (personnes) {
        this.personnes = personnes;
    };
    // ========== MÉTHODES DE GESTION DE LA LISTE ==========
    /**
     * Ajoute une nouvelle personne à la liste
     * @param personne - La personne à ajouter
     */
    ListePersonnes.prototype.ajouterPersonne = function (personne) {
        this.personnes.push(personne);
    };
    /**
     * Supprime une personne par son index
     * @param index - L'index de la personne à supprimer
     */
    ListePersonnes.prototype.supprimerPersonne = function (index) {
        if (index >= 0 && index < this.personnes.length) {
            this.personnes.splice(index, 1);
        }
    };
    // ========== MÉTHODES DE RECHERCHE ==========
    /**
     * Recherche la première personne ayant le nom spécifié
     * @param s - Le nom à rechercher
     * @returns La première personne trouvée ou null si aucune correspondance
     */
    ListePersonnes.prototype.findByNom = function (s) {
        // Parcours de toutes les personnes pour trouver la première correspondance
        for (var i = 0; i < this.personnes.length; i++) {
            if (this.personnes[i].getNom() === s) {
                return this.personnes[i];
            }
        }
        return null;
    };
    /**
     * Vérifie si au moins une personne a une adresse avec le code postal spécifié
     * @param cp - Le code postal à rechercher
     * @returns true si au moins une personne a ce code postal, false sinon
     */
    ListePersonnes.prototype.findByCodePostal = function (cp) {
        // Parcours de toutes les personnes et de leurs adresses
        for (var i = 0; i < this.personnes.length; i++) {
            var adresses = this.personnes[i].getAdresses();
            for (var j = 0; j < adresses.length; j++) {
                if (adresses[j].getCodePostal() === cp) {
                    return true; // Dès qu'on trouve une correspondance, on retourne true
                }
            }
        }
        return false;
    };
    // ========== MÉTHODES DE COMPTAGE ==========
    /**
     * Compte le nombre de personnes ayant au moins une adresse dans la ville spécifiée
     * @param ville - La ville à rechercher
     * @returns Le nombre de personnes ayant une adresse dans cette ville
     */
    ListePersonnes.prototype.countPersonneVille = function (ville) {
        var count = 0;
        // Parcours de toutes les personnes
        for (var i = 0; i < this.personnes.length; i++) {
            var adresses = this.personnes[i].getAdresses();
            // Parcours de toutes les adresses de la personne
            for (var j = 0; j < adresses.length; j++) {
                if (adresses[j].getVille() === ville) {
                    count++;
                    break; // Une seule fois par personne même si elle a plusieurs adresses dans la même ville
                }
            }
        }
        return count;
    };
    // ========== MÉTHODES DE MODIFICATION ==========
    /**
     * Remplace tous les noms correspondant à oldNom par newNom
     * @param oldNom - L'ancien nom à remplacer
     * @param newNom - Le nouveau nom
     */
    ListePersonnes.prototype.editPersonneNom = function (oldNom, newNom) {
        // Parcours de toutes les personnes pour modifier les noms correspondants
        for (var i = 0; i < this.personnes.length; i++) {
            if (this.personnes[i].getNom() === oldNom) {
                this.personnes[i].setNom(newNom);
            }
        }
    };
    /**
     * Remplace toutes les villes des adresses des personnes ayant le nom spécifié
     * @param nom - Le nom de la personne dont on veut modifier les villes
     * @param newVille - La nouvelle ville
     */
    ListePersonnes.prototype.editPersonneVille = function (nom, newVille) {
        // Parcours de toutes les personnes
        for (var i = 0; i < this.personnes.length; i++) {
            if (this.personnes[i].getNom() === nom) {
                var adresses = this.personnes[i].getAdresses();
                // Modification de toutes les villes des adresses de cette personne
                for (var j = 0; j < adresses.length; j++) {
                    adresses[j].setVille(newVille);
                }
            }
        }
    };
    // ========== MÉTHODES D'AFFICHAGE ==========
    /**
     * Affiche toutes les personnes de la liste
     * @returns Les informations de toutes les personnes formatées
     */
    ListePersonnes.prototype.afficherToutesPersonnes = function () {
        var result = "=== LISTE DES PERSONNES ===\n";
        // Parcours de toutes les personnes pour les afficher
        for (var i = 0; i < this.personnes.length; i++) {
            result += "\n--- Personne ".concat(i + 1, " ---\n");
            result += this.personnes[i].afficherPersonne();
        }
        return result;
    };
    /**
     * Retourne le nombre total de personnes dans la liste
     * @returns Le nombre de personnes
     */
    ListePersonnes.prototype.getNombrePersonnes = function () {
        return this.personnes.length;
    };
    return ListePersonnes;
}());
export { ListePersonnes };
