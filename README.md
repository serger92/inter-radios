# InterRadios

Webapp pour écouter en direct les radios françaises, européennes et américaines, dans un seul fichier HTML, sans installation ni compte.

**▶ En ligne : https://serger92.github.io/inter-radios**

Interface « Aurora glass » : fond sombre avec des halos qui prennent la couleur de la station en cours, panneaux en verre dépoli, onde sonore animée pendant la lecture.

## Fonctionnalités

- **131 stations**, chacune avec le drapeau de son pays, classées par catégorie :
  - **Info & talk** : France Inter, franceinfo, France Culture, ici Paris, RTL, Europe 1, RMC, BFM Business, Sud Radio, RFI
  - **Musique** : France Musique, Mouv', NRJ, Chérie FM, Nostalgie, Rire & Chansons, Skyrock, Fun Radio, RTL2, Europe 2, Radio Nova, OÜI FM, Radio FG, Radio Meuh
  - **FIP** : FIP et ses webradios (Jazz, Rock, Groove, Electro, Monde, Reggae, Nouveautés, Pop)
  - **Classique & jazz** : Radio Classique, TSF Jazz, webradios France Musique
  - **Europe** : 73 stations dans 33 pays (Allemagne, Belgique, Suisse, Royaume-Uni, Espagne, Italie, Pays-Bas, pays nordiques, Europe centrale et de l'Est…), avec un filtre par pays
  - **USA** : KEXP, KCRW, WNYC, WQXR, KQED, WBUR, WFMU, The Current, KUTX, WWOZ, WBGO, KJazz, KUSC, Radio Paradise et 6 chaînes SomaFM
- **Logos des stations** : le logo de chaque radio est cherché dans l'annuaire radio-browser.info, seulement pour les stations affichées à l'écran, puis gardé 30 jours dans le navigateur. À défaut, l'app utilise l'icône du site web de la station (service d'icônes de Google), sinon les initiales.
- **Site web de chaque station** : une icône globe sur chaque tuile (au survol sur ordinateur) et un lien sous le nom de la station en cours.
- **Explorer** : environ 200 radios du pays choisi (France, États-Unis ou l'un des pays européens) de l'annuaire libre [radio-browser.info](https://www.radio-browser.info), triées par popularité, avec recherche par nom (radios locales comprises).
- **Secours automatique** : si un flux ne répond pas, l'app cherche la station dans radio-browser.info et essaie les autres adresses connues.
- **20 thèmes de couleurs** (10 sombres, 10 clairs), dans les **Réglages** (icône d'engrenage à côté du logo) :
  - sombres : Aurora, Minuit, Coucher de soleil, Lagon, Braise, Néon, Forêt, Cosmos, Ardoise, Noir absolu
  - clairs : Clair, Papier, Pêche, Menthe, Lavande, Ciel, Sable, Rose, Glacier, Blanc pur
- **Thème personnalisé** : partez de n'importe quel thème et réglez le mode (sombre ou clair), la couleur de fond, les trois halos (le principal peut suivre la couleur de la station) et leur intensité.
- **Image de fond** : importez une photo (bouton ou glisser-déposer), réglez le voile de couleur et le flou. L'image est réduite automatiquement et reste dans votre navigateur ; elle n'est envoyée nulle part.
- **Visuel d'amplitude** pendant l'écoute : un spectre qui suit le son et une pochette qui pulse au rythme du volume. Il réagit au vrai son quand la radio l'autorise (en-tête CORS), sinon une animation prend le relais. Sur iPhone et iPad, c'est toujours l'animation, pour garder la lecture écran verrouillé.
- **Recherche** par nom, genre ou pays.
- **Tri des radios** : ordre par défaut, nom de A à Z, de Z à A, par pays ou par genre. Les accents et majuscules sont ignorés, et le choix est mémorisé.
- **Favoris**, volume et dernière station écoutée, conservés dans le navigateur.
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

## Utilisation

- **En ligne** : ouvrez https://serger92.github.io/inter-radios.
- **En local** : téléchargez `index.html` et ouvrez-le dans Chrome, Firefox ou Safari.

## Publier sa propre copie

1. Créez un dépôt GitHub public et ajoutez-y `index.html` à la racine.
2. Allez dans **Settings → Pages**, choisissez **Deploy from a branch**, puis `main` et `/ (root)`.
3. Après une ou deux minutes, le site est en ligne sur `https://<votre-compte>.github.io/<nom-du-depot>`.

## Ajouter ou corriger une station

Les stations sont définies dans la liste `STATIONS`, au début du script de `index.html` :

```js
{id:'nova', name:'Radio Nova', genre:'Grand mix', cat:'musique', c:'#ff2e63',
 url:'https://novazz.ice.infomaniak.ch/novazz-128.mp3', q:'Radio Nova'},
```

| Champ | Rôle |
| --- | --- |
| `id` | Identifiant unique (sert aux favoris) |
| `name`, `genre` | Texte affiché |
| `cat` | Catégorie : `info`, `musique`, `fip`, `jazz`, `europe` ou `usa` |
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

## Limites

- Les flux sont diffusés directement par les radios. Une station peut changer l'adresse de son flux : le secours automatique couvre la plupart des cas, sinon il faut corriger l'`url` dans la liste.
- Pas de titre du morceau en cours : les flux ne donnent pas cette information au navigateur.

## Crédits

- Flux audio : les radios elles-mêmes.
- Annuaire et adresses de secours : [radio-browser.info](https://www.radio-browser.info) (données libres).
- Polices : Inter et Space Grotesk (Google Fonts).
- Drapeaux : [flag-icons](https://github.com/lipis/flag-icons) (licence MIT).
