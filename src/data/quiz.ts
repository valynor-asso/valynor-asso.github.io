// Quiz patients « Mes précautions pendant la radiothérapie » — contenu validé médicalement le 6 décembre 2026.
// Format de chaque question : [identifiant stable, 'u' (une réponse) ou 'm' (plusieurs), question, propositions, indices des bonnes réponses (à partir de 0), explication].
// Ne jamais réutiliser un identifiant pour une autre question : les statistiques s'appuient dessus.

export type Question = [string, 'u' | 'm', string, string[], number[], string];
export const QUIZ: Record<string, { n: string; i: string; q: Question[] }> = {
 "general": {
  "n": "Toutes localisations",
  "i": "Les bons réflexes communs à toutes les radiothérapies externes.",
  "q": [
   [
    "g1",
    "u",
    "Après une séance de radiothérapie externe, quelles précautions prendre avec vos proches ?",
    [
     "Aucune : vous n'émettez aucun rayonnement",
     "Éviter les contacts rapprochés avec les enfants pendant 24 heures",
     "Éviter les femmes enceintes pendant toute la durée du traitement",
     "Laver votre linge séparément"
    ],
    [
     0
    ],
    "Les rayons agissent uniquement pendant la séance. Ensuite, vous pouvez embrasser vos proches, enfants et femmes enceintes compris, sans aucune précaution."
   ],
   [
    "g2",
    "m",
    "Pour la toilette de la zone traitée, quels gestes sont conseillés ?",
    [
     "Eau tiède et savon doux sans parfum",
     "Séchage en tamponnant, sans frotter",
     "Douche tiède plutôt que bain très chaud et prolongé",
     "Gommage doux pour éliminer les peaux sèches",
     "Lotion alcoolisée pour assainir la peau"
    ],
    [
     0,
     1,
     2
    ],
    "La peau irradiée est fragile : évitez les frottements, les gommages et les produits parfumés ou alcoolisés. Les soins de peau à appliquer vous sont indiqués par l'équipe."
   ],
   [
    "g3",
    "u",
    "Les repères tracés ou tatoués sur votre peau s'estompent. Que faire ?",
    [
     "Le signaler aux manipulateurs, qui les refont si besoin",
     "Les repasser vous-même au feutre",
     "Ne rien dire : ils ne servent qu'à la première séance",
     "Les recouvrir d'un pansement adhésif"
    ],
    [
     0
    ],
    "Ces repères servent à vous replacer exactement à chaque séance. Seuls les manipulateurs les retracent."
   ],
   [
    "g4",
    "m",
    "Quelles mesures aident à lutter contre la fatigue liée au traitement ?",
    [
     "Une activité physique adaptée et régulière, comme la marche",
     "Des siestes courtes plutôt qu'un repos prolongé au lit",
     "Une alimentation suffisante et une bonne hydratation",
     "Le repos complet au lit jusqu'à la fin du traitement",
     "Des compléments vitaminiques à forte dose"
    ],
    [
     0,
     1,
     2
    ],
    "L'activité physique adaptée est l'un des moyens les plus efficaces contre la fatigue. Les compléments à forte dose ne sont pas conseillés sans avis médical : certains peuvent interférer avec le traitement."
   ],
   [
    "g5",
    "u",
    "Combien de temps faut-il protéger la zone traitée du soleil ?",
    [
     "Pendant le traitement et au moins un an après, idéalement toujours",
     "Uniquement pendant les semaines de traitement",
     "Jusqu'à la disparition de la rougeur",
     "Seulement l'été qui suit le traitement"
    ],
    [
     0
    ],
    "La peau irradiée reste plus sensible pendant des années : vêtement couvrant et protection solaire d'indice élevé."
   ],
   [
    "g6",
    "m",
    "Lors de la consultation de suivi pendant le traitement, de quoi pouvez-vous parler ?",
    [
     "Des effets sur la peau ou des douleurs",
     "De la fatigue et du sommeil",
     "Du moral et de l'anxiété",
     "Des difficultés au travail ou administratives",
     "De l'alimentation et du poids"
    ],
    [
     0,
     1,
     2,
     3,
     4
    ],
    "Tous ces sujets ont leur place. L'équipe peut vous orienter vers les soins de support : psychologue, diététicienne, assistante sociale, activité physique adaptée."
   ]
  ]
 },
 "sein": {
  "n": "Sein",
  "i": "Radiothérapie du sein ou de la paroi thoracique, avec ou sans les ganglions.",
  "q": [
   [
    "s1",
    "u",
    "Quel sous-vêtement privilégier pendant le traitement ?",
    [
     "Une brassière ou un soutien-gorge en coton, souple et sans armature",
     "Un soutien-gorge à armatures, pour bien maintenir",
     "Une brassière de sport synthétique et compressive",
     "Aucun vêtement en contact avec la poitrine"
    ],
    [
     0
    ],
    "Le coton souple limite les frottements, en particulier dans les plis où la peau réagit le plus."
   ],
   [
    "s2",
    "m",
    "Quelles zones de peau demandent le plus d'attention ?",
    [
     "Le pli sous le sein",
     "L'aisselle",
     "Le haut du dos",
     "L'avant-bras"
    ],
    [
     0,
     1
    ],
    "Les plis sont chauds et humides : la peau y rougit plus vite. Gardez-les propres, secs et aérés."
   ],
   [
    "s3",
    "u",
    "Votre bras du côté traité gonfle ou devient lourd. Quelle est la bonne attitude ?",
    [
     "Le signaler : un lymphœdème se prend mieux en charge s'il est traité tôt",
     "Attendre : ce gonflement disparaît toujours seul",
     "Arrêter de bouger le bras pour le reposer",
     "Le bander serré vous-même"
    ],
    [
     0
    ],
    "Pris en charge tôt (kinésithérapie, manchon), le lymphœdème se contrôle bien. Continuez les mouvements du bras conseillés."
   ],
   [
    "s4",
    "m",
    "La dernière séance est passée. Qu'est-ce qui est vrai ?",
    [
     "La réaction de la peau peut encore augmenter pendant une à deux semaines",
     "Il faut continuer les soins de peau jusqu'à la cicatrisation",
     "La peau est guérie dès la dernière séance",
     "On peut exposer la zone au soleil dès la fin du traitement"
    ],
    [
     0,
     1
    ],
    "La réaction cutanée culmine souvent juste après la fin. Continuez les soins et protégez la zone du soleil."
   ],
   [
    "s5",
    "m",
    "Quels facteurs augmentent les risques à long terme après une radiothérapie du sein ?",
    [
     "Le tabac",
     "La sédentarité",
     "Le téléphone portable",
     "Les produits laitiers"
    ],
    [
     0,
     1
    ],
    "Le tabac augmente le risque de complications cardiaques et de cancer du poumon après irradiation. L'activité physique régulière protège le cœur et réduit le risque de récidive."
   ]
  ]
 },
 "prostate": {
  "n": "Prostate",
  "i": "Radiothérapie externe ou curiethérapie de la prostate.",
  "q": [
   [
    "p1",
    "u",
    "Que vous demande-t-on le plus souvent pour la vessie avant chaque séance ?",
    [
     "Boire la quantité d'eau indiquée, au moment indiqué, de la même façon chaque jour",
     "Arriver toujours la vessie vide",
     "Boire le plus possible juste avant la séance",
     "Rien : la vessie n'a pas d'influence sur le traitement"
    ],
    [
     0
    ],
    "Une vessie remplie de la même façon chaque jour éloigne une partie de la vessie et de l'intestin des rayons, et rend le placement reproductible."
   ],
   [
    "p2",
    "m",
    "Pour que le rectum soit le moins rempli possible, que conseille-t-on souvent ?",
    [
     "Aller à la selle avant la séance si possible",
     "Limiter les boissons gazeuses",
     "Limiter choux, légumes secs et autres aliments qui donnent des gaz",
     "Prendre un laxatif chaque matin sans avis médical",
     "Sauter le petit-déjeuner"
    ],
    [
     0,
     1,
     2
    ],
    "Un rectum plein de gaz ou de selles fait bouger la prostate. Suivez le régime éventuellement conseillé par votre centre."
   ],
   [
    "p3",
    "m",
    "Envies d'uriner fréquentes et brûlures : quelles attitudes sont adaptées ?",
    [
     "Continuer à boire régulièrement dans la journée",
     "Limiter café, thé et alcool, qui irritent la vessie",
     "En parler à l'équipe : des traitements soulagent",
     "Boire beaucoup moins pour uriner moins souvent"
    ],
    [
     0,
     1,
     2
    ],
    "Boire moins concentre les urines et aggrave les brûlures. Si de la fièvre s'ajoute, une infection doit être recherchée rapidement."
   ],
   [
    "p4",
    "u",
    "Plusieurs mois après le traitement, on vous propose une coloscopie.",
    [
     "Prévenir le gastro-entérologue de votre radiothérapie",
     "Ne rien préciser : cela ne change rien à l'examen",
     "Refuser : la coloscopie est contre-indiquée après irradiation",
     "Attendre cinq ans avant tout examen"
    ],
    [
     0
    ],
    "La paroi du rectum irradiée est plus fragile. Le médecin adaptera son geste, notamment en cas de biopsie."
   ],
   [
    "p5",
    "m",
    "Après une curiethérapie par grains implantés, quelles précautions prendre pendant les premières semaines ?",
    [
     "Éviter de garder longtemps un jeune enfant sur les genoux",
     "Éviter les contacts prolongés et rapprochés avec une femme enceinte",
     "Utiliser un préservatif lors des premiers rapports",
     "Utiliser une vaisselle à part",
     "Ne pas sortir de chez soi"
    ],
    [
     0,
     1,
     2
    ],
    "Les grains émettent une très faible radioactivité qui diminue progressivement. Votre équipe vous précisera la durée de ces précautions simples."
   ],
   [
    "p6",
    "u",
    "Des troubles de l'érection apparaissent après le traitement. Qu'est-ce qui est vrai ?",
    [
     "Des traitements existent : il est utile d'en parler",
     "Ils sont toujours définitifs",
     "Ils annoncent une récidive",
     "Ils ne surviennent que pendant les séances"
    ],
    [
     0
    ],
    "Ces troubles peuvent apparaître plusieurs mois après. Votre radiothérapeute ou votre urologue peut vous proposer des solutions."
   ]
  ]
 },
 "orl": {
  "n": "ORL",
  "i": "Bouche, gorge, larynx, cavum, sinus, glandes salivaires.",
  "q": [
   [
    "o1",
    "m",
    "À quoi sert le rendez-vous chez le dentiste avant le traitement ?",
    [
     "Soigner ou extraire les dents abîmées avant l'irradiation",
     "Prendre les empreintes des gouttières de fluor",
     "Blanchir les dents avant la pose du masque",
     "Remplacer la consultation ORL"
    ],
    [
     0,
     1
    ],
    "L'os de la mâchoire irradié cicatrise mal : les soins nécessaires se font avant. Les gouttières protégeront ensuite vos dents."
   ],
   [
    "o2",
    "u",
    "Combien de temps utiliser les gouttières de fluor ?",
    [
     "Tous les jours, à vie",
     "Pendant le traitement seulement",
     "Pendant six mois après le traitement",
     "Seulement en cas de carie"
    ],
    [
     0
    ],
    "Quand la salive diminue, les dents deviennent fragiles. Le fluor quotidien les protège durablement."
   ],
   [
    "o3",
    "m",
    "Quels gestes d'hygiène de la bouche sont conseillés ?",
    [
     "Brosse à dents très souple après chaque repas",
     "Bains de bouche au bicarbonate plusieurs fois par jour",
     "Retirer les prothèses dentaires la nuit",
     "Bain de bouche du commerce contenant de l'alcool",
     "Garder les prothèses jour et nuit pour protéger les gencives"
    ],
    [
     0,
     1,
     2
    ],
    "Les bains de bouche alcoolisés brûlent la muqueuse. Une bouche propre limite les infections et soulage les douleurs."
   ],
   [
    "o4",
    "u",
    "Des années après le traitement, votre dentiste propose d'extraire une dent.",
    [
     "Le prévenir de la radiothérapie : l'extraction se fait avec des précautions particulières",
     "Aucune précaution : le risque disparaît après six mois",
     "Refuser tout soin dentaire à vie",
     "Préférer une extraction rapide, sans attendre d'avis"
    ],
    [
     0
    ],
    "Une extraction dans un os irradié peut provoquer une ostéoradionécrose, et ce risque persiste à vie. Le dentiste peut vous adresser à un spécialiste."
   ],
   [
    "o5",
    "m",
    "Vous perdez du poids pendant le traitement. Que peut-on vous proposer ?",
    [
     "Une consultation avec une diététicienne",
     "Des compléments nutritionnels",
     "Une alimentation par sonde si nécessaire",
     "Un nouvel ajustement du masque",
     "Un régime pauvre en calories"
    ],
    [
     0,
     1,
     2,
     3
    ],
    "La perte de poids fatigue, ralentit la cicatrisation et peut modifier l'ajustement du masque. Se peser chaque semaine permet d'agir tôt."
   ],
   [
    "o6",
    "u",
    "Pourquoi des exercices d'ouverture de bouche sont-ils conseillés ?",
    [
     "Pour prévenir une limitation de l'ouverture de la bouche",
     "Pour augmenter la production de salive",
     "Pour réduire les brûlures de la bouche",
     "Pour faciliter la pose du masque"
    ],
    [
     0
    ],
    "Les muscles de la mâchoire peuvent se raidir après l'irradiation. Des exercices quotidiens préviennent cette gêne."
   ],
   [
    "o7",
    "m",
    "Arrêter le tabac et l'alcool pendant le traitement…",
    [
     "réduit les brûlures de la bouche",
     "améliore l'efficacité du traitement",
     "diminue le risque de récidive et de second cancer",
     "n'a d'intérêt qu'après la fin du traitement"
    ],
    [
     0,
     1,
     2
    ],
    "Il n'est jamais trop tôt pour arrêter. Une aide au sevrage peut vous être proposée."
   ]
  ]
 },
 "poumon": {
  "n": "Poumon",
  "i": "Cancer du poumon, y compris la radiothérapie stéréotaxique.",
  "q": [
   [
    "l1",
    "m",
    "Arrêter de fumer pendant le traitement…",
    [
     "améliore l'efficacité du traitement",
     "diminue les complications respiratoires",
     "peut être accompagné : substituts, tabacologue",
     "est inutile à ce stade"
    ],
    [
     0,
     1,
     2
    ],
    "Il n'est jamais trop tard pour arrêter, et vous n'avez pas à le faire seul."
   ],
   [
    "l2",
    "m",
    "Vous avez une sensation de brûlure en avalant. Que faire ?",
    [
     "Préférer des aliments tendres ou mixés, tièdes",
     "Éviter épices, aliments acides et alcool",
     "Fractionner les repas",
     "Manger très chaud pour apaiser",
     "En parler à l'équipe : des traitements soulagent"
    ],
    [
     0,
     1,
     2,
     4
    ],
    "L'œsophage peut être irrité par les rayons. Ce n'est pas une fatalité : signalez-le, surtout si vous mangez moins."
   ],
   [
    "l3",
    "u",
    "Un à six mois après la fin : toux sèche, essoufflement, parfois fièvre. Cela peut correspondre à…",
    [
     "une inflammation du poumon liée aux rayons, qui se traite : il faut consulter",
     "un effet sans conséquence",
     "une allergie au masque ou au matériel de contention",
     "une simple conséquence de la fatigue"
    ],
    [
     0
    ],
    "Précisez votre radiothérapie au médecin que vous consultez : ce traitement se soigne mieux s'il est pris tôt."
   ],
   [
    "l4",
    "u",
    "Pendant la séance, on vous donne des consignes de respiration.",
    [
     "Les suivre précisément et rester immobile",
     "Respirer profondément pour bien oxygéner les poumons",
     "Retenir votre respiration le plus longtemps possible",
     "Bouger légèrement pour éviter les crampes"
    ],
    [
     0
    ],
    "La tumeur bouge avec la respiration. Suivre les consignes permet de mieux la cibler et de protéger le poumon sain."
   ],
   [
    "l5",
    "m",
    "Après une radiothérapie stéréotaxique du poumon, quels effets sont possibles ?",
    [
     "Une fatigue modérée",
     "Une douleur de la paroi du thorax, parfois des mois après",
     "Une toux",
     "Une chute des cheveux"
    ],
    [
     0,
     1,
     2
    ],
    "Ces effets sont en général modérés. La chute des cheveux ne concerne que les zones irradiées : elle n'a pas lieu ici."
   ]
  ]
 },
 "cerveau": {
  "n": "Cerveau",
  "i": "Tumeurs cérébrales et métastases cérébrales.",
  "q": [
   [
    "c1",
    "u",
    "Vous prenez des corticoïdes et vous vous sentez mieux.",
    [
     "La dose est diminuée progressivement, selon le schéma du médecin",
     "On peut les arrêter dès que les symptômes disparaissent",
     "On ne les prend qu'en cas de maux de tête",
     "On augmente la dose en cas de fatigue"
    ],
    [
     0
    ],
    "Un arrêt brutal peut provoquer un malaise ou faire revenir les symptômes."
   ],
   [
    "c2",
    "m",
    "Quels effets des corticoïdes est-il utile de connaître ?",
    [
     "Augmentation de l'appétit",
     "Troubles du sommeil",
     "Hausse du sucre dans le sang",
     "Mycose de la bouche",
     "Chute des cheveux"
    ],
    [
     0,
     1,
     2,
     3
    ],
    "Signalez ces effets à l'équipe : ils se préviennent ou se traitent. La chute des cheveux vient des rayons, pas des corticoïdes."
   ],
   [
    "c3",
    "m",
    "Comment prendre soin du cuir chevelu ?",
    [
     "Shampooing doux",
     "Séchage à l'air ou à faible chaleur",
     "Chapeau ou foulard au soleil",
     "Teinture pour masquer la chute",
     "Lissage ou brushing chaud"
    ],
    [
     0,
     1,
     2
    ],
    "La chute de cheveux dans la zone traitée est fréquente. La repousse prend plusieurs mois et peut être incomplète selon la dose."
   ],
   [
    "c4",
    "m",
    "Quels signes nécessitent un avis médical rapide ?",
    [
     "Maux de tête qui s'aggravent, avec vomissements",
     "Confusion ou somnolence inhabituelle",
     "Faiblesse nouvelle d'un bras ou d'une jambe",
     "Crise d'épilepsie",
     "Légère rougeur du cuir chevelu"
    ],
    [
     0,
     1,
     2,
     3
    ],
    "Ces signes peuvent traduire un œdème du cerveau, qui se traite rapidement. Une rougeur légère de la peau est, elle, attendue."
   ],
   [
    "c5",
    "u",
    "Pouvez-vous conduire ?",
    [
     "Cela dépend de votre situation : demandez à votre médecin, et après une crise d'épilepsie la conduite est en principe suspendue",
     "Oui, sans restriction",
     "Non, plus jamais",
     "Oui, dès la fin des séances"
    ],
    [
     0
    ],
    "Crises, vision et traitements comptent. Le médecin vous dira ce qui s'applique à vous."
   ]
  ]
 },
 "digestif": {
  "n": "Œsophage, estomac, pancréas",
  "i": "Tumeurs digestives hautes, y compris le foie.",
  "q": [
   [
    "d1",
    "m",
    "Comment organiser vos repas ?",
    [
     "Plusieurs petits repas dans la journée",
     "Des textures tendres",
     "Des aliments tièdes plutôt que brûlants",
     "Boire en dehors des repas si vous êtes vite rassasié",
     "Un seul repas copieux le soir"
    ],
    [
     0,
     1,
     2,
     3
    ],
    "Fractionner les repas les rend plus faciles à avaler et à digérer. La diététicienne peut vous aider."
   ],
   [
    "d2",
    "u",
    "Pourquoi se peser chaque semaine ?",
    [
     "Pour repérer tôt une perte de poids et adapter l'alimentation",
     "Pour ajuster la dose de rayons",
     "Pour vérifier l'effet du traitement sur la tumeur",
     "Parce qu'une perte de poids est souhaitable pendant le traitement"
    ],
    [
     0
    ],
    "Garder son poids aide à mieux supporter le traitement."
   ],
   [
    "d3",
    "u",
    "Avant une séance pour l'estomac ou le pancréas :",
    [
     "Respecter la consigne du centre : un délai sans manger est parfois demandé",
     "Manger un repas copieux juste avant",
     "Rester à jeun toute la journée",
     "Boire une boisson gazeuse"
    ],
    [
     0
    ],
    "Un estomac dans le même état à chaque séance rend le traitement plus précis."
   ],
   [
    "d4",
    "m",
    "Vous avez des nausées. Qu'est-ce qui aide ?",
    [
     "Le traitement anti-nauséeux prescrit, pris en prévention",
     "Boire par petites gorgées",
     "Des aliments froids ou peu odorants",
     "S'allonger juste après le repas",
     "Boire beaucoup moins"
    ],
    [
     0,
     1,
     2
    ],
    "Les anti-nauséeux sont plus efficaces pris avant que les nausées s'installent. Restez assis un moment après le repas."
   ],
   [
    "d5",
    "m",
    "Qui peut vous aider à maintenir votre alimentation ?",
    [
     "La diététicienne",
     "L'équipe médicale, qui peut prescrire des compléments",
     "Vos proches, pour les courses et les repas",
     "L'assistante sociale, pour une aide à domicile"
    ],
    [
     0,
     1,
     2,
     3
    ],
    "Tous peuvent jouer un rôle. N'hésitez pas à demander de l'aide."
   ]
  ]
 },
 "rectum": {
  "n": "Rectum et anus",
  "i": "Cancers du rectum et du canal anal.",
  "q": [
   [
    "r1",
    "m",
    "Vous avez la diarrhée. Qu'est-ce qui est conseillé ?",
    [
     "Boire abondamment",
     "Limiter fibres dures, crudités et légumes secs, selon les conseils",
     "Prendre le traitement anti-diarrhéique prescrit",
     "Boire moins pour limiter les selles",
     "Manger des pruneaux et des fruits secs"
    ],
    [
     0,
     1,
     2
    ],
    "Boire compense les pertes. Signalez une diarrhée importante à l'équipe."
   ],
   [
    "r2",
    "m",
    "Pour la toilette de la région anale et du périnée :",
    [
     "Eau tiède et savon doux",
     "Séchage en tamponnant",
     "Sous-vêtements amples en coton",
     "Lingettes parfumées",
     "Antiseptique alcoolisé"
    ],
    [
     0,
     1,
     2
    ],
    "La peau de cette région est très fragile pendant le traitement : évitez frottements et produits irritants."
   ],
   [
    "r3",
    "m",
    "Vous êtes en âge d'avoir des enfants. Qu'est-ce qui est vrai ?",
    [
     "La radiothérapie du bassin peut altérer la fertilité",
     "Une conservation de sperme ou d'ovocytes peut être proposée",
     "La question doit être abordée avant la première séance",
     "La fertilité n'est jamais touchée"
    ],
    [
     0,
     1,
     2
    ],
    "Ovaires et testicules sont sensibles aux rayons. Parlez-en dès le début."
   ],
   [
    "r4",
    "u",
    "Pour la vessie, une consigne de remplissage vous est donnée.",
    [
     "La respecter chaque jour de la même façon",
     "Elle ne compte que pour la première séance",
     "Boire un litre de plus juste avant, par sécurité",
     "Vider systématiquement la vessie avant la séance"
    ],
    [
     0
    ],
    "Une vessie remplie de façon reproductible repousse une partie de l'intestin hors du champ."
   ],
   [
    "r5",
    "u",
    "Des mois plus tard, un peu de sang dans les selles :",
    [
     "En parler à votre médecin en précisant la radiothérapie : cela doit être exploré",
     "C'est toujours un effet des rayons, sans examen nécessaire",
     "C'est forcément une récidive",
     "Il faut supprimer définitivement les fibres"
    ],
    [
     0
    ],
    "Cela peut être lié à l'irradiation du rectum, mais doit toujours être vérifié."
   ]
  ]
 },
 "gyneco": {
  "n": "Gynécologie",
  "i": "Col de l'utérus, endomètre, vulve, avec ou sans curiethérapie.",
  "q": [
   [
    "y1",
    "u",
    "À quoi servent les dilatateurs vaginaux après le traitement ?",
    [
     "À éviter que le vagin ne se rétrécisse ou ne se colle",
     "À remplacer les rapports sexuels",
     "À préparer la curiethérapie",
     "À traiter les infections"
    ],
    [
     0
    ],
    "Utilisés régulièrement, en commençant quelques semaines après la fin selon les conseils de l'équipe, ils préservent le confort lors des examens et de la vie intime."
   ],
   [
    "y2",
    "m",
    "Concernant la vie sexuelle après le traitement :",
    [
     "Elle peut reprendre une fois l'inflammation passée",
     "Un lubrifiant peut aider en cas de sécheresse",
     "Vous ne transmettez aucun rayonnement à votre partenaire",
     "Il est utile d'en parler à l'équipe en cas de difficulté",
     "Elle est déconseillée à vie"
    ],
    [
     0,
     1,
     2,
     3
    ],
    "Sécheresse, douleur, appréhension : des solutions existent."
   ],
   [
    "y3",
    "u",
    "Après une curiethérapie gynécologique où la source est retirée en fin de séance :",
    [
     "Vous n'êtes pas radioactive",
     "Vous êtes radioactive pendant une semaine",
     "Il faut éviter les enfants pendant un mois",
     "Il faut dormir seule pendant tout le traitement"
    ],
    [
     0
    ],
    "Avec ces techniques, aucune radioactivité ne persiste après la séance."
   ],
   [
    "y4",
    "m",
    "Vous n'étiez pas ménopausée avant le traitement. Qu'est-ce qui est vrai ?",
    [
     "Une ménopause peut survenir si les ovaires reçoivent des rayons",
     "Des traitements peuvent soulager les symptômes, selon le type de cancer",
     "Une préservation de la fertilité peut se discuter avant le traitement",
     "Les bouffées de chaleur sont un signe de récidive"
    ],
    [
     0,
     1,
     2
    ],
    "Abordez la question avant de commencer : les options dépendent de votre âge et de votre cancer."
   ],
   [
    "y5",
    "m",
    "Brûlures urinaires ou diarrhée pendant le traitement :",
    [
     "Boire 1,5 à 2 litres par jour, sauf avis contraire",
     "En parler à l'équipe lors des séances",
     "Boire moins pour limiter les envies",
     "Interrompre le traitement quelques jours de vous-même"
    ],
    [
     0,
     1
    ],
    "Ces effets sont fréquents et se soulagent. N'interrompez jamais les séances sans avis médical."
   ]
  ]
 },
 "vessie": {
  "n": "Vessie",
  "i": "Radiothérapie de la vessie.",
  "q": [
   [
    "v1",
    "u",
    "Combien boire chaque jour ?",
    [
     "Environ 1,5 à 2 litres, répartis dans la journée, sauf contre-indication",
     "Le moins possible, pour reposer la vessie",
     "Uniquement pendant les repas",
     "Uniquement le soir"
    ],
    [
     0
    ],
    "Bien boire limite les irritations et les infections."
   ],
   [
    "v2",
    "m",
    "Quelles boissons peuvent irriter la vessie ?",
    [
     "Le café",
     "Le thé",
     "L'alcool",
     "Les boissons gazeuses",
     "L'eau plate"
    ],
    [
     0,
     1,
     2,
     3
    ],
    "Les limiter pendant le traitement peut réduire les brûlures et les envies pressantes."
   ],
   [
    "v3",
    "u",
    "La consigne de remplissage de la vessie avant la séance :",
    [
     "Elle se respecte exactement, chaque jour",
     "Elle ne compte que pour la première séance",
     "Elle peut s'adapter selon votre confort",
     "Elle ne concerne que la séance de repérage"
    ],
    [
     0
    ],
    "Le volume de la vessie modifie sa position : il doit être le même à chaque séance."
   ],
   [
    "v4",
    "m",
    "Quels signes nécessitent un avis rapide ?",
    [
     "Fièvre avec brûlures urinaires",
     "Caillots ou sang abondant dans les urines",
     "Impossibilité d'uriner",
     "Envies un peu plus fréquentes"
    ],
    [
     0,
     1,
     2
    ],
    "Infection, saignement important et blocage des urines doivent être pris en charge sans attendre. Des envies plus fréquentes sont, elles, attendues."
   ],
   [
    "v5",
    "u",
    "Le tabac et la vessie :",
    [
     "Le tabac est le principal facteur de risque de récidive : l'arrêt est fortement conseillé",
     "Il n'y a pas de lien entre tabac et vessie",
     "Le tabac ne compte qu'avant le diagnostic",
     "Le tabac réduit les brûlures urinaires"
    ],
    [
     0
    ],
    "Les substances du tabac passent dans les urines et agressent la vessie. Une aide au sevrage peut vous être proposée."
   ]
  ]
 },
 "peau": {
  "n": "Peau",
  "i": "Cancers de la peau traités par radiothérapie.",
  "q": [
   [
    "k1",
    "u",
    "Une croûte se forme sur la zone traitée.",
    [
     "La laisser tomber seule",
     "L'enlever délicatement après la douche",
     "La gratter si elle démange",
     "Appliquer de l'alcool pour l'assécher"
    ],
    [
     0
    ],
    "Retirer une croûte retarde la cicatrisation et favorise l'infection."
   ],
   [
    "k2",
    "u",
    "Pour protéger la zone :",
    [
     "Les pansements conseillés par l'équipe, sans adhésif fort sur la peau traitée",
     "Un sparadrap adhésif collé directement sur la zone",
     "Aucun pansement, même si la zone suinte et frotte",
     "Un film plastique pour garder l'humidité"
    ],
    [
     0
    ],
    "Retirer un adhésif arrache la peau fragile."
   ],
   [
    "k3",
    "u",
    "Pour vous raser près de la zone traitée :",
    [
     "Un rasoir électrique",
     "Un rasoir à lame",
     "Une crème dépilatoire",
     "La cire"
    ],
    [
     0
    ],
    "Le rasoir électrique évite coupures et irritations, sans après-rasage alcoolisé."
   ],
   [
    "k4",
    "m",
    "Quelles protections contre le soleil ?",
    [
     "Vêtements couvrants ou chapeau",
     "Crème solaire d'indice élevé sur les zones découvertes",
     "Éviter les heures les plus chaudes",
     "Protection seulement l'été qui suit le traitement"
    ],
    [
     0,
     1,
     2
    ],
    "La zone traitée reste sensible, et le soleil est la principale cause des cancers de la peau : la protection vaut pour toujours."
   ],
   [
    "k5",
    "u",
    "Quelle surveillance après la guérison ?",
    [
     "Un examen régulier de toute la peau par le dermatologue",
     "Aucune surveillance",
     "Seulement la zone traitée",
     "Une prise de sang annuelle"
    ],
    [
     0
    ],
    "Avoir eu un cancer de la peau augmente le risque d'en avoir un autre ailleurs."
   ]
  ]
 },
 "os": {
  "n": "Métastases osseuses",
  "i": "Radiothérapie antalgique des os.",
  "q": [
   [
    "b1",
    "u",
    "La douleur augmente les premiers jours.",
    [
     "C'est possible et passager : continuer les antalgiques et en parler à l'équipe",
     "Le traitement est inefficace",
     "Il faut arrêter les antalgiques pour juger de l'effet",
     "Il faut interrompre les séances"
    ],
    [
     0
    ],
    "Une poussée douloureuse transitoire est possible au début."
   ],
   [
    "b2",
    "u",
    "En combien de temps la douleur diminue-t-elle en général ?",
    [
     "En deux à quatre semaines",
     "Dès la première séance",
     "Après six mois",
     "Elle ne diminue qu'avec la morphine"
    ],
    [
     0
    ],
    "L'effet est progressif : ne réduisez pas vos antalgiques sans avis médical."
   ],
   [
    "b3",
    "m",
    "Quels signes doivent faire appeler le 15 immédiatement ?",
    [
     "Faiblesse soudaine des jambes",
     "Engourdissement ou perte de sensibilité des jambes",
     "Difficulté à uriner ou à retenir les selles",
     "Fatigue en fin de journée"
    ],
    [
     0,
     1,
     2
    ],
    "Ces signes peuvent traduire une compression de la moelle épinière, qui se traite en urgence."
   ],
   [
    "b4",
    "m",
    "L'os traité est fragilisé. Que conseille-t-on ?",
    [
     "Éviter le port de charges lourdes",
     "Garder une activité adaptée, selon les conseils de l'équipe",
     "Rester totalement immobile",
     "Muscler intensément la zone"
    ],
    [
     0,
     1
    ],
    "L'immobilité complète affaiblit. Une activité adaptée reste bénéfique, en ménageant l'os atteint."
   ],
   [
    "b5",
    "u",
    "On vous propose une seule séance au lieu de plusieurs.",
    [
     "Pour soulager la douleur, elle est souvent aussi efficace qu'un traitement plus long",
     "Elle est moins efficace : c'est un traitement d'attente",
     "Elle est réservée aux personnes âgées",
     "Elle empêche toute nouvelle irradiation de la zone"
    ],
    [
     0
    ],
    "Selon la situation, un traitement court soulage souvent aussi bien, avec moins de déplacements. Une nouvelle irradiation reste possible si besoin."
   ]
  ]
 },
 "lymphome": {
  "n": "Lymphomes",
  "i": "Radiothérapie des lymphomes, souvent après une chimiothérapie.",
  "q": [
   [
    "m1",
    "u",
    "Fièvre pendant le traitement, après une chimiothérapie :",
    [
     "Elle doit être évaluée rapidement : les défenses peuvent être diminuées",
     "Elle est habituelle pendant la radiothérapie",
     "Un antipyrétique suffit, sans avis médical",
     "Elle montre que le traitement agit"
    ],
    [
     0
    ],
    "Après une chimiothérapie, une infection peut évoluer vite."
   ],
   [
    "m2",
    "u",
    "Après une irradiation du cou, quelle surveillance ?",
    [
     "Un dosage régulier de la thyroïde, par prise de sang",
     "Une IRM cérébrale chaque année",
     "Une radiographie des poumons chaque mois",
     "Aucune surveillance particulière"
    ],
    [
     0
    ],
    "La thyroïde peut ralentir des années après. Une simple prise de sang permet de le repérer et de le traiter."
   ],
   [
    "m3",
    "m",
    "Après une irradiation du thorax, qu'est-ce qui protège votre santé à long terme ?",
    [
     "Arrêter de fumer",
     "Contrôler tension, cholestérol et sucre",
     "Pratiquer une activité physique",
     "Signaler un essoufflement ou une douleur thoracique à l'effort",
     "Éviter toute radiographie"
    ],
    [
     0,
     1,
     2,
     3
    ],
    "L'irradiation du thorax augmente le risque cardiaque à long terme : contrôler les autres facteurs de risque le réduit."
   ],
   [
    "m4",
    "u",
    "Vous avez été irradiée au thorax à un jeune âge. Pour le dépistage du sein :",
    [
     "Un dépistage adapté, souvent plus précoce, peut vous être proposé",
     "Le dépistage habituel à partir de 50 ans suffit",
     "La mammographie est contre-indiquée",
     "Aucun suivi n'est nécessaire"
    ],
    [
     0
    ],
    "Le suivi tient compte de l'âge au moment du traitement et des zones irradiées."
   ]
  ]
 }
};
