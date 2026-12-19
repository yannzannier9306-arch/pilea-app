# Pilea : application web installable

Cette version de l'application Pilea s'installe sur un téléphone Android depuis Chrome. Elle apparaît ensuite comme une application : icône sur l'écran d'accueil, plein écran sans barre d'adresse, et fonctionnement sans réseau après la première ouverture.

C'est une démonstration du projet (groupe 35). Les personnes, l'ordonnance, la pharmacie et les numéros de téléphone sont fictifs.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | L'application |
| `manifest.webmanifest` | Nom, couleurs et icônes, que Chrome lit pour proposer l'installation |
| `sw.js` | Garde les fichiers sur le téléphone pour fonctionner sans réseau |
| `icons/` | Icône de l'application (logo Pilea, blanc sur sarcelle) |
| `fonts/` | Polices Jost et Atkinson Hyperlegible, licence SIL Open Font. Aucune requête vers Google |
| `appareil.jpg` | Photo de l'appareil, tirée du poster |

## 1. Mettre l'application en ligne

Un navigateur ne propose l'installation que si le site est servi en https. Il faut donc héberger le dossier, avec `index.html` à la racine du site.

Le plus simple : Netlify Drop.
1. Ouvrir <https://app.netlify.com/drop>.
2. Glisser le dossier (ou le zip) sur la page.
3. Netlify donne une adresse en `netlify.app`. Sans compte, le site est publié mais doit être réclamé avec un compte Netlify pour être conservé.

Tout autre hébergeur de fichiers statiques convient aussi (GitHub Pages, par exemple).

## 2. Installer sur Android

1. Ouvrir l'adresse dans Chrome, sur le téléphone.
2. Menu ⋮ en haut à droite, puis « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
3. Ouvrir Pilea depuis l'icône.

Sur iPhone : dans Safari, bouton Partager, puis « Sur l'écran d'accueil ».

## 3. Essayer sur l'ordinateur, sans hébergement

Dans le dossier, lancer `python3 -m http.server 8000`, puis ouvrir <http://localhost:8000>. Chrome accepte `localhost` comme adresse sûre pour tester l'installation.

## 4. Données

Tout reste dans le navigateur du téléphone (stockage local). L'application n'envoie rien, ne contacte aucun serveur et ne charge aucune ressource extérieure. Le bouton « Réinitialiser » de l'onglet Profil remet la démonstration à zéro.

## 5. Mettre à jour

Remplacer les fichiers sur l'hébergeur, puis changer le numéro `VERSION` au début de `sw.js` (par exemple `pilea-v2`). Les téléphones prennent la nouvelle version à leur prochaine ouverture avec du réseau.

## 6. Et le Play Store ?

- **Compte développeur :** 25 US$ une seule fois, avec vérification d'identité. Un compte personnel doit aussi passer des tests avant de pouvoir publier.
- **Paquet Android :** l'outil PWABuilder (<https://www.pwabuilder.com>) fabrique un paquet pour le Play Store à partir de l'adresse https de l'application. Il demande une adresse publique et un manifeste complet, ce que ce dossier fournit.
- **Réserve :** une fiche du Play Store doit décrire un service réel. Ici, il n'y a pas d'appareil derrière l'application et les données sont inventées. Pour la soutenance, l'adresse web installable suffit.

## Sources

- Frais et vérification du compte Google Play : <https://support.google.com/googleplay/android-developer/answer/6112435>
- Conditions d'installation d'une PWA (manifeste, icônes 192 et 512 px, https) : <https://web.dev/articles/install-criteria> et <https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Add_to_home_screen>
- Netlify Drop : <https://docs.netlify.com/start/get-started-with-drop/>
- PWABuilder et Play Store : <https://web.dev/articles/pwas-in-app-stores>
