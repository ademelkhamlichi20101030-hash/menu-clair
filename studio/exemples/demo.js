/* Menus de démonstration : tous les établissements, plats et prix sont FICTIFS.
   Structure : [nom, description, prix, étiquette?] */
const MENUS = {
  snack: { name: "Croc’Démo", line: "Friterie · burgers · dürüms — établissement fictif", cats: {
    "Frites": [["Petite frite","Cuite en deux bains",3.5,"","u:1573080496219-bb080dd4f877"],["Grande frite","Pour les grosses faims",4.5,"","w:Friet met mayonaise (6877304307).jpg"],["Frites cheddar & oignons","Cheddar fondu, oignons frits",6.5,"Populaire","u:1518013431117-eb1465fa5752"]],
    "Pains & dürüms": [["Mitraillette","Demi-baguette, viande au choix, frites, sauce",10,"Le classique","w:Mitraillette (fast food).jpg"],["Dürüm poulet","Galette grillée, crudités, sauce au choix",9.5,"","w:Tavuklu dürüm.jpg"],["Crispy chicken","Poulet pané, cheddar, salade, pickles",9,"","u:1606755962773-d324e0a13086"],["Hot-dog","Saucisse grillée, oignons, moutarde",6,"","u:1612392062631-94dd858cba88"]],
    "Burgers": [["Cheeseburger","Bœuf, cheddar, tomate, sauce maison",8.5,"","u:1568901346375-23c9450c58cd"],["Double cheese","Deux steaks, double cheddar",11,"","u:1550547660-d9450f859349"]],
    "Snacks": [["Fricadelle","Nature, spéciale en option",3.2,"","w:Frikandel.jpg"],["Boulette","Sauce tomate en option",3.5,"","w:Frikadeller.jpg"],["Nuggets","6 pièces, sauce au choix",5,"","w:Chicken Nuggets.jpg"],["Onion rings","8 pièces",5,"","u:1639024471283-03518883512d"]],
    "Menus": [["Menu mitraillette","Mitraillette et boisson 33 cl",11.5,"","w:Mitraillette viandelle sauce curry ketchup - Friterie.jpg"],["Menu burger","Cheeseburger, petite frite, boisson",13,"Complet","u:1568901346375-23c9450c58cd"],["Menu enfant","Nuggets, petite frite, boisson",8,"","w:A bowl of chicken nuggets.jpg"]],
    "Sauces": [["Mayonnaise, ketchup, andalouse","Au choix",0.8],["Samouraï, américaine, tartare","Au choix",0.9]],
    "Boissons": [["Soda","33 cl",2.5,"","u:1554866585-cd94860890b7"],["Milkshake","Vanille, fraise ou chocolat",4.5,"","u:1572490122747-3968b75cc699"],["Eau","50 cl",2,""]],
    "Desserts": [["Brownie","Chocolat",3.5,"","u:1606313564200-e75d5e30476c"],["Gaufre de Liège","Sucre perlé",3.5,"","w:Gaufre liege.jpg"]] } },

};

/* Photos réelles : "u:" = Unsplash, "w:" = Wikimedia Commons (nom exact du fichier).
   Pour utiliser les photos d'un client, remplacer par le chemin du fichier. */
/* Allergènes d'exemple (fictifs), affichés sous chaque plat concerné. */
const ALLERGENS = {
  "Frites cheddar & oignons":"gluten, lait","Mitraillette":"gluten, œufs, moutarde","Dürüm poulet":"gluten, lait",
  "Crispy chicken":"gluten, œufs, lait","Hot-dog":"gluten, moutarde","Cheeseburger":"gluten, lait, œufs, sésame",
  "Double cheese":"gluten, lait, œufs, sésame","Fricadelle":"gluten, œufs","Boulette":"gluten, œufs, céleri",
  "Nuggets":"gluten, œufs","Onion rings":"gluten, lait","Menu mitraillette":"gluten, œufs, moutarde",
  "Menu burger":"gluten, lait, œufs, sésame","Menu enfant":"gluten, œufs","Milkshake":"lait",
  "Brownie":"gluten, lait, œufs, fruits à coque","Gaufre de Liège":"gluten, lait, œufs"
};
const photoUrl = (ref, w) => {
  const id = ref.slice(2);
  if (ref.startsWith("u:")) return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${Math.round(w * .75)}&q=75`;
  if (ref.startsWith("w:")) return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(id)}?width=${w}`;
  return ref;
};
const visual = (ref, w = 250) => `<img src="${photoUrl(ref, w)}" alt="" loading="lazy">`;
/* Une photo qui ne charge pas est retirée, sans laisser de cadre vide. */
addEventListener("error", e => {
  if (e.target.matches?.("#menu img")) (e.target.closest(".art") || e.target).remove();
}, true);

