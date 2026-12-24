/* =========================================================
   ALC FURGONETAS - CONFIGURACIÓN
   >>> Cambia aquí el enlace de referido de Amovens <<<
   ========================================================= */
const CONFIG = {
  phone: "34628527035",
  trafic: ["https://amovens.com/cars/2700645", "https://amovens.com/cars/1204065"],   // 2 Renault Trafic L1H1
  movano: "https://amovens.com/cars/2768696",   // <-- enlace Amovens del Opel Movano L2H2 (si queda vacío, el botón se oculta)
  amovens: "https://amovens.com/invite/4813127",   // enlace de referido (20 € de descuento en el primer alquiler)
  social: {
    instagram: "https://www.instagram.com/alcfurgonetas",
    facebook: "https://www.facebook.com/alcfurgonetas",
    tiktok: "https://www.tiktok.com/@alcfurgonetas"
  },
  msg: {
    es: {
      def: "Hola ALC Furgonetas, me gustaría pedir información.",
      srv1: "Hola ALC Furgonetas, me gustaría alquilar una furgoneta sin conductor.\nFecha: \nDuración: ",
      srv2: "Hola ALC Furgonetas, me gustaría un presupuesto para alquilar una furgoneta con conductor.\nOrigen y destino: \nFecha: ",
      srv3: "Hola ALC Furgonetas, me gustaría un presupuesto para un transporte privado (muebles, escombros, mudanza, material de obra...).\nOrigen y destino: \nFecha: ",
      srv4: "Hola ALC Furgonetas, me gustaría un presupuesto para transportar una moto.\nOrigen y destino: \nFecha: ",
      veh: "Hola ALC Furgonetas, me interesa la Renault Trafic.\nFecha: \nDuración: ",
      mov: "Hola ALC Furgonetas, me interesa la Opel Movano L2H2.\nFecha: \nDuración: ",
      cita: "Hola ALC Furgonetas, me gustaría pedir cita.\nDía y hora preferidos: ",
      form: ["Hola ALC Furgonetas, soy", "Servicio", "Fecha y duración", "Mensaje"]
    },
    en: {
      def: "Hi ALC Furgonetas, I would like some information.",
      srv1: "Hi ALC Furgonetas, I would like to rent a van without driver.\nDate: \nDuration: ",
      srv2: "Hi ALC Furgonetas, I would like a quote for a van with driver.\nFrom / to: \nDate: ",
      srv3: "Hi ALC Furgonetas, I would like a quote for a private transport (furniture, rubble, moving, building materials...).\nFrom / to: \nDate: ",
      srv4: "Hi ALC Furgonetas, I would like a quote to transport a motorbike.\nFrom / to: \nDate: ",
      veh: "Hi ALC Furgonetas, I am interested in the Renault Trafic.\nDate: \nDuration: ",
      mov: "Hi ALC Furgonetas, I am interested in the Opel Movano L2H2.\nDate: \nDuration: ",
      cita: "Hi ALC Furgonetas, I would like to book an appointment.\nPreferred day and time: ",
      form: ["Hi ALC Furgonetas, I am", "Service", "Date and duration", "Message"]
    },
    fr: {
      def: "Bonjour ALC Furgonetas, je souhaite avoir des informations.",
      srv1: "Bonjour ALC Furgonetas, je voudrais louer une camionnette sans chauffeur.\nDate : \nDurée : ",
      srv2: "Bonjour ALC Furgonetas, je voudrais un devis pour une camionnette avec chauffeur.\nDépart / arrivée : \nDate : ",
      srv3: "Bonjour ALC Furgonetas, je voudrais un devis pour un transport privé (meubles, gravats, déménagement, matériaux de chantier...).\nDépart / arrivée : \nDate : ",
      srv4: "Bonjour ALC Furgonetas, je voudrais un devis pour transporter une moto.\nDépart / arrivée : \nDate : ",
      veh: "Bonjour ALC Furgonetas, le Renault Trafic m'intéresse.\nDate : \nDurée : ",
      mov: "Bonjour ALC Furgonetas, l'Opel Movano L2H2 m'intéresse.\nDate : \nDurée : ",
      cita: "Bonjour ALC Furgonetas, je voudrais prendre rendez-vous.\nJour et heure souhaités : ",
      form: ["Bonjour ALC Furgonetas, je suis", "Service", "Date et durée", "Message"]
    }
  }
};

