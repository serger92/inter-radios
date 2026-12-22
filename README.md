# InterRadios

Webapp pour écouter en direct les radios françaises, européennes et américaines, sans compte. Elle tient dans un seul fichier HTML et peut s'installer comme une application sur téléphone et ordinateur.

**▶ En ligne : https://serger92.github.io/inter-radios**

Interface « Aurora glass » : fond sombre avec des halos qui prennent la couleur de la station en cours, panneaux en verre dépoli, onde sonore animée pendant la lecture.

## Fonctionnalités

- **183 stations**, chacune avec le drapeau de son pays, classées par catégorie :
  - **Info & talk** : France Inter, franceinfo, France Culture, ici Paris, RTL, Europe 1, RMC, BFM Business, Sud Radio, RFI
  - **Musique** : France Musique, Mouv', NRJ, Chérie FM, Nostalgie, Rire & Chansons, Skyrock, Fun Radio, RTL2, Europe 2, Radio Nova, OÜI FM, Radio FG, Radio Meuh
  - **FIP** : FIP et ses webradios (Jazz, Rock, Groove, Electro, Monde, Reggae, Nouveautés, Pop)
  - **Classique & jazz** : Radio Classique, TSF Jazz, webradios France Musique
  - **Europe** : 73 stations dans 33 pays (Allemagne, Belgique, Suisse, Royaume-Uni, Espagne, Italie, Pays-Bas, pays nordiques, Europe centrale et de l'Est…), avec un filtre par pays
  - **Monde** : 52 stations dans 21 pays — Canada (ICI Radio-Canada, CKOI, Rouge FM, CBC), Afrique francophone (Sénégal, Côte d'Ivoire, Maroc, Algérie, Tunisie, Cameroun, RD Congo), Haïti, Amérique latine (Brésil, Argentine, Mexique, Colombie, Chili), Australie, Nouvelle-Zélande, Afrique du Sud, Nigeria, Kenya, Inde et Liban — avec un filtre par pays
  - **USA** : KEXP, KCRW, WNYC, WQXR, KQED, WBUR, WFMU, The Current, KUTX, WWOZ, WBGO, KJazz, KUSC, Radio Paradise et 6 chaînes SomaFM
- **Application installable** : sur Chrome, Edge ou Android, un bouton d'installation apparaît à côté du logo et dans les Réglages. Sur iPhone et iPad, passez par Safari, bouton Partager, puis « Sur l'écran d'accueil ». L'app s'ouvre alors dans sa propre fenêtre, avec son icône, et son interface reste disponible hors connexion.
- **Écoutées récemment** : une rangée en haut de « Toutes les stations » avec vos 8 dernières radios, pour les relancer en un clic. Le bouton « Effacer » la vide.
- **Ajout depuis Explorer** : le bouton + d'une radio de l'annuaire la range dans Mes stations, avec son flux, son pays, son site et son logo.
- **Mes stations** : ajoutez une radio absente de la liste dans les Réglages, avec son nom, l'adresse de son flux, son pays, son genre et son site web. Le bouton « Tester le flux » la lance avant l'enregistrement. Vos stations ont leur onglet, se modifient et se suppriment, et restent dans votre navigateur.
- **Titre en cours** : pour les radios qui publient cette information (Radio France avec FIP et ses webradios, France Inter, France Culture, France Musique, Mouv', franceinfo ; SomaFM ; Radio Paradise ; KEXP ; KCRW), le titre et l'artiste s'affichent sous le nom de la station, avec la pochette quand elle existe, ainsi que dans le mini-lecteur et sur l'écran verrouillé. Ils se mettent à jour toutes les 30 secondes environ. Si une radio refuse la demande, la ligne reste simplement masquée.
- **Mode plein écran** (bouton en haut à droite du lecteur, ou touche F) : grande pochette, titre en cours, spectre et heure sur tout l'écran, par exemple pour une tablette au salon. L'écran reste allumé tant que le mode est actif.
- **Chromecast** : dans Chrome ou Edge (ordinateur ou Android), une icône de diffusion apparaît dans le lecteur quand un Chromecast, une TV Google TV ou une enceinte compatible est sur le même réseau Wi-Fi. La radio part alors sur cet appareil ; lecture, arrêt, changement de station et volume restent pilotables depuis l'app, et l'écran affiche « Sur <nom de l'appareil> ». Pour arrêter la diffusion, touchez de nouveau l'icône.
- **Statistiques d'écoute** (Réglages → Mon écoute) : temps d'écoute aujourd'hui, sur 7 jours et depuis le début, vos 5 radios les plus écoutées et un graphique jour par jour. Tout est calculé dans votre navigateur.
- **Titres écoutés** : l'historique des 30 derniers morceaux, avec l'heure et la station, et des liens pour les retrouver sur YouTube, Spotify ou Deezer. On l'ouvre en touchant le titre en cours, avec le bouton liste du lecteur ou depuis les Réglages.
- **Bouton Surprise** (ou touche S) : lance une radio au hasard parmi celles affichées, par exemple dans un pays du filtre Europe.
- **Français ou anglais** : choix de la langue dans les Réglages. L'interface, les noms de pays, les genres et les noms des thèmes sont traduits. Au premier passage, la langue suit celle du navigateur.
- **Carte du monde** (onglet Carte) : chaque pays est coloré selon son nombre de stations dans la liste, avec une légende de 1 à 10+. Survolez un pays pour voir son nom et son nombre de radios ; touchez-le, ou choisissez-le dans la liste des pays sous la carte, pour afficher ses stations. Les petits pays (Malte, Luxembourg, Chypre…) sont marqués d'un point. Des boutons cadrent la carte sur l'Europe, les Amériques, l'Afrique ou l'Asie-Océanie. Pour un pays sans station dans la liste, comme le Japon, un bouton ouvre l'annuaire Explorer sur ce pays.
- **Logos des stations** : le logo de chaque radio est cherché dans l'annuaire radio-browser.info, seulement pour les stations affichées à l'écran, puis gardé 30 jours dans le navigateur. À défaut, l'app utilise l'icône du site web de la station (service d'icônes de Google), sinon les initiales.
- **Site web de chaque station** : une icône globe sur chaque tuile (au survol sur ordinateur) et un lien sous le nom de la station en cours.
- **Explorer** : environ 200 radios du pays choisi (France, États-Unis ou l'un des pays européens) de l'annuaire libre [radio-browser.info](https://www.radio-browser.info), triées par popularité, avec recherche par nom (radios locales comprises).
- **Secours automatique** : si un flux ne répond pas, l'app cherche la station dans radio-browser.info et essaie les autres adresses connues.
- **20 thèmes de couleurs** (10 sombres, 10 clairs), dans les **Réglages** (icône d'engrenage à côté du logo) :
  - sombres : Aurora, Minuit, Coucher de soleil, Lagon, Braise, Néon, Forêt, Cosmos, Ardoise, Noir absolu
  - clairs : Clair, Papier, Pêche, Menthe, Lavande, Ciel, Sable, Rose, Glacier, Blanc pur
- **Thème personnalisé** : partez de n'importe quel thème et réglez le mode (sombre ou clair), la couleur de fond, les trois halos (le principal peut suivre la couleur de la station) et leur intensité.
- **Image de fond** : importez une photo (bouton ou glisser-déposer), réglez le voile de couleur et le flou. L'image est réduite automatiquement et reste dans votre navigateur ; elle n'est envoyée nulle part.
- **Visuel d'amplitude** pendant l'écoute : une animation qui suit le son et une pochette qui pulse au rythme du volume. Huit styles au choix dans Réglages → Animation du son, chacun avec un aperçu animé : barres miroir, onde fluide, anneau autour de la pochette, VU-mètre LED, oscilloscope, aurores, points et horizon (ou aucune animation). Le choix est gardé dans le navigateur. Il réagit au vrai son quand la radio l'autorise (en-tête CORS), sinon une animation prend le relais. Sur iPhone et iPad, c'est toujours l'animation, pour garder la lecture écran verrouillé.
- **Recherche** par nom, genre ou pays.
- **Tri des radios** : ordre par défaut, nom de A à Z, de Z à A, par pays ou par genre. Les accents et majuscules sont ignorés, et le choix est mémorisé.
- **Favoris réorganisables** : dans l'onglet Favoris, glissez les tuiles (sur ordinateur) ou touchez « Réorganiser » et utilisez les flèches (sur téléphone).
- **Égaliseur** graves et aigus (de −12 à +12 dB) dans Réglages → Son. Il agit sur les radios qui autorisent l'analyse du son, comme le spectre réel ; il n'est pas disponible sur iPhone et iPad.
- **Sauvegarde** : Réglages → Sauvegarde exporte dans un fichier vos stations, favoris, thème, image de fond, historique et réglages. « Importer un fichier » les restaure sur un autre appareil ou navigateur.
- **Favoris**, volume, stations récentes et dernière station écoutée, conservés dans le navigateur.
- **Minuterie de mise en veille** : 15 min, 30 min, 1 h ou 1 h 30.
- **Touches média** du clavier et contrôle depuis l'écran verrouillé du téléphone.
- **Mobile** : catégories qui défilent horizontalement et mini-lecteur flottant en bas de l'écran.

## Raccourcis clavier

| Touche | Action |
| --- | --- |
| Espace | Lecture / pause |
| ↑ / ↓ | Volume |
| ← / → | Station précédente / suivante |
| / | Aller à la recherche |
| S | Radio surprise |
| F | Plein écran |

## Utilisation

- **En ligne** : ouvrez https://serger92.github.io/inter-radios.
- **En local** : téléchargez `index.html` et ouvrez-le dans Chrome, Firefox ou Safari.

## Publier sa propre copie

1. Créez un dépôt GitHub public et ajoutez-y, à la racine, `index.html`, `manifest.webmanifest`, `sw.js` et les icônes (`icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`). Seul `index.html` est indispensable : les autres fichiers servent à installer l'app.
2. Allez dans **Settings → Pages**, choisissez **Deploy from a branch**, puis `main` et `/ (root)`.
3. Après une ou deux minutes, le site est en ligne sur `https://<votre-compte>.github.io/<nom-du-depot>`.

## Ajouter ou corriger une station

Pour vous seul, le plus simple est **Réglages → Mes stations**. Pour ajouter une station pour tout le monde, modifiez `index.html`.

Les stations sont définies dans la liste `STATIONS`, au début du script de `index.html` :

```js
{id:'nova', name:'Radio Nova', genre:'Grand mix', cat:'musique', c:'#ff2e63',
 url:'https://novazz.ice.infomaniak.ch/novazz-128.mp3', q:'Radio Nova'},
```

| Champ | Rôle |
| --- | --- |
| `id` | Identifiant unique (sert aux favoris) |
| `name`, `genre` | Texte affiché |
| `cat` | Catégorie : `info`, `musique`, `fip`, `jazz`, `europe`, `monde` ou `usa` |
| `cc` | Facultatif : code pays à deux lettres (`FR` par défaut), utilisé pour le drapeau et le secours |
| `ab` | Facultatif : texte du logo (sinon les initiales du nom) |
| `c` | Couleur de la station (pochette et halo) |
| `url` | Adresse du flux audio, en `https` de préférence (vide : l'app trouve le flux dans radio-browser.info) |
| `q` | Facultatif : nom à chercher dans radio-browser.info (flux de secours et logo) |
| `site` | Facultatif : site web de la station |

Les radios européennes sont dans une liste plus courte, `EU_RAW`, une ligne par station :

```js
['BE','Studio Brussel','Rock, indie','#e2001a','https://icecast.vrtcdn.be/stubru-high.mp3','Studio Brussel'],
// code pays, nom, genre, couleur, adresse du flux (ou '' pour la trouver automatiquement), nom à chercher
```

Leur site web se règle dans la liste `EU_SITE` (nom de la station → adresse).

Les radios du reste du monde sont dans `W_RAW`, au même format avec le site web en septième colonne. Leurs flux sont tous trouvés automatiquement dans radio-browser.info.

## Sécurité et vie privée

- **Aucun serveur ni compte** : tout ce que vous enregistrez (favoris, stations, historique, statistiques, image de fond) reste dans votre navigateur.
- **Politique de sécurité du contenu** (balise `Content-Security-Policy` en tête de `index.html`) : le navigateur n'accepte des scripts que du site lui-même et du kit Google Cast, et des requêtes de données que vers l'annuaire radio-browser.info et les services de titres en cours. Pour ajouter un service de titres en cours, ajoutez aussi son adresse dans `connect-src`.
- **Contrôle d'intégrité** des drapeaux chargés depuis jsDelivr : si le fichier était modifié, le navigateur le refuserait (les drapeaux disparaîtraient, l'app continuerait de marcher). Pour changer de version de flag-icons, il faut recalculer l'empreinte `integrity`.
- **Polices intégrées** : aucune requête vers Google Fonts.
- **Données vérifiées** : au démarrage et à chaque import, les adresses doivent commencer par `https://` (ou `http://` pour les flux et sites), les couleurs doivent être des codes couleur, et seuls les réglages connus de l'app sont importés. Un fichier de sauvegarde modifié ne peut donc ni lancer de code ni faire contacter un autre site.
- **Ce qui sort de votre appareil** : vos recherches Explorer (radio-browser.info), les demandes de titres en cours, l'adresse des sites de stations sans logo (service d'icônes de Google) et, bien sûr, l'écoute elle-même auprès de chaque radio.
- **Le fichier exporté** contient votre historique et vos statistiques : gardez-le pour vous.

## Limites

- Les flux sont diffusés directement par les radios. Une station peut changer l'adresse de son flux : le secours automatique couvre la plupart des cas, sinon il faut corriger l'`url` dans la liste.
- Mes stations, favoris et réglages restent dans le navigateur utilisé. Ils ne se synchronisent pas tout seuls entre appareils : passez par Réglages → Sauvegarde.
- Une station ajoutée doit avoir un flux en `https` ; les listes `.m3u` et `.pls` ne sont pas acceptées, il faut l'adresse du flux qu'elles contiennent.
- Chromecast : pas disponible sur iPhone, iPad, Safari ni Firefox, faute de prise en charge par ces navigateurs. Pendant la diffusion, l'égaliseur ne s'applique pas et l'animation d'amplitude est simulée. Quelques rares flux refusés par le Chromecast passent automatiquement à une adresse de secours.
- Titre en cours seulement pour les radios citées plus haut : les autres flux ne donnent pas cette information au navigateur. Ces services peuvent aussi changer de format ou bloquer les demandes ; la ligne disparaît alors sans gêner l'écoute.

## Crédits

- Flux audio : les radios elles-mêmes.
- Annuaire et adresses de secours : [radio-browser.info](https://www.radio-browser.info) (données libres).
- Diffusion : kit Google Cast, chargé seulement dans les navigateurs compatibles.
- Polices : Inter et Space Grotesk (licence SIL Open Font), intégrées dans `index.html`.
- Drapeaux : [flag-icons](https://github.com/lipis/flag-icons) (licence MIT).
- Fond de carte : [Natural Earth](https://www.naturalearthdata.com) (domaine public), via [world-atlas](https://github.com/topojson/world-atlas), simplifié et projeté en Equal Earth.
