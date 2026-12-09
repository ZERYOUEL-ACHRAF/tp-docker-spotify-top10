'use strict';

// Classe frontend qui gere l'affichage, la recherche et le lecteur audio
class FrontendApp {
  constructor() {
    this.listeComplete = [];
    this.listeAffichee = [];
    this.morceauEnCours = null;
    this.lectureEnCours = false;
    this.tempsEcoule = 0;
    this.dureeLecture = 30;
    this.minuteurLocal = null;
    this.lecteurAudio = new Audio();
    this.pochetteParDefaut =
      'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="%231DB954"/></svg>';

    // Elements HTML de la page
    this.champRecherche = document.getElementById('searchInput');
    this.badgeSource = document.getElementById('sourceBadge');
    this.listeMorceauxHtml = document.getElementById('trackList');
    this.messageVide = document.getElementById('emptyMsg');
    this.pochetteLecteur = document.getElementById('playerCover');
    this.titreLecteur = document.getElementById('playerTitle');
    this.artisteLecteur = document.getElementById('playerArtist');
    this.boutonPrecedent = document.getElementById('prevBtn');
    this.boutonLecturePause = document.getElementById('playPauseBtn');
    this.boutonSuivant = document.getElementById('nextBtn');
    this.tempsActuelHtml = document.getElementById('currentTime');
    this.barreProgression = document.getElementById('progressSlider');
    this.tempsTotalHtml = document.getElementById('totalTime');
    this.badgeLecteur = document.getElementById('playerBadge');

    this.initialiserEvenements();
  }

  // Convertit des secondes (ex: 75) en texte "1:15"
  formaterTemps(secondes) {
    const total = Math.floor(secondes || 0);
    return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
  }

  // Cree une ligne HTML pour un morceau
  creerLigneMorceau(morceau) {
    const estActif = this.morceauEnCours && this.morceauEnCours.id === morceau.id;
    const estEnLecture = estActif && this.lectureEnCours;

    const ligne = document.createElement('div');
    ligne.className = estActif ? 'track-row active' : 'track-row';

    const rang = document.createElement('div');
    rang.className = 'rank';
    rang.textContent = estEnLecture ? '♫' : morceau.rang;

    const blocPrincipal = document.createElement('div');
    blocPrincipal.className = 'track-main';

    const image = document.createElement('img');
    image.className = 'track-cover';
    image.src = morceau.pochette || this.pochetteParDefaut;
    image.onerror = () => { image.src = this.pochetteParDefaut; };
    image.alt = morceau.titre;

    const blocTexte = document.createElement('div');
    const titre = document.createElement('div');
    titre.className = 'track-title';
    titre.textContent = morceau.titre;

    const artiste = document.createElement('div');
    artiste.className = 'track-artist';
    artiste.textContent = morceau.artiste;

    blocTexte.append(titre, artiste);
    blocPrincipal.append(image, blocTexte);

    const album = document.createElement('div');
    album.className = 'album';
    album.textContent = morceau.album;

    const duree = document.createElement('div');
    duree.className = 'duration';
    duree.textContent = morceau.duree;

    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = estEnLecture ? 'row-play-btn playing' : 'row-play-btn';
    bouton.textContent = estEnLecture ? '❚❚' : '▶';
    bouton.onclick = () => this.basculerLecturePause(morceau);

    ligne.append(rang, blocPrincipal, album, duree, bouton);
    return ligne;
  }

  // Affiche la liste des morceaux dans la page
  afficherListeMorceaux() {
    this.listeMorceauxHtml.innerHTML = '';
    this.messageVide.classList.toggle('hidden', this.listeAffichee.length > 0);

    this.listeAffichee.forEach((morceau) => {
      this.listeMorceauxHtml.appendChild(this.creerLigneMorceau(morceau));
    });
  }

  // Met a jour la barre du lecteur en bas de l'ecran
  afficherLecteur() {
    this.boutonLecturePause.textContent = this.lectureEnCours ? '❚❚' : '▶';
    if (!this.morceauEnCours) return;

    this.pochetteLecteur.src = this.morceauEnCours.pochette || this.pochetteParDefaut;
    this.titreLecteur.textContent = '#' + this.morceauEnCours.rang + ' • ' + this.morceauEnCours.titre;
    this.artisteLecteur.textContent = this.morceauEnCours.artiste;
    this.tempsActuelHtml.textContent = this.formaterTemps(this.tempsEcoule);
    this.tempsTotalHtml.textContent = this.formaterTemps(this.dureeLecture);
    this.barreProgression.max = Math.floor(this.dureeLecture);
    this.barreProgression.value = Math.floor(this.tempsEcoule);
    this.badgeLecteur.textContent = this.lectureEnCours ? 'En lecture' : 'En pause';
  }

