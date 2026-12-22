# Luxury Claas Detailing — nouvelle version du site

Refonte du site **luxury-claas-detailing.be** : une page unique, rapide, mobile-first, sans dépendance ni build.
Tout le contenu provient du site et des fiches d'origine (prestations, tarifs, avis, coordonnées).

## Aperçu

Ouvrir simplement `index.html` dans un navigateur, ou lancer un petit serveur local :

```powershell
# depuis le dossier du projet
node -e "const h=require('http'),f=require('fs'),p=require('path');h.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';let d=p.join(process.cwd(),u);f.readFile(d,(e,b)=>{if(e){r.writeHead(404);return r.end('404')}const t={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.svg':'image/svg+xml'}[p.extname(d)]||'application/octet-stream';r.writeHead(200,{'Content-Type':t});r.end(b)})}).listen(4173,()=>console.log('http://127.0.0.1:4173'))"
```

## Structure

```
index.html                 Page principale (toutes les sections + SEO + JSON-LD)
mentions-legales.html      Mentions légales & confidentialité (noindex)
assets/css/style.css       Design system complet (responsive 1120 / 980 / 700 / 420 px)
assets/js/main.js          Menu mobile, scrollspy, FAQ, lightbox, formulaire WhatsApp
assets/img/                Images optimisées du site
  hero.jpg                 Photo principale (BMW iX après finition)
  avant-apres.jpg          Comparatif avant / après
  gal-kia.jpg, gal-interieur.jpg, gal-ix.jpg   Galerie
  logo.png / logo.webp     Logo complet (fond noir) — footer, JSON-LD
  logo-emblem.webp         Emblème du logo (étoiles + voiture) — en-tête
  favicon.png, apple-touch-icon.png   Icônes dérivées du logo
  og.jpg                   Image de partage (logo sur fond noir, 1200×630)
404.html                   Page d'erreur personnalisée (noindex)
robots.txt                 Directives d'indexation + lien vers le sitemap
sitemap.xml                Sitemap (page d'accueil)
netlify.toml               Configuration Netlify (en-têtes de sécurité, cache)
.nojekyll                  Pour GitHub Pages (désactive Jekyll, sert les fichiers tels quels)
.gitignore                 Fichiers système à ignorer
README.md                  Ce document
```

## Mise en ligne (déploiement)

Le site est **100 % statique** : aucun build, aucune dépendance à installer. Tous les chemins sont **relatifs** (`assets/...`, `index.html`, `mentions-legales.html`), le site fonctionne donc aussi bien à la racine d'un domaine que dans un sous-dossier (ex. `https://utilisateur.github.io/nom-du-depot/`).

### Option 1 — GitHub Pages

1. Créez un compte GitHub (ou connectez-vous) et créez un nouveau dépôt public, par ex. `luxury-claas-detailing`.
2. Envoyez **tout le contenu du dossier du site** à la racine du dépôt (pas le dossier lui-même, mais son contenu) :

   ```powershell
   cd C:\chemin\vers\luxury-claas-detailing-site
   git init
   git add -A
   git commit -m "Site Luxury Claas Detailing"
   git branch -M main
   git remote add origin https://github.com/UTILISATEUR/luxury-claas-detailing.git
   git push -u origin main
   ```

   (Les fichiers cachés `.nojekyll` et `.gitignore` sont bien inclus grâce à `git add -A`.)
3. Sur GitHub : **Settings → Pages → Build and deployment → Source : Deploy from a branch → Branch : `main` / `/(root)` → Save**.
4. Au bout d'1–2 minutes, le site est en ligne sur `https://UTILISATEUR.github.io/luxury-claas-detailing/`.
5. **Domaine personnalisé** : Settings → Pages → Custom domain → saisir `www.luxury-claas-detailing.be` (GitHub crée alors un fichier `CNAME` à conserver), puis chez le registrar du domaine, ajouter un enregistrement `CNAME` `www` → `UTILISATEUR.github.io` et les enregistrements `A`/`AAAA` pour le domaine racine. Activer « Enforce HTTPS ».

### Option 2 — Netlify (glisser-déposer, le plus simple)

