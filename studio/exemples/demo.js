/* Menus de démonstration : tous les établissements, plats et prix sont FICTIFS.
   Structure : [nom, description, prix, étiquette?] */
const MENUS = {
  brasserie: { name: "Restaurant Démo", line: "Cuisine de saison · exemple fictif", cats: {
    "Entrées": [["Croquettes au fromage","Deux pièces, persil frit, citron",12,"Végétarien"],["Velouté de potimarron","Crème fermière, graines grillées",9,"Végétarien"],["Carpaccio de bœuf","Parmesan, roquette, huile d'olive",14]],
    "Plats": [["Boulettes sauce tomate","Frites maison et salade",18,""],["Waterzooi de volaille","Légumes fondants, pommes vapeur",21],["Cabillaud rôti","Stoemp aux poireaux, beurre citronné",24,""],["Risotto aux champignons","Parmesan et herbes fraîches",19,"Végétarien"]],
    "Desserts": [["Mousse au chocolat","Chocolat noir, éclats de spéculoos",8,"","w:Chocolate Mousse.jpg"],["Dame blanche","Glace vanille, chocolat chaud",9],["Tarte du jour","Selon l'arrivage",7]],
    "Boissons": [["Eau plate ou pétillante","50 cl",4.5],["Limonade maison","Citron et menthe, 33 cl",5,""],["Bière blonde","25 cl, contient du gluten",3.8],["Café","Servi avec un biscuit",3.2]] } },
  snack: { name: "Croc’Démo", line: "Friterie · burgers · dürüms — établissement fictif", cats: {
    "Frites": [["Petite frite","Cuite en deux bains",3.5,"","u:1573080496219-bb080dd4f877"],["Grande frite","Pour les grosses faims",4.5,"","w:Friet met mayonaise (6877304307).jpg"],["Frites cheddar & oignons","Cheddar fondu, oignons frits",6.5,"Populaire","u:1518013431117-eb1465fa5752"]],
    "Pains & dürüms": [["Mitraillette","Demi-baguette, viande au choix, frites, sauce",10,"Le classique","w:Mitraillette (fast food).jpg"],["Dürüm poulet","Galette grillée, crudités, sauce au choix",9.5,"","w:Tavuklu dürüm.jpg"],["Crispy chicken","Poulet pané, cheddar, salade, pickles",9,"","u:1606755962773-d324e0a13086"],["Hot-dog","Saucisse grillée, oignons, moutarde",6,"","u:1612392062631-94dd858cba88"]],
    "Burgers": [["Cheeseburger","Bœuf, cheddar, tomate, sauce maison",8.5,"","u:1568901346375-23c9450c58cd"],["Double cheese","Deux steaks, double cheddar",11,"","u:1550547660-d9450f859349"]],
    "Snacks": [["Fricadelle","Nature, spéciale en option",3.2,"","w:Frikandel.jpg"],["Boulette","Sauce tomate en option",3.5,"","w:Frikadeller.jpg"],["Nuggets","6 pièces, sauce au choix",5,"","w:Chicken Nuggets.jpg"],["Onion rings","8 pièces",5,"","u:1639024471283-03518883512d"]],
    "Menus": [["Menu mitraillette","Mitraillette et boisson 33 cl",11.5,"","w:Mitraillette viandelle sauce curry ketchup - Friterie.jpg"],["Menu burger","Cheeseburger, petite frite, boisson",13,"Complet","u:1568901346375-23c9450c58cd"],["Menu enfant","Nuggets, petite frite, boisson",8,"","w:A bowl of chicken nuggets.jpg"]],
    "Sauces": [["Mayonnaise, ketchup, andalouse","Au choix",0.8],["Samouraï, américaine, tartare","Au choix",0.9]],
    "Boissons": [["Soda","33 cl",2.5,"","u:1554866585-cd94860890b7"],["Milkshake","Vanille, fraise ou chocolat",4.5,"","u:1572490122747-3968b75cc699"],["Eau","50 cl",2,""]],
    "Desserts": [["Brownie","Chocolat",3.5,"","u:1606313564200-e75d5e30476c"],["Gaufre de Liège","Sucre perlé",3.5,"","w:Gaufre liege.jpg"]] } },
  pizzeria: { name: "Pizzeria Fictive", line: "Pâte du jour · exemple fictif", cats: {
    "Entrées": [["Bruschetta","Tomates, ail, basilic",8,"Végétarien"],["Burrata","Tomates cerises, pesto",12,"Végétarien"]],
    "Plats": [["Margherita","Tomate, mozzarella, basilic",11,"Végétarien","w:Pizza Margherita (14703152728).jpg"],["Diavola","Tomate, mozzarella, salami piquant",14,"Relevée","w:Pizza Diavolo.jpg"],["Quattro formaggi","Mozzarella, gorgonzola, taleggio, parmesan",15],["Tagliatelle al ragù","Sauce mijotée",16]],
    "Desserts": [["Tiramisu","Recette au café",7,"","w:Tiramisu dessert.jpg"],["Panna cotta","Coulis de fruits rouges",6.5,"","w:Panna cotta.jpg"]],
    "Boissons": [["Eau pétillante","75 cl",6],["Citronnade","33 cl",4,""]] } },
  table: { name: "Table Imaginaire", line: "Menu gastronomique · exemple fictif", cats: {
    "Entrées": [["Saint-Jacques","Chou-fleur, noisette, beurre brun",24,""],["Betterave en croûte de sel","Chèvre frais, vinaigre de sureau",19,"Végétarien"]],
    "Plats": [["Pigeon rôti","Céleri, mûres, jus corsé",38],["Turbot","Asperges blanches, sauce au vin jaune",42,""]],
    "Desserts": [["Chocolat & sarrasin","Crémeux, tuile, glace",16,""],["Agrumes","Sorbet, meringue, huile d'olive",14]],
    "Boissons": [["Accord en trois verres","Sélection de la maison",32,""],["Infusion du jardin","Verveine et menthe",6]] } }
};

/* Photos réelles : "u:" = Unsplash, "w:" = Wikimedia Commons (nom exact du fichier).
   Pour utiliser les photos d'un client, remplacer par le chemin du fichier. */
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
const style = Object.hasOwn(MENUS, key) ? key : "brasserie";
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
      <div class="txt"><h3>${n}</h3><p>${d}</p>${tag ? `<span>${tag}</span>` : ""}</div>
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

document.querySelectorAll("#styles a").forEach(a => { if (a.dataset.s === style) a.setAttribute("aria-current", "page"); });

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

/* Crédits des photos du menu affiché */
const used = [...new Set(Object.values(menu.cats).flat().map(item => item[4]).filter(Boolean))];
const commons = used.filter(r => r.startsWith("w:")).map(r => r.slice(2));
if (used.length) document.getElementById("credits").innerHTML = "Photos : Unsplash et Wikimedia Commons." + (commons.length
  ? " Auteurs et licences : " + commons.map((f, i) => `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replaceAll(" ", "_"))}" target="_blank" rel="noopener">${i + 1}</a>`).join(" · ")
  : "");
