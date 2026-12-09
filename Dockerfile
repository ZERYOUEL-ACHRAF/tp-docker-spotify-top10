# Image de base legere Alpine (beaucoup plus petite que node:latest)
FROM node:20-alpine

# Repertoire de travail dans le conteneur
WORKDIR /app

# Variables d'environnement par defaut pour la production et le port d'ecoute
ENV NODE_ENV=production \
    PORT=3000

# Optimisation du cache Docker : on copie d'abord package*.json pour ne reinstaller
# les dependances que lorsque package.json change, pas a chaque modification du code
COPY package*.json ./

# Installe uniquement les dependances de production (express) et vide le cache npm
RUN npm install --omit=dev && npm cache clean --force

# Copie le reste du code source (en ignorant node_modules, .git, logs, images via .dockerignore)
COPY . .

# Documente le port d'ecoute du serveur Express dans le conteneur
EXPOSE 3000

# Bonne pratique securite : execute Node avec l'utilisateur non-root integre "node"
USER node

# Commande de demarrage du serveur
CMD ["node", "server.js"]