const key = new URLSearchParams(location.search).get("style");
const style = "snack";
const menu = MENUS[style];
const slug = s => s.normalize("NFD").replace(/[^a-z]/gi, "").toLowerCase();
const euro = n => n.toLocaleString("fr-BE", { style: "currency", currency: "EUR" });

document.body.dataset.style = style;
document.title = `${menu.name} — démonstration MenuClair (fictif)`;
document.getElementById("name").textContent = menu.name;
document.getElementById("line").textContent = menu.line;
document.getElementById("cats").innerHTML = Object.keys(menu.cats).map(c => `<a href="#${slug(c)}">${c}</a>`).join("");
document.getElementById("menu").innerHTML = Object.entries(menu.cats).map(([cat, items]) => `
  <section id="${slug(cat)}"><h2>${cat}</h2><ul>${items.map(([n, d, p, tag, art]) => `
    <li>${art ? `<div class="art">${visual(art)}</div>` : ""}
      <div class="txt"><h3>${n}</h3><p>${d}</p>${ALLERGENS[n] ? `<small class="alg">Allergènes : ${ALLERGENS[n]}</small>` : ""}${tag ? `<span>${tag}</span>` : ""}</div>
      <b>${euro(p)}</b></li>`).join("")}</ul></section>`).join("");
/* Habillage complet du snack : logo, infos, incontournables, recherche. */
if (style === "snack") {
  const head = document.querySelector("header");
  head.insertAdjacentHTML("afterbegin", '<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#ffc23d"/><path d="M23 33l-3-17M29 33l-1-21M35 33l2-21M41 33l5-17" stroke="#16130f" stroke-width="4"/><path d="M17 28h30l-5 24H22z" fill="#16130f"/></svg>');
  head.insertAdjacentHTML("beforeend", '<ul class="chips"><li>Sur place & à emporter</li><li>11h – 23h (exemple)</li><li>Frites en deux bains</li></ul>');
  const stars = [["Mitraillette","Le classique belge",10,"w:Mitraillette (fast food).jpg"],["Double cheese","Deux steaks, double cheddar",11,"u:1550547660-d9450f859349"],["Frites cheddar","Oignons frits",6.5,"u:1518013431117-eb1465fa5752"],["Crispy chicken","Poulet pané, pickles",9,"u:1606755962773-d324e0a13086"]];
  document.getElementById("menu").insertAdjacentHTML("afterbegin",
    `<input id="search" type="search" placeholder="Rechercher un plat…" aria-label="Rechercher un plat">
     <div id="stars"><h2>Les incontournables</h2><div class="row">${stars.map(([n,d,p,art]) =>
       `<article>${visual(art, 500)}<h3>${n}</h3><p>${d}</p><b>${euro(p)}</b></article>`).join("")}</div></div>
     <p id="none" hidden>Aucun plat trouvé.</p>`);
  const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  document.getElementById("search").addEventListener("input", e => {
    const q = plain(e.target.value.trim());
    let found = 0;
    document.querySelectorAll("#menu section").forEach(section => {
      let n = 0;
      section.querySelectorAll("li").forEach(li => { li.hidden = !plain(li.textContent).includes(q); if (!li.hidden) n++; });
      section.hidden = !n; found += n;
    });
    document.getElementById("stars").hidden = q !== "";
    document.getElementById("none").hidden = found > 0;
  });
}



