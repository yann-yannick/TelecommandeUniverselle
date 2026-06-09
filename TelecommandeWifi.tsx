// src/ecrans/TelecommandeWifi.tsx
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Alert } from 'react-native';
import { Couleurs, Tailles } from '../styles/theme';
import BoutonTelecommande from '../composants/BoutonTelecommande';
import PaveDirectionnel from '../composants/PaveDirectionnel';
import { ServiceWifi } from '../services/ServiceWifi'; // Importation du script d'envoi réseau

export default function TelecommandeWifi() {
  // Déclaration de la variable d'état pour l'adresse IP (Modifiable en direct par l'utilisateur)
  const [adresseIP, setAdresseIP] = useState('192.168.1.100');

  /**
   * Transmet l'action utilisateur au script réseau de manière asynchrone
   * @param action Le code de la touche pressée (ex: KEY_UP, KEY_HOME)
   */
  const envoyerOrdreWifi = async (action: string) => {
    // Sécurité : Si le champ IP est vide, on avertit l'utilisateur avant d'envoyer
    if (!adresseIP) {
      Alert.alert("Adresse IP manquante", "Veuillez entrer l'adresse IP de la cible.");
      return;
    }

    // Appel direct de notre fonction réseau fetch présente dans ServiceWifi
    const succes = await ServiceWifi.envoyerCommande(adresseIP, action);
    
    // Si le service réseau échoue (appareil éteint, IP introuvable), on affiche une alerte
    if (!succes) {
      Alert.alert(
        "Erreur réseau", 
        `Impossible de joindre l'appareil sur ${adresseIP}.\nVérifiez que l'appareil est allumé et sur le même réseau.`
      );
    }
  };

  return (
    <View style={styles.conteneur}>
      
      {/* SECTION DU HAUT : Saisie de l'adresse IP de l'appareil connecté */}
      <View style={styles.zoneConfiguration}>
        <Text style={styles.labelIP}>Adresse IP cible :</Text>
        <TextInput
          style={styles.champSaisie}
          placeholder="Ex: 192.168.1.50"
          placeholderTextColor={Couleurs.texteSecondaire}
          value={adresseIP}                  // Relie la valeur du champ à notre variable d'état
          onChangeText={setAdresseIP}        // Met à jour la variable IP à chaque chiffre tapé
          keyboardType="numeric"             // Ouvre un clavier adapté aux chiffres et aux points
        />
      </View>

      {/* SECTION CENTRALE : Le Pavé Directionnel (Visible immédiatement) */}
      <Text style={styles.titreSection}>Navigation Réseau</Text>
      <PaveDirectionnel 
        onHaut={() => envoyerOrdreWifi('KEY_UP')}
        onBas={() => envoyerOrdreWifi('KEY_DOWN')}
        onGauche={() => envoyerOrdreWifi('KEY_LEFT')}
        onDroite={() => envoyerOrdreWifi('KEY_RIGHT')}
        onOK={() => envoyerOrdreWifi('KEY_ENTER')}
      />

      {/* SECTION DU BAS : Bouton de raccourcis multimédias système */}
      <View style={styles.zoneRaccourcis}>
        <BoutonTelecommande 
          texte="ACCUEIL" 
          onPress={() => envoyerOrdreWifi('KEY_HOME')} 
          stylePerso={styles.boutonLarge} 
        />
        <BoutonTelecommande 
          texte="RETOUR" 
          onPress={() => envoyerOrdreWifi('KEY_BACK')} 
          stylePerso={styles.boutonLarge} 
        />
      </View>

    </View>
  );
}

// Configuration des styles d'affichage CSS pour l'écran Wi-Fi
const styles = StyleSheet.create({
  conteneur: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between', // Aligne proprement les blocs du haut, du milieu et du bas
  },
  zoneConfiguration: {
    flexDirection: 'row',       // Aligne le texte du label et le champ sur la même ligne horizontalement
    alignItems: 'center',
    backgroundColor: '#252525',
    padding: 10,
    borderRadius: Tailles.arrondi,
    marginBottom: 5,
  },
  labelIP: {
    color: Couleurs.texteSecondaire,
    fontSize: 13,
    fontWeight: 'bold',
    marginRight: 10,
  },
  champSaisie: {
    flex: 1,                      // Le champ prend tout l'espace restant sur la ligne
    color: Couleurs.textePrincipal,
    fontSize: 14,
    paddingVertical: 5,
    fontWeight: '600',
  },
  titreSection: {
    color: Couleurs.texteSecondaire,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,           // Ajoute de l'espace entre les lettres pour un effet moderne
    textAlign: 'center',
    textTransform: 'uppercase', // Force l'affichage en lettres majuscules
    marginTop: 10,
  },
  zoneRaccourcis: {
    flexDirection: 'row',       // Aligne les boutons Accueil et Retour côte à côte
    justifyContent: 'space-between',
    marginTop: 10,
  },
  boutonLarge: {
    flex: 1,                    // Donne exactement la même largeur aux deux boutons (50% chacun)
    backgroundColor: '#333333',
    paddingVertical: 15,
  },
});