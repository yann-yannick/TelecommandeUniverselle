// src/ecrans/EcranAccueil.tsx
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { Couleurs, Tailles } from '../styles/theme';
import TelecommandeInfrarouge from './TelecommandeInfrarouge';
import TelecommandeWifi from './TelecommandeWifi';

export default function EcranAccueil() {
  // État permettant de savoir quel écran est injecté au centre (commence à null = vide)
  const [modeConnexion, setModeConnexion] = useState<'WIFI' | 'BT' | 'IR' | null>(null);

  return (
    <SafeAreaView style={styles.conteneur}>
      
      {/* SECTION EN-TÊTE : Titre général de l'application */}
      <View style={styles.enTete}>
        <Text style={styles.titrePrincipal}>Télécommande Universelle</Text>
        <Text style={styles.sousTitre}>Sélectionnez votre mode de contrôle</Text>
      </View>

      {/* BARRE DE SÉLECTION : Boutons de navigation du haut */}
      <View style={styles.barreModes}>
        {/* Bouton pour basculer sur le Wi-Fi */}
        <TouchableOpacity 
          style={[
            styles.boutonMode, 
            modeConnexion === 'WIFI' && { backgroundColor: Couleurs.actionWifi } // S'allume en bleu si sélectionné
          ]}
          onPress={() => setModeConnexion('WIFI')}
        >
          <Text style={styles.texteBouton}>Wi-Fi</Text>
        </TouchableOpacity>

        {/* Bouton pour basculer sur le Bluetooth */}
        <TouchableOpacity 
          style={[
            styles.boutonMode, 
            modeConnexion === 'BT' && { backgroundColor: Couleurs.actionBluetooth } // S'allume en vert si sélectionné
          ]}
          onPress={() => setModeConnexion('BT')}
        >
          <Text style={styles.texteBouton}>Bluetooth</Text>
        </TouchableOpacity>

        {/* Bouton pour basculer sur l'Infrarouge */}
        <TouchableOpacity 
          style={[
            styles.boutonMode, 
            modeConnexion === 'IR' && { backgroundColor: Couleurs.actionInfrarouge } // S'allume en orange si sélectionné
          ]}
          onPress={() => setModeConnexion('IR')}
        >
          <Text style={styles.texteBouton}>Infrarouge</Text>
        </TouchableOpacity>
      </View>

      {/* ZONE DYNAMIQUE : Injecte le fichier de commande sélectionné en un clin d'œil */}
      <View style={styles.zoneContenu}>
        {modeConnexion === 'IR' ? (
          <TelecommandeInfrarouge /> // Affiche l'écran IR complet directement
        ) : modeConnexion === 'WIFI' ? (
          <TelecommandeWifi />       // Affiche l'écran Wi-Fi complet directement
        ) : modeConnexion === 'BT' ? (
          <Text style={styles.texteInfo}>
            Mode Bluetooth sélectionné.{"\n"}Interface en cours de création...
          </Text>
        ) : (
          /* Message d'accueil par défaut si aucun bouton du haut n'a été pressé */
          <Text style={styles.texteInfo}>
            Veuillez choisir un mode de connexion en haut pour commencer la manipulation.
          </Text>
        )}
      </View>
      
    </SafeAreaView>
  );
}

// Styles de positionnement CSS de l'accueil général
const styles = StyleSheet.create({
  conteneur: {
    flex: 1,
    backgroundColor: Couleurs.fond,
    padding: Tailles.espacement,
  },
  enTete: {
    alignItems: 'center',
    marginVertical: 20,
  },
  titrePrincipal: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Couleurs.textePrincipal,
    marginBottom: 5,
  },
  sousTitre: {
    fontSize: 14,
    color: Couleurs.texteSecondaire,
  },
  barreModes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  boutonMode: {
    flex: 1,
    backgroundColor: Couleurs.bouton,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: Tailles.arrondi,
    alignItems: 'center',
    elevation: 2,
  },
  texteBouton: {
    color: Couleurs.textePrincipal,
    fontWeight: '600',
    fontSize: 14,
  },
  zoneContenu: {
    flex: 1,
    backgroundColor: Couleurs.surface,
    borderRadius: Tailles.arrondi,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Tailles.espacement,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  texteInfo: {
    color: Couleurs.texteSecondaire,
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
  },
});