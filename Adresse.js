/**
 * Classe Adresse représentant une adresse complète
 * Cette classe permet de gérer les informations d'une adresse :
 * rue, ville et code postal
 */
var Adresse = /** @class */ (function () {
    /**
     * Constructeur de la classe Adresse
     * @param rue - Le nom de la rue
     * @param ville - Le nom de la ville
     * @param codePostal - Le code postal
     */
    function Adresse(rue, ville, codePostal) {
        this.rue = rue;
        this.ville = ville;
        this.codePostal = codePostal;
    }
    // ========== GETTERS ==========
    /**
     * Getter pour récupérer le nom de la rue
     * @returns Le nom de la rue
     */
    Adresse.prototype.getRue = function () {
        return this.rue;
    };
    /**
     * Getter pour récupérer le nom de la ville
     * @returns Le nom de la ville
     */
    Adresse.prototype.getVille = function () {
        return this.ville;
    };
    /**
     * Getter pour récupérer le code postal
     * @returns Le code postal
     */
    Adresse.prototype.getCodePostal = function () {
        return this.codePostal;
    };
    // ========== SETTERS ==========
    /**
     * Setter pour modifier le nom de la rue
     * @param rue - Le nouveau nom de la rue
     */
    Adresse.prototype.setRue = function (rue) {
        this.rue = rue;
    };
    /**
     * Setter pour modifier le nom de la ville
     * @param ville - Le nouveau nom de la ville
     */
    Adresse.prototype.setVille = function (ville) {
        this.ville = ville;
    };
    /**
     * Setter pour modifier le code postal
     * @param codePostal - Le nouveau code postal
     */
    Adresse.prototype.setCodePostal = function (codePostal) {
        this.codePostal = codePostal;
    };
    // ========== MÉTHODES D'AFFICHAGE ==========
    /**
     * Affiche l'adresse complète au format "rue, codePostal ville"
     * @returns L'adresse formatée sous forme de chaîne de caractères
     */
    Adresse.prototype.afficherAdresse = function () {
        return "".concat(this.rue, ", ").concat(this.codePostal, " ").concat(this.ville);
    };
    return Adresse;
}());
export { Adresse };
