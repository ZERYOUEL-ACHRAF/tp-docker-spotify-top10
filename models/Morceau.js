'use strict';

// Modele representant un morceau de musique du Top 10
class Morceau {
  constructor({ id, rang, titre, artiste, album, dureeSecondes, duree, pochette, extraitAudio }) {
    this.id = id;
    this.rang = rang;
    this.titre = titre;
    this.artiste = artiste;
    this.album = album;
    this.dureeSecondes = dureeSecondes;
    this.duree = duree;
    this.pochette = pochette;
    this.extraitAudio = extraitAudio;
  }
}

module.exports = { Morceau };
