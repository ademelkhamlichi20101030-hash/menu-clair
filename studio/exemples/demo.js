/* Menus de démonstration : tous les établissements, plats et prix sont FICTIFS.
   Structure : [nom, description, prix, étiquette?] */
const MENUS = {
  brasserie: { name: "Restaurant Démo", line: "Cuisine de saison · exemple fictif", cats: {
    "Entrées": [["Croquettes au fromage","Deux pièces, persil frit, citron",12,"Végétarien","croquette"],["Velouté de potimarron","Crème fermière, graines grillées",9,"Végétarien","soupe"],["Carpaccio de bœuf","Parmesan, roquette, huile d'olive",14]],
    "Plats": [["Boulettes sauce tomate","Frites maison et salade",18,"","boulettes"],["Waterzooi de volaille","Légumes fondants, pommes vapeur",21],["Cabillaud rôti","Stoemp aux poireaux, beurre citronné",24,"","poisson"],["Risotto aux champignons","Parmesan et herbes fraîches",19,"Végétarien"]],
    "Desserts": [["Mousse au chocolat","Chocolat noir, éclats de spéculoos",8,"","mousse"],["Dame blanche","Glace vanille, chocolat chaud",9],["Tarte du jour","Selon l'arrivage",7]],
    "Boissons": [["Eau plate ou pétillante","50 cl",4.5],["Limonade maison","Citron et menthe, 33 cl",5,"","verre"],["Bière blonde","25 cl, contient du gluten",3.8],["Café","Servi avec un biscuit",3.2]] } },
  snack: { name: "Croc’Démo", line: "Friterie · burgers · dürüms — établissement fictif", cats: {
    "Frites": [["Petite frite","Cuite en deux bains",3.5,"","1573080496219-bb080dd4f877|frites"],["Grande frite","Pour les grosses faims",4.5,"","frites"],["Frites cheddar & oignons","Cheddar fondu, oignons frits",6.5,"Populaire","1518013431117-eb1465fa5752|frites"]],
    "Pains & dürüms": [["Mitraillette","Demi-baguette, viande au choix, frites, sauce",10,"Le classique","sandwich"],["Dürüm poulet","Galette grillée, crudités, sauce au choix",9.5,"","sandwich"],["Crispy chicken","Poulet pané, cheddar, salade, pickles",9,"","1606755962773-d324e0a13086|sandwich"],["Hot-dog","Saucisse grillée, oignons, moutarde",6,"","1612392062631-94dd858cba88|sandwich"]],
    "Burgers": [["Cheeseburger","Bœuf, cheddar, tomate, sauce maison",8.5,"","1568901346375-23c9450c58cd|sandwich"],["Double cheese","Deux steaks, double cheddar",11,"","1550547660-d9450f859349|sandwich"]],
    "Snacks": [["Fricadelle","Nature, spéciale en option",3.2,"","croquette"],["Boulette","Sauce tomate en option",3.5,"","boulettes"],["Poulycroc","Poulet pané",3.5,"","croquette"],["Mexicano","Relevé",3.8,"Relevé","croquette"],["Onion rings","8 pièces",5,"","1639024471283-03518883512d|croquette"]],
    "Menus": [["Menu mitraillette","Mitraillette et boisson 33 cl",11.5,"","sandwich"],["Menu burger","Cheeseburger, petite frite, boisson",13,"Complet","frites"],["Menu enfant","Nuggets, petite frite, boisson",8,"","croquette"]],
    "Sauces": [["Mayonnaise, ketchup, andalouse","Au choix",0.8],["Samouraï, américaine, tartare","Au choix",0.9]],
    "Boissons": [["Soda","33 cl",2.5,"","1554866585-cd94860890b7|verre"],["Milkshake","Vanille, fraise ou chocolat",4.5,"","1572490122747-3968b75cc699|verre"],["Eau","50 cl",2,"","verre"]],
    "Desserts": [["Brownie","Chocolat",3.5,"","1606313564200-e75d5e30476c|mousse"],["Gaufre de Liège","Sucre perlé",3.5]] } },
  pizzeria: { name: "Pizzeria Fictive", line: "Pâte du jour · exemple fictif", cats: {
    "Entrées": [["Bruschetta","Tomates, ail, basilic",8,"Végétarien"],["Burrata","Tomates cerises, pesto",12,"Végétarien","mousse"]],
    "Plats": [["Margherita","Tomate, mozzarella, basilic",11,"Végétarien","pizza"],["Diavola","Tomate, mozzarella, salami piquant",14,"Relevée","pizza"],["Quattro formaggi","Mozzarella, gorgonzola, taleggio, parmesan",15],["Tagliatelle al ragù","Sauce mijotée",16]],
    "Desserts": [["Tiramisu","Recette au café",7,"","mousse"],["Panna cotta","Coulis de fruits rouges",6.5]],
    "Boissons": [["Eau pétillante","75 cl",6],["Citronnade","33 cl",4,"","verre"]] } },
  table: { name: "Table Imaginaire", line: "Menu gastronomique · exemple fictif", cats: {
    "Entrées": [["Saint-Jacques","Chou-fleur, noisette, beurre brun",24,"","poisson"],["Betterave en croûte de sel","Chèvre frais, vinaigre de sureau",19,"Végétarien"]],
    "Plats": [["Pigeon rôti","Céleri, mûres, jus corsé",38],["Turbot","Asperges blanches, sauce au vin jaune",42,"","poisson"]],
    "Desserts": [["Chocolat & sarrasin","Crémeux, tuile, glace",16,"","mousse"],["Agrumes","Sorbet, meringue, huile d'olive",14]],
    "Boissons": [["Accord en trois verres","Sélection de la maison",32,"","verre"],["Infusion du jardin","Verveine et menthe",6]] } }
};

