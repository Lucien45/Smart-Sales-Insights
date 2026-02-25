FROM node:20-alpine AS builder

WORKDIR /app

# Copier fichiers de dépendances
COPY package*.json ./

# Installer les dépendances (prod + dev) pour le build
RUN npm ci

# Copier le reste du code (Vite, src, etc.)
COPY . .

ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Build de l'application (Vite + TypeScript)
RUN npm run build

#----------------#
#  Stage Nginx   #
#----------------#
FROM nginx:1.27-alpine AS production

WORKDIR /usr/share/nginx/html

# Supprimer les fichiers par défaut de Nginx
RUN rm -rf ./*

# Copier les fichiers buildés depuis le stage builder
COPY --from=builder /app/dist ./

# Copier un éventuel fichier de conf nginx custom (optionnel)
# COPY nginx.conf /etc/nginx/nginx.conf
COPY ./nginx/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