/* El español está directamente en index.html. Aquí EN y FR. */
const T = {
  en: {
    "nav.services":"Our services","nav.vehicles":"Our vehicles","nav.contact":"Contact us","nav.where":"Where are we?","res.title":"Book your Trafic L1H1 van here","res.b1":"Book Trafic L1H1 · no. 1","res.b2":"Book Trafic L1H1 · no. 2","res.note":"We have 2 identical Renault Trafic vans. Pick the one that is free on your dates.","mov.title":"Opel Movano L2H2","mov.lead":"More cargo volume for big moves, bulky furniture and building materials. Insurance included.","mov.price":"Rates: ask us on WhatsApp.","mov.book":"Book Opel Movano L2H2","nav.gallery":"Gallery","nav.reviews":"Reviews","gal.eyebrow":"Gallery","gal.title":"Our vans in action","rev.eyebrow":"Reviews","rev.title":"What our customers say","rev.count":"29 customer reviews",
    "cta.wa":"WhatsApp","cta.waDirect":"Message us on WhatsApp","cta.waShort":"WhatsApp","cta.book":"<span class=\"promo-big\">Get €20 off your van rental without driver!</span><span class=\"promo-sm\">Click here and create your account to get €20 off your first rental</span>","cta.ask":"Ask for info →","cta.quote":"Get a quote →",
    "hero.kicker":"Mutxamel · Alicante · 7/7","hero.title":"Van rental in <em>Alicante</em> and Mutxamel",
    "hero.lead":"With or without driver, private transport of furniture, rubble and building materials, and motorbike transport. Insurance included and direct WhatsApp contact.",
    "hero.c1":"Insurance included","hero.c2":"Available 7/7","hero.c3":"By appointment","hero.c4":"Book from your phone","hero.card":"Direct WhatsApp",
    "srv.eyebrow":"Our services","srv.title":"Transport solutions made for you",
    "srv.1.t":"Van rental without driver","srv.1.p":"Rent the van and drive it yourself. By the hour or by the day, insurance included.",
    "srv.2.t":"Van rental with driver","srv.2.p":"A professional driver takes care of everything, door to door. Tailored quote.",
    "srv.3.t":"Private transport","srv.3.p":"Furniture, rubble, moving, building materials and much more, with driver and help loading and unloading. Tailored quote.",
    "srv.4.t":"Motorbike transport","srv.4.p":"Safe motorbike transport anywhere in the region, with ramp and professional strapping. Tailored quote.",
    "veh.h2": "Choose your van", "veh.c.title": "For all our vehicles", "veh.c.tools": "Accessories", "veh.c.tools2": "Can be rented with straps and loading ramps for motorbikes, quads and bicycles, protective mats and hand trucks. Just let us know if you need them.", "veh.c.flex": "Flexibility", "veh.c.flex2": "Flexible hours and meeting places so you can organise yourself as best as possible.", "veh.f.bt": "Bluetooth", "veh.f.lim": "Cruise control and speed limiter", "veh.f.eco": "Eco mode", "veh.f.clim": "Air conditioning", "veh.f.sop": "Chargers and phone holders", "veh.see": "See rates and book", "veh.see2": "See details","rev.g": "19 Google reviews", "rev.gl": "See on Google Maps","veh.d1": "Easy to drive, economical, enough for small furniture, a small move or motorbikes.", "veh.d2": "Big van for your move and large furniture. More comfort when loading, wide cargo area.", "veh.k1": "From €27 / 2 h", "veh.k2": "€60 / 24 h", "veh.k3": "Wide cargo area", "veh.k4": "Rates via WhatsApp", "veh.see": "See rates and book", "veh.see2": "See photos and book","hero.g":"Google reviews","hero.c5":"Loading and protection equipment","hero.c6":"Motorbike ramps","hero.c7":"Straps","hero.c8":"Hand trucks","hero.c9":"Fast answers via WhatsApp","hero.c10":"Clean, well-maintained vans","hero.c11":"Easy parking","moto.eyebrow":"Motorbike transport","moto.title":"Motorbike transport in Alicante","moto.p":"Rent a van to take your motorbike or scooter to a workshop, a track, a dealer or when moving. We provide motorbike ramps, straps and a hand truck to load and secure it safely. Service in Mutxamel, Alicante, San Juan and El Campello, with insurance included and fast WhatsApp replies.","faq.eyebrow":"FAQ","faq.title":"Van rental in Alicante: common questions","faq.1.q":"Where can I rent a van in Alicante?","faq.1.a":"At ALC Furgonetas, in the Río Park area (Mutxamel), a few minutes from Alicante, San Juan and El Campello. We work 7 days a week by appointment.","faq.2.q":"Can I rent a van without a driver?","faq.2.a":"Yes. You can book without a driver from your phone with the Amovens app, or message us on WhatsApp. We also offer private transport with a driver.","faq.3.q":"Can I transport my motorbike in a rental van?","faq.3.a":"Yes. We have motorbike ramps, straps and hand trucks to load and secure your motorbike or scooter safely. Ask us on WhatsApp to confirm your model.","faq.4.q":"Is insurance included?","faq.4.a":"Yes, insurance is included in the rental of our vans.","faq.5.q":"Which vans do you have?","faq.5.a":"A Renault Trafic L1H1 and an Opel Movano L2H2, clean and well maintained. See the vehicles section for photos and details.","faq.6.q":"How do I book and how much does it cost?","faq.6.a":"Message us on WhatsApp or book on Amovens. Trafic prices are on the website; for the Movano ask us on WhatsApp. With our link you get €20 off your first rental without a driver.","veh.eyebrow":"Our vehicles","veh.title":"Renault Trafic L1H1",
    "veh.lead":"Professional, clean and well-equipped van. Ideal for moving, furniture shopping, carrying equipment or a getaway.",
    "veh.p1":"2 hours","veh.p2":"24 hours","veh.p3":"48 hours",
    "veh.t1":"Kilometres included depending on duration","veh.t2":"Extra km: €0.16","veh.t3":"Insurance included","veh.t4":"Surcharge to leave Spain: €5 / day","tar.title":"Rates: van rental without driver · Renault Trafic L1H1","tar.note":"Prices without the €20 discount on your first rental. Insurance included. Extra km: €0.16.","tar.h":"By the hour","tar.d":"By the day","tar.f":"Deposit","tar.out":"Surcharge to leave Spain: €5 / day.","veh.inaction":"In action",
    "how.eyebrow":"How to book","how.title":"Easy, fast and from your phone",
    "how.1.t":"Message us or book","how.1.p":"On WhatsApp or directly in the Amovens app.",
    "how.2.t":"Confirm the appointment","how.2.p":"We work by appointment: we agree on the day and time.",
    "how.3.t":"Pick up and go","how.3.p":"Pick up the van in the Río Park area, insurance included.",
    "ct.eyebrow":"Contact us","ct.title":"Fast answers on WhatsApp and phone","ct.lead":"Tell us what you need and we will adapt the service to you.","ct.phone":"Phone<br><b>+34 628 527 035</b>",
    "form.title":"Ask for a quote","form.name":"Name","form.service":"Service","form.date":"Date and duration","form.dateph":"e.g. Saturday, 24 h","form.msg":"Message (optional)","form.send":"Send via WhatsApp",
    "wh.eyebrow":"Where are we?","wh.title":"Río Park area, Mutxamel","wh.lead":"We are in the Río Park area (Mutxamel), a few minutes from Alicante, San Juan and El Campello. Pick-up and return in the area.",
    "wh.appt":"By appointment only","wh.apptp":"We have no public shop. Message us on WhatsApp and we will set a day and time, 7 days a week.","wh.btn":"Book an appointment on WhatsApp",
    "ftr.tag":"Van rental in Mutxamel, Alicante."
  },
  fr: {
    "nav.services":"Nos prestations","nav.vehicles":"Nos véhicules","nav.contact":"Nous contacter","nav.where":"Où sommes-nous ?","res.title":"Réservez ici votre camionnette Trafic L1H1","res.b1":"Réserver Trafic L1H1 · n° 1","res.b2":"Réserver Trafic L1H1 · n° 2","res.note":"Nous avons 2 Renault Trafic identiques. Choisissez celle qui est libre à vos dates.","mov.title":"Opel Movano L2H2","mov.lead":"Plus de volume de chargement pour les grands déménagements, meubles volumineux et matériaux de chantier. Assurance incluse.","mov.price":"Tarifs : demandez-nous sur WhatsApp.","mov.book":"Réserver Opel Movano L2H2","nav.gallery":"Galerie","nav.reviews":"Avis","gal.eyebrow":"Galerie","gal.title":"Nos camionnettes en action","rev.eyebrow":"Avis","rev.title":"Ce que disent nos clients","rev.count":"29 avis clients",
    "cta.wa":"WhatsApp","cta.waDirect":"Écrivez-nous sur WhatsApp","cta.waShort":"WhatsApp","cta.book":"<span class=\"promo-big\">Obtenez 20 € de réduction sur votre location sans chauffeur !</span><span class=\"promo-sm\">Cliquez ici et créez votre compte pour 20 € de réduction sur votre première location</span>","cta.ask":"Demander des infos →","cta.quote":"Demander un devis →",
    "hero.kicker":"Mutxamel · Alicante · 7j/7","hero.title":"Location de <em>camionnettes</em> à Alicante et Mutxamel",
    "hero.lead":"Avec ou sans chauffeur, transport privé de meubles, gravats et matériaux de chantier, et transport de motos. Assurance incluse et contact direct par WhatsApp.",
    "hero.c1":"Assurance incluse","hero.c2":"Disponible 7j/7","hero.c3":"Sur rendez-vous","hero.c4":"Réservation depuis le mobile","hero.card":"WhatsApp direct",
    "srv.eyebrow":"Nos prestations","srv.title":"Des solutions de transport sur mesure",
    "srv.1.t":"Location sans chauffeur","srv.1.p":"Louez la camionnette et conduisez-la vous-même. À l'heure ou à la journée, assurance incluse.",
    "srv.2.t":"Location avec chauffeur","srv.2.p":"Un chauffeur professionnel s'occupe de tout, de porte à porte. Devis sur mesure.",
    "srv.3.t":"Transport privé","srv.3.p":"Meubles, gravats, déménagement, matériaux de chantier et bien plus, avec chauffeur et aide au chargement et déchargement. Devis sur mesure.",
    "srv.4.t":"Transport de motos","srv.4.p":"Transport sûr de motos partout dans la région, avec rampe et sanglage professionnel. Devis sur mesure.",
    "veh.h2": "Choisissez votre camionnette", "veh.c.title": "Pour tous nos véhicules", "veh.c.tools": "Accessoires", "veh.c.tools2": "Peut être loué avec sangles et rampes de chargement pour motos, quads et vélos, tapis de protection et diables. Prévenez-nous simplement si besoin.", "veh.c.flex": "Flexibilité", "veh.c.flex2": "Flexibilité sur les horaires et lieux de rendez-vous pour vous organiser au mieux.", "veh.f.bt": "Bluetooth", "veh.f.lim": "Régulateur et limiteur de vitesse", "veh.f.eco": "Mode éco", "veh.f.clim": "Climatisation", "veh.f.sop": "Chargeurs et supports téléphone", "veh.see": "Voir tarifs et réserver", "veh.see2": "Voir détails","rev.g": "19 avis Google", "rev.gl": "Voir sur Google Maps","veh.d1": "Facile à conduire, économique, suffisante pour petits meubles, petit déménagement ou motos.", "veh.d2": "Grand fourgon pour ton déménagement et gros meubles. Plus de confort pour charger, grande caisse.", "veh.k1": "Dès 27 € / 2 h", "veh.k2": "60 € / 24 h", "veh.k3": "Grande caisse", "veh.k4": "Tarifs par WhatsApp", "veh.see": "Voir tarifs et réserver", "veh.see2": "Voir photos et réserver","hero.g":"Avis Google","hero.c5":"Équipement de chargement et de protection","hero.c6":"Rampes à moto","hero.c7":"Sangles","hero.c8":"Diables","hero.c9":"Réponse rapide via WhatsApp","hero.c10":"Camionnettes propres et entretenues","hero.c11":"Stationnement facile","moto.eyebrow":"Transport de motos","moto.title":"Transport de motos à Alicante","moto.p":"Louez une camionnette pour emmener votre moto ou scooter à un garage, un circuit, un concessionnaire ou lors d'un déménagement. Nous fournissons rampes à moto, sangles et diable pour la charger et la fixer en sécurité. Service à Mutxamel, Alicante, San Juan et El Campello, assurance incluse et réponse rapide par WhatsApp.","faq.eyebrow":"Questions fréquentes","faq.title":"Location de camionnettes à Alicante : questions courantes","faq.1.q":"Où louer une camionnette à Alicante ?","faq.1.a":"Chez ALC Furgonetas, dans la zone de Río Park (Mutxamel), à quelques minutes d'Alicante, San Juan et El Campello. Nous travaillons 7j/7 sur rendez-vous.","faq.2.q":"Peut-on louer une camionnette sans chauffeur ?","faq.2.a":"Oui. Vous pouvez réserver sans chauffeur depuis votre mobile avec l'application Amovens, ou nous écrire sur WhatsApp. Nous proposons aussi le transport privé avec chauffeur.","faq.3.q":"Puis-je transporter ma moto dans une camionnette de location ?","faq.3.a":"Oui. Nous avons des rampes à moto, des sangles et des diables pour charger et fixer votre moto ou scooter en sécurité. Demandez-nous sur WhatsApp pour confirmer votre modèle.","faq.4.q":"L'assurance est-elle incluse ?","faq.4.a":"Oui, l'assurance est incluse dans la location de nos camionnettes.","faq.5.q":"Quelles camionnettes avez-vous ?","faq.5.a":"Un Renault Trafic L1H1 et un Opel Movano L2H2, propres et entretenus. Voir la section véhicules pour les photos et détails.","faq.6.q":"Comment réserver et combien ça coûte ?","faq.6.a":"Écrivez-nous sur WhatsApp ou réservez sur Amovens. Les tarifs du Trafic sont sur le site ; pour le Movano, demandez-nous sur WhatsApp. Avec notre lien, 20 € de réduction sur votre première location sans chauffeur.","veh.eyebrow":"Nos véhicules","veh.title":"Renault Trafic L1H1",
    "veh.lead":"Camionnette professionnelle, propre et bien équipée. Idéale pour déménager, transporter des meubles, du matériel ou partir en escapade.",
    "veh.p1":"2 heures","veh.p2":"24 heures","veh.p3":"48 heures",
    "veh.t1":"Kilomètres inclus selon la durée","veh.t2":"Km supplémentaire : 0,16 €","veh.t3":"Assurance incluse","veh.t4":"Supplément pour sortir d'Espagne : 5 € / jour","tar.title":"Tarifs : location sans chauffeur · Renault Trafic L1H1","tar.note":"Prix sans la réduction de 20 € sur votre première location. Assurance incluse. Km supplémentaire : 0,16 €.","tar.h":"À l'heure","tar.d":"Au jour","tar.f":"Caution","tar.out":"Supplément pour sortir d'Espagne : 5 € / jour.","veh.inaction":"En action",
    "how.eyebrow":"Comment réserver","how.title":"Simple, rapide et depuis le mobile",
    "how.1.t":"Écrivez-nous ou réservez","how.1.p":"Sur WhatsApp ou directement dans l'appli Amovens.",
    "how.2.t":"Confirmez le rendez-vous","how.2.p":"Nous travaillons sur rendez-vous : nous fixons le jour et l'heure.",
    "how.3.t":"Récupérez et roulez","how.3.p":"Vous récupérez la camionnette dans la zone Río Park, assurance incluse.",
    "ct.eyebrow":"Nous contacter","ct.title":"Réponse rapide par WhatsApp et téléphone","ct.lead":"Dites-nous ce dont vous avez besoin, nous adaptons le service.","ct.phone":"Téléphone<br><b>+34 628 527 035</b>",
    "form.title":"Demandez votre devis","form.name":"Nom","form.service":"Service","form.date":"Date et durée","form.dateph":"ex. samedi, 24 h","form.msg":"Message (facultatif)","form.send":"Envoyer par WhatsApp",
    "wh.eyebrow":"Où sommes-nous ?","wh.title":"Zone Río Park, Mutxamel","wh.lead":"Nous sommes dans la zone de Río Park (Mutxamel), à quelques minutes d'Alicante, San Juan et El Campello. Retrait et retour dans la zone.",
    "wh.appt":"Uniquement sur rendez-vous","wh.apptp":"Nous n'avons pas de local ouvert au public. Écrivez-nous sur WhatsApp et nous fixons jour et heure, 7 jours sur 7.","wh.btn":"Prendre rendez-vous sur WhatsApp",
    "ftr.tag":"Location de camionnettes à Mutxamel, Alicante."
  }
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lang = "es";

/* guardar el español original */
const ES = {};
$$("[data-i18n]").forEach(el => { ES[el.dataset.i18n] ??= el.innerHTML; });
$$("[data-i18n-html]").forEach(el => { ES[el.dataset.i18nHtml] = el.innerHTML; });
ES["form.dateph"] = "p. ej. sábado, 24 h";

const TAR = {
  h: [[2,"h",27,80],[3,"h",33,105],[4,"h",39,130],[5,"h",41,140],[6,"h",44,150],[7,"h",49,160],[8,"h",52,175],[9,"h",56,190],[24,"h",60,200]],
  d: [[24,"h",60,200],[48,"h",105,350],[3,"d",140,470],[4,"d",172,570],[5,"d",205,670],[6,"d",233,760],[7,"d",259,840],[15,"d",495,1620],[3,"w",734,2420],[30,"d",975,3195]],
  f: [[1,"d",70],[2,"d",90],[3,"d",110],[4,"d",140],[5,"d",160],[6,"d",180],["wm","",200]]
};
const UL = {
  es: { dur: "Duración", price: "Precio", km: "Km incluidos", dep: "Fianza", h: "h", d: ["día","días"], w: "semanas", wm: "1 semana / 1 mes" },
  en: { dur: "Duration", price: "Price", km: "Km included", dep: "Deposit", h: "h", d: ["day","days"], w: "weeks", wm: "1 week / 1 month" },
  fr: { dur: "Durée", price: "Prix", km: "Km inclus", dep: "Caution", h: "h", d: ["jour","jours"], w: "semaines", wm: "1 semaine / 1 mois" }
};
function durLabel(n, u, L) {
  if (n === "wm") return L.wm;
  if (u === "h") return `${n} ${L.h}`;
  if (u === "d") return `${n} ${n === 1 ? L.d[0] : L.d[1]}`;
  return `${n} ${L.w}`;
}
function renderTables() {
  const L = UL[lang];
  const km = n => n.toLocaleString(lang === "en" ? "en-GB" : lang);
  ["h", "d"].forEach(k => {
    $("#tab-" + k).innerHTML = `<table class="tar"><thead><tr><th>${L.dur}</th><th>${L.price}</th><th>${L.km}</th></tr></thead><tbody>` +
      TAR[k].map(([n, u, p, d]) => `<tr${n === 24 && u === "h" ? ' class="hl"' : ""}><td>${durLabel(n, u, L)}</td><td><b>${p} €</b></td><td>${km(d)} km</td></tr>`).join("") + "</tbody></table>";
  });
  $("#tab-f").innerHTML = `<table class="tar"><thead><tr><th>${L.dur}</th><th>${L.dep}</th></tr></thead><tbody>` +
    TAR.f.map(([n, u, p]) => `<tr><td>${durLabel(n, u, L)}</td><td><b>${p} €</b></td></tr>`).join("") + "</tbody></table>";
}
$$(".tabs button").forEach(b => b.addEventListener("click", () => {
  $$(".tabs button").forEach(x => x.classList.toggle("on", x === b));
  ["h", "d", "f"].forEach(k => { $("#tab-" + k).hidden = k !== b.dataset.tab; });
}));


/* opiniones */
const TAGS = {
  es: { est:"Estacionamiento fácil", ins:"Instrucciones claras", amab:"Propietario amable", estado:"Coche en buen estado", limp:"Coche limpio", cal:"Buena relación calidad-precio", aten:"Propietario atento", anun:"Coincide con el anuncio", otro:"Otro" },
  en: { est:"Easy parking", ins:"Clear instructions", amab:"Friendly owner", estado:"Vehicle in good condition", limp:"Clean vehicle", cal:"Good value for money", aten:"Attentive owner", anun:"Matches the listing", otro:"Other" },
  fr: { est:"Stationnement facile", ins:"Instructions claires", amab:"Propriétaire aimable", estado:"Véhicule en bon état", limp:"Véhicule propre", cal:"Bon rapport qualité-prix", aten:"Propriétaire attentionné", anun:"Conforme à l'annonce", otro:"Autre" }
};
const MONTHS = {
  es: ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],
  en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  fr: ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"]
};
const RU = { es: { h: "horas", d: ["día","días"] }, en: { h: "hours", d: ["day","days"] }, fr: { h: "heures", d: ["jour","jours"] } };
const REVIEWS = [
  { n:"Alexandra P.", y:2026, m:11, q:4, u:"h", tags:["est","ins"] },
  { n:"Tere C.", y:2026, m:7, q:4, u:"d", text:"Los propietarios súper atentos, ayudaron en todo momento desde el principio, tuve problemas porque puse un email antiguo y en todo momento me ofrecieron su ayuda. Cuando recogí el vehículo tuvieron el detalle de dejar agua fresca para mí y al devolver el vehículo, el cual se encontraba en excelentes condiciones, no tenía cómo llegar a casa y me llevaron hasta la puerta de mi domicilio. Súper serviciales y atención exquisita, dispuestos a ayudar en todo momento. Sin duda volveré a repetir con ellos, mil gracias" },
  { n:"Manuel G.", y:2026, m:7, q:1, u:"d", tags:["cal"], text:"Todo perfecto" },
  { n:"Stéphane R.", y:2026, m:7, q:5, u:"h", tags:["cal"], text:"Perfecto" },
  { n:"Daniela Estefanía B.", y:2026, m:5, q:3, u:"h", tags:["amab","ins","cal","anun"], text:"Perfecto como siempre." },
  { n:"Juanjo F.", y:2026, m:5, q:6, u:"h", tags:["aten","ins","amab","cal"], text:"Una misión cumplida mas. Y como todas las anteriores, un lujazo. Repetería como dice Buzzlightyear, hasta el infinito y mas allá. De 10. Gracias, Enzo" },
  { n:"Juanjo F.", y:2026, m:5, q:2, u:"d", tags:["cal","ins"], text:"100% recomendable. Atento, comunicativo, buen vehículo y precio ajustado. Repetiría sin dudarlo.. ay, no que ya he repetido 2 veces" },
  { n:"Petar V.", y:2026, m:5, q:2, u:"d", tags:["otro"], text:"Muy buena experiencia la verdad, la alquilamos con un amigo para llevar 2 motos (yamaha R6R y yamaha R1) y entraron perfectamente además de bidones de gasolina, Caballetes, monos, botas, un compresor grande, la rampa...etcetc la furgoneta llevándola a 114 km/h por autopista gasta 6.5L a los 100km, tiene radio con Bluetooth, fusiona todo bien muy muy bien 5 estrellas bien merecidas, Enzo muy atento además me dió cuerdas demás para tensar…" },
  { n:"Romans V.", y:2026, m:5, q:1, u:"d", tags:["limp"] },
  { n:"Aurelio C.", y:2026, m:5, q:11, u:"h", tags:["cal"] },
  { n:"Lowis Emmanuel D.", y:2026, m:5, q:3, u:"h", tags:["est","ins","amab","estado","limp","cal","aten","anun"], text:"Todo muy bien" },
  { n:"Diego C.", y:2026, m:4, q:1, u:"d", tags:["aten","ins","amab","cal"] },
  { n:"Lorena G.", y:2026, m:4, q:1, u:"d", tags:["cal","amab","anun","ins","aten","limp","estado"], text:"Experiencia muy buena de principio a fin. El trato fue excelente, siempre disponibles y facilitando todo para que fuera cómodo. La furgoneta estaba en muy buen estado, limpia y respondió perfectamente todo el tiempo. Da gusto encontrar gente así, sin duda repetiría." },
  { n:"Lorena G.", y:2026, m:4, q:10, u:"h", tags:["cal","limp","aten","anun","ins","estado","amab"], text:"Experiencia muy positiva. El trato fue cercano y profesional desde el primer momento, con mucha disponibilidad y facilidad para adaptarse a lo que necesitábamos. La furgoneta estaba en perfectas condiciones, limpia y funcionando genial durante todo el alquiler. Todo el proceso fue sencillo y sin complicaciones. Sin duda, repetiríamos y lo recomendamos totalmente." },
  { n:"Jorge G.", y:2026, m:3, q:4, u:"h", tags:["amab","aten","cal"], text:"Todo genial, volvería a repetir sin dudarlo" },
  { n:"Pablo S.", y:2026, m:3, q:3, u:"h", tags:["limp","anun","amab","estado","cal","est","otro","aten","ins"] },
  { n:"Alejandro L.", y:2026, m:3, q:6, u:"h", tags:["amab"] },
  { n:"Rubén P.", y:2026, m:2, q:3, u:"h", tags:["cal","amab","aten","estado","limp","anun","ins"], text:"Como siempre creo es la 3 o 4 vez con él! Oferta sería que compite con lo que un rent a car puede ofrecer además del modelo Renault traffic para mí el mejor h1 con diferencia" },
  { n:"Carlos Andres G.", y:2026, m:2, q:2, u:"d", tags:["ins","anun","estado","aten","limp","cal","est","amab","otro"], text:"ENZO Y SU ESPOSA SON MARAVILLOSOS FURGO COML NUEVA VOLVERÍA A REPETIR 10/10" },
  { n:"Enrique M.", y:2026, m:2, q:1, u:"d", tags:["ins"], text:"El propietario muy amable, lo facilita todo cuando tienes una duda y responde rápido, todo correcto." },
  { n:"Johan Alexis B.", y:2026, m:1, q:1, u:"d", tags:["estado"], text:"Coche limpio muy buena actitud del chico y muy sincero. Volveré a utilizar sus servicios" },
  { n:"Joaquin G.", y:2026, m:1, q:11, u:"h", tags:["limp","est","estado","aten","amab","ins","cal","anun"], text:"Totalmente recomendado!!" },
  { n:"Alvaro L.", y:2025, m:12, q:1, u:"d", tags:["amab"] },
  { n:"Aridani N.", y:2025, m:12, q:2, u:"d", tags:["cal"], text:"Propietarios muy recomendables y amables, pendiente a nuestras dudas en todo momento y muy serviciales. Recomendable 100%" },
  { n:"Brian Óscar M.", y:2025, m:12, q:1, u:"d", tags:["estado","anun","est","ins","aten","amab","cal"] },
  { n:"Igor U.", y:2025, m:11, q:3, u:"d", tags:["cal"], text:"Todo perfecto, lo recomiendo. Gracias!" },
  { n:"Achraf D.", y:2025, m:10, q:2, u:"d", tags:["amab"], text:"Recomiendo" },
  { n:"Fernando T.", y:2025, m:10, q:6, u:"h", tags:["aten","estado","ins","anun","cal","limp","amab","est"], text:"Enzo es muy bueno y amable. Te explica todo muy bien. Seguro volveré a alquilar su furgoneta" },
  { n:"Rubén P.", y:2025, m:10, q:1, u:"d", tags:["anun","limp","estado","amab","cal"] }
];
function renderReviews() {
  const R = RU[lang];
  $("#reviews").innerHTML = REVIEWS.map(r => {
    const dur = r.u === "h" ? `${r.q} ${R.h}` : `${r.q} ${r.q === 1 ? R.d[0] : R.d[1]}`;
    const when = lang === "en" ? `${MONTHS.en[r.m - 1]} ${r.y}` : lang === "fr" ? `${MONTHS.fr[r.m - 1]} ${r.y}` : `${MONTHS.es[r.m - 1]} de ${r.y}`;
    const tags = (r.tags || []).map(k => `<span>${TAGS[lang][k]}</span>`).join("");
    return `<article class="rev"><header><div class="av">${r.n[0]}</div><div><b>${r.n}</b><small>${dur} · ${when}</small></div></header><div class="stars" aria-label="${r.s||5}/5">${"★".repeat(r.s||5)}${"☆".repeat(5-(r.s||5))}</div>${tags ? `<div class="rtags">${tags}</div>` : ""}${r.text ? `<p>${r.text}</p>` : ""}</article>`;
  }).join("");
}
function t(key) { return lang === "es" ? ES[key] : (T[lang][key] ?? ES[key]); }
function wa(text) { return `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(text)}`; }

