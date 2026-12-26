/* ============================================================
   CATALOGUE DRIPT — prix, stock, livraison.
   Ce fichier est lu par le site ET par le paiement Stripe,
   donc les prix affichés et les prix payés sont toujours les mêmes.
   Prix en centimes : 3500 = 35,00 €.
   compareAt = prix barré. Loi française : ce doit être le prix le plus bas
   que tu as pratiqué dans les 30 jours avant la promo. Si tu n'as jamais vendu
   à ce prix, laisse null (aucun prix barré affiché).
   stock = stock de DÉPART. Les ventes sont déduites automatiquement via Stripe.
   ============================================================ */
(function (root) {
  const CATALOG = {
    currency: "eur",
    /* Livraison : point relais (5 €, offert dès 2 pièces) ou domicile (7 €).
       Le point relais s'active tout seul dès que Sendcloud est connecté. */
    shipping: { amount: 499, freeFrom: null,   // 4,99 € par commande, quel que soit le nombre de pièces
                label: "Point relais", relayCarrier: "mondial_relay",
                home: null,
                homeAtCheckout: { amount: 1000, label: "Livraison à domicile" } },   // proposée sur la page de paiement Stripe   // une seule livraison : point relais / locker (choisi par nous via Packlink)
    dropDate: "2026-11-21T18:00:00+01:00",                   // ouverture : samedi 21 novembre, 18 h
    dropEnd:  null,                                          // pas de date de fin (boutique ouverte)
    contact:  "contact@tondomaine.fr",                       // e-mail affiché dans les pages légales

    products: [
      {
        id: "hoodie", name: "Hoodie épais", price: 2599, compareAt: 3500,
        images: ["img/hoodie-front.jpg", "img/hoodie-back.jpg", "img/room-girl.jpg"],
        description: "Molleton épais, capuche doublée grise, coutures ondulées et étiquette rouge au dos. Coupe ample.",
        weight: 0.9,   // kg, pour les étiquettes
        stock: { noir: { XS: 24, S: 37, M: 22, L: 5, XL: 5 } }   // hors site : 3 vendus en espèces (XS, S, M) + 2 offerts à Noël (M, L)
      },
      {
        id: "zip", name: "Zip à capuche", price: 2500, compareAt: null,
        images: ["img/zip-duo.jpg", "img/jog-duo.jpg"],
        description: "Zip à capuche en molleton plus léger, logo brodé sur la poitrine. Coupe ample.",
        weight: 0.6,
        stock: { gris: { XS: 2, S: 4, M: 4, L: 0, XL: 3 }, noir: { XS: 0, S: 6, M: 0, L: 1, XL: 1 } }   // 1 zip noir S offert à Noël
      },
      {
        id: "jogging", name: "Jogging", price: 2500, compareAt: null,
        images: ["img/jog-duo.jpg", "img/zip-duo.jpg"],
        description: "Jogging large, poche arrière brodée, coutures courbes.",
        weight: 0.6,
        stock: { gris: { XS: 1, S: 0, M: 1, L: 0, XL: 1 } }
      }
    ],

    /* Cyber Monday automatique : le lundi 30/11, les hoodies XS et S passent à 29 €.
       Mets null pour désactiver. */
    cyberMonday: null,   // désactivé : tous les hoodies épais à 35 €

    /* Guide des tailles en cm (mets tes vraies mesures, ou laisse null pour le masquer). */
    sizeChart: null, // ex. { XS: [56, 66], S: [59, 68], M: [62, 70], L: [65, 72], XL: [68, 74] }  -> [largeur poitrine, longueur]

    /* Ensembles : chaque pièce garde sa propre taille. */
    bundles: [
      { id: "pack-hoodie-zip", name: "Hoodie épais + zip", price: 4899, compareAt: null,
        image: "img/hoodie-front.jpg", parts: ["hoodie", "zip"],
        description: "Le hoodie épais et le zip à capuche, chacun dans ta taille." },
      { id: "pack-hoodie-jogging", name: "Hoodie épais + jogging", price: 4899, compareAt: null,
        image: "img/jog-duo.jpg", parts: ["hoodie", "jogging"],
        description: "L'ensemble complet. Joggings en très petite quantité." }
    ]
  };
  /* Prix réel d'une pièce selon la taille et la date (utilisé par le site ET par le paiement). */
  CATALOG.priceFor = function (p, size, now) {
    const cm = CATALOG.cyberMonday;
    if (cm && p.id === cm.product && (!size || cm.sizes.includes(size)) && (now || Date.now()) >= new Date(cm.from).getTime()) return cm.price;
    return p.price;
  };
  CATALOG.cyberMondayOn = function (now) { return !!CATALOG.cyberMonday && (now || Date.now()) >= new Date(CATALOG.cyberMonday.from).getTime(); };
  if (typeof module !== "undefined" && module.exports) module.exports = CATALOG;
  else root.CATALOG = CATALOG;
})(this);
