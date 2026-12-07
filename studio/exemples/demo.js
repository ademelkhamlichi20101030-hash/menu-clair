/* Menus de démonstration : tous les établissements, plats et prix sont FICTIFS.
   Structure : [nom, description, prix, étiquette?] */
const MENUS = {
  brasserie: { name: "Restaurant Démo", line: "Cuisine de saison · exemple fictif", cats: {
    "Entrées": [["Croquettes au fromage","Deux pièces, persil frit, citron",12,"Végétarien","croquette"],["Velouté de potimarron","Crème fermière, graines grillées",9,"Végétarien","soupe"],["Carpaccio de bœuf","Parmesan, roquette, huile d'olive",14]],
    "Plats": [["Boulettes sauce tomate","Frites maison et salade",18,"","boulettes"],["Waterzooi de volaille","Légumes fondants, pommes vapeur",21],["Cabillaud rôti","Stoemp aux poireaux, beurre citronné",24,"","poisson"],["Risotto aux champignons","Parmesan et herbes fraîches",19,"Végétarien"]],
    "Desserts": [["Mousse au chocolat","Chocolat noir, éclats de spéculoos",8,"","mousse"],["Dame blanche","Glace vanille, chocolat chaud",9],["Tarte du jour","Selon l'arrivage",7]],
    "Boissons": [["Eau plate ou pétillante","50 cl",4.5],["Limonade maison","Citron et menthe, 33 cl",5,"","verre"],["Bière blonde","25 cl, contient du gluten",3.8],["Café","Servi avec un biscuit",3.2]] } },
  snack: { name: "Snack Exemple", line: "Friterie & sandwiches · exemple fictif", cats: {
    "Entrées": [["Mini loempias","4 pièces, sauce aigre-douce",5],["Bouchées au fromage","6 pièces",6,"Végétarien","croquette"]],
    "Plats": [["Mitraillette maison","Pain, viande au choix, frites, sauce",10.5,"Le classique","sandwich"],["Dürüm poulet","Crudités, sauce au choix",9.5],["Grande frite","Cuite en deux bains",4.5,"","frites"],["Burger du coin","Bœuf, cheddar, oignons confits",11]],
    "Desserts": [["Gaufre de Liège","Sucre perlé",3.5],["Glace en pot","Vanille ou chocolat",3,"","mousse"]],
    "Boissons": [["Soda","33 cl",2.5,"","verre"],["Eau","50 cl",2]] } },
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

/* Illustrations originales (pas de photos de plats réels). */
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
    <li>${art ? `<div class="art">${ART[art]}</div>` : ""}
      <div class="txt"><h3>${n}</h3><p>${d}</p>${tag ? `<span>${tag}</span>` : ""}</div>
      <b>${euro(p)}</b></li>`).join("")}</ul></section>`).join("");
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
