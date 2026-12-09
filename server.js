'use strict';

const express = require('express');
const path = require('path');
const { ServiceMusique } = require('./service');

// Serveur Web et API REST Express
class ServeurExpress {
  constructor(port = 3000) {
    this.port = port;
    this.application = express();
    this.serviceMusique = new ServiceMusique();
    this.configurerRoutes();
  }

  // Declare les fichiers statiques et les routes REST
  configurerRoutes() {
    this.application.use(express.static(path.join(__dirname, 'public')));

    this.application.get('/api/health', (requete, reponse) => {
      reponse.json({ statut: 'ok' });
    });

    this.application.get('/api/top10', async (requete, reponse) => {
      const resultat = await this.serviceMusique.chargerTop10();
      const motCle = requete.query.q;
      const liste = motCle
        ? this.serviceMusique.rechercherMorceaux(motCle)
        : resultat.morceaux;

      reponse.json({
        source: resultat.source,
        total: liste.length,
        morceaux: liste
      });
    });

    this.application.get('/api/top10/:id', async (requete, reponse) => {
      let morceau = this.serviceMusique.obtenirMorceauParId(requete.params.id);

      if (!morceau) {
        await this.serviceMusique.chargerTop10();
        morceau = this.serviceMusique.obtenirMorceauParId(requete.params.id);
      }

      if (!morceau) {
        return reponse.status(404).json({ erreur: 'Morceau introuvable' });
      }

      reponse.json(morceau);
    });
  }

  // Demarre le serveur sur 0.0.0.0:3000 (compatible Docker)
  demarrer() {
    this.application.listen(this.port, '0.0.0.0', () => {
      console.log('Serveur demarre sur http://localhost:' + this.port);
    });

    process.on('SIGTERM', () => process.exit(0));
  }
}

const serveur = new ServeurExpress(3000);
serveur.demarrer();
