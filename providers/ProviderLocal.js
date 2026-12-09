'use strict';

const { Provider } = require('./Provider');
const { Morceau } = require('../models/Morceau');

// Donnees locales de secours creees avec la classe Morceau
const MORCEAUX_LOCAUX = [
  new Morceau({ id: 1, rang: 1, titre: 'Blinding Lights', artiste: 'The Weeknd', album: 'After Hours', dureeSecondes: 200, duree: '3:20', pochette: '', extraitAudio: null }),
  new Morceau({ id: 2, rang: 2, titre: 'Espresso', artiste: 'Sabrina Carpenter', album: "Short n' Sweet", dureeSecondes: 175, duree: '2:55', pochette: '', extraitAudio: null }),
  new Morceau({ id: 3, rang: 3, titre: 'Birds of a Feather', artiste: 'Billie Eilish', album: 'Hit Me Hard and Soft', dureeSecondes: 210, duree: '3:30', pochette: '', extraitAudio: null }),
  new Morceau({ id: 4, rang: 4, titre: 'Get Lucky', artiste: 'Daft Punk', album: 'Random Access Memories', dureeSecondes: 248, duree: '4:08', pochette: '', extraitAudio: null }),
  new Morceau({ id: 5, rang: 5, titre: 'Levitating', artiste: 'Dua Lipa', album: 'Future Nostalgia', dureeSecondes: 203, duree: '3:23', pochette: '', extraitAudio: null }),
  new Morceau({ id: 6, rang: 6, titre: 'Alors on danse', artiste: 'Stromae', album: 'Cheese', dureeSecondes: 206, duree: '3:26', pochette: '', extraitAudio: null }),
  new Morceau({ id: 7, rang: 7, titre: 'HUMBLE.', artiste: 'Kendrick Lamar', album: 'DAMN.', dureeSecondes: 177, duree: '2:57', pochette: '', extraitAudio: null }),
  new Morceau({ id: 8, rang: 8, titre: 'Cruel Summer', artiste: 'Taylor Swift', album: 'Lover', dureeSecondes: 178, duree: '2:58', pochette: '', extraitAudio: null }),
  new Morceau({ id: 9, rang: 9, titre: 'The Less I Know The Better', artiste: 'Tame Impala', album: 'Currents', dureeSecondes: 216, duree: '3:36', pochette: '', extraitAudio: null }),
  new Morceau({ id: 10, rang: 10, titre: 'Viva La Vida', artiste: 'Coldplay', album: 'Viva La Vida', dureeSecondes: 242, duree: '4:02', pochette: '', extraitAudio: null })
];

// Classe fille qui fournit les 10 morceaux locaux si Deezer est inaccessible
class ProviderLocal extends Provider {
  constructor() {
    super('local');
  }

  async recupererTop10() {
    return MORCEAUX_LOCAUX;
  }
}

module.exports = { ProviderLocal, MORCEAUX_LOCAUX };
