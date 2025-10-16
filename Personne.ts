import { Adresse } from './Adresse.js';

/**
 * Classe Personne représentant une personne avec ses informations personnelles
 * Cette classe permet de gérer les informations d'une personne :
 * nom, sexe et adresses multiples
 */
export class Personne {
    /** Nom de la personne (attribut privé) */
    private nom: string;
    
    /** Sexe de la personne - 'M' ou 'F' (attribut privé) */
    private sexe: string;
    
    /** Tableau des adresses de la personne (attribut privé) */
    private adresses: Adresse[];

    /**
     * Constructeur de la classe Personne
     * @param nom - Le nom de la personne
     * @param sexe - Le sexe de la personne ('M' ou 'F')
     * @param adresses - Le tableau des adresses de la personne (optionnel, vide par défaut)
     * @throws Error si le sexe n'est pas 'M' ou 'F'
     */
    constructor(nom: string, sexe: string, adresses: Adresse[] = []) {
        this.nom = nom;
        // Validation du sexe (doit être 'M' ou 'F')
        if (sexe === 'M' || sexe === 'F') {
            this.sexe = sexe;
        } else {
            throw new Error("Le sexe doit être 'M' ou 'F'");
        }
        this.adresses = adresses;
    }

    // ========== GETTERS ==========
    
    /**
     * Getter pour récupérer le nom de la personne
     * @returns Le nom de la personne
     */
    getNom(): string {
        return this.nom;
    }

    /**
     * Getter pour récupérer le sexe de la personne
     * @returns Le sexe de la personne
     */
    getSexe(): string {
        return this.sexe;
    }

    /**
     * Getter pour récupérer les adresses de la personne
     * @returns Le tableau des adresses de la personne
     */
    getAdresses(): Adresse[] {
        return this.adresses;
    }

    // ========== SETTERS ==========
    
    /**
     * Setter pour modifier le nom de la personne
     * @param nom - Le nouveau nom de la personne
     */
    setNom(nom: string): void {
        this.nom = nom;
    }

    /**
     * Setter pour modifier le sexe de la personne
     * @param sexe - Le nouveau sexe de la personne ('M' ou 'F')
     * @throws Error si le sexe n'est pas 'M' ou 'F'
     */
    setSexe(sexe: string): void {
        if (sexe === 'M' || sexe === 'F') {
            this.sexe = sexe;
        } else {
            throw new Error("Le sexe doit être 'M' ou 'F'");
        }
    }

    /**
     * Setter pour modifier les adresses de la personne
     * @param adresses - Le nouveau tableau des adresses de la personne
     */
    setAdresses(adresses: Adresse[]): void {
        this.adresses = adresses;
    }

    // ========== MÉTHODES DE GESTION DES ADRESSES ==========
    
    /**
     * Ajoute une nouvelle adresse à la personne
     * @param adresse - L'adresse à ajouter
     */
    ajouterAdresse(adresse: Adresse): void {
        this.adresses.push(adresse);
    }

    /**
     * Supprime une adresse par son index
     * @param index - L'index de l'adresse à supprimer
     */
    supprimerAdresse(index: number): void {
        if (index >= 0 && index < this.adresses.length) {
            this.adresses.splice(index, 1);
        }
    }

    // ========== MÉTHODES D'AFFICHAGE ==========
    
    /**
     * Affiche les informations complètes de la personne
     * @returns Les informations formatées de la personne
     */
    afficherPersonne(): string {
        let info = `Nom: ${this.nom}, Sexe: ${this.sexe}\n`;
        info += "Adresses:\n";
        // Parcours de toutes les adresses pour les afficher
        for (let i = 0; i < this.adresses.length; i++) {
            info += `  ${i + 1}. ${this.adresses[i].afficherAdresse()}\n`;
        }
        return info;
    }
}
