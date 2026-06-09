// src/services/ServiceWifi.ts

/**
 * Objet de service regroupant toutes les fonctions liées au contrôle par Wi-Fi.
 */
export const ServiceWifi = {
  
  /**
   * Envoie une commande HTTP à l'appareil cible via son adresse IP.
   * Cette fonction est "async" (asynchrone) car les requêtes réseau prennent du temps 
   * et ne doivent pas figer l'écran du téléphone pendant l'attente de la réponse.
   * * @param adresseIP L'adresse IP saisie par l'utilisateur (ex: 192.168.1.100)
   * @param commande Le mot-clé de l'action à exécuter (ex: KEY_UP, KEY_BACK)
   * @returns Un booléen : true si l'envoi a réussi, false s'il y a eu une erreur réseau
   */
  envoyerCommande: async (adresseIP: string, commande: string): Promise<boolean> => {
    // On construit l'adresse web (URL) de destination. Exemple final : http://192.168.1.100:8080/api/telecommande/KEY_UP
    const url = `http://${adresseIP}:8080/api/telecommande/${commande}`;

    try {
      console.log(`[Wi-Fi] Tentative d'envoi de la requête à : ${url}`);

      // Sécurité : On crée un mécanisme d'annulation (AbortController) pour éviter que l'application 
      // n'attende indéfiniment si l'appareil cible est éteint.
      const controleur = new AbortController();
      // Si au bout de 3000 millisecondes (3 secondes) l'appareil n'a pas répondu, on coupe la tentative
      const idTimeout = setTimeout(() => controleur.abort(), 3000);

      // Déclenchement de la vraie requête HTTP sur le réseau
      const reponse = await fetch(url, {
        method: 'POST', // Méthode POST recommandée pour envoyer un ordre ou modifier un état
        headers: {
          'Content-Type': 'application/json', // On indique au serveur qu'on communique en format JSON
        },
        signal: controleur.signal // On attache notre signal d'annulation (timeout) à la requête
      });

      // Si le serveur a répondu avant les 3 secondes, on annule le compte à rebours de sécurité
      clearTimeout(idTimeout);

      // On vérifie si le serveur a renvoyé un code de succès (code HTTP entre 200 et 299)
      if (reponse.ok) {
        console.log(`[Wi-Fi] Succès : Commande ${commande} reçue par l'appareil.`);
        return true; // Tout s'est bien passé
      } else {
        console.warn(`[Wi-Fi] Erreur : Le serveur a répondu mais avec un problème (Code ${reponse.status})`);
        return false; 
      }

    } catch (erreur) {
      // Bloc exécuté si le réseau est coupé, si l'IP n'existe pas ou si le délai de 3s est dépassé
      console.error(`[Wi-Fi] Échec critique lors de la communication avec ${adresseIP} :`, erreur);
      return false; // Échec de l'envoi
    }
  }
};