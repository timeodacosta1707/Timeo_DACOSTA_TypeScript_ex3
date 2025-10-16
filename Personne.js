/**
 * Classe Personne représentant une personne avec ses informations personnelles
 * Cette classe permet de gérer les informations d'une personne :
 * nom, sexe et adresses multiples
 */
var Personne = /** @class */ (function () {
    /**
     * Constructeur de la classe Personne
     * @param nom - Le nom de la personne
     * @param sexe - Le sexe de la personne ('M' ou 'F')
     * @param adresses - Le tableau des adresses de la personne (optionnel, vide par défaut)
     * @throws Error si le sexe n'est pas 'M' ou 'F'
     */
    function Personne(nom, sexe, adresses) {
        if (adresses === void 0) { adresses = []; }
        this.nom = nom;
        // Validation du sexe (doit être 'M' ou 'F')
        if (sexe === 'M' || sexe === 'F') {
            this.sexe = sexe;
        }
        else {
            throw new Error("Le sexe doit être 'M' ou 'F'");
        }
        this.adresses = adresses;
    }
    // ========== GETTERS ==========
    /**
     * Getter pour récupérer le nom de la personne
     * @returns Le nom de la personne
     */
    Personne.prototype.getNom = function () {
        return this.nom;
    };
    /**
     * Getter pour récupérer le sexe de la personne
     * @returns Le sexe de la personne
     */
    Personne.prototype.getSexe = function () {
        return this.sexe;
    };
    /**
     * Getter pour récupérer les adresses de la personne
     * @returns Le tableau des adresses de la personne
     */
    Personne.prototype.getAdresses = function () {
        return this.adresses;
    };
    // ========== SETTERS ==========
    /**
     * Setter pour modifier le nom de la personne
     * @param nom - Le nouveau nom de la personne
     */
    Personne.prototype.setNom = function (nom) {
        this.nom = nom;
    };
    /**
     * Setter pour modifier le sexe de la personne
     * @param sexe - Le nouveau sexe de la personne ('M' ou 'F')
     * @throws Error si le sexe n'est pas 'M' ou 'F'
     */
    Personne.prototype.setSexe = function (sexe) {
        if (sexe === 'M' || sexe === 'F') {
            this.sexe = sexe;
        }
        else {
            throw new Error("Le sexe doit être 'M' ou 'F'");
        }
    };
    /**
     * Setter pour modifier les adresses de la personne
     * @param adresses - Le nouveau tableau des adresses de la personne
     */
    Personne.prototype.setAdresses = function (adresses) {
        this.adresses = adresses;
    };
    // ========== MÉTHODES DE GESTION DES ADRESSES ==========
    /**
     * Ajoute une nouvelle adresse à la personne
     * @param adresse - L'adresse à ajouter
     */
    Personne.prototype.ajouterAdresse = function (adresse) {
        this.adresses.push(adresse);
    };
    /**
     * Supprime une adresse par son index
     * @param index - L'index de l'adresse à supprimer
     */
    Personne.prototype.supprimerAdresse = function (index) {
        if (index >= 0 && index < this.adresses.length) {
            this.adresses.splice(index, 1);
        }
    };
    // ========== MÉTHODES D'AFFICHAGE ==========
    /**
     * Affiche les informations complètes de la personne
     * @returns Les informations formatées de la personne
     */
    Personne.prototype.afficherPersonne = function () {
        var info = "Nom: ".concat(this.nom, ", Sexe: ").concat(this.sexe, "\n");
        info += "Adresses:\n";
        // Parcours de toutes les adresses pour les afficher
        for (var i = 0; i < this.adresses.length; i++) {
            info += "  ".concat(i + 1, ". ").concat(this.adresses[i].afficherAdresse(), "\n");
        }
        return info;
    };
    return Personne;
}());
export { Personne };
