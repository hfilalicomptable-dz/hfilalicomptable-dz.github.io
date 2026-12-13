# CFCC — site vitrine

Site vitrine statique du cabinet **CFCC** (comptabilité, fiscalité & commissariat aux comptes), à Boudouaou (Boumerdès, Algérie).

**En ligne : https://cfcc-filali.dz**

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
├── CNAME                 # domaine personnalisé cfcc-filali.dz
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
- **Mentions légales** : publiées sous la responsabilité de Maître Filali H. (directeur de la publication). Compléter l'immatriculation et l'agrément dans `mentions-legales.html` et `ar/mentions-legales.html` si le cabinet souhaite les afficher.
- **Adresse / horaires** : repris de la fiche publique Google du cabinet. À vérifier.
- **Formulaire** : il ouvre la messagerie du visiteur (`mailto:`). Pour un envoi direct sans messagerie, brancher un service comme Formspree, Netlify Forms ou un backend.
- **Carte** : iframe Google Maps sans clé API, centrée sur les coordonnées du cabinet (36.7257475, 3.4123808). Le bouton « Itinéraire » ouvre Google Maps.

## Publication sur GitHub Pages — `cfcc-filali.dz`

> Le site est servi par le dépôt public **`hfilalicomptable-dz/hfilalicomptable-dz.github.io`**, branche `main`, dossier racine. GitHub Pages est déjà activé. Le domaine **`cfcc-filali.dz`** est déclaré dans le fichier `CNAME`.

Pour publier une modification :

```powershell
cd C:\Users\fujitsu\cfcc-site
git add .
git commit -m "Mise à jour du site"
git push
```

Le rebuild GitHub Pages prend ensuite 1 à 3 minutes.

## Domaine personnalisé — `cfcc-filali.dz`

Le domaine est déclaré dans le fichier `CNAME`. Pour que GitHub Pages le serve, la zone DNS doit pointer vers GitHub :

| Type | Nom | Valeur |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `hfilalicomptable-dz.github.io` |

En IPv6 (facultatif) : `AAAA @ 2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

Ordre de bascule :

1. Créer les enregistrements ci-dessus chez le registrar.
2. Vérifier que le domaine résout vers GitHub (`nslookup cfcc-filali.dz`).
3. Fusionner la branche `domaine-cfcc-filali` dans `main` : le fichier `CNAME` active le domaine.
4. Dans *Settings → Pages*, vérifier le domaine personnalisé, puis cocher **Enforce HTTPS** dès que le certificat est prêt.

Tant que le domaine ne résout pas, garder `main` sans `CNAME` : GitHub redirigerait l'adresse `github.io` vers un domaine inaccessible.
