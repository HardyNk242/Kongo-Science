import { Article } from '../../types';

// Étude Kongo Science, décembre 2026. Calculs : rapports_pdf/sources_monnaie/simulation_portemonnaie.py.
const D = '/rapports/carte-paiement-congo';

const fig = (f: string, alt: string, legende: string) =>
  `<figure style="margin:2.5rem 0"><img src="${D}/${f}" alt="${alt}" loading="lazy" style="width:100%;height:auto;border:1px solid #e2e8f0"/><figcaption style="font-family:sans-serif;font-size:.8rem;line-height:1.5;color:#64748b;margin-top:.5rem">${legende}</figcaption></figure>`;

const table = (tetes: string[], lignes: string[][]) =>
  `<div style="overflow-x:auto;margin:2rem 0"><table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.85rem;line-height:1.45"><thead><tr>${tetes
    .map((t) => `<th style="text-align:left;padding:.55rem .6rem;border-bottom:2px solid #0f172a">${t}</th>`)
    .join('')}</tr></thead><tbody>${lignes
    .map((l) => `<tr>${l.map((c) => `<td style="padding:.5rem .6rem;border-bottom:1px solid #e2e8f0;vertical-align:top">${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`;

const liste = (items: string[]) =>
  `<ul style="list-style:disc;padding-left:1.4rem;margin:0 0 2rem">${items.map((i) => `<li style="margin-bottom:.6rem">${i}</li>`).join('')}</ul>`;

const note = (t: string) => `<p style="font-family:sans-serif;font-size:.85rem;line-height:1.6;color:#475569">${t}</p>`;

export const RAPPORT_CARTE_CONGO: Article = {
  id: 'carte-paiement-etat-congolais-2026',
  title: "Une carte de paiement de l'État congolais, sans frais : que gagnerait l'État ?",
  excerpt:
    "Ni carte Visa, ni compte en banque, ni téléphone : une carte prépayée congolaise, en francs CFA, rechargée en espèces chez le boutiquier. Nous avons simulé sur 10 ans ce que l'État gagnerait à la créer, sur le modèle de la carte T-money de Séoul.",
  category: 'Économie',
  author: 'Hardy Nkodia',
  date: 'Déc. 2026',
  imageUrl: `${D}/central.jpg`,
  imageCredit: 'Kongo Science, simulation (hypothèses)',
  content: `
<p><strong>En bref.</strong> Le Congo pourrait créer <strong>sa propre carte de paiement prépayée</strong>. Le citoyen la recharge en espèces chez un commerçant, puis paie en la posant sur le lecteur du commerçant. Pas de Visa ni de Mastercard, pas de compte en banque, pas de téléphone, et pas de frais pour l'usager. Ce que l'État y gagne, c'est la <strong>traçabilité</strong> : chaque vente est enregistrée, et chaque salaire public arrive sur la carte d'une personne identifiée. Dans notre scénario central (un quart des achats des ménages payés avec la carte en 2036), le gain net de l'État atteint <strong>21 milliards de FCFA en 2031 et 40 milliards en 2036</strong>, soit <strong>+209 milliards</strong> cumulés sur 10 ans. Les usagers économisent en plus 10 à 17 milliards par an de frais. Si tout le monde l'adopte (60 % des achats), le gain dépasse <strong>100 milliards par an</strong>.</p>

<p><strong>Ceci est une étude préparatoire, non évaluée par les pairs.</strong> Les chiffres de départ sont publics (BEAC, loi de finances, Banque mondiale), mais plusieurs paramètres sont des hypothèses, à remplacer par les données officielles. <a href="${D}/KongoScience_Carte_paiement_Etat_congolais.pdf" target="_blank" rel="noopener">Télécharger le rapport en PDF (4 pages)</a>.</p>

<h3>1. Ce n'est pas une nouvelle monnaie</h3>
<p>Sur la carte, il y a des <strong>francs CFA</strong>. Dans la CEMAC, seule la BEAC émet la monnaie : un État seul ne peut pas créer la sienne. L'État crée ici un <strong>moyen de paiement</strong>, comme une carte de transport rechargeable. Aujourd'hui, l'argent électronique des Congolais passe surtout par le téléphone : en 2024, le Congo comptait <strong>9,5 millions de comptes</strong> d'argent mobile, pour <strong>3 516 milliards de FCFA</strong> de transactions. Presque autant (3 502 milliards) a été retiré en espèces aux guichets (BEAC, rapport 2024 sur les services de paiement).</p>

<h3>2. Comment ça marche</h3>
${table(['Étape', 'Ce qui se passe'], [
  ['Obtenir la carte', "Gratuite, remise avec la carte d'identité ou le NIU, ou à l'agent de l'État avec son salaire."],
  ['Recharger', "En espèces chez tout commerçant agréé (boutique, pharmacie, station), qui touche une petite commission payée par l'État. Les salaires publics arrivent directement sur la carte."],
  ['Payer', "L'acheteur pose sa carte sur le lecteur du commerçant, sans contact, comme une carte de transport. Aucun frais pour l'acheteur ni pour le petit commerçant."],
  ["Envoyer de l'argent", 'De carte à carte, chez un commerçant ou à une borne, gratuitement.'],
  ['Retirer', 'Le commerçant rend des espèces contre le solde de la carte.'],
  ["Ce que voit l'État", "Le chiffre d'affaires de chaque commerçant (pour l'impôt) et les salaires versés. L'historique d'un acheteur n'est ouvert que sur décision d'un juge."],
])}

<h3>3. Le modèle existe : la carte T-money de Séoul</h3>
<p>En Corée du Sud, la carte T-money a été lancée à Séoul en 2004 pour les transports (Korea Times, 2010). On la recharge en espèces dans les supérettes et elle sert aussi à payer des achats. C'est exactement le principe proposé ici : un support simple, sans compte en banque, que tout le monde peut recharger au coin de la rue.</p>

<h3>4. Le cadre légal</h3>
<p>Dans la CEMAC, émettre de la monnaie électronique est un service de paiement réservé aux établissements agréés par la COBAC (règlement n° 04/18/CEMAC/UMAC/COBAC du 21 décembre 2018). L'État doit donc créer un <strong>établissement de paiement public agréé</strong>, ou confier la carte à un établissement agréé. La carte doit rester <strong>interopérable</strong> (GIMAC) : celui qui a un compte d'argent mobile doit pouvoir payer un commerçant équipé du lecteur public, et inversement. Interdire l'argent mobile ferait fuir les 9,5 millions de comptes existants.</p>

<h3>5. Les hypothèses</h3>
${liste([
  'Consommation des ménages en 2023 : 6,76 milliards de dollars (Banque mondiale, via Macrotrends), soit environ 4 100 milliards de FCFA à 606 FCFA par dollar, en hausse de 4 % par an.',
  "Part des achats payés avec la carte en fin de période : 10 % (prudent), 25 % (central), 60 % (si tous l'adoptent), selon une courbe en S.",
  "Impôt : sur le chiffre d'affaires rendu visible, 50 à 60 % vient de commerçants non déclarés, dont l'État tire 3 à 4,7 % (TVA, impôt sur le bénéfice ou forfait).",
  'Salaires indus évités : 0,5 à 3 % des 435 milliards de dépenses de personnel (loi de finances 2026). Un audit a déjà trouvé 13 578 agents fictifs (presse).',
  'Solde moyen des cartes : 1,4 % du flux annuel (rapport encours/flux de la CEMAC en 2024, BEAC), placé à 3 %.',
  'Coûts : carte de 2 000 à 3 000 FCFA, renouvelée tous les 4 ans ; commission de recharge de 0,4 à 0,6 % sur 60 % du flux ; lecteur à 150 000 FCFA plus 60 000 FCFA par an ; plateforme et sécurité : 10 à 12 milliards la première année, puis 3 à 4 milliards par an.',
  "Frais évités par les usagers : 0,5 à 1 % sur le flux qui quitte l'argent mobile.",
])}

<h3>6. Résultats</h3>
${table(['Milliards de FCFA', 'Prudent', 'Central', 'Si tous l\'adoptent'], [
  ['Part des achats par la carte, 2031 / 2036', '7 / 10 %', '18 / 25 %', '44 / 60 %'],
  ['Porteurs de carte en 2036', '2,0 millions', '4,8 millions', '9,5 millions'],
  ['Paiements par la carte en 2036', '680', '1 701', '4 083'],
  ['Impôts sur le commerce rendu visible (2036)', '10,2', '48,0', '115,1'],
  ['Salaires indus évités (2036)', '2,2', '6,5', '13,0'],
  ['Placement du solde des cartes (2036)', '0,3', '0,7', '1,7'],
  ['Coûts : cartes, recharge, lecteurs, plateforme (2036)', '−8,2', '−14,8', '−27,5'],
  ['<strong>Gain net de l\'État en 2036</strong>', '<strong>4,5</strong>', '<strong>40,4</strong>', '<strong>102,3</strong>'],
  ['Frais économisés par les usagers (2036)', '3,4', '17,0', '40,8'],
  ['Coût de la première année', '13,7', '14,1', '19,5'],
  ['<strong>Gain net cumulé 2027-2036</strong>', '<strong>+1</strong>', '<strong>+209</strong>', '<strong>+552</strong>'],
  ['Valeur actuelle à 8 %', '−6', '+116', '+313'],
])}
${fig('trajectoires.jpg', "Gain net de l'État par an et cumulé, trois scénarios", "Gain net de l'État par an (à gauche) et cumulé (à droite), en milliards de FCFA. Simulation Kongo Science, hypothèses.")}
${fig('central.jpg', "Recettes et coûts de l'État, scénario central", "Scénario central : ce que l'État gagne (en haut) et ce qu'il paie (en bas), en milliards de FCFA.")}

<h3>7. Ce que dit la simulation</h3>
${liste([
  "<strong>Le gain vient de la traçabilité, pas des frais.</strong> Les frais supprimés restent dans la poche des usagers, et le placement du solde rapporte peu (moins de 2 milliards). Ce qui rapporte, c'est le commerce qui devient visible pour l'impôt, et la fin des salaires fictifs.",
  "<strong>Tout dépend de l'adoption.</strong> Avec les paramètres centraux : 5 % des achats donnent +13 milliards de valeur actuelle, 15 % donnent +65, 25 % donnent +116 et 60 % donnent +303.",
  "<strong>Le plus gros coût, c'est le réseau de recharge.</strong> Sans téléphone, il faut des points où déposer et retirer des espèces. Les commerçants équipés jouent ce rôle, comme les supérettes en Corée.",
  "<strong>Pourquoi les gens l'adopteraient :</strong> zéro frais, des salaires publics versés dessus, le paiement des impôts et des services publics (plateforme FOUTA) avec la carte, et peut-être une petite réduction d'impôt pour les commerçants qui l'acceptent.",
])}

<h3>8. Les risques</h3>
${liste([
  '<strong>Carte perdue</strong> : le solde doit pouvoir être bloqué et récupéré (carte au nom du porteur, plafond pour les cartes anonymes).',
  '<strong>Panne ou piratage</strong> : il y a un seul système pour tout le pays. Il faut des lecteurs qui fonctionnent sans connexion, et une sécurité de niveau bancaire.',
  "<strong>Fuite vers le liquide</strong> si les commerçants voient la carte comme un piège fiscal : il faut commencer par un impôt simple et bas pour les petits commerçants.",
  "<strong>Vie privée</strong> : la loi n° 29-2019 protège les données personnelles. L'État doit voir le chiffre d'affaires des commerçants, pas la vie des acheteurs. Et le billet de banque reste légal.",
])}

<h3>9. Feuille de route proposée</h3>
<ol style="list-style:decimal;padding-left:1.6rem;margin:0 0 2rem">
<li style="margin-bottom:.6rem"><strong>2027 :</strong> créer ou faire agréer l'établissement de paiement public ; pilote avec les agents de l'État de Brazzaville et de Pointe-Noire et 2 000 commerçants.</li>
<li style="margin-bottom:.6rem"><strong>2028 :</strong> accepter la carte pour payer les impôts et les services publics via FOUTA ; extension à toutes les villes.</li>
<li style="margin-bottom:.6rem"><strong>2029-2031 :</strong> tous les salaires publics sur la carte ; lecteurs obligatoires chez les commerçants au-dessus d'un seuil de chiffre d'affaires.</li>
<li style="margin-bottom:.6rem"><strong>Chaque année :</strong> publier le nombre de porteurs, les paiements, les impôts récupérés et les coûts.</li>
</ol>
${note("Les valeurs marquées comme hypothèses doivent être remplacées par les chiffres officiels (DGI, ministère des Finances, BEAC). La consommation des ménages vient d'un relais de la Banque mondiale (Macrotrends) : elle est à vérifier dans la base officielle.")}

<h3>Sources</h3>
${liste([
  'BEAC (2026), <em>Rapport 2024 sur les services de paiement dans la CEMAC</em> : comptes, flux et encours de monnaie électronique.',
  'Règlement n° 04/18/CEMAC/UMAC/COBAC du 21 décembre 2018 relatif aux services de paiement dans la CEMAC.',
  'Korea Times, « T-money enhances passenger convenience », 5 mai 2010.',
  'République du Congo : arrêté n° 1009 du 22 mai 2026 (plateforme FOUTA) ; loi n° 29-2019 portant protection des données à caractère personnel ; loi de finances 2026 (Prisme242) ; Ecomatin (agents fictifs).',
  'Banque mondiale, consommation finale des ménages (via Macrotrends).',
  'Simulation : Kongo Science (H. Nkodia), décembre 2026.',
])}
`,
};
