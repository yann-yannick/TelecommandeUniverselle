// src/composants/BoutonTelecommande.tsx
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { Couleurs, Tailles } from '../styles/theme';

/**
 * Définition du "contrat" (Interface TypeScript) des données que ce bouton doit recevoir pour fonctionner.
 * Cela permet de s'assurer qu'on n'oublie aucun paramètre obligatoire lors de son utilisation.
 */
interface PropsBouton {
  texte: string;               // Le texte ou symbole à écrire sur le bouton (ex: "POWER", "▲")
  onPress: () => void;         // La fonction/action à déclencher immédiatement lorsque l'utilisateur clique
  stylePerso?: ViewStyle;      // Optionnel : Permet d'injecter du style CSS spécifique (ex: changer la couleur du fond)
  styleTextePerso?: TextStyle; // Optionnel : Permet de modifier spécifiquement le texte (ex: changer la taille de police)
}

/**
 * Composant Bouton réutilisable
 * @param props Contient le texte, l'action au clic, et les styles personnalisés optionnels
 */
export default function BoutonTelecommande({ texte, onPress, stylePerso, styleTextePerso }: PropsBouton) {
  return (
    <TouchableOpacity 
      // styles.bouton applique le design de base, stylePerso permet d'écraser des valeurs si fourni
      style={[styles.bouton, stylePerso]} 
      onPress={onPress}                  // Déclenche l'action passée en paramètre
      activeOpacity={0.7}                // Réduit l'opacité à 70% lors du clic pour donner un effet visuel de pression
    >
      {/* Affiche le texte à l'intérieur du bouton */}
      <Text style={[styles.texte, styleTextePerso]}>{texte}</Text>
    </TouchableOpacity>
  );
}

// Définition des styles CSS pour le bouton
const styles = StyleSheet.create({
  bouton: {
    backgroundColor: Couleurs.bouton, // Couleur de fond tirée de notre thème centralisé
    paddingVertical: 15,              // Espace interne en haut et en bas du texte
    paddingHorizontal: 20,            // Espace interne à gauche et à droite du texte
    borderRadius: Tailles.arrondi,    // Arrondit les bords du bouton
    alignItems: 'center',             // Centre le texte horizontalement dans le bouton
    justifyContent: 'center',          // Centre le texte verticalement dans le bouton
    minWidth: 70,                     // Largeur minimale pour éviter que le bouton se déforme si le texte est court
    margin: 5,                        // Marge extérieure pour ne pas coller les boutons entre eux
    
    // Configuration de l'ombre pour donner un effet de relief 3D (Spécifique Android)
    elevation: 3,
    // Configuration de l'ombre (Spécifique iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  texte: {
    color: Couleurs.textePrincipal,   // Écrit le texte en blanc par défaut
    fontSize: 16,                     // Taille de la police d'écriture
    fontWeight: 'bold',               // Met le texte en gras
  },
});