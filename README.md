# TP REST — API "Bonjour"

Ce TP implémente un service REST simple en JavaScript utilisant Express. Le service permet de saluer un utilisateur par son nom.

L'API expose un seul endpoint :
- `GET /api/bonjour` → renvoie `Bonjour !`
- `GET /api/bonjour?nom=Tanguy` → renvoie `Bonjour Tanguy !`

---

## 1. Prérequis

Avant de commencer, installez les outils suivants sur votre machine :

| Outil | Version conseillée | Lien |
|---|---|---|
| Node.js (inclut npm) | v18 ou supérieure | https://nodejs.org |
| Postman | Dernière version | https://www.postman.com/downloads/ |

Vérifiez que Node.js et npm sont bien installés en tapant dans un terminal :

```bash
node -v
npm -v
```

Vous devez voir s'afficher un numéro de version pour chacune des deux commandes.

---

## 2. Structure du projet

```
tp-rest-bonjour/
├── package.json
├── server.js                        # Point d'entrée : démarre le serveur
├── src/
│   ├── app.js                       # Configuration Express + déclaration des routes
│   ├── routes/
│   │   └── bonjour.routes.js        # Définit l'URI /api/bonjour et le verbe GET
│   └── controllers/
│       └── bonjour.controller.js    # Logique métier (construit le message "Bonjour")
└── README.md
```

---

## 3. Installation

1. Ouvrez un terminal et placez-vous dans le dossier du projet :

   ```bash
   cd tp-rest-bonjour
   ```

2. Installez les dépendances (Express, et nodemon en option pour le mode développement) :

   ```bash
   npm install
   ```

---

## 4. Lancer le serveur

Deux façons de démarrer le serveur :

**Mode simple :**
```bash
npm start
```

**Mode développement** (redémarre automatiquement le serveur à chaque modification de code) :
```bash
npm run dev
```

Si tout fonctionne, vous devez voir dans le terminal :

```
Serveur démarré : http://localhost:3000
Endpoint à tester : GET http://localhost:3000/api/bonjour
```

Laissez ce terminal ouvert : le serveur doit rester actif pendant les tests.

---

## 5. Tester avec Postman

### Étape 1 — Ouvrir Postman
Lancez l'application Postman (ou sa version web sur https://www.postman.com si vous êtes connecté).

### Étape 2 — Créer une nouvelle requête
1. Cliquez sur **New** → **HTTP Request** (ou le bouton **+** à côté des onglets).
2. Sélectionnez la méthode **GET** dans le menu déroulant à gauche de la barre d'adresse.

### Étape 3 — Test n°1 : Bonjour sans paramètre
1. Dans la barre d'URL, entrez :
   ```
   http://localhost:3000/api/bonjour
   ```
2. Cliquez sur **Send**.
3. Résultat attendu (code **200 OK**) :
   ```json
   {
     "message": "Bonjour !"
   }
   ```

### Étape 4 — Test n°2 : Bonjour avec le paramètre "nom"
Deux méthodes possibles dans Postman :

**Méthode A — directement dans l'URL :**
```
http://localhost:3000/api/bonjour?nom=Tanguy
```

**Méthode B — via l'onglet "Params" de Postman :**
1. Entrez l'URL de base : `http://localhost:3000/api/bonjour`
2. Allez dans l'onglet **Params** (juste sous la barre d'URL).
3. Ajoutez une clé `nom` avec la valeur de votre choix, par exemple `Tanguy`.
4. Postman construit automatiquement l'URL complète.
5. Cliquez sur **Send**.

Résultat attendu (code **200 OK**) :
```json
{
  "message": "Bonjour Tanguy !"
}
```

Vous pouvez changer la valeur de `nom` pour vérifier que la réponse s'adapte.

---

## 6. Rappel des principes REST illustrés dans ce TP

| Principe REST | Application dans ce TP |
|---|---|
| Ressource identifiée par une URI | `/api/bonjour` |
| Verbe HTTP adapté | `GET` (lecture, sans effet de bord) |
| Stateless | Chaque requête est indépendante, aucune session |
| Filtrage via query param | `?nom=Tanguy` (paramètre optionnel, comme vu en section "Filtrage et tri") |
| Format de données | Réponse en **JSON** |
| Code de statut | `200 OK` en cas de succès |

---

## 7. Dépannage

- **Erreur "port already in use"** : un autre programme utilise déjà le port 3000. Fermez-le, ou changez le port avec la variable d'environnement `PORT` (ex : `PORT=4000 npm start`) et adaptez l'URL dans Postman.
- **"npm : command not found"** : Node.js n'est pas installé ou n'est pas dans le PATH. Réinstallez Node.js depuis https://nodejs.org.
- **Postman n'obtient aucune réponse** : vérifiez que le serveur tourne toujours dans le terminal (message "Serveur démarré...").
