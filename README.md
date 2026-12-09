# Spotify Copy — Top 10 Music (TP Docker & Node.js)

Application web **Spotify Copy - Top 10 Music** développée avec Node.js, Express et Docker (`node:20-alpine`), alimentée par l'API publique Deezer avec repli local automatique.

## Architecture du projet

```text
tp-docker-spotify-top10/
├── .dockerignore
├── .gitignore
├── Dockerfile
├── package.json
├── server.js                      # ServeurExpress (fichiers statiques + API REST)
├── service.js                     # ServiceMusique (cache 5 min + orchestration)
├── models/
│   └── Morceau.js                 # Modèle Morceau
├── providers/
│   ├── Provider.js                # Classe mère Provider
│   ├── ProviderDeezer.js          # ProviderDeezer extends Provider
│   └── ProviderLocal.js           # ProviderLocal extends Provider (repli hors-ligne)
└── public/
    ├── index.html                 # Interface sombre style Spotify
    ├── style.css                  # Thème #121212, #181818, #1DB954
    └── app.js                     # FrontendApp (fetch, filtre, lecteur MP3)
```

## Lancer avec Docker

```bash
# Construire l'image légère (node:20-alpine)
docker build -t spotify-top10:1.0 .

# Lancer le conteneur sur le port 3000
docker run -d --name spotify-top10-app -p 3000:3000 spotify-top10:1.0
```

Accédez ensuite à **`http://localhost:3000`**.

## Routes API REST

- `GET /api/health` — Vérification de l'état du serveur
- `GET /api/top10` — Retourne le classement Top 10 (filtre optionnel `?q=...`)
- `GET /api/top10/:id` — Retourne un morceau par son identifiant (`1` à `10`)
