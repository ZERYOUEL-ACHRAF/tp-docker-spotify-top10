'use strict';

const { Provider } = require('./Provider');
const { Morceau } = require('../models/Morceau');

const URL_API_DEEZER = 'https://api.deezer.com/chart/0/tracks?limit=10';

// Classe fille qui recupere les 10 morceaux depuis l'API publique Deezer
class ProviderDeezer extends Provider {
  constructor() {
    super('deezer');
  }

  // Convertit un objet brut Deezer en instance de la classe Morceau
  normaliserMorceau(element, index) {
    const dureeSecondes = element.duration || 0;
    return new Morceau({
      id: index + 1,
      rang: index + 1,
      titre: element.title || 'Titre inconnu',
      artiste: element.artist ? element.artist.name : 'Artiste inconnu',
      album: element.album ? element.album.title : 'Single',
      dureeSecondes: dureeSecondes,
      duree: this.formaterDuree(dureeSecondes),
      pochette: element.album ? element.album.cover_medium : '',
      extraitAudio: element.preview || null
    });
  }

  // Appelle l'API Deezer et retourne un tableau d'objets Morceau
  async recupererTop10() {
    const reponse = await fetch(URL_API_DEEZER);
    if (!reponse.ok) {
      throw new Error('Erreur HTTP Deezer : ' + reponse.status);
    }

    const donnees = await reponse.json();
    const listeBrute = donnees.data || [];
    return listeBrute.slice(0, 10).map((element, index) => this.normaliserMorceau(element, index));
  }
}

module.exports = { ProviderDeezer };
