# Brancher le formulaire MenuClair sur une adresse e-mail

À faire sur un ordinateur, connecté **uniquement** au compte Google qui doit recevoir les demandes
(le plus simple : une fenêtre de navigation privée).

1. Ouvrir https://script.google.com/ puis **Nouveau projet**.
2. Effacer le contenu de `Code.gs`, coller celui du fichier `Code.gs` de ce dossier, enregistrer.
3. Dans la liste des fonctions en haut, choisir `testerEnvoi`, cliquer sur **Exécuter** et autoriser l'accès.
   Un e-mail « Test MenuClair » doit arriver (vérifier aussi les spams).
4. **Déployer → Nouveau déploiement → Application Web**.
5. **Exécuter en tant que : Moi**. **Qui a accès : Tout le monde**.
6. Copier l'URL qui se termine par `/exec` et la placer dans l'attribut `action` du formulaire (`index.html`).
7. Tester le formulaire du site avec la case de confirmation cochée.

Si le code est modifié ensuite : **Déployer → Gérer les déploiements → Modifier → Nouvelle version**.
