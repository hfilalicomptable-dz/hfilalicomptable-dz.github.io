# CFCC — site vitrine

Site vitrine statique du cabinet **CFCC** (comptabilité, fiscalité & commissariat aux comptes), à Boudouaou (Boumerdès, Algérie).

## Structure

```
cfcc-site/
├── index.html            # page principale
├── mentions-legales.html # mentions légales & confidentialité
├── styles.css            # design complet (responsive, animations)
├── script.js             # menu, animations, compteurs, simulateur, formulaire
├── robots.txt
├── sitemap.xml
└── .nojekyll             # nécessaire pour GitHub Pages
```

Aucune dépendance, aucun build : le site s'ouvre directement dans un navigateur. Les seules ressources externes sont Google Fonts et l'iframe Google Maps.

Le bouton ☾ / ☀ dans l'en-tête bascule entre **mode clair et mode sombre**. Le choix est mémorisé dans le navigateur ; à défaut, le site suit la préférence système.

## Aperçu local

Double-cliquer sur `index.html`, ou depuis ce dossier :

```powershell
python -m http.server 8080
# puis http://localhost:8080
```

## À personnaliser avant publication

- **Email** : `contact@cfcc-dz.com` est un placeholder. Remplacer partout (contact, formulaire, mentions légales, JSON-LD).
- **Chiffres et témoignages** : les statistiques (8 ans, 180 clients, 98 %) et les trois témoignages sont des exemples. À remplacer par des données réelles.
- **Mentions légales** : compléter forme juridique, immatriculation, agrément et directeur de la publication dans `mentions-legales.html`.
- **Adresse / horaires** : repris de la fiche publique Google du cabinet. À vérifier.
- **Formulaire** : il ouvre la messagerie du visiteur (`mailto:`). Pour un envoi direct sans messagerie, brancher un service comme Formspree, Netlify Forms ou un backend.
- **Carte** : iframe Google Maps sans clé API, centrée sur les coordonnées du cabinet (36.7257475, 3.4123808). Le bouton « Itinéraire » ouvre Google Maps.

## Publication sur GitHub Pages — `hfilalicomptable-dz.github.io`

> Le site est publié depuis le compte GitHub **`hfilalicomptable-dz`**. Le dépôt doit s'appeler exactement **`hfilalicomptable-dz.github.io`** pour être servi à la racine du domaine.

1. **Compte** : le compte GitHub `hfilalicomptable-dz` doit être créé et son email vérifié.
2. **Dépôt** : nom exact **`hfilalicomptable-dz.github.io`**, visibilité **Public**.
3. **Pousser le site** depuis ce dossier :

```powershell
cd C:\Users\fujitsu\cfcc-site
git add .
git commit -m "Mise à jour du site"
git remote add origin https://github.com/hfilalicomptable-dz/hfilalicomptable-dz.github.io.git
git push -u origin main
```

La première fois, Git Credential Manager ouvre une fenêtre de connexion GitHub dans le navigateur : autoriser l'accès.

4. **Activer Pages** : dépôt → *Settings* → *Pages* → *Build and deployment* → Source : **Deploy from a branch** → Branche **main**, dossier **/(root)** → *Save*.
5. Le site est en ligne sous 1 à 3 minutes : **https://hfilalicomptable-dz.github.io**

Pour mettre à jour plus tard :

```powershell
git add .
git commit -m "Mise à jour du site"
git push
```

## Domaine personnalisé (plus tard)

Acheter un domaine (ex. `cfcc-dz.com`), puis dans *Settings → Pages → Custom domain* saisir le domaine et créer chez le registrar un enregistrement `CNAME` vers `hfilalicomptable-dz.github.io`. GitHub fournit ensuite un certificat HTTPS automatique.
