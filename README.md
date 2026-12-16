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

### 2. Connexion par courriel
Dans Supabase, **Authentication > Sign In / Providers > Email** :

1. Laisse **Email** activé.
2. Désactive **Confirm email** pour commencer. L'envoi de courriels inclus avec Supabase est très limité et peut bloquer ton ami.
3. Mets **Minimum password length** à 10, comme l'app.
4. Si l'option est offerte, active **Prevent use of leaked passwords**.

Pour réactiver la confirmation plus tard, branche d'abord un vrai fournisseur de courriels (SMTP) dans Supabase.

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

Ces adresses servent aux liens envoyés par courriel, par exemple la confirmation de compte.

### 6. Test à deux
1. Connecte-toi, ouvre **Duo**, entre ton nom et envoie le lien d'invitation.
2. Une fois les deux comptes créés, ferme les nouvelles inscriptions : **Authentication > Sign In / Providers**, désactive **Allow new users to sign up**. Sans ça, n'importe qui qui trouve l'adresse peut se créer un compte. Il ne verrait aucune de vos données, mais il pourrait utiliser l'app.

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
