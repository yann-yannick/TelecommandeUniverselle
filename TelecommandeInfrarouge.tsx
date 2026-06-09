// src/ecrans/TelecommandeInfrarouge.tsx
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Alert } from 'react-native';
import { Couleurs, Tailles } from '../styles/theme';
import BoutonTelecommande from '../composants/BoutonTelecommande';
import PaveDirectionnel from '../composants/PaveDirectionnel';
import { ServiceInfrarouge } from '../services/ServiceInfrarouge'; // Importation du pont matériel IR

export default function TelecommandeInfrarouge() {
  // Variable d'état pour mémoriser si le téléphone possède le capteur physique (true/false)
  const [aUnEmetteurIR, setAUnEmetteurIR] = useState<boolean>(false);

  // Le hook useEffect s'exécute une fois au chargement de la page pour tester le matériel
  useEffect(() => {
    const verifierMateriel = async () => {
      const disponible = await ServiceInfrarouge.verifierDisponibilite();
      setAUnEmetteurIR(disponible);
    };
    verifierMateriel();
  }, []);

  /**
   * Action déclenchée à l'appui d'un bouton de la télécommande
   * @param commande Le code de la touche (ex: 'POWER', 'VOL_PLUS')
   */
  const gererClicBouton = async (commande: string) => {
    if (aUnEmetteurIR) {
      // Si le téléphone a le composant requis, on fait flasher la vraie diode matérielle Android
      await ServiceInfrarouge.emettreSignal(commande);
    } else {
      // Si le téléphone n'a pas de capteur IR, on simule l'action par une alerte d'écran
      Alert.alert(
        "Émission IR (Simulation)", 
        `Code infrarouge envoyé avec succès : [${commande}]`
      );
    }
  };

  return (
    <View style={styles.conteneur}>
      
      {/* SECTION DU HAUT : Contrôle système rapide (Mute, Statut et Power) */}
      <View style={styles.ligneOutils}>
        <BoutonTelecommande 
          texte="MUTE" 
          onPress={() => gererClicBouton('MUTE')} 
          stylePerso={styles.boutonOption} 
        />
        
        {/* Petit badge textuel indiquant l'état réel du capteur de l'appareil */}
        <Text style={[styles.texteStatutCapteur, { color: aUnEmetteurIR ? '#4CAF50' : '#FF9800' }]}>
          {aUnEmetteurIR ? "● Mode Matériel" : "● Mode Simulation"}
        </Text>

        <BoutonTelecommande 
          texte="POWER" 
          onPress={() => gererClicBouton('POWER')} 
          stylePerso={styles.boutonPower} 
        />
      </View>

      {/* SECTION CENTRALE : Le Pavé Directionnel de Navigation de menu */}
      <Text style={styles.titreSection}>Navigation</Text>
      <PaveDirectionnel 
        onHaut={() => gererClicBouton('HAUT')}
        onBas={() => gererClicBouton('BAS')}
        onGauche={() => gererClicBouton('GAUCHE')}
        onDroite={() => gererClicBouton('DROITE')}
        onOK={() => gererClicBouton('OK')}
      />

      {/* SECTION DU BAS : Blocs de régulation du Son et du Changement de chaînes */}
      <Text style={styles.titreSection}>Contrôle</Text>
      <View style={styles.zoneControleurs}>
        
        {/* Colonne verticale dédiée au Volume */}
        <View style={styles.colonneControle}>
          <BoutonTelecommande texte="VOL +" onPress={() => gererClicBouton('VOL_PLUS')} stylePerso={styles.boutonCarre} />
          <Text style={styles.labelEtiquette}>VOLUME</Text>
          <BoutonTelecommande texte="VOL -" onPress={() => gererClicBouton('VOL_MOINS')} stylePerso={styles.boutonCarre} />
        </View>

        {/* Colonne verticale dédiée au Zapping de chaînes */}
        <View style={styles.colonneControle}>
          <BoutonTelecommande texte="CH +" onPress={() => gererClicBouton('CH_PLUS')} stylePerso={styles.boutonCarre} />
          <Text style={styles.labelEtiquette}>CHAÎNE</Text>
          <BoutonTelecommande texte="CH -" onPress={() => gererClicBouton('CH_MOINS')} stylePerso={styles.boutonCarre} />
        </View>

      </View>

    </View>
  );
}

// Configuration des styles d'affichage CSS pour l'écran Infrarouge
const styles = StyleSheet.create({
  conteneur: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
  },
  ligneOutils: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  boutonPower: {
    backgroundColor: Couleurs.danger, // Affecte la couleur rouge centralisée dans le thème
    width: 90,
  },
  boutonOption: {
    backgroundColor: '#333333',
    minWidth: 80,
  },
  texteStatutCapteur: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  titreSection: {
    color: Couleurs.texteSecondaire,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
    textTransform: 'uppercase',
    marginTop: 10,
  },
  zoneControleurs: {
    flexDirection: 'row',
    justifyContent: 'space-around', // Équilibre l'espace horizontal entre les deux blocs curseurs
    alignItems: 'center',
    marginVertical: 10,
  },
  colonneControle: {
    backgroundColor: '#252525',    // Fond gris foncé isolé pour détacher visuellement le bloc de commande
    borderRadius: Tailles.arrondi,
    padding: 10,
    alignItems: 'center',
  },
  boutonCarre: {
    width: 65,
    height: 55,
    marginVertical: 5,
  },
  labelEtiquette: {
    color: Couleurs.texteSecondaire,
    fontSize: 11,
    fontWeight: 'bold',
    marginVertical: 8,
  },
});