  // Lance la lecture d'un morceau (extrait MP3 Deezer ou timer local)
  lireMorceau(morceau) {
    const nouveau = !this.morceauEnCours || this.morceauEnCours.id !== morceau.id;
    this.morceauEnCours = morceau;
    this.lectureEnCours = true;
    clearInterval(this.minuteurLocal);

    if (nouveau) {
      this.tempsEcoule = 0;
    }

    if (morceau.extraitAudio) {
      this.dureeLecture = 30;
      if (nouveau) {
        this.lecteurAudio.src = morceau.extraitAudio;
      }
      this.lecteurAudio.play().catch(() => {});
    } else {
      this.lecteurAudio.pause();
      this.dureeLecture = morceau.dureeSecondes || 180;
      this.minuteurLocal = setInterval(() => {
        this.tempsEcoule += 1;
        if (this.tempsEcoule >= this.dureeLecture) this.changerDeMorceau(1);
        else this.afficherLecteur();
      }, 1000);
    }

    this.afficherListeMorceaux();
    this.afficherLecteur();
  }

  // Met la lecture en pause
  mettreEnPause() {
    this.lectureEnCours = false;
    this.lecteurAudio.pause();
    clearInterval(this.minuteurLocal);
    this.afficherListeMorceaux();
    this.afficherLecteur();
  }

  // Alterne entre Lecture et Pause
  basculerLecturePause(morceau) {
    if (this.morceauEnCours && this.morceauEnCours.id === morceau.id && this.lectureEnCours) {
      this.mettreEnPause();
    } else {
      this.lireMorceau(morceau);
    }
  }

  // Passe au morceau suivant (+1) ou precedent (-1)
  changerDeMorceau(decalage) {
    if (this.listeAffichee.length === 0) return;
    const indexActuel = this.listeAffichee.findIndex(
      (morceau) => this.morceauEnCours && morceau.id === this.morceauEnCours.id
    );
    const indexSuivant =
      (indexActuel + decalage + this.listeAffichee.length) % this.listeAffichee.length;
    this.lireMorceau(this.listeAffichee[indexSuivant]);
  }

  // Filtre la liste selon le mot-cle saisi
  filtrerMorceaux(texte) {
    const motCle = texte.toLowerCase().trim();
    this.listeAffichee = this.listeComplete.filter(
      (morceau) =>
        morceau.titre.toLowerCase().includes(motCle) ||
        morceau.artiste.toLowerCase().includes(motCle) ||
        morceau.album.toLowerCase().includes(motCle) ||
        String(morceau.rang) === motCle
    );
    this.afficherListeMorceaux();
  }

  // Charge les 10 morceaux depuis l'API REST GET /api/top10
  async chargerTop10() {
    try {
      const reponse = await fetch('/api/top10');
      const donnees = await reponse.json();

      this.listeComplete = donnees.morceaux || [];
      this.listeAffichee = this.listeComplete;
      this.badgeSource.textContent = donnees.source === 'deezer' ? 'Deezer API' : 'Local';

      if (this.listeComplete.length > 0) {
        this.morceauEnCours = this.listeComplete[0];
        this.dureeLecture = this.morceauEnCours.extraitAudio
          ? 30
          : this.morceauEnCours.dureeSecondes;
      }

      this.afficherListeMorceaux();
      this.afficherLecteur();
    } catch (erreur) {
      console.log('Erreur lors du chargement :', erreur);
    }
  }

  // Branche tous les evenements audio et boutons
  initialiserEvenements() {
    this.lecteurAudio.ontimeupdate = () => {
      this.tempsEcoule = this.lecteurAudio.currentTime;
      this.afficherLecteur();
    };
    this.lecteurAudio.onended = () => this.changerDeMorceau(1);

    this.champRecherche.oninput = () => this.filtrerMorceaux(this.champRecherche.value);
    this.boutonLecturePause.onclick = () => {
      if (this.morceauEnCours) this.basculerLecturePause(this.morceauEnCours);
    };
    this.boutonPrecedent.onclick = () => this.changerDeMorceau(-1);
    this.boutonSuivant.onclick = () => this.changerDeMorceau(1);
    this.barreProgression.onchange = () => {
      this.tempsEcoule = Number(this.barreProgression.value);
      if (this.lecteurAudio.src) this.lecteurAudio.currentTime = this.tempsEcoule;
      this.afficherLecteur();
    };
  }
}

// Lancement automatique de l'application au chargement de la page
const applicationFrontend = new FrontendApp();
applicationFrontend.chargerTop10();
