# 🗺️ Démarrage Rapide : Serveur de Cartographie et Recherche d'Adresses

Ce guide décrit la configuration et le lancement local de deux services de cartographie essentiels via **Docker** :
1.  **Affichage de Cartes** (via `tileserver-gl`)
2.  **Recherche d'Adresses Locale (Géocodage)** (via `Nominatim`)

L'utilisation de Docker garantit un environnement cohérent quel que soit le système d'exploitation hôte (Windows, macOS, Linux).

---

## 💻 Prérequis

Assurez-vous que **Docker** est installé et en cours d'exécution sur votre machine.

* [**Installer Docker Engine ou Docker Desktop**](https://docs.docker.com/get-docker/)

---

## 1️⃣ Affichage Local de la Carte (TileServer GL)

Cet outil sert des tuiles vectorielles et raster générées à partir d'un fichier `.mbtiles` sur un port local.

### 💾 Données

| Fichier | Source |
| :--- | :--- |
| `osm-2020-02-10-v3.11_france_strasbourg.mbtiles` | [Google Drive (Fichiers de données)](https://drive.google.com/drive/folders/1KUo-IP9ZveDQZy1t0DmnKUnTYo7tzYWL?usp=drive_link) |

> **⚠️ Action Requise :** Vous devez être placé dans le **même répertoire** que le fichier `.mbtiles` pour lancer la commande, car le volume est monté avec `"${PWD}"` (ou `$(pwd)`).

### 🚀 Commandes de Lancement

Le volume monté (`-v`) lie votre répertoire local à `/data` dans le conteneur, permettant au serveur d'accéder au fichier `.mbtiles`. L'option `--rm` supprime le conteneur à l'arrêt, évitant les conflits futurs.

| Environnement | Commande |
| :--- | :--- |
| **Windows (PowerShell)** | `docker run --rm -it -v "${PWD}:/data" -p 8080:8080 maptiler/tileserver-gl --file osm-2020-02-10-v3.11_france_strasbourg.mbtiles` |
| **Linux (Bash/Zsh)** | `docker run --rm -it -v "$(pwd):/data" -p 8080:8080 maptiler/tileserver-gl --file osm-2020-02-10-v3.11_france_strasbourg.mbtiles` |

### 🌐 Accès

Une fois le conteneur démarré, accédez à :

`http://localhost:8080/`

---

## 2️⃣ Recherche d'Adresse Locale (Nominatim)

Ce service permet d'effectuer des recherches d'adresses (géocodage) localement en utilisant les données OpenStreetMap (OSM) pour une région spécifique (ici, l'Alsace).

### 🌍 Données et Outil

| Élément | Détail |
| :--- | :--- |
| **Région OSM** | Alsace (défini par `PBF_URL`) |
| **Conteneur** | `mediagis/nominatim:5.2` |

### 🚀 Commandes de Lancement

Cette commande lance l'importation complète des données OSM (qui peut prendre **plusieurs minutes** la première fois). Le port est mappé sur **8081** pour éviter un conflit avec le TileServer sur 8080.

| Environnement | Commande |
| :--- | :--- |
| **Windows (PowerShell)** | `docker run -it -e PBF_URL=https://download.geofabrik.de/europe/france/alsace-latest.osm.pbf -v "${PWD}:/data" -p 8081:8080 --name nominatim mediagis/nominatim:5.2` |
