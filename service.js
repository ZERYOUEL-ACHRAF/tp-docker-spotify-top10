'use strict';

const { ProviderDeezer } = require('./providers/ProviderDeezer');
const { ProviderLocal, MORCEAUX_LOCAUX } = require('./providers/ProviderLocal');

const DUREE_CACHE_MS = 5 * 60 * 1000;

// Service metier qui coordonne ProviderDeezer, ProviderLocal et le cache
class ServiceMusique {
  constructor() {
    this.providerDeezer = new ProviderDeezer();
    this.providerLocal = new ProviderLocal();
    this.morceauxEnMemoire = MORCEAUX_LOCAUX;
    this.sourceActive = this.providerLocal.nom;
    this.dateDernierChargement = 0;
  }

  // Charge le Top 10 depuis Deezer (avec cache 5 min et repli sur ProviderLocal)
  async chargerTop10() {
    const cacheValide =
      this.sourceActive === 'deezer' &&
      Date.now() - this.dateDernierChargement < DUREE_CACHE_MS;

    if (cacheValide) {
      return { source: this.sourceActive, morceaux: this.morceauxEnMemoire };
    }

    try {
      this.morceauxEnMemoire = await this.providerDeezer.recupererTop10();
      this.sourceActive = this.providerDeezer.nom;
      this.dateDernierChargement = Date.now();
    } catch (erreur) {
      console.log('Deezer indisponible, repli sur ProviderLocal :', erreur.message);
      this.morceauxEnMemoire = await this.providerLocal.recupererTop10();
      this.sourceActive = this.providerLocal.nom;
    }

    return { source: this.sourceActive, morceaux: this.morceauxEnMemoire };
  }

  // Retourne la liste complete des 10 morceaux
  obtenirTop10() {
    return this.morceauxEnMemoire;
  }

  // Retourne un morceau precis par son identifiant (1 a 10)
  obtenirMorceauParId(identifiant) {
    const numero = Number(identifiant);
    return this.morceauxEnMemoire.find((morceau) => morceau.id === numero) || null;
  }

  // Filtre les morceaux selon un mot-cle (titre, artiste, album ou rang)
  rechercherMorceaux(requete) {
    const texte = String(requete || '').toLowerCase().trim();
    if (!texte) {
      return this.morceauxEnMemoire;
    }

    return this.morceauxEnMemoire.filter(
      (morceau) =>
        morceau.titre.toLowerCase().includes(texte) ||
        morceau.artiste.toLowerCase().includes(texte) ||
        morceau.album.toLowerCase().includes(texte) ||
        String(morceau.rang) === texte
    );
  }
}

module.exports = { ServiceMusique };
