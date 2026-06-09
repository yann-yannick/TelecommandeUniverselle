// src/services/ServiceInfrarouge.ts
import { NativeModules, Platform } from 'react-native';

// On extrait le module natif personnalisé "ConsumerIrModule" que l'on a configuré côté Android.
// C'est ce module qui va parler directement au gestionnaire d'infrarouge du téléphone (ConsumerIrManager).
const { ConsumerIrModule } = NativeModules;

/**
 * Tableau de correspondance (Dictionnaire) contenant les signaux bruts à envoyer.
 * Chaque bouton possède un code unique basé sur le protocole "NEC" (très utilisé en électronique).
 * Une commande est composée d'une fréquence (ex: 38kHz) et d'une chaîne de texte (pattern) 
 * représentant les durées d'allumage et d'extinction de la LED IR en microsecondes.
 */
const CODES_NEC: Record<string, { frequence: number; pattern: string }> = {
  POWER: { frequence: 38000, pattern: "0000 006d 0022 0002 0155 00aa 0015 0015 0015 0015 0015 003f" },
  MUTE:  { frequence: 38000, pattern: "0000 006d 0022 0002 0155 00aa 0015 003f 0015 0015 0015 0015" },
  HAUT:  { frequence: 38000, pattern: "0000 006d 0022 0002 0155 00aa 0015 0015 0015 003f 0015 0015" },
  BAS:   { frequence: 38000, pattern: "0000 006d 0022 0002 0155 00aa 0015 0015 0015 0015 0015 003f" },
  OK:    { frequence: 38000, pattern: "0000 006d 0022 0002 0155 00aa 0015 003f 0015 003f 0015 003f" },
};

export const ServiceInfrarouge = {
  
  /**
   * Fonction de diagnostic : Vérifie si le téléphone possède une diode infrarouge physique.
   * @returns true si le capteur est présent et utilisable, false sinon.
   */
  verifierDisponibilite: async (): Promise<boolean> => {
    // Sécurité de plateforme : L'infrarouge natif via cette API n'existe pas sur iOS (iPhone).
    if (Platform.OS !== 'android') return false;
    
    try {
      // On vérifie que notre pont de code natif Android existe bien et contient la fonction de détection
      if (ConsumerIrModule && typeof ConsumerIrModule.hasIrEmitter === 'function') {
        // On interroge le système Android et on attend sa réponse (vrai ou faux)
        return await ConsumerIrModule.hasIrEmitter();
      }
      return false; // Le module n'est pas lié ou pas prêt
    } catch (erreur) {
      console.error("[Infrarouge] Impossible d'interroger le capteur matériel :", erreur);
      return false;
    }
  },

  /**
   * Convertit le nom d'un bouton en signal électrique et fait flasher la diode IR.
   * @param nomCommande Le nom de la touche pressée (ex: 'POWER')
   * @returns true si la diode a flashé, false s'il y a eu un blocage
   */
  emettreSignal: async (nomCommande: string): Promise<boolean> => {
    console.log(`[Infrarouge] Ordre d'émission reçu pour la commande : ${nomCommande}`);
    
    // Blocage si on n'est pas sur Android
    if (Platform.OS !== 'android') {
      console.warn("[Infrarouge] Opération annulée : Seul Android supporte le matériel IR intégré.");
      return false;
    }

    // On va chercher les données de fréquence et de pattern associés au nom de la commande
    const commande = CODES_NEC[nomCommande];
    if (!commande) {
      console.warn(`[Infrarouge] Code inconnu : Aucun signal enregistré pour [${nomCommande}]`);
      return false;
    }

    try {
      // Si le composant de transmission natif est accessible
      if (ConsumerIrModule && typeof ConsumerIrModule.transmit === 'function') {
        // On ordonne à la diode de clignoter à la fréquence exacte (ex: 38000 Hz) selon la séquence de texte
        await ConsumerIrModule.transmit(commande.frequence, commande.pattern);
        console.log(`[Infrarouge] Succès : La diode matérielle a transmis le signal pour ${nomCommande}`);
        return true;
      }
      return false;
    } catch (erreur) {
      console.error(`[Infrarouge] Erreur critique lors du flash de la diode :`, erreur);
      return false;
    }
  }
};