/* Illustrations originales ; certaines sont remplacées par des photos Unsplash (licence libre). */
const plate = inner => `<svg viewBox="0 0 80 80" aria-hidden="true"><rect width="80" height="80" fill="var(--art)"/><circle cx="40" cy="40" r="31" fill="#fffdf8"/><circle cx="40" cy="40" r="23" fill="none" stroke="#e5ddcc"/>${inner}</svg>`;
const ART = {
  croquette: plate('<rect x="21" y="30" width="34" height="13" rx="6" fill="#c9862f" transform="rotate(-14 38 36)"/><rect x="27" y="43" width="34" height="13" rx="6" fill="#b87526" transform="rotate(-14 44 49)"/><circle cx="55" cy="28" r="5" fill="#4f7d3a"/>'),
  soupe: plate('<circle cx="40" cy="40" r="22" fill="#e08a2c"/><path d="M29 41c4-10 18-10 19-1s-11 10-11 2" fill="none" stroke="#fff3dc" stroke-width="3"/>'),
  boulettes: plate('<ellipse cx="40" cy="44" rx="22" ry="16" fill="#b83a24"/><circle cx="32" cy="42" r="9" fill="#7a3f24"/><circle cx="47" cy="38" r="9" fill="#8a4a2a"/><circle cx="45" cy="52" r="8" fill="#74391f"/><circle cx="36" cy="35" r="2" fill="#5d8a42"/>'),
  poisson: plate('<path d="M20 42c10-17 30-14 36-1-8 14-27 15-36 1z" fill="#f1dcb4"/><path d="M54 41l10-8v17z" fill="#e3c48d"/><circle cx="28" cy="39" r="2" fill="#3b3b3b"/><circle cx="48" cy="56" r="6" fill="#f0c53f"/>'),
  mousse: plate('<circle cx="40" cy="41" r="19" fill="#4b2a1c"/><path d="M30 42c3-9 17-10 18-2s-9 8-9 2" fill="none" stroke="#7a4a31" stroke-width="3"/><circle cx="50" cy="30" r="4" fill="#d79a4a"/>'),
  verre: plate('<circle cx="40" cy="40" r="19" fill="#f3d869"/><circle cx="40" cy="40" r="14" fill="#fbeea4"/><path d="M40 27v26M27 40h26M31 31l18 18M49 31L31 49" stroke="#f3d869" stroke-width="1.5"/><ellipse cx="51" cy="29" rx="7" ry="3.5" fill="#4f7d3a" transform="rotate(35 51 29)"/>'),
  sandwich: plate('<rect x="15" y="31" width="50" height="19" rx="9" fill="#d9a35b"/><path d="M19 40h42" stroke="#5d8a42" stroke-width="6"/><path d="M22 40h34" stroke="#8a4a2a" stroke-width="3"/>'),
  frites: plate('<path d="M27 52l-3-27M34 52l-1-32M41 52l2-31M47 52l6-27M53 52l8-20" stroke="#ebb63c" stroke-width="5"/><path d="M23 42h36l-5 20H28z" fill="#b83a24"/>'),
  pizza: plate('<circle cx="40" cy="40" r="26" fill="#d99b4c"/><circle cx="40" cy="40" r="21" fill="#bf3d24"/><circle cx="32" cy="33" r="6" fill="#fbf1d8"/><circle cx="49" cy="43" r="7" fill="#fbf1d8"/><circle cx="35" cy="50" r="5" fill="#fbf1d8"/><circle cx="47" cy="29" r="3" fill="#4f7d3a"/><circle cx="39" cy="41" r="3" fill="#4f7d3a"/>')
};

/* "idUnsplash|illustration" : photo, avec l'illustration en secours si elle ne charge pas. */
const visual = art => {
  const [a, backup] = art.split("|");
  if (!backup) return ART[a];
  return `<img src="https://images.unsplash.com/photo-${a}?auto=format&fit=crop&w=200&h=200&q=75" alt="" loading="lazy" data-backup="${backup}">`;
};
addEventListener("error", e => {
  const img = e.target;
  if (img.dataset?.backup) img.outerHTML = ART[img.dataset.backup];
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
  const stars = [["Mitraillette","Le classique belge",10,"sandwich"],["Double cheese","Deux steaks, double cheddar",11,"1550547660-d9450f859349|sandwich"],["Frites cheddar","Oignons frits",6.5,"1518013431117-eb1465fa5752|frites"],["Crispy chicken","Poulet pané, pickles",9,"1606755962773-d324e0a13086|sandwich"]];
  document.getElementById("menu").insertAdjacentHTML("afterbegin",
    `<input id="search" type="search" placeholder="Rechercher un plat…" aria-label="Rechercher un plat">
     <div id="stars"><h2>Les incontournables</h2><div class="row">${stars.map(([n,d,p,art]) =>
       `<article>${visual(art).replace("w=200&h=200", "w=480&h=360")}<h3>${n}</h3><p>${d}</p><b>${euro(p)}</b></article>`).join("")}</div></div>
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
