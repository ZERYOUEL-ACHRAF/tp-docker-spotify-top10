'use strict';

// Classe mere dont heritent ProviderDeezer et ProviderLocal
class Provider {
  constructor(nom) {
    this.nom = nom;
  }

  // Methode partagee heritee par les classes filles (ex: 200 -> "3:20")
  formaterDuree(secondes) {
    const minutes = Math.floor(secondes / 60);
    const resteSecondes = secondes % 60;
    return minutes + ':' + String(resteSecondes).padStart(2, '0');
  }

  // Methode a redefinir dans chaque classe fille
  async recupererTop10() {
    throw new Error('La methode recupererTop10() doit etre redefinie par ' + this.nom);
  }
}

module.exports = { Provider };