function render() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$("[data-wa]").forEach(a => { a.href = wa(CONFIG.msg[lang].def); });
  $$("[data-wa-msg]").forEach(a => { a.href = wa(CONFIG.msg[lang][a.dataset.waMsg]); });
  $$("[data-amovens]").forEach(a => { a.href = CONFIG.amovens; });
  $$("[data-trafic]").forEach(a => { a.href = CONFIG.trafic[+a.dataset.trafic]; });
  $$("[data-movano]").forEach(a => { a.href = CONFIG.movano || "#"; a.hidden = !CONFIG.movano; });
  $$(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  renderTables();
  renderReviews();
  localStorage.setItem("alc-lang", lang);
}

$$(".lang button").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; render(); }));

/* idioma inicial: guardado, o del navegador (si es en/fr), si no español */
const saved = localStorage.getItem("alc-lang");
const nav = (navigator.language || "es").slice(0, 2);
lang = saved || (["en", "fr"].includes(nav) ? nav : "es");

/* menú móvil */
$("#burger").addEventListener("click", () => $("#nav").classList.toggle("open"));
$$("#nav a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("open")));

/* galería vehículo */
$$("#thumbs button").forEach(b => b.addEventListener("click", () => {
  $("#galImg").src = $("img", b).src;
  $$("#thumbs button").forEach(x => x.classList.toggle("on", x === b));
}));
const lb = $("#lb");
let lbList = [], lbIdx = 0;
const showLb = i => { lbIdx = (i + lbList.length) % lbList.length; $("#lbImg").src = lbList[lbIdx]; lb.classList.add("on"); };
const openLb = (src, list) => { lbList = list || [src]; showLb(lbList.indexOf(src)); };
$("#galMain").addEventListener("click", () => openLb($("#galImg").src));
const gl = $$("#gallery img");
$$("#gallery button").forEach(b => b.addEventListener("click", () => openLb($("img", b).src, gl.map(i => i.src))));
$("#lbPrev").addEventListener("click", e => { e.stopPropagation(); showLb(lbIdx - 1); });
$("#lbNext").addEventListener("click", e => { e.stopPropagation(); showLb(lbIdx + 1); });
lb.addEventListener("click", () => lb.classList.remove("on"));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") lb.classList.remove("on");
  if (lb.classList.contains("on") && lbList.length > 1) { if (e.key === "ArrowLeft") showLb(lbIdx - 1); if (e.key === "ArrowRight") showLb(lbIdx + 1); }
});

