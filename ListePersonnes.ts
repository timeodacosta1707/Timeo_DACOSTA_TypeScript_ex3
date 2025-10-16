import { Personne } from './Personne.js';

/**
 * Classe ListePersonnes représentant une collection de personnes
 * Cette classe permet de gérer un ensemble de personnes et d'effectuer
 * des opérations de recherche, comptage et modification sur cette collection
 */
export class ListePersonnes {
    /** Tableau des personnes (attribut privé) */
    private personnes: Personne[];

    /**
     * Constructeur de la classe ListePersonnes
     * @param personnes - Le tableau des personnes (optionnel, vide par défaut)
     */
    constructor(personnes: Personne[] = []) {
        this.personnes = personnes;
    }

    // ========== GETTERS ET SETTERS ==========
    
    /**
     * Getter pour récupérer la liste des personnes
     * @returns Le tableau des personnes
     */
    getPersonnes(): Personne[] {
        return this.personnes;
    }

    /**
     * Setter pour modifier la liste des personnes
     * @param personnes - Le nouveau tableau des personnes
     */
    setPersonnes(personnes: Personne[]): void {
        this.personnes = personnes;
    }

    // ========== MÉTHODES DE GESTION DE LA LISTE ==========
    
    /**
     * Ajoute une nouvelle personne à la liste
     * @param personne - La personne à ajouter
     */
    ajouterPersonne(personne: Personne): void {
        this.personnes.push(personne);
    }

    /**
     * Supprime une personne par son index
     * @param index - L'index de la personne à supprimer
     */
    supprimerPersonne(index: number): void {
        if (index >= 0 && index < this.personnes.length) {
            this.personnes.splice(index, 1);
        }
    }

    // ========== MÉTHODES DE RECHERCHE ==========
    
    /**
     * Recherche la première personne ayant le nom spécifié
     * @param s - Le nom à rechercher
     * @returns La première personne trouvée ou null si aucune correspondance
     */
    findByNom(s: string): Personne | null {
        // Parcours de toutes les personnes pour trouver la première correspondance
        for (let i = 0; i < this.personnes.length; i++) {
            if (this.personnes[i].getNom() === s) {
                return this.personnes[i];
            }
        }
        return null;
    }

    /**
     * Vérifie si au moins une personne a une adresse avec le code postal spécifié
     * @param cp - Le code postal à rechercher
     * @returns true si au moins une personne a ce code postal, false sinon
     */
    findByCodePostal(cp: string): boolean {
        // Parcours de toutes les personnes et de leurs adresses
        for (let i = 0; i < this.personnes.length; i++) {
            const adresses = this.personnes[i].getAdresses();
            for (let j = 0; j < adresses.length; j++) {
                if (adresses[j].getCodePostal() === cp) {
                    return true; // Dès qu'on trouve une correspondance, on retourne true
                }
            }
        }
        return false;
    }

    // ========== MÉTHODES DE COMPTAGE ==========
    
    /**
     * Compte le nombre de personnes ayant au moins une adresse dans la ville spécifiée
     * @param ville - La ville à rechercher
     * @returns Le nombre de personnes ayant une adresse dans cette ville
     */
    countPersonneVille(ville: string): number {
        let count = 0;
        // Parcours de toutes les personnes
        for (let i = 0; i < this.personnes.length; i++) {
            const adresses = this.personnes[i].getAdresses();
            // Parcours de toutes les adresses de la personne
            for (let j = 0; j < adresses.length; j++) {
                if (adresses[j].getVille() === ville) {
                    count++;
                    break; // Une seule fois par personne même si elle a plusieurs adresses dans la même ville
                }
            }
        }
        return count;
    }

    // ========== MÉTHODES DE MODIFICATION ==========
    
    /**
     * Remplace tous les noms correspondant à oldNom par newNom
     * @param oldNom - L'ancien nom à remplacer
     * @param newNom - Le nouveau nom
     */
    editPersonneNom(oldNom: string, newNom: string): void {
        // Parcours de toutes les personnes pour modifier les noms correspondants
        for (let i = 0; i < this.personnes.length; i++) {
            if (this.personnes[i].getNom() === oldNom) {
                this.personnes[i].setNom(newNom);
            }
        }
    }

    /**
     * Remplace toutes les villes des adresses des personnes ayant le nom spécifié
     * @param nom - Le nom de la personne dont on veut modifier les villes
     * @param newVille - La nouvelle ville
     */
    editPersonneVille(nom: string, newVille: string): void {
        // Parcours de toutes les personnes
        for (let i = 0; i < this.personnes.length; i++) {
            if (this.personnes[i].getNom() === nom) {
                const adresses = this.personnes[i].getAdresses();
                // Modification de toutes les villes des adresses de cette personne
                for (let j = 0; j < adresses.length; j++) {
                    adresses[j].setVille(newVille);
                }
            }
        }
    }

    // ========== MÉTHODES D'AFFICHAGE ==========
    
    /**
     * Affiche toutes les personnes de la liste
     * @returns Les informations de toutes les personnes formatées
     */
    afficherToutesPersonnes(): string {
        let result = "=== LISTE DES PERSONNES ===\n";
        // Parcours de toutes les personnes pour les afficher
        for (let i = 0; i < this.personnes.length; i++) {
            result += `\n--- Personne ${i + 1} ---\n`;
            result += this.personnes[i].afficherPersonne();
        }
        return result;
    }

    /**
     * Retourne le nombre total de personnes dans la liste
     * @returns Le nombre de personnes
     */
    getNombrePersonnes(): number {
        return this.personnes.length;
    }
}
