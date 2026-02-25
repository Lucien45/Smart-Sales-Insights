FROM node:20-alpine AS base

# Répertoire de travail dans le conteneur
WORKDIR /app

#----------#
# Builder  #
#----------#
FROM base AS builder

# Installer les dépendances nécessaires pour la compilation (si besoin)
# RUN apk add --no-cache python3 make g++

# Copier les fichiers de définition de dépendances
COPY package*.json ./

# Installer toutes les dépendances (prod + dev) pour pouvoir builder
RUN npm ci

# Copier le reste du code source
# COPY tsconfig*.json nest-cli.json ./
# COPY src ./src
# COPY test ./test
COPY . .

# Build du projet NestJS (génère le dossier dist)
RUN npm run build

#------------#
# Production #
#------------#
FROM base AS production

# ENV NODE_ENV=production

WORKDIR /app

# Copier uniquement les fichiers nécessaires depuis le builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./

# Installer uniquement les dépendances de production
RUN npm ci --omit=dev

# Exposer le port NestJS (par défaut 3000)
EXPOSE 3000

# Commande de démarrage en production
CMD ["npm", "run", "start:prod"]

