# NEXORA Digital — site web

Site vitrine responsive en HTML, CSS et JavaScript, sans framework ni dépendance à installer.

## 1. Ouvrir le site sur ton ordinateur
1. Télécharge et décompresse le dossier `nexora-digital`.
2. Ouvre le dossier dans Visual Studio Code.
3. Ouvre `index.html` dans ton navigateur (ou utilise l'extension Live Server de VS Code si tu l'as déjà).

## 2. Configurer les demandes de contact
1. Ouvre `config.js`.
2. Remplace `REMPLACE_PAR_TON_EMAIL` par ton adresse e-mail, par exemple `tonadresse@gmail.com`.
3. Enregistre le fichier.

Le formulaire prépare un e-mail dans l'application de messagerie du visiteur. Il ne stocke pas les demandes sur un serveur. Pour recevoir les demandes sans dépendre de l'application e-mail du visiteur, il faudra ensuite connecter un service de formulaire.

## 3. Publier gratuitement avec GitHub Pages
1. Connecte-toi sur https://github.com/ et crée un nouveau dépôt, par exemple `nexora-digital`.
2. Choisis **Public** pour utiliser GitHub Pages avec le parcours gratuit habituel.
3. Dans le dépôt, clique sur **Add file → Upload files** et dépose les fichiers du dossier (index.html, styles.css, script.js, config.js, README-FR.md).
4. Clique sur **Commit changes**.
5. Ouvre **Settings → Pages**.
6. Dans **Build and deployment**, choisis **Deploy from a branch**.
7. Sélectionne la branche `main` et le dossier `/ (root)`, puis clique sur **Save**.
8. Après le déploiement, GitHub affichera l'adresse publique du site dans la section Pages.

Les intitulés GitHub peuvent légèrement changer. Le site doit avoir `index.html` à la racine du dépôt.

## 4. Personnalisation importante avant publication
- Remplacer l'adresse e-mail dans `config.js`.
- Ajouter ton vrai nom légal / tes coordonnées professionnelles et les informations légales requises avant de proposer des prestations.
- Vérifier les prix et les services : les montants affichés sont des prix de départ indicatifs, pas un devis contractuel.
- Ajouter tes propres réalisations uniquement si tu as le droit de les montrer. Les visuels du tableau de bord sur la page sont des illustrations CSS, pas des statistiques clients réelles.
- Les polices sont chargées depuis Google Fonts. Le site reste lisible avec des polices de secours si le service est indisponible.

## 5. Limite actuelle du formulaire
Le formulaire utilise `mailto:` : il ouvre l'application e-mail du visiteur et prépare un message. Il ne transmet pas directement les données à un serveur et ne garantit donc pas que le visiteur enverra le message. Une prochaine amélioration utile sera un vrai formulaire hébergé avec anti-spam et consentement adapté.
