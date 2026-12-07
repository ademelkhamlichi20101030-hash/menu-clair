/**
 * MenuClair — réception des demandes du formulaire.
 * Déployer ce projet en application Web (exécuter en tant que vous,
 * accès : toute personne) puis utiliser l'URL /exec dans le formulaire.
 */
const DESTINATION = 'ademelkhamlichi20101030@gmail.com';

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
      to: DESTINATION,
      subject: subject,
      body: body,
      replyTo: email,
      name: 'Formulaire MenuClair'
    });

    if (p.confirmation === 'yes') {
      MailApp.sendEmail({
        to: email,
        subject: 'Confirmation de votre demande — MenuClair',
        body:
          'Bonjour ' + name + ',\n\n' +
          'Nous avons bien reçu votre demande concernant ' + place + '. ' +
          'Merci pour votre intérêt ! Nous reviendrons vers vous par e-mail dès que possible.\n\n' +
          'Votre équipe MenuClair'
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
  );
}