const links = [...document.querySelectorAll("#cats a")];
const mark = () => {
  let current = links[0];
  links.forEach(a => { if (document.querySelector(a.hash).getBoundingClientRect().top < 140) current = a; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = links.at(-1);
  links.forEach(a => a.classList.toggle("on", a === current));
};
addEventListener("scroll", mark, { passive: true });
mark();

/* Affichage intégré dans la page d'accueil : pas de liens qui rechargeraient le site dans le cadre. */
if (new URLSearchParams(location.search).has("integre")) document.body.classList.add("embed");

/* Coordonnées fictives pour illustrer le bas du menu Croc’Démo. */
if (style === "snack") {
  document.querySelector("footer").insertAdjacentHTML("afterbegin", `
    <section class="restaurant-info" aria-labelledby="restaurant-info-title">
      <div class="info-top">
        <div><span class="info-kicker">CROC’DÉMO <i></i> BRUXELLES</span><h2 id="restaurant-info-title">On se retrouve ?</h2></div>
        <span class="open-tag"><i></i> Ouvert 7j/7</span>
      </div>
      <div class="info-grid">
        <div class="info-item">
          <span class="info-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span>
          <div><span class="info-label">HORAIRES</span><strong>Lun. – dim.</strong><p>11h00 – 23h00</p></div>
        </div>
        <div class="info-item">
          <span class="info-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span>
          <div><span class="info-label">ADRESSE</span><strong>Rue de la Démo 12</strong><p>1000 Bruxelles</p></div>
        </div>
        <div class="info-item">
          <span class="info-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6.5 3.5 9 3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L16 13l5 2-.5 2.5a3 3 0 0 1-3.2 2.5A17 17 0 0 1 4 6.7a3 3 0 0 1 2.5-3.2Z"/></svg></span>
          <div><span class="info-label">TÉLÉPHONE</span><a class="phone-link" href="tel:+3220000000">02 000 00 00</a></div>
        </div>
        <div class="info-item socials-item">
          <div><span class="info-label">SUIVEZ-NOUS</span>
            <div class="social-links">
              <a class="social-link facebook-link" href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="6 2 13 20"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8z"/></svg></a>
              <a class="social-link instagram-link" href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><defs><linearGradient id="ig-gradient" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FFDC80"/><stop offset=".5" stop-color="#F56040"/><stop offset="1" stop-color="#C13584"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="url(#ig-gradient)" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="url(#ig-gradient)" stroke-width="2"/><circle cx="17.5" cy="6.8" r="1.2" fill="#F56040"/></svg></a>
              <a class="social-link tiktok-link" href="https://www.tiktok.com/" target="_blank" rel="noopener" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M19.6 8.2a7.1 7.1 0 0 1-4.4-1.5v7.1a5.8 5.8 0 1 1-5-5.7v3a2.8 2.8 0 1 0 2 2.7V2.5h3a4.2 4.2 0 0 0 4.4 3.7z"/></svg></a>
            </div>
          </div>
        </div>
      </div>
      <div class="info-bottom"><p>Coordonnées fictives pour la démonstration</p><a class="maps-button" href="https://www.google.com/maps/search/?api=1&query=Rue+de+la+D%C3%A9mo+12%2C+1000+Bruxelles" target="_blank" rel="noopener">Itinéraire Google Maps <span aria-hidden="true">↗</span></a></div>
    </section>`);
}
 
/* Crédits des photos du menu affiché */
const used = [...new Set(Object.values(menu.cats).flat().map(item => item[4]).filter(Boolean))];
const commons = used.filter(r => r.startsWith("w:")).map(r => r.slice(2));
if (used.length) document.getElementById("credits").innerHTML = "Photos : Unsplash et Wikimedia Commons." + (commons.length
  ? " Auteurs et licences : " + commons.map((f, i) => `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replaceAll(" ", "_"))}" target="_blank" rel="noopener">${i + 1}</a>`).join(" · ")
  : "");
