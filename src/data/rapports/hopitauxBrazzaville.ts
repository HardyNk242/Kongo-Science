import { Article } from '../../types';

// Étude Kongo Science, décembre 2026. Calculs : kongo_studio/videos/hopitaux_bzv/_etude.py.
const D = '/rapports/hopitaux-brazzaville';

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

export const RAPPORT_HOPITAUX_BRAZZAVILLE: Article = {
  id: 'hopitaux-brazzaville-2026',
  title: 'Brazzaville : où placer les prochains hôpitaux publics ?',
  excerpt:
    "Six hôpitaux publics pour 2,1 millions d'habitants, et aucun à Madibou, Ouenzé et Moungali. Nous avons calculé le temps en taxi et à pied jusqu'à l'hôpital public le plus proche, quartier par quartier, et cherché où en construire.",
  category: 'Santé Publique',
  author: 'Hardy Nkodia',
  date: 'Déc. 2026',
  imageUrl: `${D}/carte_taxi.jpg`,
  imageCredit: 'Kongo Science · © contributeurs OpenStreetMap · RGPH-5, WorldPop',
  content: `
<p><strong>En bref.</strong> Six hôpitaux publics de recours servent les <strong>2 138 236 habitants</strong> de Brazzaville (RGPH-5, 2023) : le CHU, l'hôpital général de Djiri et les hôpitaux de Talangaï, Makélékélé, Bacongo et Mfilou, soit environ <strong>356 000 habitants par hôpital</strong>. Trois arrondissements n'en ont aucun : <strong>Madibou, Ouenzé et Moungali</strong>. Ouenzé et Moungali sont proches du centre ; <strong>Madibou est le vrai désert hospitalier</strong> : 79 % de ses habitants sont à plus de 20 minutes en taxi d'un hôpital public. Avec <strong>3 nouveaux hôpitaux bien placés</strong>, dont deux à Madibou, la part des Brazzavillois à plus de 20 minutes en taxi tomberait de 18 % à 7 % en 2030.</p>

<p><strong>Ceci est une étude préparatoire, non évaluée par les pairs.</strong> <a href="${D}/KongoScience_Hopitaux_Brazzaville_etude_preparatoire.pdf" target="_blank" rel="noopener">Télécharger le rapport en PDF (5 pages)</a>. Voir aussi <a href="/publications/hopitaux-pointe-noire-2026">la même étude pour Pointe-Noire</a>.</p>

<h3>1. Les données</h3>
${table(['Donnée', 'Source', 'État'], [
  ['Population par arrondissement', 'RGPH-5 (INS, 2023), tableau 24', 'utilisée'],
  ['Population par carré de 100 m, 2025 et 2030', 'WorldPop R2025A, calée sur le RGPH-5', 'utilisée'],
  ['Hôpitaux publics', 'OpenStreetMap (positions vérifiées une à une) ; OMS, presse', 'utilisés'],
  ['Cliniques privées', 'Overture Places', 'très incomplet'],
  ['Routes, relief, bâti', 'OpenStreetMap ; Copernicus DEM ; Overture', 'utilisés (vitesses supposées)'],
  ['Lits, personnel, districts sanitaires, CSI', 'ministère de la Santé ; terrain', '<strong>manquants</strong>'],
  ['Propriété des terrains', 'cadastre', '<strong>manquant</strong>'],
])}
<h3>2. Comment nous avons calculé</h3>
${liste([
  "<strong>Où vivent les gens.</strong> La population du RGPH-5 (INS, 2023) de chaque arrondissement est répartie sur des carrés de 100 m selon WorldPop, puis projetée en 2030 avec la croissance de WorldPop.",
  "<strong>Combien de temps pour aller à l'hôpital.</strong> Sur le réseau routier d'OpenStreetMap, nous calculons le temps jusqu'à l'hôpital public le plus proche : en taxi (vitesses supposées : 25 km/h sur les grands axes, 12 km/h dans les rues de quartier) et à pied (4 km/h), avec le trajet à pied jusqu'à la première route.",
  "<strong>Où construire.</strong> Un site candidat doit être peu bâti (au plus 60 bâtiments sur 9 ha), hors des zones basses près des cours d'eau, hors des pentes de plus de 10 %, et à moins de 300 m d'une route principale.",
  "<strong>Quel ordre.</strong> Un algorithme de couverture maximale choisit d'abord le site qui rapproche à moins de 20 minutes en taxi le plus d'habitants de 2030, puis le suivant.",
])}
<h3>3. Résultats par arrondissement</h3>
${table(['Arrondissement', 'Habitants 2023', 'Hôpitaux publics', 'Taxi moyen', '> 20 min en taxi', '> 1 h à pied'], [
  ['Madibou', '272 852', '0', '27,6 min', '<strong>78,6 %</strong>', '95,7 %'],
  ['Djiri', '307 848', '1', '14,2 min', '18,9 %', '47,2 %'],
  ['Mfilou', '387 730', '1', '14,1 min', '13,5 %', '34,3 %'],
  ['Talangaï', '390 459', '1', '12,2 min', '9,1 %', '38,4 %'],
  ['Moungali', '161 157', '0', '13,7 min', '3,6 %', '20,8 %'],
  ['Makélékélé', '265 729', '1', '9,4 min', '3,1 %', '6,8 %'],
  ['Ouenzé', '183 809', '0', '9,5 min', '0,2 %', '1,4 %'],
  ['Poto-Poto', '84 299', '1 (CHU)', '9,8 min', '0 %', '1,0 %'],
  ['Bacongo', '84 353', '1', '6,1 min', '0 %', '0 %'],
  ['<strong>Brazzaville</strong>', '<strong>2 138 236</strong>', '<strong>6</strong>', '<strong>14,0 min</strong>', '<strong>17,5 %</strong>', '<strong>34,8 %</strong>'],
])}
${fig('arrondissements.jpg', 'Habitants et hôpitaux publics par arrondissement de Brazzaville', "Habitants par arrondissement (2023 et 2030) et part à plus de 20 minutes en taxi d'un hôpital public. Kongo Science, d'après RGPH-5, WorldPop et OpenStreetMap.")}
${fig('carte_taxi.jpg', "Carte du temps en taxi jusqu'à l'hôpital public le plus proche à Brazzaville", "Temps en taxi jusqu'à l'hôpital public le plus proche ; étoiles : sites proposés (positions indicatives). © Kongo Science 2026 · © contributeurs OpenStreetMap.")}
${fig('carte_pied.jpg', "Carte du temps à pied jusqu'à l'hôpital public le plus proche à Brazzaville", "Temps à pied jusqu'à l'hôpital public le plus proche. © Kongo Science 2026 · © contributeurs OpenStreetMap.")}

<h3>4. Où placer les prochains hôpitaux</h3>
${table(['Rang', 'Arrondissement', 'Repère', 'Habitants rapprochés (2030)', 'Cumul'], [
  ['1', 'Madibou', 'près de la Cité OMS', '149 874', '149 874'],
  ['2', 'Djiri', 'Itatolo (nord)', '67 315', '217 189'],
  ['3', 'Madibou', "sud de l'arrondissement", '53 045', '270 234'],
  ['4', 'Mfilou', "nord de l'arrondissement", '39 531', '309 765'],
  ['5', 'Madibou', 'ouest de la Cité OMS', '21 807', '331 573'],
])}
${liste([
  "En 2030, <strong>461 853 habitants</strong> vivront à plus de 20 minutes en taxi d'un hôpital public.",
  "Part à plus de 20 minutes en taxi en 2030 : <strong>18,4 %</strong> sans nouvel hôpital, <strong>7,3 %</strong> avec 3, <strong>4,7 %</strong> avec 5.",
  "<strong>Madibou d'abord :</strong> trois des cinq sites y tombent.",
  "À Moungali et Ouenzé, le problème est plutôt la <strong>saturation</strong> du CHU et de Talangaï, que nous ne pouvons pas mesurer sans le nombre de lits.",
])}
<h3>5. Nos limites</h3>
${liste([
  "Les <strong>vitesses en taxi</strong> sont supposées ; les embouteillages, la nuit et la saison des pluies changent les temps réels.",
  "Un hôpital sur la carte n'est pas un hôpital qui soigne : <strong>lits, médecins, plateau technique</strong> ne sont pas pris en compte.",
  "Les <strong>centres de santé intégrés (CSI)</strong> et la plupart des cliniques privées manquent dans les données ouvertes.",
  
  "Les sites sont choisis sur image : un terrain peu bâti peut être privé, loti ou réservé. Les coordonnées précises ne sont pas publiées, pour éviter la spéculation foncière.",
])}
<h3>6. À vérifier sur le terrain</h3>
${liste([
  "Lits, services (urgences, maternité, chirurgie, imagerie) et fréquentation de chaque hôpital public.",
  "Limites des districts sanitaires et hôpital de rattachement de chacun.",
  "Liste et position des CSI et des cliniques.",
  "Statut foncier des sites, accès en saison des pluies, eau et électricité.",
  "Temps de trajet réels mesurés en taxi, aux heures de pointe.",
])}
${note("Tu habites l'un de ces arrondissements ? Dis-nous en commentaire combien de temps il te faut pour aller à l'hôpital, et lequel : ces mesures de terrain améliorent l'étude.")}

<h3>Sources</h3>
${liste([
  'INS, <em>RGPH-5 (2023)</em>, tableau 24 : population par arrondissement et quartier de Brazzaville.',
  'WorldPop (2025), <em>Global2 R2025A</em> : population 100 m, 2025 et 2030.',
  '© contributeurs OpenStreetMap (ODbL) : hôpitaux, routes, cours d\'eau ; Overture Maps : bâtiments et lieux.',
  'OMS Congo ; Alwihda Info et AllAfrica : hôpital général de Djiri (210 lits, mis en service en décembre 2021).',
  'Copernicus DEM GLO-30 (relief).',
  'Calculs : Kongo Science (H. Nkodia), décembre 2026.',
])}
`,
};
