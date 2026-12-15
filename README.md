# BetterSelf

Hub personnel : quêtes du jour, six piliers, niveaux, revue de la semaine et défis à deux.
Site statique (aucune étape de build), avec Supabase pour les comptes et les données.

| Dossier | Contenu |
|---|---|
| `public/` | Le site. Seul ce dossier est publié. |
| `supabase/schema.sql` | Tables, règles d'accès et fonctions |
| `tests/rls.sql` | Vérification des règles d'accès, dans une base Postgres jetable |

## Mise en ligne

### 1. Supabase
1. Crée un projet, dans une région canadienne si elle est offerte.
2. Ouvre **SQL Editor**, colle tout `supabase/schema.sql` et exécute-le une fois.

### 2. Connexion Discord
1. Dans Supabase, **Authentication > Sign In / Providers > Discord** : copie la *Callback URL*.
2. Sur <https://discord.com/developers>, crée une application. Dans **OAuth2 > Redirects**, ajoute cette adresse.
3. Copie le *Client ID* et le *Client Secret* de Discord dans Supabase, puis active Discord.

Le *Client Secret* va seulement dans Supabase, jamais dans ce dépôt.

### 3. Configuration
Dans `public/config.js`, mets l'adresse du projet et sa clé **publishable** (ou `anon`).
Ces deux valeurs sont publiques. N'y mets jamais la clé `secret` ou `service_role`.

### 4. Cloudflare Workers
`wrangler.jsonc` publie le dossier `public/`. Le nom du Worker doit être `betterself`, comme dans ce fichier.

Dans Cloudflare, ouvre le Worker **betterself**, puis **Settings > Builds**, et connecte ce dépôt :

- Branche : **main**
- Build command : *vide*
- Deploy command : `npx wrangler deploy`

Chaque push sur `main` met ensuite le site à jour.

### 5. Adresses autorisées
Dans Supabase, **Authentication > URL Configuration** :

- *Site URL* : l'adresse finale, par exemple `https://hub.exemple.com`
- *Redirect URLs* : la même adresse avec `/` à la fin, plus celle en `.workers.dev` si tu l'utilises

### 6. Test à deux
1. Connecte-toi, ouvre **Duo**, entre ton nom et envoie le lien d'invitation.
2. Une fois les deux comptes créés, ferme les nouvelles inscriptions dans les réglages d'authentification de Supabase.

## Confidentialité
Les règles RLS empêchent ton partenaire de lire ton journal, tes quêtes et ta saison. Il voit ton nom, ton nombre
de quêtes par jour, tes engagements, tes encouragements et ta part du défi.
La personne qui administre le projet Supabase peut techniquement lire toutes les données : dis-le à ton partenaire.

## Sauvegarde
**Saison > Mon compte > Exporter mes données** télécharge un fichier JSON.

## Tester les règles d'accès
```
createdb betterself_test
psql -v ON_ERROR_STOP=1 -d betterself_test -f tests/rls.sql
dropdb betterself_test
```
