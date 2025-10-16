/**
 * Classe Adresse représentant une adresse complète
 * Cette classe permet de gérer les informations d'une adresse :
 * rue, ville et code postal
 */
export class Adresse {
    /** Nom de la rue (attribut privé) */
    private rue: string;
    
    /** Nom de la ville (attribut privé) */
    private ville: string;
    
    /** Code postal (attribut privé) */
    private codePostal: string;

    /**
     * Constructeur de la classe Adresse
     * @param rue - Le nom de la rue
     * @param ville - Le nom de la ville
     * @param codePostal - Le code postal
     */
    constructor(rue: string, ville: string, codePostal: string) {
        this.rue = rue;
        this.ville = ville;
        this.codePostal = codePostal;
    }

    // ========== GETTERS ==========
    
    /**
     * Getter pour récupérer le nom de la rue
     * @returns Le nom de la rue
     */
    getRue(): string {
        return this.rue;
    }

    /**
     * Getter pour récupérer le nom de la ville
     * @returns Le nom de la ville
     */
    getVille(): string {
        return this.ville;
    }

    /**
     * Getter pour récupérer le code postal
     * @returns Le code postal
     */
    getCodePostal(): string {
        return this.codePostal;
    }

    // ========== SETTERS ==========
    
    /**
     * Setter pour modifier le nom de la rue
     * @param rue - Le nouveau nom de la rue
     */
    setRue(rue: string): void {
        this.rue = rue;
    }

    /**
     * Setter pour modifier le nom de la ville
     * @param ville - Le nouveau nom de la ville
     */
    setVille(ville: string): void {
        this.ville = ville;
    }

    /**
     * Setter pour modifier le code postal
     * @param codePostal - Le nouveau code postal
     */
    setCodePostal(codePostal: string): void {
        this.codePostal = codePostal;
    }

    // ========== MÉTHODES D'AFFICHAGE ==========
    
    /**
     * Affiche l'adresse complète au format "rue, codePostal ville"
     * @returns L'adresse formatée sous forme de chaîne de caractères
     */
    afficherAdresse(): string {
        return `${this.rue}, ${this.codePostal} ${this.ville}`;
    }
}
