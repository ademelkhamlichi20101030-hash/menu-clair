# Configuration de l'envoi d'e-mails MenuClair

Le site est hébergé sur GitHub Pages : il ne peut pas envoyer d'e-mail sans un service externe. Le script Google Apps Script ci-joint fait l'envoi depuis le compte Google que vous autorisez.

## À faire une seule fois depuis le compte qui doit envoyer les e-mails

1. Ouvrir https://script.google.com/ et se connecter au compte Google souhaité.
2. Cliquer sur **Nouveau projet**.
3. Remplacer le contenu de `Code.gs` par le contenu du fichier `Code.gs` de ce dossier.
4. Enregistrer le projet.
5. Cliquer sur **Déployer → Nouveau déploiement**.
6. Choisir **Application Web**.
7. Régler **Exécuter en tant que** sur **Moi** et **Qui a accès** sur **Tout le monde**.
8. Cliquer sur **Déployer**, autoriser l'accès à l'envoi d'e-mails, puis copier l'URL de l'application Web qui se termine par `/exec`.

## Finalisation du site

L'URL /exec doit ensuite être insérée dans l'attribut `action` du formulaire du site. Le formulaire transmettra la demande à `ademelkhamlichi20101030@gmail.com`. Le visiteur recevra une confirmation uniquement s'il coche la case correspondante.

**Important :** ne partagez pas l'URL de déploiement publiquement dans des commentaires. Envoyez-la uniquement dans cette conversation pour que le formulaire soit relié. Faites un test réel après configuration.
