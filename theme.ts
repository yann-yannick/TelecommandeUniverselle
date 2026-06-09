// src/styles/theme.ts

/**
 * Palette de couleurs globale de l'application.
 * Centraliser les couleurs ici permet de changer l'ambiance visuelle 
 * de toute l'application en modifiant simplement une valeur ici.
 */
export const Couleurs = {
  fond: '#121212',             // Noir profond utilisé pour l'arrière-plan de l'application
  surface: '#1E1E1E',          // Gris foncé pour créer des blocs, des cartes ou des sections isolées
  bouton: '#2C2C2C',           // Gris moyen par défaut pour les boutons de la télécommande
  textePrincipal: '#FFFFFF',   // Blanc pur pour une lisibilité maximale des textes importants
  texteSecondaire: '#AAAAAA',  // Gris clair pour les sous-titres ou les textes explicatifs secondaires
  
  // Couleurs thématiques associées aux technologies de connexion
  actionWifi: '#2196F3',       // Bleu standard pour tout ce qui touche au Wi-Fi
  actionBluetooth: '#4CAF50',  // Vert pour le Bluetooth (et les statuts "Connecté")
  actionInfrarouge: '#FF9800', // Orange pour l'Infrarouge
  danger: '#F44336'            // Rouge vif pour le bouton d'extinction (Power) ou déconnexion
};

/**
 * Constantes d'aménagement pour harmoniser les espacements et les formes.
 */
export const Tailles = {
  arrondi: 12,     // Rayon des angles (border-radius) pour des boutons légèrement arrondis
  espacement: 16   // Marge intérieure ou extérieure standard pour espacer les blocs
};