const movList = () => $$("#movThumbs img").map(i => i.src);
$$("#movThumbs button").forEach(b => b.addEventListener("click", () => {
  $("#movMainImg").src = $("img", b).src;
  $$("#movThumbs button").forEach(x => x.classList.toggle("on", x === b));
}));
$("#movImg").addEventListener("click", () => openLb($("#movMainImg").src, movList()));

/* formulario -> WhatsApp */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, L = CONFIG.msg[lang].form;
  const svc = f.service.options[f.service.selectedIndex].textContent;
  let m = `${L[0]} ${f.name.value}.\n${L[1]}: ${svc}`;
  if (f.date.value) m += `\n${L[2]}: ${f.date.value}`;
  if (f.msg.value) m += `\n${L[3]}: ${f.msg.value}`;
  window.open(wa(m), "_blank", "noopener");
});

/* redes sociales */
const icons = { instagram: "i-ig", facebook: "i-fb", tiktok: "i-tt" };
$("#social").innerHTML = Object.entries(CONFIG.social).filter(([, u]) => u)
  .map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${k}"><svg class="ic"><use href="#${icons[k]}"/></svg></a>`).join("");

render();

/* mapa: zona Río Park, vista amplia de Alicante */
if (window.L) {
  const Z = [38.4480, -0.4804];
  const map = L.map("map", { scrollWheelZoom: false }).setView([38.375, -0.47], 11);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18, attribution: "&copy; OpenStreetMap"
  }).addTo(map);
  L.circle(Z, { radius: 2200, color: "#ffc400", weight: 3, fillColor: "#ffc400", fillOpacity: .35 }).addTo(map);
  const pin = L.divIcon({ className: "pin", html: "<span>ALC</span>", iconSize: [46, 46], iconAnchor: [23, 23] });
  L.marker(Z, { icon: pin }).addTo(map).bindTooltip("Zona Río Park · Mutxamel", { permanent: true, direction: "right", offset: [26, 0], className: "ptip" });
}

$$(".vl-btn").forEach(b => b.addEventListener("click", () => {
  const p = document.getElementById(b.dataset.vp), open = !p.classList.contains("open");
  p.classList.toggle("open", open); b.setAttribute("aria-expanded", open);
}));
