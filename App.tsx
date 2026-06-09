// App.tsx
import React from 'react';
import { StatusBar } from 'react-native';
import EcranAccueil from './src/ecrans/EcranAccueil';
import { Couleurs } from './src/styles/theme';

export default function App() {
  return (
    <>
      {/* On configure la barre d'état du téléphone en mode sombre */}
      <StatusBar barStyle="light-content" backgroundColor={Couleurs.fond} />
      {/* On affiche notre écran d'accueil */}
      <EcranAccueil />
    </>
  );
}