/**
 * MenuClair — réception des demandes du formulaire.
 * Déployer ce projet en application Web (exécuter en tant que vous,
 * accès : toute personne) puis utiliser l'URL /exec dans le formulaire.
 */
/* Les demandes arrivent sur le compte Google qui installe ce script.
   Aucune adresse n'a besoin d'être écrite ici. */
function destination_() {
  return Session.getEffectiveUser().getEmail();
}

/* À lancer une fois depuis l'éditeur : autorise l'envoi et vous envoie un e-mail de test. */
function testerEnvoi() {
  MailApp.sendEmail(destination_(), 'Test MenuClair', 'L’envoi d’e-mails fonctionne.');
}

function doPost(e) {
  const p = (e && e.parameter) ? e.parameter : {};
  // Champ piège anti-spam : les vrais visiteurs le laissent vide.
  if (p.website) return output_('Merci.');

  const name = clean_(p.name, 120);
  const place = clean_(p.place, 160);
  const email = clean_(p.email, 200);
  const quantity = clean_(p.quantity, 8);
  const details = clean_(p.details, 4000);

  if (!name || !place || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^\d+$/.test(quantity) || Number(quantity) < 1) {
    return output_('Informations invalides. Vérifiez le formulaire et réessayez.');
  }

  const subject = 'Nouvelle demande de devis MenuClair — ' + place;
  const body =
    'Nouvelle demande reçue depuis le site MenuClair\n\n' +
    'Prénom : ' + name + '\n' +
    'Établissement : ' + place + '\n' +
    'E-mail : ' + email + '\n' +
    'Nombre de cartes : ' + quantity + '\n\n' +
    'Informations sur le menu :\n' + (details || 'À définir');

  try {
    MailApp.sendEmail({
      to: destination_(),
      subject: subject,
      body: body,
      replyTo: email,
      name: 'Formulaire MenuClair'
    });

    if (p.confirmation === 'yes') {
      const text =
        'Bonjour ' + name + ',\n\n' +
        'Vous venez de remplir le formulaire de devis sur le site MenuClair pour « ' + place + ' ».\n' +
        'Nombre de cartes demandé : ' + quantity + '\n\n' +
        'Votre demande nous est bien parvenue. Nous vous répondrons par e-mail.\n' +
        'Pour ajouter une précision ou envoyer votre carte, répondez simplement à ce message.\n\n' +
        'Cordialement,\nMenuClair\n\n' +
        'Si vous n’êtes pas à l’origine de cette demande, vous pouvez ignorer cet e-mail.';
      MailApp.sendEmail({
        to: email,
        subject: 'Votre demande de devis MenuClair',
        body: text,
        name: 'MenuClair',
        replyTo: destination_()
      });
    }
    return output_('Votre demande a bien été envoyée. Merci !');
  } catch (err) {
    console.error(err);
    return output_('L’envoi a échoué. Merci de réessayer plus tard.');
  }
}

function clean_(value, max) {
  return String(value || '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);
}

function output_(message) {
  return HtmlService.createHtmlOutput(
    '<!doctype html><html><meta charset="utf-8"><body>' +
    '<p>' + message.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])) +
    '</p></body></html>'
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
