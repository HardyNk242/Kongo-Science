import { Article } from '../../types';

// Étude Kongo Science, décembre 2026. Calculs : kongo_studio/videos/hopitaux_bzv/_etude.py.
const D = '/rapports/hopitaux-pointe-noire';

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

export const RAPPORT_HOPITAUX_POINTE_NOIRE: Article = {
  id: 'hopitaux-pointe-noire-2026',
  title: 'Pointe-Noire : où placer les prochains hôpitaux publics ?',
  excerpt:
    "Quatre hôpitaux publics pour 1,4 million d'habitants, et aucun à Mongo-Mpoukou ni à Ngoyo. Temps en taxi et à pied jusqu'à l'hôpital public le plus proche, quartier par quartier, et sites où en construire.",
  category: 'Santé Publique',
  author: 'Hardy Nkodia',
  date: 'Déc. 2026',
  imageUrl: `${D}/carte_taxi.jpg`,
  imageCredit: 'Kongo Science · © contributeurs OpenStreetMap · RGPH-5, WorldPop',
  content: `
<p><strong>En bref.</strong> Quatre hôpitaux publics de recours servent les <strong>1 398 812 habitants</strong> de Pointe-Noire (RGPH-5, 2023) : l'hôpital général Adolphe Sicé, l'hôpital général de Loandjili, l'hôpital général de Nanga et l'hôpital de base de Tié-Tié, soit environ <strong>350 000 habitants par hôpital</strong>. Trois arrondissements n'en ont aucun dans leurs limites : <strong>Mongo-Mpoukou, Ngoyo et Mvou-Mvou</strong>. Mvou-Mvou touche Adolphe Sicé ; <strong>Mongo-Mpoukou et Ngoyo sont les vrais manques</strong>. À Ngoyo, 30 % des habitants sont à plus de 20 minutes en taxi d'un hôpital public. Avec <strong>2 nouveaux hôpitaux</strong>, à Mongo-Mpoukou et à Ngoyo, on rapprocherait près de 200 000 habitants ; avec 3, la part à plus de 20 minutes tomberait de 16 % à 2 % en 2030.</p>

<p><strong>Ceci est une étude préparatoire, non évaluée par les pairs.</strong> <a href="${D}/KongoScience_Hopitaux_Pointe-Noire_etude_preparatoire.pdf" target="_blank" rel="noopener">Télécharger le rapport en PDF (5 pages)</a>. Voir aussi <a href="/publications/hopitaux-brazzaville-2026">la même étude pour Brazzaville</a>.</p>

<h3>1. Les données</h3>
${table(['Donnée', 'Source', 'État'], [
  ['Population par arrondissement', 'RGPH-5 (INS, 2023)', 'utilisée'],
  ['Population par carré de 100 m, 2025 et 2030', 'WorldPop R2025A, calée sur le RGPH-5', 'utilisée'],
  ['Hôpitaux publics', 'OpenStreetMap (positions vérifiées une à une)', 'utilisés'],
  ['Cliniques privées', 'OpenStreetMap (8 cliniques)', 'très incomplet'],
  ['Routes, relief, bâti', 'OpenStreetMap ; ALOS AW3D30 (JAXA) ; Overture', 'utilisés (vitesses supposées)'],
  ['Lits, personnel, districts sanitaires, CSI', 'direction départementale de la santé ; terrain', '<strong>manquants</strong>'],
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
  ['Ngoyo', '236 647', '0', '16,7 min', '<strong>29,8 %</strong>', '47,7 %'],
  ['Loandjili', '351 528', '1', '15,9 min', '<strong>25,1 %</strong>', '51,4 %'],
  ['Mongo-Mpoukou', '297 849', '0', '12,7 min', '12,7 %', '42,5 %'],
  ['Tié-Tié', '303 309', '2', '11,0 min', '6,7 %', '16,7 %'],
  ['Lumumba', '132 484', '1', '9,8 min', '1,1 %', '23,4 %'],
  ['Mvou-Mvou', '76 995', '0', '7,9 min', '0 %', '0 %'],
  ['<strong>Pointe-Noire</strong>', '<strong>1 398 812</strong>', '<strong>4</strong>', '<strong>13,2 min</strong>', '<strong>15,6 %</strong>', '<strong>35,9 %</strong>'],
])}
${note("L'hôpital général de Nanga est compté à Tié-Tié, d'après sa position dans OpenStreetMap et les limites d'arrondissements utilisées. L'hôpital régional des armées et les 8 cliniques connues ne changent presque rien (15,5 %).")}
${fig('arrondissements.jpg', 'Habitants et hôpitaux publics par arrondissement de Pointe-Noire', "Habitants par arrondissement (2023 et 2030) et part à plus de 20 minutes en taxi d'un hôpital public. Kongo Science, d'après RGPH-5, WorldPop et OpenStreetMap.")}
${fig('carte_taxi.jpg', "Carte du temps en taxi jusqu'à l'hôpital public le plus proche à Pointe-Noire", "Temps en taxi jusqu'à l'hôpital public le plus proche ; étoiles : sites proposés (positions indicatives). © Kongo Science 2026 · © contributeurs OpenStreetMap.")}
${fig('carte_pied.jpg', "Carte du temps à pied jusqu'à l'hôpital public le plus proche à Pointe-Noire", "Temps à pied jusqu'à l'hôpital public le plus proche. © Kongo Science 2026 · © contributeurs OpenStreetMap.")}

<h3>4. Où placer les prochains hôpitaux</h3>
${table(['Rang', 'Arrondissement', 'Repère', 'Habitants rapprochés (2030)', 'Cumul'], [
  ['1', 'Mongo-Mpoukou', 'vers Mongo Kamba', '121 489', '121 489'],
  ['2', 'Ngoyo', 'vers Mateve', '77 359', '198 848'],
  ['3', 'Tié-Tié', "est de l'arrondissement", '25 171', '224 019'],
  ['4', 'Mongo-Mpoukou', 'nord, vers Koufoli', '11 904', '235 923'],
  ['5', 'Loandjili', 'vers Nkouikou', '6 644', '242 567'],
])}
${liste([
  "En 2030, <strong>269 902 habitants</strong> vivront à plus de 20 minutes en taxi d'un hôpital public.",
  "Part à plus de 20 minutes en taxi en 2030 : <strong>16,4 %</strong> sans nouvel hôpital, <strong>2,2 %</strong> avec 3, <strong>1,3 %</strong> avec 5.",
  "<strong>Deux priorités nettes :</strong> Mongo-Mpoukou au nord-est et Ngoyo au sud. Au-delà, chaque site rapproche peu de monde : l'effort doit porter sur la capacité des hôpitaux existants.",
])}
<h3>5. Nos limites</h3>
${liste([
  "Les <strong>vitesses en taxi</strong> sont supposées ; les embouteillages, la nuit et la saison des pluies changent les temps réels.",
  "Un hôpital sur la carte n'est pas un hôpital qui soigne : <strong>lits, médecins, plateau technique</strong> ne sont pas pris en compte.",
  "Les <strong>centres de santé intégrés (CSI)</strong> et la plupart des cliniques privées manquent dans les données ouvertes.",
  "WorldPop répartit mal la population entre Lumumba et Loandjili : la répartition fine à l'intérieur de ces deux arrondissements est incertaine.",
  "L'« hôpital général de Nanga » d'OpenStreetMap est pris comme l'hôpital général de la zone de Ngoyo ; son statut est à confirmer.",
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
  'INS, <em>RGPH-5 (2023)</em> : population par arrondissement de Pointe-Noire.',
  'WorldPop (2025), <em>Global2 R2025A</em> : population 100 m, 2025 et 2030.',
  '© contributeurs OpenStreetMap (ODbL) : hôpitaux, cliniques, routes, cours d\'eau ; Overture Maps : bâtiments.',
  'JAXA, ALOS World 3D 30 m (relief).',
  'Calculs : Kongo Science (H. Nkodia), décembre 2026.',
])}
`,
};
