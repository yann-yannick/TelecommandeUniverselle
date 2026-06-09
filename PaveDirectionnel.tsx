// src/composants/PaveDirectionnel.tsx
import React from 'react';
import { StyleSheet, View } from 'react-native';
import BoutonTelecommande from './BoutonTelecommande';
import { Couleurs } from '../styles/theme';

interface PropsPave {
  onHaut: () => void;
  onBas: () => void;
  onGauche: () => void;
  onDroite: () => void;
  onOK: () => void;
}

export default function PaveDirectionnel({ onHaut, onBas, onGauche, onDroite, onOK }: PropsPave) {
  return (
    <View style={styles.conteneurPave}>
      
      {/* Ligne 1 : Bouton Haut */}
      <View style={styles.ligne}>
        <BoutonTelecommande texte="▲" onPress={onHaut} stylePerso={styles.boutonFleche} />
      </View>

      {/* Ligne 2 : Gauche | OK | Droite */}
      <View style={styles.ligne}>
        <BoutonTelecommande texte="◀" onPress={onGauche} stylePerso={styles.boutonFleche} />
        <BoutonTelecommande 
          texte="OK" 
          onPress={onOK} 
          stylePerso={styles.boutonOK} 
          styleTextePerso={{ color: Couleurs.fond }}
        />
        <BoutonTelecommande texte="▶" onPress={onDroite} stylePerso={styles.boutonFleche} />
      </View>

      {/* Ligne 3 : Bouton Bas */}
      <View style={styles.ligne}>
        <BoutonTelecommande texte="▼" onPress={onBas} stylePerso={styles.boutonFleche} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  conteneurPave: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boutonFleche: {
    width: 70,
    height: 70,
    borderRadius: 35, // Rend le bouton parfaitement rond
    backgroundColor: '#252525',
  },
  boutonOK: {
    width: 80,
    height: 80,
    borderRadius: 40, // Un peu plus grand et rond pour le centre
    backgroundColor: Couleurs.textePrincipal, // Bouton blanc pour trancher
    marginHorizontal: 15,
  },
});