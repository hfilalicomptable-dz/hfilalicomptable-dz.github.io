# CFCC — site vitrine

Site vitrine statique du cabinet **CFCC** (comptabilité, fiscalité & commissariat aux comptes), à Boudouaou (Boumerdès, Algérie).

**En ligne : https://hfilalicomptable-dz.github.io**

## Structure

```
cfcc-site/
├── index.html            # page principale (français)
├── mentions-legales.html # mentions légales & confidentialité (français)
├── ar/
│   ├── index.html            # page principale (arabe, RTL)
│   └── mentions-legales.html # mentions légales (arabe)
├── styles.css            # design complet (responsive, animations)
├── rtl.css               # surcharges RTL + typographie arabe
├── script.js             # menu, animations, compteurs, simulateur, formulaire (FR/AR)
├── robots.txt
├── sitemap.xml
└── .nojekyll             # nécessaire pour GitHub Pages
```

Aucune dépendance, aucun build : le site s'ouvre directement dans un navigateur. Les seules ressources externes sont Google Fonts et l'iframe Google Maps.

Le bouton ☾ / ☀ dans l'en-tête bascule entre **mode clair et mode sombre**. Le choix est mémorisé dans le navigateur ; à défaut, le site suit la préférence système.

Le sélecteur **FR / العربية** de l'en-tête mène à la version correspondante. Le français est servi à la racine (`/`) et l'arabe sous `/ar/` ; aucun redirection automatique, les deux versions sont indexables et reliées par des balises `hreflang` (fr, ar, x-default).

## Version arabe

- Pages `ar/index.html` et `ar/mentions-legales.html`, en `lang="ar" dir="rtl"`.
- `rtl.css` est chargé après `styles.css` sur ces pages uniquement : miroir des marges, bordures, flèches et lignes de temps, plus polices **Amiri** (titres) et **Tajawal** (texte).
- `script.js` détecte `document.documentElement.lang` et localise les libellés, les fiches services et le formulaire. Les montants restent en chiffres occidentaux avec le suffixe `دج`.
- Changer de langue depuis une page légale pointe vers la page légale équivalente.

## Aperçu local

Double-cliquer sur `index.html`, ou depuis ce dossier :

```powershell
python -m http.server 8080
# puis http://localhost:8080
```

## À personnaliser avant publication

- **Email** : `h.filali.comptable@gmail.com` est utilisé dans le contact, le formulaire, les mentions légales et le JSON-LD.
- **Chiffres** : les statistiques (8 ans, 180 clients, 7 expertises, 2 langues) sont des exemples. À remplacer par des données réelles.
- **Mentions légales** : compléter forme juridique, immatriculation, agrément et directeur de la publication dans `mentions-legales.html` et `ar/mentions-legales.html`.
- **Adresse / horaires** : repris de la fiche publique Google du cabinet. À vérifier.
- **Formulaire** : il ouvre la messagerie du visiteur (`mailto:`). Pour un envoi direct sans messagerie, brancher un service comme Formspree, Netlify Forms ou un backend.
- **Carte** : iframe Google Maps sans clé API, centrée sur les coordonnées du cabinet (36.7257475, 3.4123808). Le bouton « Itinéraire » ouvre Google Maps.

## Publication sur GitHub Pages — `hfilalicomptable-dz.github.io`

> Le site est en ligne : **https://hfilalicomptable-dz.github.io**. Il est servi par le dépôt public **`hfilalicomptable-dz/hfilalicomptable-dz.github.io`**, branche `main`, dossier racine. GitHub Pages est déjà activé.

Pour publier une modification :

```powershell
cd C:\Users\fujitsu\cfcc-site
git add .
git commit -m "Mise à jour du site"
git push
```

Le rebuild GitHub Pages prend ensuite 1 à 3 minutes.

## Domaine personnalisé (plus tard)

Acheter un domaine (ex. `cfcc-dz.com`), puis dans *Settings → Pages → Custom domain* saisir le domaine et créer chez le registrar un enregistrement `CNAME` vers `hfilalicomptable-dz.github.io`. GitHub fournit ensuite un certificat HTTPS automatique.
