import { Article } from '../../types';

// Étude Kongo Science, décembre 2026. Calculs : kongo_studio/videos/rn1_aires (_trace, _couloir, _bus, _economie, _figures).
// Convention de concession : Journal officiel, édition spéciale n° 1-2019 (décrets 2019-37 et 2019-39).
const D = '/rapports/rn1-aires';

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

export const RAPPORT_RN1_AIRES: Article = {
  id: 'rn1-aires-de-repos-2026',
  title: 'RN1 : des « arrêts pipi » aux aires de repos qui font vivre les villages',
  excerpt:
    "Entre Brazzaville et Pointe-Noire, les voyageurs s'arrêtent en rase campagne. Nous avons lu la convention de concession, estimé le nombre de bus, placé 13 aires de repos sur les 547 km de la RN1 et chiffré leurs recettes, leurs coûts et les emplois créés.",
  category: 'Géosciences',
  author: 'Hardy Nkodia',
  date: 'Déc. 2026',
  imageUrl: `${D}/carte_aires.jpg`,
  imageCredit: 'Kongo Science. Tracé © contributeurs OpenStreetMap ; réseau mobile Ookla Open Data',
  content: `
<p><strong>En bref.</strong> La RN1 relie Brazzaville à Pointe-Noire en 7 à 10 heures, mais elle n'a pas d'aires de repos aménagées. Les autocars s'arrêtent trois ou quatre fois en rase campagne, et les femmes doivent se cacher dans les buissons. La convention de concession signée avec La Congolaise des Routes (LCR) prévoit pourtant des aires de services. D'après nos estimations, une vingtaine d'autocars partent chaque jour dans chaque sens, soit environ 580 000 voyageurs par an. Nous proposons un réseau de <strong>13 aires</strong> : 6 grandes aires et 7 haltes sanitaires, gérées avec les villages et payées par Mobile Money. Avec les seuls voyageurs des bus, elles feraient <strong>0,5 à 2,7 milliards de FCFA</strong> de chiffre d'affaires par an. Elles créeraient environ <strong>600 emplois directs</strong>, pour un investissement de 2 à 4 milliards. Ces recettes ne suffisent pas pour que l'État rachète la concession. Elles peuvent en revanche faire de chaque aire une entreprise à 100 % congolaise.</p>

<p><strong>Ceci est une étude pilote, non évaluée par les pairs.</strong> Le nombre de bus est estimé, il n'a pas été compté. Les coûts sont des ordres de grandeur. Le volet juridique demande l'avis d'un juriste.</p>

<h3>1. Une route, c'est un écosystème</h3>
<p>Une route n'est pas seulement du bitume. Les marchés au bord de la route, les vendeuses qui tendent leurs produits aux fenêtres des bus et les villages-étapes existent déjà sur la RN1 : la route fait déjà vivre des gens. Il ne s'agit donc pas de créer cette économie, mais de l'organiser. Il faut la rendre sûre, propre et traçable, et faire en sorte qu'elle profite d'abord aux villages traversés.</p>

<h3>2. Ce que vivent les voyageurs</h3>
<p>En 2022, Les Échos du Congo-Brazzaville décrivaient des « arrêts pipi » en rase campagne, annoncés trois ou quatre fois par trajet, pour cinq minutes : les hommes devant le bus, les femmes dans les buissons. Des passagers traversent la route pendant que les autres véhicules passent sans ralentir. En 2020, le chercheur Jean Claude Boukou (Congo-Liberty) notait que la RN1 avait été construite sans aires de service ni de repos. Certains bus récents ont des toilettes à bord, mais les voyageurs se plaignent de l'odeur pendant tout le trajet (Konong TV, novembre 2026).</p>

<h3>3. Que dit le contrat ?</h3>
<p>La convention de délégation de service public a été signée le 8 janvier 2019 et approuvée par le décret n° 2019-37 du 8 février 2019. Elle est publiée au <em>Journal officiel</em> (édition spéciale n° 1-2019). Nous l'avons lue en entier.</p>
${table(['Point', 'Ce que dit la convention'], [
  ['Durée', '30 ans (art. 60.3). La société LCR est créée pour 32 ans.'],
  ['Propriété', "L'État est propriétaire de la route ; LCR l'exploite (art. 3). Actionnaires : CSCEC 70 %, Egis 15 %, État 15 %."],
  ['Tracé de la RN1', "De l'échangeur de Kintélé à celui de Mongo-Kamba, par Yié, Mindouli, Dolisie et Malélé (décret 2019-39, art. 2)."],
  ['Aires de services', "LCR exploite les aires existantes et peut en créer de nouvelles, de sa propre initiative ou à la demande de l'État. Une nouvelle aire demandée par l'État ouvre droit à compensation (art. 53.1.1) et passe par une mise en concurrence (art. 22)."],
  ['Carburant', 'Au moins un point de dépannage en carburant tous les 100 km en moyenne, ouvert 24 h/24 (art. 22).'],
  ['Exclusivité', "Aucun droit d'occupation des terrains d'assiette de la route ne peut être donné à un tiers sans l'accord écrit de LCR (art. 2.5)."],
  ['Emprise', 'La route plus une zone de retrait de 5 m en milieu rural (art. 5.1).'],
  ['Aires de repos', "Le plan environnemental (annexe 13) prévoit des « aires de repos pour les transporteurs » avant et après les fortes pentes, des aires de stationnement pour poids lourds dans les villages, et des latrines aux péages."],
  ["Part de l'État", "Une redevance de 0 à 8 % du chiffre d'affaires, selon que les recettes atteignent ou dépassent le plan d'affaires, plus 50 % des profits au-delà de 150 % (art. 42). LCR et ses sous-traitants sont exonérés de TVA sur leurs achats (art. 50)."],
  ['Péages', "10 barrières sur la RN1 : Lifoula, Yié Est, Ngamanzambala, Mindouli Nord, Kieni, Louadi, Moulende, Mounkondo, Malélé Nord, Mengo (annexe 9). Tarif autocar (classe 3) : 13 000 FCFA par barrière dans le décret 2019-39, revu à la baisse ensuite selon la presse."],
  ['Kinkala – Mindouli', "Ce tronçon (« section 2 » de la RN1 bis) ne devait être confié à LCR qu'après la fin de ses travaux et la signature d'un avenant (art. 9.3). La convention ne dit rien de son entretien en attendant."],
])}
<p><strong>Conclusion juridique provisoire.</strong> Le contrat n'interdit pas les aires de repos, il les prévoit. Mais ce qui touche à l'emprise de la route passe par LCR. Pour qu'une aire appartienne entièrement aux villages ou à l'État, il faut l'installer hors de l'emprise, sur un terrain communal, avec un accès à négocier avec LCR (art. 2.5 et 8). Sinon, l'État doit la demander à LCR et en payer les conséquences financières (art. 22). Un juriste doit confirmer cette lecture.</p>

<h3>4. Combien de bus ?</h3>
<p>Il n'existe aucun comptage public. Nous avons recensé les compagnies citées en ligne :</p>
${liste([
  "Océan du Nord : tous les jours, 9 000 FCFA d'après son site, autocars Yutong, King Long et Mercedes ;",
  'Trans Bony Voyage, Memou Trans Voyage et Saint Denis Voyages : listés sur la plateforme de réservation Touritouri ;',
  'Nzoko Transport : site de réservation ; ses autocars apparaissent dans une vidéo publiée par BrazzaNews ;',
  'Trans Congo : décrit dans des guides de 2026, avec 2 à 4 départs par jour, surtout entre 5 h et 8 h ;',
  'Alima : listé, mais sans information vérifiable.',
])}
<p>Aucune compagnie ne publie la taille de sa flotte. Océan du Nord aurait acheté 20 nouveaux autocars Yutong pour cette ligne (publications TikTok, non vérifiées). Trans Bony se présente comme la deuxième compagnie interurbaine du pays, avec 39 agences dans 19 villes. Ces deux compagnies desservent aussi Ouesso, Oyo, Owando ou le Cameroun : leur flotte ne roule pas seulement sur la RN1.</p>
<p><strong>Première estimation, par les flottes.</strong> Nous avons supposé 10 à 40 bus par compagnie (20 en moyenne), dont 30 à 60 % sur Brazzaville – Pointe-Noire et 50 à 80 % en route un jour donné, à raison d'un trajet par jour.</p>
${table(['Compagnies', 'Flotte totale', 'Départs par sens et par jour (fourchette probable)', 'Valeur la plus probable'], [
  ['5', '≈ 100 bus', '11 à 18', '14'],
  ['6', '≈ 120', '14 à 22', '17'],
  ['<strong>7</strong>', '≈ 140', '16 à 25', '<strong>20</strong>'],
  ['8', '≈ 160', '19 à 28', '23'],
])}
<p><strong>Deuxième estimation, par l'observation.</strong> Pendant ses trajets, Hardy Nkodia compte jusqu'à une vingtaine d'autocars croisés. Nous avons simulé 4 000 trajets en supposant des départs surtout entre 5 h et 8 h 30 et 7 à 10 heures de route. Comme presque tous les bus roulent de jour, un voyageur croise presque tous ceux qui roulent dans l'autre sens. <strong>Vingt bus croisés correspondent donc à environ 20 départs par jour et par sens</strong>, comme dans l'estimation par les 7 compagnies identifiées. Avec 50 places remplies à 80 %, cela fait environ 1 600 voyageurs par jour, soit 580 000 par an. Au milieu du trajet, on attend jusqu'à 8 ou 9 bus par heure au moment de la pointe : une grande aire a besoin de 8 quais.</p>
<p><strong>Combien de fois l'envie revient-elle pendant le trajet ?</strong> D'après le NHS, un adulte en bonne santé urine 4 à 7 fois en 24 heures, presque toujours pendant la journée. La vessie contient 300 à 600 mL, et l'envie se fait sentir vers la moitié. Cela fait <strong>une envie toutes les 2 h 30 à 4 heures</strong> environ, donc 2 à 4 fois pendant un trajet de 8 à 9 heures. Les enfants, les femmes enceintes, les personnes âgées et ceux qui boivent beaucoup par la chaleur y vont plus souvent. Dans un bus de 50 personnes, les envies ne tombent pas au même moment : il y a presque toujours quelqu'un qui doit y aller. Cela explique les trois ou quatre « arrêts pipi » observés. Sur toute la RN1, cela représente <strong>3 000 à 6 500 passages aux toilettes par jour</strong> avec les seuls voyageurs des autocars (1 600 voyageurs, 2 à 4 fois chacun). Ce chiffre recoupe notre hypothèse centrale : 3 arrêts, et 70 % des voyageurs qui vont aux toilettes à chaque arrêt.</p>

<h3>5. Où placer les aires ?</h3>
<p>Nous avons découpé la RN1 en points kilométriques (PK) à partir d'OpenStreetMap, de Kintélé (PK 0) à Mongo-Kamba (PK 547). Puis nous avons croisé ce tracé avec les villages du SIG Geocongo et les mesures de réseau mobile d'Ookla. Nous proposons deux niveaux :</p>
${liste([
  "<strong>Priorité aux villes-étapes.</strong> Trans Bony a déjà des agences à Mindouli, Loutété, Bouansa, Madingou, Nkayi, Loudima et Dolisie : les bus s'y arrêtent déjà. Les aires y sont plus faciles à installer, sur un terrain municipal, hors de la concession.",
  "<strong>6 grandes aires de services</strong>, à peu près toutes les 1 h 15 de route, pour le repas : Kaounga Moutsila – Ngatoko (PK 110, au milieu des 125 km sans ville entre Yié et Mindouli), Mindouli (PK 182), Madingou (PK 285), Loudima (PK 345), Mvouti (PK 426, avant la descente du Mayombe, pour le contrôle des freins) et Malélé (PK 495).",
  '<strong>7 haltes sanitaires</strong> entre les grandes aires, toutes les 40 minutes environ : Yié, Kinimbi – Nko, Loutété, Nkayi, Dolisie, Kibangou et Hinda.',
])}
${fig('carte_aires.jpg', 'Carte des 13 aires de repos proposées sur la RN1', "Les 13 aires proposées. Carrés bleus : mesures de réseau mobile (Ookla, 3e trimestre 2026). Tracé : OpenStreetMap / OSRM. Villages : SIG Geocongo et OpenStreetMap.")}
${fig('schema_lineaire.jpg', 'Schéma linéaire des aires de repos', 'Les aires le long de la RN1 et les distances entre elles.')}
<p><strong>Le réseau mobile.</strong> Payer par Mobile Money suppose du réseau. Des mesures Ookla existent près de Madingou, Nkayi, Loudima, Dolisie, Bouansa et aux deux extrémités. Ailleurs, on ne sait pas : l'absence de mesure ne prouve pas l'absence de réseau. Il faut vérifier chaque site sur le terrain. Les paiements par code USSD fonctionnent aussi en 2G, et un terminal capable d'enregistrer les paiements hors ligne permet de couvrir les zones blanches.</p>

<h3>6. Le plan type</h3>
${fig('plan_type.jpg', "Plan type d'une grande aire", "Schéma de principe d'une grande aire, construite hors de l'emprise concédée. Non à l'échelle.")}
${liste([
  "<strong>Une voie de bus hors de la chaussée</strong> : plus personne ne traverse la RN1 pour se soulager.",
  "<strong>Option 1 : un quai à hauteur des fenêtres.</strong> Des étals fixes demanderaient une table par fenêtre. Nous proposons plutôt un quai couvert, surélevé d'environ 1,2 m, le long de la voie des bus. Les vendeuses y marchent avec leurs cuvettes et se trouvent naturellement à la hauteur des fenêtres. Elles passent de fenêtre en fenêtre : un seul quai sert tous les bus, et la vente « à la volée » continue en sécurité.",
  "<strong>Le supermarché du village</strong>, au sol derrière le quai, pour ceux qui veulent descendre : produits du village, eau, pain, recharge de téléphone.",
  "<strong>Des toilettes séparées pour les femmes et les hommes</strong>, éclairées, nettoyées en continu, à 100 – 200 FCFA payés par Mobile Money.",
  '<strong>Un restaurant</strong> tenu par une coopérative ou par une structure publique, payé uniquement par Mobile Money pour que chaque franc soit traçable.',
  "<strong>De l'eau</strong> (forage), un éclairage solaire, un poste de premiers secours, un coin pour les enfants, et un parking pour 20 poids lourds.",
])}

<h3>7. Combien cela rapporte, combien cela coûte</h3>
${table(['Hypothèse', 'Bas', 'Central', 'Haut'], [
  ['Autocars par jour et par sens', '15', '20', '25'],
  ['Taux de remplissage (50 places)', '70 %', '80 %', '90 %'],
  ['Arrêts par trajet', '3', '3', '4'],
  ['Prix des toilettes', '100 F', '150 F', '200 F'],
  ['Dépense au repas', '1 000 F', '1 500 F', '2 000 F'],
  ['Achats aux étals, par arrêt', '150 F', '200 F', '300 F'],
])}
${table(['Résultat par an', 'Bas', 'Central', 'Haut'], [
  ['Voyageurs', '383 000', '584 000', '821 000'],
  ["Chiffre d'affaires des aires", '0,45 Md FCFA', '1,12 Md', '2,74 Mds'],
  ['Recette nette publique (50 % des toilettes, 15 % de la restauration, 10 % des étals)', '0,09 Md', '0,22 Md', '0,56 Md'],
  ['Investissement (6 grandes aires à 0,3 – 0,6 Md, 7 haltes à 0,04 – 0,09 Md)', '2,1 Mds', '3,1 Mds', '4,2 Mds'],
  ['Retour sur investissement (recette publique seule)', '24 ans', '14 ans', '8 ans'],
])}
${fig('recettes.jpg', 'Recettes des aires comparées aux péages des bus', "Chiffre d'affaires et recette nette publique des aires, avec les seuls voyageurs des autocars. Bande bleue : ce que les autocars paient aux péages par an (9 barrières, 6 500 à 13 000 FCFA chacune).")}
<p>Ces chiffres ne comptent que les voyageurs des autocars. Les poids lourds, les voitures et les minibus s'y ajouteraient, mais personne ne publie leur nombre. Avec les seuls bus, les voyageurs dépenseraient aux aires à peu près autant que les autocars paient aux péages.</p>
<p><strong>Emplois.</strong> Environ 76 emplois par grande aire (12 pour les toilettes, 12 en restauration, 40 vendeuses sur le quai et au supermarché du village, 6 pour la sécurité, 3 pour l'entretien, 3 à la caisse) et 21 par halte. Cela fait environ <strong>600 emplois directs</strong>, dont 345 places d'étals. Beaucoup de ces vendeuses travaillent déjà au bord de la route : l'aire leur donne un abri, de la sécurité et des clients réguliers.</p>
<p><strong>Combien de temps pour construire ?</strong> Ce sont des bâtiments simples, de plain-pied : toilettes, étals couverts, petit restaurant, forage et panneaux solaires. Nos estimations, en ordres de grandeur :</p>
${table(['Étape', 'Durée estimée'], [
  ["Études, choix des terrains, accord des villages et des communes, accord de LCR sur les accès, appel d'offres", '6 à 12 mois'],
  ['Construction d'une halte sanitaire (toilettes, étals, forage, solaire)', '3 à 4 mois'],
  ['Construction d'une grande aire (voie des bus, bâtiments, parking poids lourds)', '8 à 12 mois'],
  ['Phase pilote : 1 grande aire (Madingou, réseau mobile confirmé) et 2 haltes', 'en service 1 an et demi à 2 ans après la décision'],
  ['Réseau complet de 13 aires, par lots', '3 à 4 ans'],
])}
${note("Durées hors saison des pluies et sans retard de financement. Ce ne sont pas des plannings de chantier : elles servent à fixer l'ordre de grandeur.")}

<h3>8. Comment l'État peut gagner</h3>
<p>L'État ne peut pas construire sur la route ni dans sa bande de 5 m sans l'accord de LCR. Mais LCR ne contrôle que cette bande. <strong>Tout le reste appartient à l'État, aux communes et aux villages, et c'est l'État qui délivre les licences de transport.</strong> Ses leviers sont donc ailleurs :</p>
<ol style="list-style:decimal;padding-left:1.6rem;margin:0 0 2rem">
<li style="margin-bottom:.7rem"><strong>Construire derrière la bande de 5 m</strong>, sur un terrain communal, avec une simple bretelle d'accès. Seul ce raccordement se négocie avec LCR.</li>
<li style="margin-bottom:.7rem"><strong>Placer les aires dans les villes-étapes</strong> (Mindouli, Madingou, Nkayi, Loudima…), sur un terrain municipal, là où les bus s'arrêtent déjà.</li>
<li style="margin-bottom:.7rem"><strong>Utiliser la licence de transport</strong>, le levier le plus fort. Pour la sécurité des voyageurs, le ministère des Transports peut imposer aux autocars de ne s'arrêter qu'aux aires agréées, et interdire les arrêts en rase campagne. Les clients sont alors garantis, quel que soit le propriétaire de la route.</li>
<li style="margin-bottom:.7rem"><strong>Faire de LCR un partenaire.</strong> L'article 22 permet à LCR de confier l'exploitation des aires à un autre exploitant. Une société publique, ou des coopératives communales, peuvent l'être après mise en concurrence.</li>
<li style="margin-bottom:.7rem"><strong>Utiliser ses deux sièges</strong> : ses 15 % au conseil d'administration de LCR, et la révision du plan d'affaires (art. 42.2). Il peut y faire inscrire les aires et exiger la transparence sur la redevance qu'il touche déjà.</li>
<li style="margin-bottom:.7rem"><strong>Encaisser par Mobile Money.</strong> LCR est exonérée de TVA sur ses achats ; les commerces d'une aire hors concession, non. Chaque vente devient traçable : taxes, patentes, loyers et emplois reviennent à l'État et aux communes.</li>
</ol>
<p><strong>En résumé : l'État n'a pas besoin du bord de la route, il a besoin des voyageurs.</strong> Et les voyageurs, il les contrôle par la licence de transport.</p>
<p><strong>Et passer de 15 % à 100 % de la concession ?</strong> Pas avec les aires seules. La recette publique nette des aires serait de 0,1 à 0,6 milliard de FCFA par an. Racheter les 85 % de CSCEC et d'Egis, ou mettre fin au contrat avant terme, coûterait une indemnité calculée sur les recettes futures des péages (art. 56). Ces recettes viennent surtout des camions et ne sont pas publiées. À titre d'illustration seulement : si ces 85 % valaient 10 milliards de FCFA, il faudrait 18 à 110 ans de bénéfices des aires pour les payer.</p>
<p>La bonne cible est ailleurs : <strong>que l'État, les communes et les villages possèdent 100 % des aires</strong>, construites hors de l'emprise de la route. C'est une activité nouvelle, que la convention ne confie pas d'office à LCR. L'État peut aussi exiger plus de transparence sur la redevance prévue à l'article 42, qu'il touche déjà en principe.</p>

<h3>9. Une leçon de Corée du Sud</h3>
<p>La Corée du Sud comptait 236 aires de repos sur ses autoroutes en 2024. Mais leur gestion passait par des intermédiaires, qui prélevaient en moyenne 33 % des ventes, et parfois jusqu'à 51 %. Résultat : une nourriture chère. En juillet 2026, le gouvernement a annoncé une société publique de gestion, qui signera directement avec les commerçants pour un loyer d'environ 8 à 9 % des ventes (Asia Business Daily). La leçon pour le Congo : <strong>pas d'intermédiaires</strong> entre l'aire et les vendeuses, des contrats directs, et des comptes traçables.</p>
${fig('coree_hongseong.jpg', 'Aire de repos de Hongseong, Corée du Sud', 'Aire de repos de Hongseong, autoroute de la côte ouest, Corée du Sud. Photo : pcamp, Flickr, licence CC BY 2.0.')}
${fig('coree_udon.jpg', 'Repas dans une aire de repos coréenne', 'Un bol de nouilles dans une aire de repos coréenne. Photo : chomjong, Flickr, licence CC BY 2.0.')}

<h3>10. Limites</h3>
${liste([
  "Le nombre de bus repose sur l'observation d'un voyageur et sur des horaires publiés. Seul un comptage aux péages ou dans les gares routières peut le confirmer.",
  "Les coûts de construction sont des ordres de grandeur, et non des devis. Nous n'avons trouvé aucun prix public d'aire de repos en Afrique centrale.",
  'Les mesures Ookla montrent où des gens ont testé leur connexion. Elles ne constituent pas une carte de couverture.',
  "Le plan d'affaires de LCR (annexe 6) et les comptages de trafic ne sont pas publics : nous ne pouvons pas chiffrer la valeur de la concession.",
  "La lecture juridique est celle d'un géologue. Elle doit être vérifiée par un juriste.",
  "Les sites proposés n'ont pas été visités. Il reste à vérifier le foncier, l'eau, le réseau et l'accord des villages.",
])}

<h3>11. Des sujets de thèse</h3>
${liste([
  'Compter les bus, les voyageurs et les arrêts sur la RN1, à chaque péage et dans chaque gare routière.',
  'Droit : qui peut construire et exploiter une aire de repos le long d\'une route concédée ?',
  'Économie : le modèle d\'affaires d\'une aire gérée par une coopérative villageoise et payée par Mobile Money.',
  'Architecture : une aire de repos adaptée au climat, aux pluies et aux matériaux locaux.',
  'Santé publique et genre : ce que les « arrêts pipi » coûtent aux femmes, aux enfants et aux personnes âgées.',
  'Télécommunications : cartographier le réseau mobile le long des routes nationales.',
])}
<p>Tu as déjà fait pipi au bord de la RN1, caché derrière un buisson, pendant que les camions passaient ? Cette colère est légitime. Emmène-la à l'université : <strong>ta colère est ton sujet de thèse.</strong></p>

<h3>Sources</h3>
${liste([
  "<em>Journal officiel de la République du Congo</em>, édition spéciale n° 1-2019 : décret n° 2019-37 du 8 février 2019 portant approbation de la convention de délégation de service public des RN1, RN1 bis et RN2 ; décret n° 2019-39 du 28 février 2019 instituant un droit de péage.",
  'B. Boukaka, « Voyage Pointe-Noire – Brazzaville : des “arrêts pipi” aux airs de risques d\'accidents », <em>Les Échos du Congo-Brazzaville</em>, 20 août 2022.',
  'J. C. Boukou, « Arrêt pipi, arrêt caca : mobilités transnationales congolaises », Congo-Liberty, 1er décembre 2020.',
  'Konong TV (Facebook), 19 novembre 2026 : toilettes à bord d\'un autocar. Vidéo d\'autocars sur la RN1 : BrazzaNews (Facebook).',
  'Agence Ecofin ; Caisse des Dépôts : concession de la RN1 à LCR (CSCEC 70 %, Egis 15 %, État 15 %).',
  "Océan du Nord (site officiel) ; Touritouri (plateforme de réservation) ; Nzoko Transport (site) ; guides Trans Congo 2026.",
  'Trans Bony Voyages, page des agences (2026) ; Tribune Eco, 6 mars 2026 (partenariat Trans Bony – Mobile Money Congo) ; Océan du Nord, site officiel et publications TikTok.',
  'Asia Business Daily : 1er mai 2024 (236 aires de repos) ; 9 juillet 2026 (société publique de gestion des aires).',
  'Données : © contributeurs OpenStreetMap (ODbL), itinéraire OSRM ; villages : SIG Geocongo ; réseau mobile : Ookla Open Data, 3e trimestre 2026 (CC BY-NC-SA 4.0).',
])}
`,
};