1. Sur [app.netlify.com/drop](https://app.netlify.com/drop), glissez-déposez le **dossier** `luxury-claas-detailing-site` (ou le fichier `.zip`).
2. Netlify publie le site immédiatement sur une adresse du type `https://nom-aleatoire.netlify.app`. Le fichier `netlify.toml` inclus est lu automatiquement (publier la racine `.`, en-têtes de sécurité, cache 7 jours pour `assets/`).
3. Pour mettre à jour plus tard : il suffit de glisser-déposer à nouveau le dossier (ou connecter le dépôt GitHub dans **Site configuration → Build & deploy → Link repository**, avec *Build command* vide et *Publish directory* `.`).
4. **Domaine personnalisé** : Site configuration → Domain management → Add a domain → `www.luxury-claas-detailing.be`, puis suivre les instructions DNS (CNAME vers l'adresse `*.netlify.app` fournie) ; HTTPS est automatique via Let's Encrypt.

### Autres hébergeurs

Le dossier fonctionne tel quel chez n'importe quel hébergeur statique (Cloudflare Pages, Vercel, OVH, hébergement classique par FTP) : il suffit de copier le contenu à la racine du dossier web. Sur un serveur Apache/OVH, la page `404.html` peut être déclarée via `ErrorDocument 404 /404.html`.

### Après la mise en ligne

- Vérifier que `https://www.luxury-claas-detailing.be/` (ou l'URL d'aperçu) s'affiche correctement en HTTPS, ainsi que `/mentions-legales.html` et une URL inexistante (page 404).
- Compléter les champs `[à compléter]` des mentions légales (TVA, hébergeur, responsable de publication) — voir tableau ci-dessus.
- Les URLs `canonical`, Open Graph, `sitemap.xml` et `robots.txt` pointent déjà vers `https://www.luxury-claas-detailing.be/`. Si le site est d'abord publié sur `*.github.io` ou `*.netlify.app`, penser à mettre à jour ces URLs (ou les laisser telles quelles jusqu'à la bascule du domaine).
- Soumettre le sitemap dans Google Search Console une fois le domaine actif.

## Sections de la page

1. **Hero** — accroche, note 5,0/38 avis, double CTA WhatsApp + tarifs
2. **Bandeau défilant** — les savoir-faire
3. **Barre de confiance** — 5,0 Google · sur rendez-vous · travail à la main · prix annoncés
4. **Prestations** — 6 cartes (intérieur, lavage, polissage/phares, céramique, remise à neuf, services exclusifs)
5. **Tarifs** — 99 € · 149 € · 299 € (Pack Premium mis en avant) · 499 €, plus note sur le lustrage à 199 €
6. **La différence (Avant / Après)** — photo du BMW iX
7. **Méthode** — 4 étapes
8. **Réalisations** — galerie avec lightbox (clavier + clic)
9. **Avis clients** — 3 avis + lien vers les 38 avis Google
10. **L'atelier** — texte, chiffres clés
11. **Rendez-vous** — coordonnées + formulaire qui ouvre WhatsApp avec un message pré-rempli
12. **FAQ** — accordéon (une question ouverte à la fois)
13. **CTA final** + **pied de page** + barre mobile fixe (Appeler / WhatsApp)

## À compléter / remplacer avant mise en ligne

| Élément | Statut | Où |
|---|---|---|
| **Photos haute résolution** | Les visuels actuels sont recadrés et agrandis depuis les collages Odoo d'origine (qualité limitée). À remplacer par les photos originales du gérant. | `assets/img/` — conserver les mêmes noms et proportions (hero 4:5, avant-après 2:1, galerie ~1:1) |
| **Numéro de rue** | Volontairement omis (« Route de la Basse Sambre, 6060 Gilly ») car Google indique 103 et la Banque-Carrefour 125. À confirmer avec le client. | `index.html` (section contact, pied de page, JSON-LD `streetAddress`), `mentions-legales.html` |
| **N° de TVA** | `[à compléter]` | `mentions-legales.html` |
| **Hébergeur** | `[nom, adresse, contact]` | `mentions-legales.html` |
| **Responsable de publication** | `[nom et prénom]` | `mentions-legales.html` |
| **Fiche Google « Temporarily closed »** | À corriger par le client (voir audit) — le site renvoie vers la fiche Google. | Hors site |
| **Domaine canonique / OG** | URLs en `https://www.luxury-claas-detailing.be/` | `index.html`, `mentions-legales.html` |

## Fonctionnement du formulaire

Le site est statique : aucun serveur n'est nécessaire. Le formulaire valide les champs (nom, téléphone ≥ 8 chiffres, prestation, consentement), puis ouvre WhatsApp (`wa.me/32492806486`) avec le message pré-rempli. Un lien de secours « Rouvrir WhatsApp » s'affiche sous le bouton.

Autres interactions : le bouton « Choisir cette formule » d'une carte tarifaire présélectionne la prestation et remonte au formulaire ; la date minimale est le jour même ; les liens `tel:` et `mailto:` sont actifs.

## Numéros et liens à ne pas modifier sans accord du client

- Téléphone : `+32 496 84 36 27` (`tel:+32496843627`)
- WhatsApp : `+32 492 80 64 86` (`wa.me/32492806486`, défini dans `assets/js/main.js` → `whatsappNumber`)
- E-mail : `luxuryclaasdetailing.srl@gmail.com`
- Facebook : `https://www.facebook.com/profile.php?id=100095381378983`
- Google Maps : `https://www.google.com/maps/place/?q=place_id:ChIJG_fbd6MnwkcRAypGCCKo2RE`
- N° d'entreprise : `1045.403.840` (Luxury Claas Detailing AUTO)

## Technique & qualité

- **Identité visuelle** : logo officiel du client dans l'en-tête (emblème + nom), le pied de page et les icônes. La palette est extraite du logo : noir pur `#000000`, or `#EFC94C` / `#FFDE7A` / `#B08A2E`, blanc `#FFFFFF`, gris argenté.
- **Typographie** : polices standard et très lisibles — **Montserrat** (titres, boutons, chiffres) et **Inter** (texte courant), chargées depuis Google Fonts.
- **Zéro dépendance** : HTML, CSS et JavaScript natifs.
- **Accessibilité** : lien d'évitement, focus visibles, `aria-*` sur menu, FAQ, lightbox, formulaire ; `prefers-reduced-motion` respecté ; `noscript` prévu.
- **SEO** : title/description, canonical, Open Graph/Twitter, un seul H1, JSON-LD `AutoDetailing` + `LocalBusiness` (note 5,0/38, catalogue d'offres).
- **Performance** : aucune image lourde (hero ≈ 95 Ko), `preload` de l'image principale, `loading="lazy"` sur le reste.
- **Lighthouse** (local) : Accessibilité 1,0 · Bonnes pratiques 1,0 · SEO 1,0.
- **Déployable tel quel** sur GitHub Pages, Netlify ou tout autre hébergement statique (voir « Mise en ligne » ci-dessus).
