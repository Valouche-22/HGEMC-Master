import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  Loader2,
  HelpCircle,
  PenTool,
  Timer,
  RefreshCw,
  Key,
  Wifi,
  Share2,
  Download,
  Copy,
  ShieldCheck,
  Smartphone,
  Map,
  GraduationCap,
  Trash2,
  LayoutGrid
} from 'lucide-react';


// ============================================================================
// HGEMC Maître — Données histoire, géographie, EMC (CM2, CM5, CM7)
// Même moteur et mêmes schémas que les autres Maîtres. Contenus notionnels
// uniquement, fidèles aux cours manuscrits de Valentin, complétés par les
// diaporamas du Digipad HG-EMC (Mme Le Callonnec Friard, ISFEC Bretagne).
// ===========================================================================

const NATURES_SHEETS = [
  {
    "id": "humanite-civilisation",
    "name": "Humanité et civilisation : le cadre du cours",
    "shortName": "Cadre",
    "category": "variable",
    "summary": "Deux définitions fondatrices, un cadre spatio-temporel (environ 3 millions d'années à 476 ap. J.-C., de l'Afrique à la Gaule) et une problématique : comment des sociétés organisées se sont-elles construites, et en quoi la Grèce et Rome sont-elles des matrices discutées de l'Occident ?",
    "pitfalls": [
      "476 est ap. J.-C., jamais av. J.-C.",
      "Une civilisation sans écriture n'est pas forcément « barbare ».",
      "Humanité = espèce ET culture, pas seulement biologie."
    ],
    "cours": "Le cours s'ouvre sur deux découvertes qui montrent l'ancienneté de l'art humain. En 1940, trois adolescents et un chien découvrent la grotte de Lascaux, dont les peintures ont plus de 17 000 ans. En 1994, la grotte Chauvet-Pont d'Arc révèle des peintures encore plus vieilles : environ 36 000 ans. Le fil du cours est alors clair : comment est-on passé d'une société nomade de chasseurs-cueilleurs à l'agriculture, puis aux premières cités et aux premières démocraties ?\n\nDéfinition à apprendre telle quelle — humanité : « Au sens biologique, l'humanité représente le genre homo. Pour identifier les variantes homo, les chercheurs analysent le développement du cerveau, les outils, la maîtrise du feu et la bipédie. Au sens culturel, c'est l'humain : le langage, la pensée, l'art, la transmission du savoir. L'humanité représente une espèce et une culture. » Autrement dit, être humain ne se réduit pas à un corps : c'est aussi transmettre, parler, créer.\n\nDéfinition à apprendre telle quelle — civilisation : « Ensemble de sociétés qui partagent une langue, une religion, des techniques, des institutions dans un espace et un temps donné. Les historiens retiennent plusieurs critères : les organisations politiques, la sédentarité et l'urbanisation, une économie complexe, une hiérarchie sociale, des systèmes religieux et souvent l'écriture. Une civilisation qui n'a pas d'écriture n'est pas obligatoirement barbare. » Le dernier point est essentiel : l'écriture est un critère fréquent, pas une condition absolue, et le mot « barbare » est un jugement à déconstruire, pas une catégorie scientifique.\n\nLe cadre spatio-temporel du cours va d'environ 3 millions d'années av. J.-C. à 476 ap. J.-C. Trois civilisations sont datées dans les notes : la civilisation grecque (VIIIe siècle av. J.-C. – 146 av. J.-C., date de la conquête romaine de la Grèce), la civilisation romaine (753 av. J.-C. – 476 ap. J.-C., chute de l'Empire romain d'Occident) et la civilisation celtique (VIIIe siècle av. J.-C. jusqu'à l'an 0 environ). Le parcours géographique suit une flèche : Afrique, berceau de l'humanité, puis Proche-Orient, puis bassin méditerranéen, jusqu'à la Gaule.\n\nLa problématique du cours est à savoir reformuler : en quoi l'étude des origines de l'humanité et des civilisations méditerranéennes antiques permet-elle de comprendre la construction progressive de sociétés organisées, et dans quelle mesure la Grèce et Rome constituent-elles des matrices, discutées et interrogées par la recherche, des héritages politiques et culturels de l'Occident ? Le mot « matrices » signifie qu'elles ont engendré des formes (démocratie, droit, citoyenneté) reprises ensuite, mais « discutées » rappelle que cet héritage est sélectif et critiqué : la démocratie athénienne excluait la majorité des habitants, et Rome a conquis par la violence.",
    "items": [
      {
        "title": "Humanité (définition du cours)",
        "desc": "« Au sens biologique, l'humanité représente le genre homo. Au sens culturel, c'est l'humain : le langage, la pensée, l'art, la transmission du savoir. L'humanité représente une espèce et une culture. »",
        "words": "genre homo, bipédie, feu, langage, art, transmission",
        "example": "Les peintures de Chauvet (36 000 ans) relèvent de l'humanité au sens culturel : l'art et la transmission."
      },
      {
        "title": "Civilisation (définition du cours)",
        "desc": "« Ensemble de sociétés qui partagent une langue, une religion, des techniques, des institutions dans un espace et un temps donné. » Critères : organisation politique, sédentarité, urbanisation, économie complexe, hiérarchie sociale, religion et souvent écriture.",
        "words": "langue, institutions, sédentarité, urbanisation, hiérarchie",
        "example": "La civilisation celtique (VIIIe s. av. J.-C. – an 0) existe sans écriture propre généralisée, sans être « barbare »."
      },
      {
        "title": "Cadre spatio-temporel",
        "desc": "Environ 3 millions d'années av. J.-C. à 476 ap. J.-C. ; Afrique → Proche-Orient → bassin méditerranéen → Gaule.",
        "words": "3 Ma, 476 ap. J.-C., Afrique, Méditerranée, Gaule",
        "example": "Grecque : VIIIe s. av. J.-C. – 146 av. J.-C. ; romaine : 753 av. J.-C. – 476 ap. J.-C."
      },
      {
        "title": "Problématique",
        "desc": "Comprendre la construction progressive de sociétés organisées et interroger la Grèce et Rome comme matrices discutées des héritages politiques et culturels de l'Occident.",
        "words": "sociétés organisées, matrices, héritages, discutées",
        "example": "La démocratie athénienne est un héritage revendiqué, mais elle excluait femmes, esclaves et métèques."
      }
    ]
  },
  {
    "id": "hominisation",
    "name": "Hominisation et peuplement de la Terre",
    "shortName": "Hominisation",
    "category": "variable",
    "summary": "Devenir humain est un processus progressif : bipédie, outils, langage, pratiques funéraires n'apparaissent pas en même temps. De Lucy (3,2 Ma) à Homo sapiens (environ 300 000 ans, en Afrique), puis diffusion progressive sur la planète.",
    "pitfalls": [
      "Les grands singes sont nos cousins, pas nos ancêtres.",
      "Homo sapiens apparaît en Afrique il y a environ 300 000 ans et se diffuse progressivement : il n'est pas « né en parallèle partout ».",
      "Les critères d'humanité n'apparaissent pas tous en même temps."
    ],
    "cours": "L'hominisation désigne le processus long et progressif par lequel des primates deviennent humains : acquisition de la bipédie, développement du cerveau, fabrication d'outils, langage, maîtrise du feu et pratiques funéraires. Les paléontologues distinguent les hommes des grands singes : ce ne sont pas nos ancêtres mais nos cousins, issus d'ancêtres communs. Tous ces critères ne sont pas apparus en même temps mais se sont mis en place progressivement, sur des millions d'années.\n\nPlusieurs espèces jalonnent ce parcours. Lucy, Australopithecus afarensis, retrouvée en Éthiopie, date d'environ 3,2 millions d'années : les australopithèques mesuraient environ 1 mètre et étaient déjà bipèdes, avec un petit cerveau. Homo habilis, il y a environ 2,4 millions d'années, fabrique les premiers outils taillés. Homo erectus, il y a environ 1,8 million d'années, est le premier à sortir d'Afrique ; la taille du cerveau augmente et la bipédie devient totale. Homo sapiens, notre espèce, apparaît en Afrique il y a environ 300 000 ans, avec l'art et le langage pleinement développés.\n\nC'est en Afrique que l'on retrouve les vestiges les plus anciens de l'humanité. Les travaux de Jean-Jacques Hublin sur des fossiles retrouvés au Maroc (Jebel Irhoud), datés d'environ 300 000 ans, montrent que les premiers Homo sapiens n'étaient pas localisés dans un seul « jardin d'Éden » d'Afrique de l'Est, mais présents dans plusieurs régions du continent africain. Il faut corriger une formulation trompeuse : cela ne veut pas dire qu'Homo sapiens est « né en parallèle à plusieurs endroits du globe ». L'espèce naît en Afrique, puis se diffuse progressivement hors d'Afrique, par vagues, vers le Proche-Orient, l'Europe, l'Asie et bien plus tard l'Amérique et l'Océanie.\n\nPour identifier les variantes du genre Homo, les chercheurs analysent le développement du cerveau, les outils, la maîtrise du feu et la bipédie, auxquels s'ajoutent le langage et les pratiques funéraires : enterrer ses morts suppose une pensée symbolique, une conscience de la mort. C'est ce qui relie l'hominisation à la définition de l'humanité : une espèce biologique qui devient aussi une culture, capable de transmettre un savoir d'une génération à l'autre.",
    "items": [
      {
        "title": "Hominisation",
        "desc": "Processus long et progressif par lequel des primates deviennent humains : bipédie, cerveau, outils, langage, feu, pratiques funéraires, sans apparition simultanée.",
        "words": "processus, progressif, bipédie, outils, langage",
        "example": "Lucy est bipède avec un petit cerveau : les critères ne viennent pas ensemble."
      },
      {
        "title": "Lucy",
        "desc": "Australopithecus afarensis, retrouvée en Éthiopie, environ 3,2 millions d'années ; environ 1 mètre, bipède.",
        "words": "Éthiopie, 3,2 Ma, australopithèque",
        "example": "Elle prouve que la bipédie précède le gros cerveau."
      },
      {
        "title": "Homo habilis / Homo erectus",
        "desc": "Habilis (environ 2,4 Ma) : premiers outils taillés. Erectus (environ 1,8 Ma) : sortie d'Afrique, cerveau plus gros, bipédie totale.",
        "words": "2,4 Ma outils, 1,8 Ma sortie d'Afrique",
        "example": "Erectus est le premier Homo présent hors d'Afrique."
      },
      {
        "title": "Homo sapiens",
        "desc": "Notre espèce, apparue en Afrique il y a environ 300 000 ans (fossiles du Maroc étudiés par Jean-Jacques Hublin), puis diffusion progressive dans le monde.",
        "words": "300 000 ans, Afrique, Maroc, Hublin, diffusion",
        "example": "Pas de naissance « en parallèle partout » : origine africaine, diffusion ensuite."
      }
    ]
  },
  {
    "id": "paleolithique",
    "name": "Habiter et vivre au Paléolithique",
    "shortName": "Paléolithique",
    "category": "variable",
    "summary": "Nomades chasseurs-cueilleurs-pêcheurs, les humains du Paléolithique maîtrisent le feu vers 400 000 ans et créent un art pariétal majeur (Chauvet 36 000 ans, Lascaux plus de 17 000 ans). Pincevent et les sépultures montrent une vie sociale et symbolique riche.",
    "pitfalls": [
      "Paléolithique = pierre taillée, pas pierre polie (néolithique).",
      "Nomade ne veut pas dire sans organisation ni culture.",
      "Le feu est maîtrisé vers 400 000 ans, bien avant Homo sapiens en Europe."
    ],
    "cours": "Le Paléolithique, littéralement l'âge de la pierre taillée, est la plus longue période de l'histoire humaine. Les hommes préhistoriques chassaient (rennes, bisons, mammouths), pêchaient (saumons, truites) et pratiquaient la cueillette (fruits, baies, feuilles, champignons, céréales sauvages). Ne produisant pas leur nourriture, ils se déplaçaient au rythme des saisons et des troupeaux : ils étaient nomades, vivant en petits groupes dans des campements temporaires, des abris sous roche ou des grottes.\n\nVers 400 000 ans avant notre ère, ils maîtrisent le feu, ce qui modifie profondément les conditions de vie : cuisson des aliments (qui facilite la digestion), lumière, chaleur, protection contre les bêtes sauvages et lieu de rassemblement du groupe. Le feu est donc à la fois une technique et un facteur de sociabilité.\n\nÀ cette époque apparaissent aussi les premières créations artistiques : peintures, sculptures, gravures, dessins. L'art pariétal (sur les parois des grottes) en est la forme la plus célèbre : Chauvet-Pont d'Arc, découverte en 1994, environ 36 000 ans ; Lascaux, découverte en 1940 par trois adolescents et un chien, plus de 17 000 ans. Jean Clottes, dans Pourquoi l'art préhistorique ? (2011), montre que cet art n'est pas une simple décoration : il témoigne d'une pensée symbolique, peut-être de rituels. Les sépultures vont dans le même sens : enterrer un mort avec des objets suppose des croyances et une pensée de l'au-delà.\n\nL'archéologie permet de reconstituer ces modes de vie, par exemple sur le site de Pincevent, en Seine-et-Marne : on y a retrouvé des foyers, des ateliers de taille du silex, des sagaies, des traces de peaux travaillées et de viande découpée. Pincevent montre un campement organisé de chasseurs de rennes, avec une répartition des tâches. Le Paléolithique n'est donc pas un âge de « sauvagerie » : c'est une société nomade, technique, artistique et symbolique, mais qui ne produit pas encore sa nourriture.",
    "items": [
      {
        "title": "Paléolithique",
        "desc": "Âge de la pierre taillée : chasse, pêche, cueillette, nomadisme, petits groupes, campements temporaires.",
        "words": "pierre taillée, nomade, chasse-cueillette-pêche",
        "example": "Chasse du renne et du mammouth, pêche du saumon, cueillette de baies."
      },
      {
        "title": "Maîtrise du feu",
        "desc": "Vers 400 000 ans : cuisson, lumière, chaleur, protection, rassemblement du groupe.",
        "words": "400 000 ans, cuisson, lumière",
        "example": "Le feu transforme l'alimentation et la vie sociale."
      },
      {
        "title": "Art pariétal",
        "desc": "Peintures, gravures et sculptures sur parois de grottes, témoins d'une pensée symbolique (Jean Clottes, 2011).",
        "words": "Chauvet 36 000 ans, Lascaux 17 000 ans",
        "example": "Lascaux découverte en 1940, Chauvet en 1994."
      },
      {
        "title": "Pincevent",
        "desc": "Site de Seine-et-Marne : foyers, taille du silex, sagaies, peaux, viande ; campement organisé de chasseurs de rennes.",
        "words": "Seine-et-Marne, foyer, silex, sagaies",
        "example": "Preuve archéologique d'une organisation sociale paléolithique."
      }
    ]
  },
  {
    "id": "neolithique",
    "name": "La « révolution » néolithique et la sédentarisation",
    "shortName": "Néolithique",
    "category": "variable",
    "summary": "À partir d'environ 10 000 av. J.-C. dans le Croissant fertile, agriculture et élevage entraînent sédentarisation, villages, poterie, pierre polie et inégalités naissantes. « Révolution » de Childe (1936), mais lente : plusieurs milliers d'années.",
    "pitfalls": [
      "Révolution néolithique = changement majeur mais très lent, pas un événement brutal.",
      "Elle ne se diffuse pas partout pareil ni en même temps.",
      "Sédentarisation : conséquence de l'agriculture, pas un choix du jour au lendemain."
    ],
    "cours": "Vers 10 000 av. J.-C. commence le Néolithique, l'âge de la pierre polie. Dans le Croissant fertile, au Proche-Orient (Mésopotamie notamment, vers 10 000-9 000 av. J.-C.), des groupes humains domestiquent les plantes (blé, orge) et font les premiers élevages (mouton, chèvre, puis bœuf et porc). D'autres foyers apparaissent indépendamment, en Chine et en Amérique, et l'agriculture se diffuse ensuite, atteignant l'Europe vers 5 500 av. J.-C. Cette diffusion n'est ni uniforme ni simultanée : elle ne se fait « pas partout pareil », certains groupes restant longtemps chasseurs-cueilleurs.\n\nCe développement de l'agriculture et de l'élevage lance le processus de sédentarisation : l'homme n'a plus besoin de se déplacer pour se nourrir. La sédentarisation est donc le passage d'un mode de vie nomade à une installation durable en un lieu, rendue possible par la production de nourriture et le stockage des récoltes. Elle entraîne les premiers villages, des maisons en dur, la poterie pour stocker et cuire, les outils en pierre polie, et bientôt des inégalités naissantes : ceux qui possèdent terres, troupeaux et réserves ne vivent plus comme les autres, et il faut organiser la répartition, la défense et les échanges.\n\nLe préhistorien Vere Gordon Childe, dans Man Makes Himself (1936), estime que le Néolithique est un changement majeur et lui attribue le terme de « révolution », car il transforme radicalement le rapport des humains à la nature : de prédateurs, ils deviennent producteurs. En revanche, cette notion a été débattue par les historiens en raison de son évolution très lente, qui a duré plusieurs milliers d'années, contre la Révolution industrielle qui, elle, s'est faite en seulement un siècle. Il faut donc employer le mot « révolution » avec prudence : révolution par l'ampleur des conséquences, pas par la rapidité.\n\nLe Néolithique prépare tout ce qui suit : surplus agricoles, villages qui deviennent des villes, spécialisation des tâches, hiérarchie sociale. Sans sédentarisation et sans surplus, pas de cités-États ni d'écriture comptable : c'est le chaînon entre les chasseurs-cueilleurs et les premières civilisations.",
    "items": [
      {
        "title": "Révolution néolithique",
        "desc": "Passage, à partir d'environ 10 000 av. J.-C., de la prédation (chasse-cueillette) à la production (agriculture et élevage) ; changement majeur mais lent.",
        "words": "10 000 av. J.-C., Croissant fertile, production",
        "example": "Blé et orge cultivés, mouton et chèvre élevés au Proche-Orient."
      },
      {
        "title": "Sédentarisation",
        "desc": "Installation durable en un lieu, rendue possible par l'agriculture, l'élevage et le stockage ; l'homme n'a plus besoin de se déplacer pour se nourrir.",
        "words": "villages, stockage, poterie, pierre polie",
        "example": "Premiers villages, maisons en dur, réserves de grain."
      },
      {
        "title": "Vere Gordon Childe",
        "desc": "Préhistorien qui forge l'expression « révolution néolithique » dans Man Makes Himself (1936).",
        "words": "1936, Man Makes Himself, révolution",
        "example": "Terme débattu car le processus dure plusieurs milliers d'années."
      },
      {
        "title": "Conséquences sociales",
        "desc": "Surplus, spécialisation, inégalités naissantes, besoin d'organisation : le Néolithique prépare cités et États.",
        "words": "surplus, inégalités, hiérarchie",
        "example": "Propriétaires de terres et de troupeaux face aux autres."
      }
    ]
  },
  {
    "id": "premiers-etats-ecritures",
    "name": "Premiers États et premières écritures",
    "shortName": "États et écritures",
    "category": "variable",
    "summary": "Cités-États de Sumer (cunéiforme vers 3400-3300 av. J.-C., ziggourats, code d'Hammurabi vers 1750) et Égypte pharaonique (hiéroglyphes, Nil). L'écriture naît pour compter, gérer, légiférer ; l'alphabet phénicien, bien plus tard (vers 1050 av. J.-C.), est une autre invention.",
    "pitfalls": [
      "Écriture (vers 3400-3300 av. J.-C.) ≠ alphabet phénicien (vers 1050 av. J.-C.) : ne pas confondre.",
      "L'écriture naît pour compter et gouverner, pas d'abord pour communiquer des récits.",
      "Cité-État : ville et territoire indépendants, avec roi, armée, fiscalité."
    ],
    "cours": "Avec les surplus agricoles et les villages devenus villes, le monde s'organise en cités-États : des villes séparées par des murailles, chacune indépendante, avec son territoire rural, son organisation politique, sa fiscalité (impôts en grain ou en travail), son armée et ses dieux. Une cité-État est donc à la fois une ville et un État : elle se gouverne elle-même et ne reconnaît aucune autorité supérieure. C'est le cas en Mésopotamie, dans le pays de Sumer, entre le Tigre et l'Euphrate.\n\nC'est dans ce contexte de besoin de comptabilité, de religion et de droit qu'on invente l'écriture. Les Sumériens mettent au point l'écriture cunéiforme (en forme de coins imprimés dans l'argile) vers 3400-3300 av. J.-C. : elle sert d'abord à compter les récoltes, les troupeaux et les impôts, à gérer les temples et les palais, puis à fixer les lois et la mémoire du pouvoir. Jean-Jacques Glassner, dans Écrire à Sumer (2000), insiste sur cette naissance administrative de l'écrit. Les ziggourats, temples à étages des cités sumériennes, montrent le lien entre pouvoir politique et religion. Plus tard, vers 1750 av. J.-C., le code d'Hammurabi, roi de Babylone, grave des lois sur une stèle : l'écriture devient aussi un instrument de droit et de légitimité.\n\nEn Égypte, les hiéroglyphes apparaissent à peu près à la même époque, au service du pharaon, roi-dieu, et de l'administration d'un État unifié le long du Nil, dont les crues rythment l'agriculture. Deux modèles coexistent donc : la cité-État mésopotamienne, morcelée, et le royaume égyptien centralisé, mais dans les deux cas l'écriture est liée au pouvoir.\n\nIl faut corriger une confusion fréquente : l'alphabet phénicien n'est pas l'invention de l'écriture. Il apparaît beaucoup plus tard, vers 1050 av. J.-C., chez les Phéniciens, peuple de marchands navigateurs : un système simple d'une vingtaine de signes consonantiques, facile à apprendre et à transmettre. Cet alphabet sera transmis aux Grecs, qui y ajouteront les voyelles, puis aux Étrusques et aux Romains : c'est l'ancêtre de notre alphabet. Retenir la chronologie : écriture cunéiforme vers 3400-3300, alphabet phénicien vers 1050, soit plus de deux mille ans d'écart.",
    "items": [
      {
        "title": "Cité-État",
        "desc": "Ville et territoire rural indépendants, gouvernés par leurs propres institutions (roi, fiscalité, armée, dieux), sans autorité supérieure.",
        "words": "murailles, fiscalité, armée, indépendante",
        "example": "Les cités de Sumer, chacune avec sa ziggourat."
      },
      {
        "title": "Écriture cunéiforme",
        "desc": "Écriture sumérienne en coins sur argile, vers 3400-3300 av. J.-C., née pour compter, gérer, légiférer (Glassner, Écrire à Sumer, 2000).",
        "words": "Sumer, 3400-3300, argile, comptabilité",
        "example": "Comptes de récoltes et d'impôts des temples."
      },
      {
        "title": "Code d'Hammurabi / Égypte",
        "desc": "Hammurabi, roi de Babylone, fait graver ses lois vers 1750 av. J.-C. En Égypte, hiéroglyphes au service du pharaon et de l'État du Nil.",
        "words": "1750, lois, pharaon, Nil, hiéroglyphes",
        "example": "L'écriture comme droit et comme pouvoir."
      },
      {
        "title": "Alphabet phénicien",
        "desc": "Vers 1050 av. J.-C., signes consonantiques simples des marchands phéniciens, transmis aux Grecs (voyelles), aux Étrusques et aux Romains.",
        "words": "1050 av. J.-C., consonnes, Grecs, Romains",
        "example": "Ancêtre de notre alphabet, mais pas l'invention de l'écriture."
      }
    ]
  },
  {
    "id": "cites-grecques-colonisation",
    "name": "Les cités grecques et la colonisation",
    "shortName": "Cités grecques",
    "category": "invariable",
    "summary": "Unité culturelle, diversité politique : des centaines de cités-États (polis) indépendantes, unies par la langue, les dieux et l'alphabet, divisées par les régimes et les guerres. Colonisation VIIIe-VIe s. av. J.-C. (Massalia vers 600), colonies indépendantes de la métropole.",
    "pitfalls": [
      "Une colonie grecque est indépendante de sa métropole, pas une province.",
      "La Grèce antique n'est pas un État unifié : ce sont des cités rivales.",
      "Colonisation : causes variées (terres, tensions, commerce), pas seulement « la politique »."
    ],
    "cours": "Le territoire grec est composé de montagnes et de collines en bord de mer, ce qui fragmente le pays en plusieurs cités-États, les polis, souvent fortifiées, avec un territoire rural avoisinant où l'on cultive le blé et la vigne, et de l'élevage dans les montagnes. Chaque cité-État dispose de ses propres lois, de sa monnaie et de sa propre armée. La Grèce antique n'est donc pas un pays unifié : c'est un monde de cités indépendantes, souvent rivales, qui se font la guerre pour étendre leur domination et leur territoire.\n\nPourtant, ces cités partagent une même civilisation : une langue commune, des dieux communs (ceux du mont Olympe), des sanctuaires partagés comme Delphes, où la Pythie rend les oracles d'Apollon, les Jeux olympiques fondés en 776 av. J.-C. à Olympie, où les cités déposent les armes tous les quatre ans, et un alphabet grec dérivé de l'alphabet phénicien, auquel les Grecs ont ajouté les voyelles. C'est l'unité culturelle dans la diversité politique.\n\nLes régimes politiques varient d'une cité à l'autre : l'oligarchie, où un petit nombre de riches dirige la cité ; la tyrannie, où un dirigeant est arrivé au pouvoir par la force ; la démocratie, du grec démos (le peuple) et cratos (le pouvoir) : le pouvoir au peuple, comme à Athènes au Ve siècle. Sparte, à l'inverse, est le contre-modèle oligarchique et militaire.\n\nEntre le VIIIe et le VIe siècle av. J.-C., les Grecs fondent des colonies tout autour de la Méditerranée et de la mer Noire : vers 500 av. J.-C., on retrouve des cités grecques jusqu'en mer Noire, et le commerce se développe. Les causes sont variées : manque de terres dans des cités surpeuplées, tensions politiques et sociales, recherche de débouchés commerciaux. Les colons fondent une nouvelle cité appelée colonie, avec les mêmes dieux et la même organisation que leur cité d'origine, la métropole, mais la colonie reste indépendante : elle a ses lois, son armée, sa monnaie. Massalia, fondée vers 600 av. J.-C. par des Grecs de Phocée, est l'ancêtre de Marseille. La colonisation diffuse la culture grecque dans toute la Méditerranée, y compris en Gaule du Sud.",
    "items": [
      {
        "title": "Polis / cité-État grecque",
        "desc": "Cité indépendante avec ville fortifiée, territoire rural (blé, vigne, élevage), lois, monnaie et armée propres.",
        "words": "montagnes, mer, indépendante, armée",
        "example": "Athènes, Sparte, Corinthe : des États rivaux, pas un pays."
      },
      {
        "title": "Unité culturelle grecque",
        "desc": "Langue, dieux de l'Olympe, sanctuaires (Delphes), Jeux olympiques (776 av. J.-C.), alphabet dérivé du phénicien.",
        "words": "langue, Olympe, Delphes, Olympie, alphabet",
        "example": "Trêve olympique tous les quatre ans entre cités en guerre."
      },
      {
        "title": "Régimes politiques",
        "desc": "Oligarchie : petit nombre de riches. Tyrannie : dirigeant arrivé par la force. Démocratie : démos + cratos, pouvoir au peuple.",
        "words": "oligarchie, tyrannie, démocratie",
        "example": "Athènes démocratique, Sparte oligarchique et militaire."
      },
      {
        "title": "Colonie grecque",
        "desc": "Nouvelle cité fondée outre-mer (VIIIe-VIe s. av. J.-C.) pour des causes variées (terres, tensions, commerce), indépendante de sa métropole.",
        "words": "Massalia vers 600, métropole, indépendante",
        "example": "Massalia (Marseille), fondée par des Phocéens vers 600 av. J.-C."
      }
    ]
  },
  {
    "id": "democratie-athenienne",
    "name": "Athènes, la cité des citoyens : la démocratie",
    "shortName": "Démocratie athénienne",
    "category": "invariable",
    "summary": "Au Ve siècle av. J.-C., Athènes fait voter directement ses citoyens à l'ecclésia. Citoyenneté étroite (homme, père et mère athéniens, plus de 20 ans, service militaire), Périclès stratège dès 443, misthos pour les fonctions publiques, mais femmes, esclaves et métèques exclus.",
    "pitfalls": [
      "Démocratie athénienne ≠ démocratie pour tous : femmes, esclaves et métèques sont exclus.",
      "Périclès est stratège à partir de 443 av. J.-C. et meurt en 429 ; le misthos est une indemnité, pas un salaire de citoyen à vie.",
      "Citoyen athénien : père ET mère athéniens (loi de 451 av. J.-C.)."
    ],
    "cours": "Athènes est la cité démocratique de référence au Ve siècle av. J.-C. Clisthène lui donne son organisation politique à la fin du VIe siècle (508 av. J.-C.) : les citoyens, égaux devant la loi, gouvernent directement la cité et la défendent. La démocratie athénienne est directe : les citoyens se réunissent à l'ecclésia, l'assemblée du peuple, pour voter les lois, décider de la guerre et de la paix, sans passer par des représentants élus. L'Acropole, colline sacrée coiffée du Parthénon, domine la cité et symbolise sa puissance et sa religion.\n\nMais qui est citoyen ? La citoyenneté est réservée aux hommes nés d'un père et d'une mère athéniens, âgés de plus de 20 ans et ayant réalisé leur service militaire. La loi de 451 av. J.-C., portée à l'époque de Périclès, exigeant deux parents athéniens, réduit le nombre de citoyens. Sont donc exclus du vote et des magistratures : les femmes, les esclaves, les métèques (étrangers domiciliés à Athènes) et les enfants. Les citoyens ne forment qu'une minorité de la population : la démocratie athénienne est à la fois une invention politique majeure, le pouvoir du peuple, et un régime d'exclusion, ce qui nourrit le débat sur l'héritage grec.\n\nPériclès, stratège (général élu) réélu chaque année à partir de 443 av. J.-C. jusqu'à sa mort en 429 av. J.-C., approfondit la démocratie. Il fait voter une indemnité journalière, le misthos, versée aux citoyens qui exercent des fonctions publiques (jurés, magistrats, participants aux institutions), pour que les plus pauvres puissent participer sans perdre leur journée de travail. Cette mesure est critiquée : les cités alliées d'Athènes accusent Périclès de payer les citoyens avec leur argent, le tribut de la ligue de Délos, au lieu d'entretenir l'armée commune. La démocratie athénienne repose ainsi aussi sur la domination d'Athènes sur ses alliés.\n\nMilitairement, Athènes est une puissance navale : ses trières, navires de guerre ramés par les citoyens les plus pauvres, lui donnent la maîtrise de la mer, tandis que les plus riches servent comme cavaliers et les citoyens aisés comme hoplites, fantassins protégés par casque, bouclier et lance. Le lien entre citoyenneté et défense de la cité est donc direct : on vote et on combat.",
    "items": [
      {
        "title": "Démocratie athénienne",
        "desc": "Régime où les citoyens gouvernent directement la cité (ecclésia), du grec démos (peuple) et cratos (pouvoir) ; organisée par Clisthène, approfondie par Périclès.",
        "words": "ecclésia, directe, Clisthène, Ve siècle",
        "example": "Vote des lois et de la guerre par l'assemblée des citoyens."
      },
      {
        "title": "Citoyen athénien",
        "desc": "Homme de plus de 20 ans, né d'un père et d'une mère athéniens (loi de 451 av. J.-C.), ayant fait son service militaire ; il gouverne et défend la cité.",
        "words": "père et mère athéniens, 20 ans, service militaire",
        "example": "Femmes, esclaves et métèques ne votent pas."
      },
      {
        "title": "Périclès et le misthos",
        "desc": "Stratège à partir de 443 av. J.-C., mort en 429 ; indemnité journalière (misthos) pour les fonctions publiques, financée grâce au tribut des alliés.",
        "words": "443-429, stratège, misthos, tribut",
        "example": "Permet aux pauvres de participer, mais critiqué par les alliés."
      },
      {
        "title": "Puissance navale",
        "desc": "Trières ramées par les citoyens pauvres, hoplites fantassins, cavaliers riches : citoyenneté et défense sont liées.",
        "words": "trières, hoplites, cavaliers, mer",
        "example": "Athènes maître de la mer face à Sparte, puissance terrestre."
      }
    ]
  },
  {
    "id": "guerres-monde-grec",
    "name": "Sparte, les guerres grecques et Alexandre",
    "shortName": "Guerres grecques",
    "category": "invariable",
    "summary": "Guerres médiques (Marathon 490, Salamine 480), ligue de Délos (478), guerre du Péloponnèse (431-404, victoire de Sparte), puis Alexandre le Grand (336-323) et l'hellénisme. Hérodote et Thucydide inventent l'histoire.",
    "pitfalls": [
      "Guerre du Péloponnèse : Sparte gagne, Athènes perd (404 av. J.-C.).",
      "Sparte = armée de terre et hoplites ; Athènes = flotte et trières.",
      "Alexandre diffuse la culture grecque : c'est l'hellénisme, pas une simple conquête."
    ],
    "cours": "Sparte est le contre-modèle d'Athènes : une cité oligarchique et militaire, où une minorité de citoyens-soldats, formés dès l'enfance à la discipline, domine une population d'esclaves et de sujets. Là où Athènes parie sur la mer, le commerce et la démocratie, Sparte parie sur la terre, l'armement et le nombre de combattants hoplites. Cette opposition structure l'histoire grecque du Ve siècle.\n\nLes cités grecques s'unissent d'abord contre l'Empire perse lors des guerres médiques : victoire athénienne à Marathon en 490 av. J.-C., puis victoire navale de Salamine en 480 av. J.-C. À partir de 478 av. J.-C., Athènes et ses alliés forment la ligue de Délos, alliance militaire contre les Perses, dont Athènes gère le tribut, l'argent envoyé par les cités pour financer la flotte commune. Peu à peu, la ligue devient un instrument de domination athénienne, ce qui inquiète Sparte et ses alliés de la ligue du Péloponnèse.\n\nLa guerre du Péloponnèse (431-404 av. J.-C.) oppose Athènes et la ligue de Délos à Sparte et la ligue du Péloponnèse (Corinthe, Thèbes, Mégare). Thucydide, historien athénien, en raconte l'histoire vers 400 av. J.-C. : selon lui, Sparte entre en guerre par crainte de voir la puissance athénienne augmenter. Les stratégies s'opposent : Sparte compte sur son armement et ses nombreux combattants pour ravager le territoire athénien ; Athènes, selon Périclès, abandonne sa campagne et compte sur sa puissance navale, car elle est « maître absolu de la mer ». La guerre se termine en 404 av. J.-C. par la défaite d'Athènes : la victoire est remportée par Sparte.\n\nAu IVe siècle, Alexandre le Grand, roi de Macédoine (336-323 av. J.-C.), conquiert l'Empire perse jusqu'à l'Indus et fonde des cités grecques en Orient. Sa conquête diffuse la langue, l'art, la philosophie et les institutions grecques : c'est l'hellénisme, une culture grecque devenue méditerranéenne et orientale. Le monde grec lègue aussi la philosophie, le théâtre, et l'histoire comme discipline, avec Hérodote puis Thucydide, qui cherchent les causes des événements au lieu de s'en tenir aux mythes.",
    "items": [
      {
        "title": "Sparte",
        "desc": "Cité oligarchique et militaire, citoyens-soldats hoplites, puissance terrestre ; contre-modèle d'Athènes.",
        "words": "oligarchie, militaire, hoplites, terre",
        "example": "Armement et nombreux combattants contre la flotte athénienne."
      },
      {
        "title": "Guerres médiques",
        "desc": "Victoires grecques contre les Perses : Marathon (490 av. J.-C.), Salamine (480 av. J.-C.) ; ligue de Délos dès 478.",
        "words": "Marathon 490, Salamine 480, Délos 478",
        "example": "Athènes gère le tribut des alliés pour la flotte commune."
      },
      {
        "title": "Guerre du Péloponnèse",
        "desc": "431-404 av. J.-C., Athènes et ligue de Délos contre Sparte et ligue du Péloponnèse ; victoire de Sparte, racontée par Thucydide.",
        "words": "431-404, Thucydide, défaite d'Athènes",
        "example": "Stratégie navale athénienne contre ravage terrestre spartiate."
      },
      {
        "title": "Alexandre et l'hellénisme",
        "desc": "Alexandre le Grand (336-323 av. J.-C.) conquiert l'Empire perse et diffuse la culture grecque en Orient : l'hellénisme.",
        "words": "336-323, conquête, diffusion culturelle",
        "example": "Langue, art et philosophie grecs de la Méditerranée à l'Indus."
      }
    ]
  },
  {
    "id": "rome-republique-empire",
    "name": "Rome : de la légende à l'Empire",
    "shortName": "Rome",
    "category": "invariable",
    "summary": "Fondation légendaire en 753 av. J.-C. (Romulus), archéologie du Palatin, République (509-27 av. J.-C., Sénat et magistrats), conquêtes méditerranéennes, crise des généraux, Auguste empereur en 27 av. J.-C., chute de l'Occident en 476 ap. J.-C.",
    "pitfalls": [
      "Légende de Romulus ≠ preuve archéologique : distinguer récit et fouilles.",
      "476 ap. J.-C. : chute de l'Empire d'Occident, pas de « Rome » en 476 av. J.-C.",
      "République romaine : Sénat et magistrats, régime aristocratique, pas une démocratie."
    ],
    "cours": "Selon les écrits, la fondation de Rome a lieu en 753 av. J.-C. par Romulus. Rémus et Romulus sont jumeaux, fils de Rhéa Silvia et du dieu Mars, abandonnés sur le Tibre et recueillis par une louve. Devenus adultes, ils veulent fonder une cité à l'endroit où ils ont été recueillis et observent les oiseaux : celui qui en a vu le plus fondera Rome. Ce récit est une légende de fondation, construite après coup pour donner à Rome une origine divine et héroïque : il faut la distinguer de l'archéologie.\n\nL'archéologie raconte une autre histoire, plus lente. Dès le VIIIe siècle av. J.-C., des traces de cabanes existent au pied de la colline du Palatin : des villages de bergers et de paysans occupent les collines au bord du Tibre. Au VIe siècle av. J.-C., les Étrusques, peuple du nord de l'Italie, progressent vers le sud et leurs rois unifient les villages des sept collines : cette ville unifiée devient Rome. Légende et archéologie ne se contredisent pas forcément sur la date, mais elles ne disent pas la même chose : l'une explique l'identité romaine, l'autre reconstitue un processus.\n\nÀ Rome naît ensuite la République (509-27 av. J.-C.) : un régime dominé par les magistrats, élus chaque année (dont les consuls), et par le Sénat, assemblée aristocratique des grandes familles. La république, au sens romain, est donc la « chose publique » gouvernée sans roi, mais ce n'est pas une démocratie : le pouvoir reste largement aux mains des riches, même si les citoyens votent et servent dans l'armée. Rome conquiert d'abord l'Italie entre le VIe et le IIIe siècle av. J.-C., puis, entre le IIIe et le Ier siècle, tout le bassin méditerranéen : guerres puniques contre Carthage, conquête de la Grèce (146 av. J.-C.), guerre des Gaules menée par Jules César (58-50 av. J.-C., victoire d'Alésia en 52 contre Vercingétorix).\n\nCes conquêtes enrichissent Rome mais déstabilisent la République : des rivalités éclatent entre les généraux. En 49 av. J.-C., Jules César affronte Pompée ; César, devenu tout-puissant, est assassiné en 44 av. J.-C. Son héritier Octave affronte Marc Antoine lors de la bataille navale d'Actium en 31 av. J.-C., la gagne, et devient en 27 av. J.-C. le premier empereur sous le nom d'Auguste. L'empire est un régime où un seul homme, l'empereur, concentre le pouvoir sur un vaste territoire conquis, tout en gardant les apparences des institutions républicaines. La pax romana, la paix romaine, s'installe pour plusieurs siècles, jusqu'à la chute de l'Empire romain d'Occident en 476 ap. J.-C.",
    "items": [
      {
        "title": "Fondation de Rome",
        "desc": "Légende : 753 av. J.-C., Romulus et Rémus, fils de Rhéa Silvia et de Mars, louve du Tibre, augure des oiseaux. Archéologie : cabanes du Palatin au VIIIe s., unification étrusque au VIe s.",
        "words": "753, Romulus, louve, Palatin, Étrusques",
        "example": "Distinguer récit légendaire et preuves des fouilles."
      },
      {
        "title": "République romaine",
        "desc": "509-27 av. J.-C. : régime sans roi, dominé par les magistrats (consuls) et le Sénat aristocratique ; citoyens soldats et électeurs.",
        "words": "509-27, Sénat, consuls, aristocratique",
        "example": "« Chose publique », mais pouvoir aux grandes familles."
      },
      {
        "title": "Conquêtes",
        "desc": "Italie (VIe-IIIe s.), puis Méditerranée (IIIe-Ier s.) : guerres puniques contre Carthage, Grèce en 146, Gaule 58-50 (Alésia 52, Vercingétorix).",
        "words": "Carthage, Grèce, César, Alésia",
        "example": "Rome devient maîtresse de la Méditerranée."
      },
      {
        "title": "Empire",
        "desc": "Après César (assassiné en 44) et Actium (31 av. J.-C.), Octave devient Auguste, premier empereur, en 27 av. J.-C. ; pax romana, chute de l'Occident en 476 ap. J.-C.",
        "words": "Auguste 27 av. J.-C., pax romana, 476 ap. J.-C.",
        "example": "Pouvoir concentré, institutions républicaines maintenues en façade."
      }
    ]
  },
  {
    "id": "gaule-romanisation-heritages",
    "name": "Gaule celtique, romanisation et héritages",
    "shortName": "Romanisation",
    "category": "invariable",
    "summary": "La Gaule celtique (peuples, druides, oppida) est conquise par César puis romanisée : villes, voies, aqueducs, latin, droit, religion. Processus lent, inégal, fait d'acculturation ; citoyenneté généralisée par Caracalla en 212 ap. J.-C. Héritages discutés de la Grèce et de Rome.",
    "pitfalls": [
      "Romanisation ≠ remplacement total : c'est une acculturation, avec des mélanges.",
      "Citoyenneté romaine généralisée en 212 ap. J.-C. (édit de Caracalla), pas au Ier siècle.",
      "La Grèce, déjà hellénisée, est moins transformée que la Gaule."
    ],
    "cours": "Avant la conquête romaine, la Gaule est celtique : elle est peuplée de nombreux peuples gaulois, souvent rivaux, sans État unifié. Leur société est hiérarchisée, avec des druides, prêtres et savants qui transmettent oralement les savoirs et rendent la justice, et des oppida, villes fortifiées en hauteur, centres d'artisanat et de commerce. La civilisation celtique, datée dans les notes du VIIIe siècle av. J.-C. jusqu'à l'an 0 environ, n'a pas d'écriture propre généralisée, ce qui ne la rend pas « barbare » : son artisanat, notamment métallique, est remarquable. Au sud, Massalia et les colonies grecques mettent déjà la Gaule en contact avec le monde méditerranéen.\n\nAprès la guerre des Gaules (58-50 av. J.-C.), Rome diffuse son mode de vie dans les provinces conquises, notamment par l'urbanisme : fondation de villes avec forum, temples, thermes, théâtres, construction de voies romaines et d'aqueducs. S'y ajoutent la diffusion de la langue latine, de la culture romaine, du droit romain et de la religion, d'abord le culte impérial, puis, à partir du Ier siècle ap. J.-C., le christianisme. On parle de romanisation : l'adoption progressive, par les populations conquises, des modes de vie, de la langue et des institutions romaines.\n\nCe processus est lent et inégal. La culture grecque, prestigieuse et ancienne, est difficilement influençable : les Romains adoptent même une partie de la culture grecque. En Gaule, au contraire, le mélange culturel se fait vite et efficacement, donnant une culture gallo-romaine. C'est pourquoi on parle aussi d'acculturation : un processus d'échanges et d'adoptions réciproques entre cultures en contact, où la culture dominée transforme aussi celle du dominant, et non un simple remplacement. La romanisation devient complète avec l'extension de la citoyenneté romaine, d'abord accordée aux provinces les plus méritantes et aux notables, puis généralisée à tous les hommes libres de l'Empire par l'édit de Caracalla en 212 ap. J.-C.\n\nLes héritages de la Grèce et de Rome sont réels : démocratie et débat public, philosophie, théâtre, histoire, droit, citoyenneté, langue latine devenue français, urbanisme et voies. Mais la problématique du cours invite à les interroger : héritages sélectifs, construits après coup, qui oublient l'esclavage, l'exclusion des femmes, les conquêtes violentes et les cultures celtiques ou orientales. La Grèce et Rome sont des matrices de l'Occident, mais des matrices discutées, que la recherche réexamine sans cesse.",
    "items": [
      {
        "title": "Gaule celtique",
        "desc": "Peuples gaulois rivaux, druides (prêtres et savants), oppida fortifiés, artisanat et commerce ; VIIIe s. av. J.-C. – an 0 environ.",
        "words": "druides, oppida, peuples, artisanat",
        "example": "Pas d'État unifié, pas d'écriture généralisée, mais une vraie civilisation."
      },
      {
        "title": "Romanisation",
        "desc": "Diffusion progressive du mode de vie romain dans les provinces : urbanisme, voies, aqueducs, latin, droit, religion ; lente et inégale.",
        "words": "villes, voies, latin, droit, pax romana",
        "example": "Gaule vite gallo-romaine, Grèce culturellement résistante."
      },
      {
        "title": "Acculturation",
        "desc": "Échanges et adoptions réciproques entre cultures en contact ; la culture conquise transforme aussi celle du conquérant.",
        "words": "mélange, réciproque, gallo-romain",
        "example": "Rome adopte la culture grecque qu'elle a conquise."
      },
      {
        "title": "Citoyenneté romaine",
        "desc": "Accordée progressivement aux notables et provinces méritantes, puis à tous les hommes libres de l'Empire par l'édit de Caracalla en 212 ap. J.-C.",
        "words": "Caracalla, 212 ap. J.-C., hommes libres",
        "example": "Aboutissement juridique de la romanisation."
      }
    ]
  }
];

const CLASSIC_PITFALLS_MEMO = [
  {
    "word": "476",
    "caseA": "476 av. J.-C. : date à ne jamais écrire pour la chute de Rome.",
    "caseB": "476 ap. J.-C. : chute de l'Empire romain d'Occident, fin du cadre du cours."
  },
  {
    "word": "Écriture et alphabet",
    "caseA": "« L'écriture est inventée en 3000 avec l'alphabet phénicien » : faux, c'est la confusion des notes.",
    "caseB": "Cunéiforme sumérien vers 3400-3300 av. J.-C. ; alphabet phénicien vers 1050 av. J.-C., plus de 2 000 ans plus tard."
  },
  {
    "word": "Colonie grecque",
    "caseA": "Colonie = territoire dépendant de la métropole, comme une colonie moderne.",
    "caseB": "Colonie grecque = cité nouvelle et indépendante, avec ses lois et son armée ; seuls les dieux et la culture la relient à la métropole."
  },
  {
    "word": "Démocratie athénienne",
    "caseA": "« À Athènes, tout le monde vote » : faux.",
    "caseB": "Seuls les citoyens (hommes, père et mère athéniens, plus de 20 ans, service militaire) votent ; femmes, esclaves et métèques sont exclus."
  },
  {
    "word": "Légende et archéologie",
    "caseA": "Romulus et la louve prouvent la fondation de Rome en 753 av. J.-C.",
    "caseB": "La légende dit l'identité romaine ; l'archéologie montre des cabanes au Palatin au VIIIe s. et une unification étrusque au VIe s."
  },
  {
    "word": "Révolution néolithique",
    "caseA": "Révolution = changement brutal en quelques années, partout en même temps.",
    "caseB": "Changement majeur mais lent (plusieurs milliers d'années), diffusé de façon inégale ; Childe forge le terme en 1936."
  },
  {
    "word": "Homo sapiens",
    "caseA": "« Homo sapiens est né en parallèle à plusieurs endroits du globe. »",
    "caseB": "Il apparaît en Afrique il y a environ 300 000 ans (Maroc, Hublin) et se diffuse progressivement dans le monde."
  },
  {
    "word": "Citoyenneté romaine",
    "caseA": "« Au Ier siècle ap. J.-C., tous les provinciaux deviennent citoyens romains. »",
    "caseB": "Extension progressive, puis généralisation à tous les hommes libres par l'édit de Caracalla en 212 ap. J.-C."
  }
];

const STEPS_DATA = [
  {
    "id": 1,
    "title": "Humanité, civilisation et cadre du cours",
    "subtitle": "Définir les mots-clés et situer le parcours, de 3 millions d'années à 476 ap. J.-C.",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Deux définitions, un cadre, une problématique",
        "body": "Accroche : en 1940, trois adolescents et un chien découvrent Lascaux (peintures de plus de 17 000 ans) ; en 1994, Chauvet révèle des peintures d'environ 36 000 ans. Le cours demande comment on passe de chasseurs-cueilleurs nomades à l'agriculture, aux cités et aux démocraties.\n\nHumanité (définition du cours) : « Au sens biologique, l'humanité représente le genre homo. Au sens culturel, c'est l'humain : le langage, la pensée, l'art, la transmission du savoir. L'humanité représente une espèce et une culture. »\n\nCivilisation (définition du cours) : « Ensemble de sociétés qui partagent une langue, une religion, des techniques, des institutions dans un espace et un temps donné. » Critères : organisation politique, sédentarité, urbanisation, économie complexe, hiérarchie sociale, religion et souvent écriture. Une civilisation sans écriture n'est pas obligatoirement barbare.\n\nCadre : environ 3 millions d'années av. J.-C. à 476 ap. J.-C. ; Afrique → Proche-Orient → bassin méditerranéen → Gaule. Grecque : VIIIe s. av. J.-C. – 146 av. J.-C. Romaine : 753 av. J.-C. – 476 ap. J.-C. Celtique : VIIIe s. av. J.-C. – an 0 environ.\n\nÀ retenir : la problématique interroge la construction progressive de sociétés organisées et la Grèce et Rome comme matrices discutées des héritages de l'Occident.",
        "tip": "Apprends les deux définitions mot pour mot : ce sont des questions probables de l'épreuve."
      },
      {
        "type": "qcm",
        "natureId": "humanite-civilisation",
        "prompt": "Selon la définition du cours, l'humanité représente…",
        "options": [
          "Uniquement un ensemble de techniques",
          "Une espèce et une culture",
          "Uniquement une espèce biologique"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Au sens biologique, le genre homo ; au sens culturel, langage, pensée, art, transmission : une espèce et une culture.",
        "explanationWrong": "Au sens biologique, le genre homo ; au sens culturel, langage, pensée, art, transmission : une espèce et une culture.",
        "testTip": "Au sens biologique, le genre homo ; au sens culturel, langage, pensée, art, transmission : une espèce et une culture."
      },
      {
        "type": "qcm",
        "natureId": "humanite-civilisation",
        "prompt": "Quel énoncé correspond à la définition du cours de la civilisation ?",
        "options": [
          "Un ensemble de sociétés partageant langue, religion, techniques et institutions dans un espace et un temps donné",
          "Un État unifié dirigé par un roi",
          "Un peuple qui possède obligatoirement l'écriture"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! C'est la définition des notes ; l'écriture est un critère fréquent, pas obligatoire.",
        "explanationWrong": "C'est la définition des notes ; l'écriture est un critère fréquent, pas obligatoire.",
        "testTip": "C'est la définition des notes ; l'écriture est un critère fréquent, pas obligatoire."
      },
      {
        "type": "clickword",
        "natureId": "humanite-civilisation",
        "prompt": "Clique sur la date correcte de la chute de l'Empire romain d'Occident.",
        "tokens": [
          "753 av. J.-C.",
          "146 av. J.-C.",
          "476 ap. J.-C.",
          "476 av. J.-C."
        ],
        "correctIndex": 2,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! 476 ap. J.-C. : c'est la fin du cadre du cours. 753 av. J.-C. = fondation légendaire de Rome, 146 av. J.-C. = conquête de la Grèce.",
        "explanationWrong": "476 ap. J.-C. : c'est la fin du cadre du cours. 753 av. J.-C. = fondation légendaire de Rome, 146 av. J.-C. = conquête de la Grèce.",
        "testTip": "476 ap. J.-C. : c'est la fin du cadre du cours. 753 av. J.-C. = fondation légendaire de Rome, 146 av. J.-C. = conquête de la Grèce."
      },
      {
        "type": "duel",
        "natureId": "humanite-civilisation",
        "word": "civilisation sans écriture",
        "sentenceA": "Une civilisation qui n'a pas d'écriture n'est pas obligatoirement barbare.",
        "sentenceB": "Une civilisation sans écriture est obligatoirement barbare.",
        "prompt": "Quelle phrase reprend le cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Le cours refuse le jugement « barbare » : la civilisation celtique en est l'exemple.",
        "explanationWrong": "Le cours refuse le jugement « barbare » : la civilisation celtique en est l'exemple.",
        "testTip": "Le cours refuse le jugement « barbare » : la civilisation celtique en est l'exemple."
      },
      {
        "type": "axes",
        "natureId": "humanite-civilisation",
        "sentence": "Classe chaque élément dans le bon sens du mot humanité.",
        "prompt": "Sens biologique ou sens culturel ?",
        "axes": [
          {
            "label": "La bipédie et le développement du cerveau",
            "options": [
              "Sens biologique",
              "Sens culturel"
            ],
            "answer": 0
          },
          {
            "label": "Le langage, l'art et la transmission du savoir",
            "options": [
              "Sens biologique",
              "Sens culturel"
            ],
            "answer": 1
          },
          {
            "label": "Le genre homo",
            "options": [
              "Sens biologique",
              "Sens culturel"
            ],
            "answer": 0
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Biologique : genre homo, cerveau, bipédie, outils, feu. Culturel : langage, pensée, art, transmission.",
        "explanationWrong": "Biologique : genre homo, cerveau, bipédie, outils, feu. Culturel : langage, pensée, art, transmission.",
        "testTip": "Biologique : genre homo, cerveau, bipédie, outils, feu. Culturel : langage, pensée, art, transmission."
      },
      {
        "type": "qcm",
        "natureId": "humanite-civilisation",
        "prompt": "Quel parcours géographique suit le cours ?",
        "options": [
          "Proche-Orient → Afrique → Gaule → Méditerranée",
          "Gaule → Méditerranée → Proche-Orient → Afrique",
          "Afrique → Proche-Orient → bassin méditerranéen → Gaule"
        ],
        "answer": 2,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Afrique, berceau de l'humanité, puis Proche-Orient, bassin méditerranéen, jusqu'à la Gaule.",
        "explanationWrong": "Afrique, berceau de l'humanité, puis Proche-Orient, bassin méditerranéen, jusqu'à la Gaule.",
        "testTip": "Afrique, berceau de l'humanité, puis Proche-Orient, bassin méditerranéen, jusqu'à la Gaule."
      },
      {
        "type": "ardoise",
        "natureId": "humanite-civilisation",
        "title": "Ardoise — Définir et situer",
        "prompt": "Écris de mémoire :\n1) Définis « humanité » en reprenant les deux sens du cours.\n2) Définis « civilisation » et cite quatre critères retenus par les historiens.\n3) Date et situe le cadre du cours (début, fin, parcours géographique) et les trois civilisations datées.\n4) Argumente en quelques phrases rédigées : pourquoi peut-on dire que la Grèce et Rome sont des matrices « discutées » de l'Occident ? Donne un héritage et une limite.",
        "checklist": [
          "1) Humanité : genre homo au sens biologique ; langage, pensée, art, transmission au sens culturel ; une espèce et une culture.",
          "2) Civilisation : ensemble de sociétés partageant langue, religion, techniques, institutions, dans un espace et un temps donné ; critères cités, écriture non obligatoire.",
          "3) Environ 3 Ma av. J.-C. à 476 ap. J.-C. ; Afrique → Proche-Orient → Méditerranée → Gaule ; grecque VIIIe s.–146 av. J.-C., romaine 753 av. J.-C.–476 ap. J.-C., celtique VIIIe s. av. J.-C.–an 0.",
          "4) Argument rédigé : un héritage précis (démocratie, droit…) et une limite précise (exclusions athéniennes, conquêtes romaines)."
        ],
        "tip": "Réponse type épreuve : définition exacte, puis exemples datés. Relis la problématique avant d'écrire."
      }
    ]
  },
  {
    "id": 2,
    "title": "Hominisation et peuplement de la Terre",
    "subtitle": "De Lucy à Homo sapiens : devenir humain, progressivement, en Afrique.",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Devenir humain : un processus, pas un événement",
        "body": "Accroche : Lucy mesure environ 1 mètre, marche debout, mais son cerveau est petit. Devenir humain prend des millions d'années.\n\nL'hominisation est le processus long et progressif par lequel des primates deviennent humains : bipédie, développement du cerveau, outils, langage, feu, pratiques funéraires. Ces critères ne sont pas apparus en même temps. Les grands singes ne sont pas nos ancêtres mais nos cousins.\n\nJalons : Lucy, Australopithecus afarensis, Éthiopie, environ 3,2 millions d'années. Homo habilis, environ 2,4 Ma, premiers outils taillés. Homo erectus, environ 1,8 Ma, premier à sortir d'Afrique, bipédie totale. Homo sapiens, environ 300 000 ans, en Afrique : les fossiles du Maroc étudiés par Jean-Jacques Hublin montrent une présence dans plusieurs régions africaines, puis une diffusion progressive dans le monde. Pas de naissance « en parallèle partout ».\n\nRéactivation : c'est l'humanité au sens biologique (genre homo) qui devient aussi culture (langage, art, transmission).\n\nÀ retenir : origine africaine, critères progressifs, diffusion ensuite.",
        "tip": "Dates à ancrer : 3,2 Ma Lucy, 2,4 Ma habilis, 1,8 Ma erectus, 300 000 ans sapiens."
      },
      {
        "type": "qcm",
        "natureId": "hominisation",
        "prompt": "Que désigne l'hominisation ?",
        "options": [
          "L'apparition brutale de l'homme moderne",
          "Le processus long et progressif par lequel des primates deviennent humains",
          "La sédentarisation des chasseurs-cueilleurs"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Bipédie, cerveau, outils, langage, feu, funéraire : mis en place progressivement.",
        "explanationWrong": "Bipédie, cerveau, outils, langage, feu, funéraire : mis en place progressivement.",
        "testTip": "Bipédie, cerveau, outils, langage, feu, funéraire : mis en place progressivement."
      },
      {
        "type": "axes",
        "natureId": "hominisation",
        "sentence": "Associe chaque espèce à son repère.",
        "prompt": "Qui correspond à quoi ?",
        "axes": [
          {
            "label": "Lucy (Australopithecus afarensis)",
            "options": [
              "Éthiopie, environ 3,2 Ma",
              "Premiers outils, environ 2,4 Ma",
              "Sortie d'Afrique, environ 1,8 Ma"
            ],
            "answer": 0
          },
          {
            "label": "Homo habilis",
            "options": [
              "Éthiopie, environ 3,2 Ma",
              "Premiers outils, environ 2,4 Ma",
              "Sortie d'Afrique, environ 1,8 Ma"
            ],
            "answer": 1
          },
          {
            "label": "Homo erectus",
            "options": [
              "Éthiopie, environ 3,2 Ma",
              "Premiers outils, environ 2,4 Ma",
              "Sortie d'Afrique, environ 1,8 Ma"
            ],
            "answer": 2
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Lucy 3,2 Ma en Éthiopie, habilis 2,4 Ma et les outils, erectus 1,8 Ma et la sortie d'Afrique.",
        "explanationWrong": "Lucy 3,2 Ma en Éthiopie, habilis 2,4 Ma et les outils, erectus 1,8 Ma et la sortie d'Afrique.",
        "testTip": "Lucy 3,2 Ma en Éthiopie, habilis 2,4 Ma et les outils, erectus 1,8 Ma et la sortie d'Afrique."
      },
      {
        "type": "duel",
        "natureId": "hominisation",
        "word": "grands singes",
        "sentenceA": "Les grands singes sont les ancêtres directs des humains.",
        "sentenceB": "Les grands singes sont nos cousins, issus d'ancêtres communs.",
        "prompt": "Quelle phrase est exacte selon le cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Les paléontologues le soulignent : cousins, pas ancêtres.",
        "explanationWrong": "Les paléontologues le soulignent : cousins, pas ancêtres.",
        "testTip": "Les paléontologues le soulignent : cousins, pas ancêtres."
      },
      {
        "type": "qcm",
        "natureId": "hominisation",
        "prompt": "Où et quand apparaît Homo sapiens ?",
        "options": [
          "En Afrique, il y a environ 300 000 ans",
          "En parallèle sur tous les continents, il y a 300 000 ans",
          "En Europe, il y a 36 000 ans"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Origine africaine il y a environ 300 000 ans (fossiles du Maroc, Hublin), diffusion progressive ensuite.",
        "explanationWrong": "Origine africaine il y a environ 300 000 ans (fossiles du Maroc, Hublin), diffusion progressive ensuite.",
        "testTip": "Origine africaine il y a environ 300 000 ans (fossiles du Maroc, Hublin), diffusion progressive ensuite."
      },
      {
        "type": "clickword",
        "natureId": "hominisation",
        "prompt": "Clique sur le chercheur associé aux fossiles d'Homo sapiens retrouvés au Maroc.",
        "tokens": [
          "Vere Gordon Childe",
          "Jean Clottes",
          "Jean-Jacques Hublin",
          "Jean-Jacques Glassner"
        ],
        "correctIndex": 2,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Jean-Jacques Hublin a étudié les fossiles marocains d'environ 300 000 ans.",
        "explanationWrong": "Jean-Jacques Hublin a étudié les fossiles marocains d'environ 300 000 ans.",
        "testTip": "Jean-Jacques Hublin a étudié les fossiles marocains d'environ 300 000 ans."
      },
      {
        "type": "qcm",
        "natureId": "hominisation",
        "prompt": "Pourquoi les pratiques funéraires sont-elles un critère d'humanité ?",
        "options": [
          "Elles datent l'apparition de l'écriture",
          "Elles montrent une pensée symbolique et une conscience de la mort",
          "Elles prouvent l'invention de l'agriculture"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Enterrer ses morts avec des objets suppose des croyances : l'humanité comme culture, pas seulement comme espèce.",
        "explanationWrong": "Enterrer ses morts avec des objets suppose des croyances : l'humanité comme culture, pas seulement comme espèce.",
        "testTip": "Enterrer ses morts avec des objets suppose des croyances : l'humanité comme culture, pas seulement comme espèce."
      },
      {
        "type": "ardoise",
        "natureId": "hominisation",
        "title": "Ardoise — Hominisation",
        "prompt": "Écris de mémoire :\n1) Définis l'hominisation et cite quatre critères, en précisant leur apparition.\n2) Présente Lucy, Homo habilis, Homo erectus et Homo sapiens avec une date et un trait chacun.\n3) Situe l'origine d'Homo sapiens et explique ce que montrent les fossiles du Maroc.\n4) Argumente en phrases rédigées : en quoi l'hominisation illustre-t-elle la définition de l'humanité comme « une espèce et une culture » ?",
        "checklist": [
          "1) Processus long et progressif ; bipédie, cerveau, outils, langage, feu, funéraire ; pas d'apparition simultanée ; grands singes cousins.",
          "2) Lucy 3,2 Ma Éthiopie ; habilis 2,4 Ma outils ; erectus 1,8 Ma sortie d'Afrique ; sapiens 300 000 ans Afrique.",
          "3) Afrique, environ 300 000 ans ; Maroc et Hublin : plusieurs régions africaines, pas une naissance parallèle mondiale ; diffusion progressive.",
          "4) Argument : évolution biologique (corps, cerveau) et naissance culturelle (langage, art, transmission, funéraire), exemples précis."
        ],
        "tip": "Chaîne de dates : 3,2 – 2,4 – 1,8 Ma, puis 300 000 ans. Écris-la en marge avant de rédiger."
      }
    ]
  },
  {
    "id": 3,
    "title": "Habiter et vivre au Paléolithique",
    "subtitle": "Nomades, feu, art pariétal : une société de chasseurs-cueilleurs organisée.",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Le Paléolithique : pierre taillée, nomadisme, art",
        "body": "Accroche : à Pincevent, en Seine-et-Marne, les archéologues retrouvent foyers, silex taillés, sagaies et restes de rennes : un campement organisé, il y a plus de 12 000 ans.\n\nLe Paléolithique est l'âge de la pierre taillée. Les humains chassent (rennes, bisons, mammouths), pêchent (saumons, truites) et cueillent (fruits, baies, champignons, céréales sauvages). Ne produisant pas leur nourriture, ils sont nomades et vivent en petits groupes.\n\nVers 400 000 ans, la maîtrise du feu transforme la vie : cuisson, lumière, chaleur, protection, rassemblement. L'art apparaît : peintures, sculptures, gravures. Art pariétal : Chauvet environ 36 000 ans (découverte en 1994), Lascaux plus de 17 000 ans (découverte en 1940). Jean Clottes (Pourquoi l'art préhistorique ?, 2011) y voit une pensée symbolique, comme dans les sépultures.\n\nRéactivation : ces groupes relèvent déjà de l'humanité culturelle (art, transmission), sans sédentarité ni écriture, critères fréquents mais non obligatoires de la civilisation.\n\nÀ retenir : nomade ne veut pas dire désorganisé ni sans culture.",
        "tip": "Pincevent = preuve archéologique ; Chauvet/Lascaux = art ; 400 000 ans = feu."
      },
      {
        "type": "qcm",
        "natureId": "paleolithique",
        "prompt": "Que signifie « Paléolithique » et quel mode de vie lui correspond ?",
        "options": [
          "Pierre taillée, cités-États et écriture",
          "Pierre polie, villages agricoles",
          "Pierre taillée, chasse-cueillette-pêche et nomadisme"
        ],
        "answer": 2,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Âge de la pierre taillée : prédation et déplacements, pas encore de production.",
        "explanationWrong": "Âge de la pierre taillée : prédation et déplacements, pas encore de production.",
        "testTip": "Âge de la pierre taillée : prédation et déplacements, pas encore de production."
      },
      {
        "type": "clickword",
        "natureId": "paleolithique",
        "prompt": "Clique sur la date de la maîtrise du feu donnée par le cours.",
        "tokens": [
          "Environ 36 000 ans",
          "Environ 400 000 ans",
          "Vers 10 000 av. J.-C.",
          "En 776 av. J.-C."
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Vers 400 000 ans : cuisson, lumière, chaleur, protection.",
        "explanationWrong": "Vers 400 000 ans : cuisson, lumière, chaleur, protection.",
        "testTip": "Vers 400 000 ans : cuisson, lumière, chaleur, protection."
      },
      {
        "type": "axes",
        "natureId": "paleolithique",
        "sentence": "Classe chaque activité paléolithique.",
        "prompt": "Chasse, pêche ou cueillette ?",
        "axes": [
          {
            "label": "Rennes, bisons, mammouths",
            "options": [
              "Chasse",
              "Pêche",
              "Cueillette"
            ],
            "answer": 0
          },
          {
            "label": "Saumons et truites",
            "options": [
              "Chasse",
              "Pêche",
              "Cueillette"
            ],
            "answer": 1
          },
          {
            "label": "Fruits, baies, champignons",
            "options": [
              "Chasse",
              "Pêche",
              "Cueillette"
            ],
            "answer": 2
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Trois formes de prédation : les humains ne produisent pas encore leur nourriture.",
        "explanationWrong": "Trois formes de prédation : les humains ne produisent pas encore leur nourriture.",
        "testTip": "Trois formes de prédation : les humains ne produisent pas encore leur nourriture."
      },
      {
        "type": "qcm",
        "natureId": "paleolithique",
        "prompt": "Que montre le site de Pincevent ?",
        "options": [
          "Un campement organisé de chasseurs : foyers, taille du silex, sagaies, peaux, viande",
          "Une cité-État sumérienne avec ziggourat",
          "Un village agricole néolithique avec poterie"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Pincevent, en Seine-et-Marne, prouve l'organisation sociale des chasseurs de rennes.",
        "explanationWrong": "Pincevent, en Seine-et-Marne, prouve l'organisation sociale des chasseurs de rennes.",
        "testTip": "Pincevent, en Seine-et-Marne, prouve l'organisation sociale des chasseurs de rennes."
      },
      {
        "type": "duel",
        "natureId": "paleolithique",
        "word": "art pariétal",
        "sentenceA": "Lascaux est plus ancien que Chauvet car il a été découvert en 1940.",
        "sentenceB": "Chauvet (environ 36 000 ans) est plus ancien que Lascaux (plus de 17 000 ans).",
        "prompt": "Quelle phrase est exacte ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Date des peintures ≠ date de découverte : Chauvet 36 000 ans, découvert en 1994 ; Lascaux 17 000 ans, découvert en 1940.",
        "explanationWrong": "Date des peintures ≠ date de découverte : Chauvet 36 000 ans, découvert en 1994 ; Lascaux 17 000 ans, découvert en 1940.",
        "testTip": "Date des peintures ≠ date de découverte : Chauvet 36 000 ans, découvert en 1994 ; Lascaux 17 000 ans, découvert en 1940."
      },
      {
        "type": "qcm",
        "natureId": "paleolithique",
        "prompt": "Selon Jean Clottes, que révèle l'art préhistorique ?",
        "options": [
          "L'invention de l'écriture comptable",
          "Une simple décoration sans signification",
          "Une pensée symbolique, peut-être des rituels"
        ],
        "answer": 2,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Pourquoi l'art préhistorique ? (2011) : l'art pariétal témoigne d'une pensée symbolique, comme les sépultures.",
        "explanationWrong": "Pourquoi l'art préhistorique ? (2011) : l'art pariétal témoigne d'une pensée symbolique, comme les sépultures.",
        "testTip": "Pourquoi l'art préhistorique ? (2011) : l'art pariétal témoigne d'une pensée symbolique, comme les sépultures."
      },
      {
        "type": "ardoise",
        "natureId": "paleolithique",
        "title": "Ardoise — Paléolithique",
        "prompt": "Écris de mémoire :\n1) Définis le Paléolithique et décris le mode de vie (alimentation, habitat, déplacements).\n2) Explique ce que la maîtrise du feu, vers 400 000 ans, change dans la vie des groupes.\n3) Présente l'art pariétal avec Chauvet et Lascaux (dates des peintures et des découvertes) et l'interprétation de Jean Clottes.\n4) Argumente en phrases rédigées : en quoi Pincevent et les sépultures contredisent-ils l'image de « sauvages » désorganisés ?",
        "checklist": [
          "1) Pierre taillée ; chasse, pêche, cueillette ; nomadisme, petits groupes, campements temporaires.",
          "2) Feu vers 400 000 ans : cuisson, lumière, chaleur, protection, rassemblement.",
          "3) Chauvet environ 36 000 ans, découverte 1994 ; Lascaux plus de 17 000 ans, découverte 1940 ; pensée symbolique (Clottes, 2011).",
          "4) Argument : organisation des tâches à Pincevent, croyances des sépultures ; culture sans sédentarité ni écriture."
        ],
        "tip": "Distingue toujours date des peintures et date de découverte : piège classique."
      }
    ]
  },
  {
    "id": 4,
    "title": "La « révolution » néolithique",
    "subtitle": "Agriculture, élevage et sédentarisation : un changement majeur mais lent.",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Produire au lieu de prélever",
        "body": "Accroche : vers 10 000 av. J.-C., dans le Croissant fertile, des groupes sèment du blé et gardent des chèvres au lieu de suivre le gibier. Tout change, mais lentement.\n\nLa révolution néolithique est le passage de la prédation (chasse-cueillette) à la production : domestication des plantes (blé, orge) et élevage (mouton, chèvre, bœuf, porc), d'abord au Proche-Orient vers 10 000-9 000 av. J.-C., aussi en Chine et en Amérique, diffusion en Europe vers 5 500 av. J.-C., de façon inégale.\n\nConséquence : la sédentarisation, installation durable rendue possible par la production et le stockage. Villages, maisons en dur, poterie, pierre polie, surplus, spécialisation et inégalités naissantes.\n\nVere Gordon Childe forge l'expression dans Man Makes Himself (1936). « Révolution » par l'ampleur, mais débattue : le processus dure plusieurs milliers d'années, contre un siècle pour la Révolution industrielle.\n\nRéactivation : fin du nomadisme paléolithique ; la sédentarité et l'urbanisation, critères de la civilisation, deviennent possibles.\n\nÀ retenir : majeur mais lent, inégal, et il prépare cités et États.",
        "tip": "Date pivot : 10 000 av. J.-C., Croissant fertile. Auteur : Childe, 1936."
      },
      {
        "type": "qcm",
        "natureId": "neolithique",
        "prompt": "En quoi consiste la révolution néolithique ?",
        "options": [
          "Le passage de la prédation à la production de nourriture",
          "L'invention de l'écriture cunéiforme",
          "La fondation des premières colonies grecques"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Agriculture et élevage remplacent progressivement chasse et cueillette comme base alimentaire.",
        "explanationWrong": "Agriculture et élevage remplacent progressivement chasse et cueillette comme base alimentaire.",
        "testTip": "Agriculture et élevage remplacent progressivement chasse et cueillette comme base alimentaire."
      },
      {
        "type": "axes",
        "natureId": "neolithique",
        "sentence": "Classe chaque élément : paléolithique ou néolithique ?",
        "prompt": "Avant ou après le basculement ?",
        "axes": [
          {
            "label": "Nomadisme et pierre taillée",
            "options": [
              "Paléolithique",
              "Néolithique"
            ],
            "answer": 0
          },
          {
            "label": "Villages, poterie et pierre polie",
            "options": [
              "Paléolithique",
              "Néolithique"
            ],
            "answer": 1
          },
          {
            "label": "Blé cultivé et moutons élevés",
            "options": [
              "Paléolithique",
              "Néolithique"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Paléolithique : prédation nomade. Néolithique : production sédentaire.",
        "explanationWrong": "Paléolithique : prédation nomade. Néolithique : production sédentaire.",
        "testTip": "Paléolithique : prédation nomade. Néolithique : production sédentaire."
      },
      {
        "type": "qcm",
        "natureId": "neolithique",
        "prompt": "Où et quand commence la révolution néolithique selon le cours ?",
        "options": [
          "En Gaule, vers 600 av. J.-C.",
          "Dans le Croissant fertile, vers 10 000 av. J.-C.",
          "En Égypte, vers 3400 av. J.-C."
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Proche-Orient vers 10 000-9 000 av. J.-C. ; autres foyers en Chine et en Amérique, Europe vers 5 500.",
        "explanationWrong": "Proche-Orient vers 10 000-9 000 av. J.-C. ; autres foyers en Chine et en Amérique, Europe vers 5 500.",
        "testTip": "Proche-Orient vers 10 000-9 000 av. J.-C. ; autres foyers en Chine et en Amérique, Europe vers 5 500."
      },
      {
        "type": "duel",
        "natureId": "neolithique",
        "word": "révolution",
        "sentenceA": "La révolution néolithique est un changement brutal, achevé en quelques générations partout.",
        "sentenceB": "C'est un changement majeur mais très lent, sur plusieurs milliers d'années, diffusé de façon inégale.",
        "prompt": "Quelle phrase reprend le cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Childe parle de révolution pour l'ampleur ; les historiens débattent du mot à cause de la lenteur.",
        "explanationWrong": "Childe parle de révolution pour l'ampleur ; les historiens débattent du mot à cause de la lenteur.",
        "testTip": "Childe parle de révolution pour l'ampleur ; les historiens débattent du mot à cause de la lenteur."
      },
      {
        "type": "clickword",
        "natureId": "neolithique",
        "prompt": "Clique sur l'auteur de l'expression « révolution néolithique ».",
        "tokens": [
          "Jean Clottes",
          "Jean-Jacques Hublin",
          "Vere Gordon Childe",
          "Thucydide"
        ],
        "correctIndex": 2,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Vere Gordon Childe, Man Makes Himself, 1936.",
        "explanationWrong": "Vere Gordon Childe, Man Makes Himself, 1936.",
        "testTip": "Vere Gordon Childe, Man Makes Himself, 1936."
      },
      {
        "type": "qcm",
        "natureId": "neolithique",
        "prompt": "Qu'est-ce que la sédentarisation ?",
        "options": [
          "Le déplacement saisonnier des troupeaux",
          "La fondation d'une colonie outre-mer",
          "L'installation durable en un lieu, rendue possible par la production et le stockage de nourriture"
        ],
        "answer": 2,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! L'homme n'a plus besoin de se déplacer pour se nourrir : villages et réserves apparaissent.",
        "explanationWrong": "L'homme n'a plus besoin de se déplacer pour se nourrir : villages et réserves apparaissent.",
        "testTip": "L'homme n'a plus besoin de se déplacer pour se nourrir : villages et réserves apparaissent."
      },
      {
        "type": "ardoise",
        "natureId": "neolithique",
        "title": "Ardoise — Révolution néolithique",
        "prompt": "Écris de mémoire :\n1) Date et situe la révolution néolithique, et définis-la.\n2) Définis la sédentarisation et cite trois de ses manifestations matérielles.\n3) Explique pourquoi le mot « révolution », forgé par Childe en 1936, est débattu.\n4) Argumente en phrases rédigées : en quoi le Néolithique prépare-t-il les cités-États et l'écriture ?",
        "checklist": [
          "1) Vers 10 000 av. J.-C., Croissant fertile ; passage de la prédation à la production (blé, orge, mouton, chèvre…).",
          "2) Installation durable grâce à production et stockage ; villages, maisons en dur, poterie, pierre polie.",
          "3) Childe, Man Makes Himself, 1936 ; ampleur majeure mais lenteur de plusieurs milliers d'années, diffusion inégale.",
          "4) Argument : surplus, spécialisation, inégalités, besoin de compter et de gouverner ; chaînon vers les premiers États."
        ],
        "tip": "Question type du sujet blanc : dater, situer, expliquer, puis discuter le mot « révolution »."
      }
    ]
  },
  {
    "id": 5,
    "title": "Premiers États et premières écritures",
    "subtitle": "Sumer, Égypte, Hammurabi : écrire pour compter, gouverner, légiférer.",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "L'écriture naît du pouvoir, l'alphabet vient plus tard",
        "body": "Accroche : les premiers textes de l'humanité ne sont pas des poèmes, ce sont des comptes de grain et de moutons.\n\nLes surplus néolithiques donnent naissance aux cités-États : villes murées indépendantes, avec territoire rural, roi, fiscalité, armée et dieux. À Sumer, en Mésopotamie, l'écriture cunéiforme (coins sur argile) apparaît vers 3400-3300 av. J.-C. pour compter, gérer temples et palais, puis fixer lois et mémoire. Jean-Jacques Glassner, Écrire à Sumer (2000). Les ziggourats, temples à étages, lient pouvoir et religion. Vers 1750 av. J.-C., le code d'Hammurabi, roi de Babylone, grave les lois.\n\nEn Égypte, les hiéroglyphes servent le pharaon, roi-dieu d'un État unifié le long du Nil : autre modèle, centralisé.\n\nPiège majeur : l'alphabet phénicien (vers 1050 av. J.-C., signes consonantiques des marchands) n'est pas l'invention de l'écriture. Transmis aux Grecs (qui ajoutent les voyelles), aux Étrusques et aux Romains, c'est l'ancêtre de notre alphabet, plus de 2 000 ans après le cunéiforme.\n\nÀ retenir : écriture = comptabilité, droit, pouvoir ; alphabet = simplification tardive et diffusion.",
        "tip": "Chronologie : 3400-3300 cunéiforme, 1750 Hammurabi, 1050 alphabet phénicien."
      },
      {
        "type": "qcm",
        "natureId": "premiers-etats-ecritures",
        "prompt": "Qu'est-ce qu'une cité-État ?",
        "options": [
          "Une ville dépendante d'un empire",
          "Une ville et son territoire, indépendants, avec roi, fiscalité, armée et dieux",
          "Un village néolithique sans organisation"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Ville murée et territoire rural qui se gouvernent eux-mêmes, comme les cités de Sumer.",
        "explanationWrong": "Ville murée et territoire rural qui se gouvernent eux-mêmes, comme les cités de Sumer.",
        "testTip": "Ville murée et territoire rural qui se gouvernent eux-mêmes, comme les cités de Sumer."
      },
      {
        "type": "qcm",
        "natureId": "premiers-etats-ecritures",
        "prompt": "Quand et où apparaît l'écriture cunéiforme ?",
        "options": [
          "Vers 3400-3300 av. J.-C., à Sumer en Mésopotamie",
          "En 776 av. J.-C., à Olympie",
          "Vers 1050 av. J.-C., chez les Phéniciens"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Coins imprimés dans l'argile, pour compter et gérer (Glassner, Écrire à Sumer, 2000).",
        "explanationWrong": "Coins imprimés dans l'argile, pour compter et gérer (Glassner, Écrire à Sumer, 2000).",
        "testTip": "Coins imprimés dans l'argile, pour compter et gérer (Glassner, Écrire à Sumer, 2000)."
      },
      {
        "type": "duel",
        "natureId": "premiers-etats-ecritures",
        "word": "invention de l'écriture",
        "sentenceA": "L'écriture cunéiforme date de 3400-3300 av. J.-C. ; l'alphabet phénicien, vers 1050 av. J.-C., est une invention bien plus tardive.",
        "sentenceB": "L'écriture est inventée vers 3000 av. J.-C. avec l'alphabet phénicien.",
        "prompt": "Quelle phrase est exacte ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! C'est l'anomalie des notes à corriger : plus de 2 000 ans séparent les deux inventions.",
        "explanationWrong": "C'est l'anomalie des notes à corriger : plus de 2 000 ans séparent les deux inventions.",
        "testTip": "C'est l'anomalie des notes à corriger : plus de 2 000 ans séparent les deux inventions."
      },
      {
        "type": "axes",
        "natureId": "premiers-etats-ecritures",
        "sentence": "Associe chaque élément à son monde.",
        "prompt": "Sumer/Mésopotamie ou Égypte ?",
        "axes": [
          {
            "label": "Ziggourats et cunéiforme",
            "options": [
              "Mésopotamie",
              "Égypte"
            ],
            "answer": 0
          },
          {
            "label": "Pharaon et hiéroglyphes le long du Nil",
            "options": [
              "Mésopotamie",
              "Égypte"
            ],
            "answer": 1
          },
          {
            "label": "Code d'Hammurabi, roi de Babylone, vers 1750 av. J.-C.",
            "options": [
              "Mésopotamie",
              "Égypte"
            ],
            "answer": 0
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Mésopotamie morcelée en cités-États ; Égypte centralisée autour du pharaon.",
        "explanationWrong": "Mésopotamie morcelée en cités-États ; Égypte centralisée autour du pharaon.",
        "testTip": "Mésopotamie morcelée en cités-États ; Égypte centralisée autour du pharaon."
      },
      {
        "type": "clickword",
        "natureId": "premiers-etats-ecritures",
        "prompt": "Clique sur la fonction première de l'écriture selon le cours.",
        "tokens": [
          "Raconter des épopées",
          "Compter et gérer récoltes, troupeaux et impôts",
          "Correspondre entre cités grecques",
          "Noter les résultats des Jeux olympiques"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Besoin de comptabilité, de religion et de droit : l'écriture naît de l'administration.",
        "explanationWrong": "Besoin de comptabilité, de religion et de droit : l'écriture naît de l'administration.",
        "testTip": "Besoin de comptabilité, de religion et de droit : l'écriture naît de l'administration."
      },
      {
        "type": "qcm",
        "natureId": "premiers-etats-ecritures",
        "prompt": "Quel trajet suit l'alphabet phénicien ?",
        "options": [
          "Romains → Grecs → Phéniciens",
          "Sumériens → Égyptiens → Phéniciens",
          "Phéniciens → Grecs (voyelles) → Étrusques → Romains"
        ],
        "answer": 2,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Alphabet consonantique vers 1050 av. J.-C., ancêtre du nôtre via Grecs, Étrusques et Romains.",
        "explanationWrong": "Alphabet consonantique vers 1050 av. J.-C., ancêtre du nôtre via Grecs, Étrusques et Romains.",
        "testTip": "Alphabet consonantique vers 1050 av. J.-C., ancêtre du nôtre via Grecs, Étrusques et Romains."
      },
      {
        "type": "ardoise",
        "natureId": "premiers-etats-ecritures",
        "title": "Ardoise — États et écritures",
        "prompt": "Écris de mémoire :\n1) Définis la cité-État et donne l'exemple de Sumer (organisation, ziggourats).\n2) Date l'écriture cunéiforme et explique ses fonctions premières, avec Glassner.\n3) Compare avec l'Égypte pharaonique et le code d'Hammurabi (date, fonction).\n4) Argumente en phrases rédigées : pourquoi confondre écriture et alphabet phénicien fausse-t-il toute la chronologie ?",
        "checklist": [
          "1) Ville murée indépendante, territoire, roi, fiscalité, armée, dieux ; ziggourats temples à étages.",
          "2) 3400-3300 av. J.-C., argile ; compter, gérer, puis lois et mémoire ; Glassner, Écrire à Sumer, 2000.",
          "3) Égypte : hiéroglyphes, pharaon, Nil, État centralisé ; Hammurabi vers 1750, lois gravées, droit et légitimité.",
          "4) Argument : alphabet vers 1050, plus de 2 000 ans après ; fonctions et inventeurs différents ; transmission Grecs-Étrusques-Romains."
        ],
        "tip": "Trois dates en chaîne : 3400-3300, 1750, 1050. Ne les inverse jamais."
      }
    ]
  },
  {
    "id": 6,
    "title": "Cités grecques et colonisation",
    "subtitle": "Unité culturelle, diversité politique : des polis rivales qui essaiment en Méditerranée.",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Des cités indépendantes, une même civilisation",
        "body": "Accroche : vers 600 av. J.-C., des Grecs de Phocée fondent Massalia, future Marseille, à l'autre bout de la Méditerranée.\n\nMontagnes et mer fragmentent la Grèce en cités-États, les polis : ville fortifiée, territoire rural (blé, vigne, élevage), lois, monnaie et armée propres. Pas d'État grec unifié : des cités rivales, souvent en guerre.\n\nPourtant, unité culturelle : langue commune, dieux de l'Olympe, sanctuaire de Delphes où la Pythie rend les oracles d'Apollon, Jeux olympiques fondés en 776 av. J.-C. à Olympie (trêve tous les quatre ans, couronne d'olivier pour le vainqueur), alphabet grec dérivé du phénicien.\n\nRégimes variés : oligarchie (petit nombre de riches), tyrannie (dirigeant arrivé par la force), démocratie (démos + cratos, pouvoir au peuple).\n\nColonisation VIIIe-VIe s. av. J.-C., jusqu'en mer Noire : causes variées (manque de terres, tensions, commerce). La colonie a les mêmes dieux et la même organisation que sa métropole, mais elle est indépendante.\n\nÀ retenir : unité culturelle, diversité politique ; colonie indépendante.",
        "tip": "Massalia vers 600 et Jeux de 776 : deux dates repères du monde grec."
      },
      {
        "type": "qcm",
        "natureId": "cites-grecques-colonisation",
        "prompt": "Pourquoi la Grèce antique est-elle divisée en cités-États ?",
        "options": [
          "Un roi l'a décidé en 776 av. J.-C.",
          "Montagnes et mer fragmentent le territoire en polis indépendantes",
          "Les Romains l'ont découpée en provinces"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Relief et littoral favorisent des cités fortifiées avec territoire rural, lois et armée propres.",
        "explanationWrong": "Relief et littoral favorisent des cités fortifiées avec territoire rural, lois et armée propres.",
        "testTip": "Relief et littoral favorisent des cités fortifiées avec territoire rural, lois et armée propres."
      },
      {
        "type": "axes",
        "natureId": "cites-grecques-colonisation",
        "sentence": "Associe chaque régime à sa définition.",
        "prompt": "Oligarchie, tyrannie ou démocratie ?",
        "axes": [
          {
            "label": "Un petit nombre de riches dirige la cité",
            "options": [
              "Oligarchie",
              "Tyrannie",
              "Démocratie"
            ],
            "answer": 0
          },
          {
            "label": "Un dirigeant arrivé au pouvoir par la force",
            "options": [
              "Oligarchie",
              "Tyrannie",
              "Démocratie"
            ],
            "answer": 1
          },
          {
            "label": "Démos + cratos : le pouvoir au peuple",
            "options": [
              "Oligarchie",
              "Tyrannie",
              "Démocratie"
            ],
            "answer": 2
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Trois régimes coexistent dans le monde grec : diversité politique.",
        "explanationWrong": "Trois régimes coexistent dans le monde grec : diversité politique.",
        "testTip": "Trois régimes coexistent dans le monde grec : diversité politique."
      },
      {
        "type": "qcm",
        "natureId": "cites-grecques-colonisation",
        "prompt": "Qu'est-ce qu'une colonie grecque ?",
        "options": [
          "Une cité nouvelle, indépendante, partageant dieux et culture de sa métropole",
          "Un comptoir sans habitants grecs",
          "Un territoire gouverné par la métropole"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Mêmes dieux, même organisation, mais lois, armée et monnaie propres : indépendance complète.",
        "explanationWrong": "Mêmes dieux, même organisation, mais lois, armée et monnaie propres : indépendance complète.",
        "testTip": "Mêmes dieux, même organisation, mais lois, armée et monnaie propres : indépendance complète."
      },
      {
        "type": "clickword",
        "natureId": "cites-grecques-colonisation",
        "prompt": "Clique sur la colonie grecque fondée vers 600 av. J.-C. en Gaule du Sud.",
        "tokens": [
          "Massalia",
          "Delphes",
          "Olympie",
          "Sparte"
        ],
        "correctIndex": 0,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Massalia, fondée par des Phocéens vers 600 av. J.-C., est l'ancêtre de Marseille.",
        "explanationWrong": "Massalia, fondée par des Phocéens vers 600 av. J.-C., est l'ancêtre de Marseille.",
        "testTip": "Massalia, fondée par des Phocéens vers 600 av. J.-C., est l'ancêtre de Marseille."
      },
      {
        "type": "qcm",
        "natureId": "cites-grecques-colonisation",
        "prompt": "Quelles sont les causes de la colonisation grecque ?",
        "options": [
          "Uniquement la politique de l'État",
          "Des causes variées : manque de terres, tensions, recherche de débouchés commerciaux",
          "La fuite devant les Romains"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! VIIIe-VIe s. av. J.-C. : terres insuffisantes, crises internes et commerce se combinent.",
        "explanationWrong": "VIIIe-VIe s. av. J.-C. : terres insuffisantes, crises internes et commerce se combinent.",
        "testTip": "VIIIe-VIe s. av. J.-C. : terres insuffisantes, crises internes et commerce se combinent."
      },
      {
        "type": "duel",
        "natureId": "cites-grecques-colonisation",
        "word": "unité grecque",
        "sentenceA": "Elles partagent langue, dieux, sanctuaires et alphabet, mais restent politiquement indépendantes et rivales.",
        "sentenceB": "Les cités grecques forment un État unifié avec des lois communes.",
        "prompt": "Quelle phrase reprend le cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Unité culturelle, diversité politique : c'est le titre même de la partie du cours.",
        "explanationWrong": "Unité culturelle, diversité politique : c'est le titre même de la partie du cours.",
        "testTip": "Unité culturelle, diversité politique : c'est le titre même de la partie du cours."
      },
      {
        "type": "ardoise",
        "natureId": "cites-grecques-colonisation",
        "title": "Ardoise — Cités grecques",
        "prompt": "Écris de mémoire :\n1) Définis la polis et explique le rôle du relief et de la mer.\n2) Cite quatre éléments d'unité culturelle grecque, avec dates ou lieux précis.\n3) Définis oligarchie, tyrannie et démocratie.\n4) Argumente en phrases rédigées : pourquoi une colonie comme Massalia n'est-elle pas une colonie au sens moderne ?",
        "checklist": [
          "1) Cité-État indépendante, ville fortifiée et territoire rural ; montagnes et mer fragmentent la Grèce.",
          "2) Langue, dieux de l'Olympe, Delphes et Pythie, Jeux olympiques 776 av. J.-C., alphabet dérivé du phénicien.",
          "3) Oligarchie petit nombre de riches ; tyrannie pouvoir par la force ; démocratie démos + cratos.",
          "4) Argument : causes variées, fondation VIIIe-VIe s., indépendance politique malgré culture commune ; Massalia vers 600."
        ],
        "tip": "Formule à réutiliser : « unité culturelle, diversité politique »."
      }
    ]
  },
  {
    "id": 7,
    "title": "La démocratie athénienne et Sparte",
    "subtitle": "Citoyens, exclus, Périclès et misthos ; le contre-modèle spartiate et les guerres.",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "Athènes démocratique, Sparte militaire",
        "body": "Accroche : à Athènes, les citoyens votent directement la guerre à l'ecclésia ; mais les femmes qui les ont élevés ne votent pas.\n\nClisthène organise la démocratie athénienne (508 av. J.-C.). Au Ve siècle, les citoyens gouvernent directement : ecclésia, égalité devant la loi, Acropole et Parthénon comme symboles. Citoyen : homme de plus de 20 ans, né d'un père et d'une mère athéniens (loi de 451 av. J.-C.), service militaire accompli. Exclus : femmes, esclaves, métèques, enfants. Les citoyens sont une minorité.\n\nPériclès, stratège à partir de 443 av. J.-C., mort en 429, fait voter le misthos, indemnité journalière pour les fonctions publiques, afin que les pauvres participent. Critique des alliés : Athènes paie ses citoyens avec le tribut de la ligue de Délos (dès 478), censé financer la flotte contre les Perses, vaincus à Marathon (490) et Salamine (480).\n\nSparte, oligarchique et militaire, mise sur les hoplites et la terre ; Athènes sur les trières ramées par les citoyens pauvres. Guerre du Péloponnèse 431-404 : victoire de Sparte, racontée par Thucydide. Alexandre (336-323) diffuse ensuite la culture grecque : l'hellénisme.\n\nÀ retenir : invention majeure et régime d'exclusion, les deux à la fois.",
        "tip": "Dates : 490, 480, 478, 451, 443-429, 431-404. Enchaîne-les dans l'ordre."
      },
      {
        "type": "qcm",
        "natureId": "democratie-athenienne",
        "prompt": "Qui peut être citoyen à Athènes au Ve siècle av. J.-C. ?",
        "options": [
          "Tout homme riche, grec ou étranger",
          "Tout habitant libre de plus de 18 ans",
          "Un homme de plus de 20 ans, né d'un père et d'une mère athéniens, ayant fait son service militaire"
        ],
        "answer": 2,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Loi de 451 av. J.-C. : deux parents athéniens exigés ; femmes, esclaves et métèques exclus.",
        "explanationWrong": "Loi de 451 av. J.-C. : deux parents athéniens exigés ; femmes, esclaves et métèques exclus.",
        "testTip": "Loi de 451 av. J.-C. : deux parents athéniens exigés ; femmes, esclaves et métèques exclus."
      },
      {
        "type": "axes",
        "natureId": "democratie-athenienne",
        "sentence": "Classe chaque groupe à Athènes.",
        "prompt": "Citoyens ou non-citoyens ?",
        "axes": [
          {
            "label": "Hommes athéniens de plus de 20 ans ayant fait leur service militaire",
            "options": [
              "Citoyens",
              "Non-citoyens"
            ],
            "answer": 0
          },
          {
            "label": "Femmes athéniennes",
            "options": [
              "Citoyens",
              "Non-citoyens"
            ],
            "answer": 1
          },
          {
            "label": "Métèques et esclaves",
            "options": [
              "Citoyens",
              "Non-citoyens"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Les citoyens, qui votent et combattent, sont une minorité de la population.",
        "explanationWrong": "Les citoyens, qui votent et combattent, sont une minorité de la population.",
        "testTip": "Les citoyens, qui votent et combattent, sont une minorité de la population."
      },
      {
        "type": "qcm",
        "natureId": "democratie-athenienne",
        "prompt": "Qu'est-ce que le misthos, à l'époque de Périclès ?",
        "options": [
          "Une indemnité journalière pour les citoyens exerçant des fonctions publiques",
          "Le tribut versé par les alliés",
          "Un impôt payé par les métèques"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Il permet aux pauvres de participer ; les alliés accusent Athènes de le financer avec leur tribut.",
        "explanationWrong": "Il permet aux pauvres de participer ; les alliés accusent Athènes de le financer avec leur tribut.",
        "testTip": "Il permet aux pauvres de participer ; les alliés accusent Athènes de le financer avec leur tribut."
      },
      {
        "type": "clickword",
        "natureId": "democratie-athenienne",
        "prompt": "Clique sur la période où Périclès est stratège à Athènes.",
        "tokens": [
          "509-27 av. J.-C.",
          "443-429 av. J.-C.",
          "431-404 av. J.-C.",
          "336-323 av. J.-C."
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Stratège réélu à partir de 443 av. J.-C., mort en 429. 431-404 = guerre du Péloponnèse, 336-323 = Alexandre.",
        "explanationWrong": "Stratège réélu à partir de 443 av. J.-C., mort en 429. 431-404 = guerre du Péloponnèse, 336-323 = Alexandre.",
        "testTip": "Stratège réélu à partir de 443 av. J.-C., mort en 429. 431-404 = guerre du Péloponnèse, 336-323 = Alexandre."
      },
      {
        "type": "duel",
        "natureId": "guerres-monde-grec",
        "word": "stratégies",
        "sentenceA": "Sparte compte sur sa flotte et Athènes sur ses hoplites pour ravager le territoire ennemi.",
        "sentenceB": "Sparte compte sur son armement et ses combattants terrestres ; Athènes, selon Périclès, sur sa puissance navale.",
        "prompt": "Quelle phrase est exacte ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Thucydide oppose la puissance terrestre spartiate à la maîtrise athénienne de la mer.",
        "explanationWrong": "Thucydide oppose la puissance terrestre spartiate à la maîtrise athénienne de la mer.",
        "testTip": "Thucydide oppose la puissance terrestre spartiate à la maîtrise athénienne de la mer."
      },
      {
        "type": "qcm",
        "natureId": "guerres-monde-grec",
        "prompt": "Comment se termine la guerre du Péloponnèse (431-404 av. J.-C.) ?",
        "options": [
          "Par une paix sans vainqueur en 490 av. J.-C.",
          "Par la victoire d'Athènes et de la ligue de Délos",
          "Par la victoire de Sparte et la défaite d'Athènes"
        ],
        "answer": 2,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! 404 av. J.-C. : Athènes perd ; Thucydide explique la guerre par la crainte spartiate de sa puissance.",
        "explanationWrong": "404 av. J.-C. : Athènes perd ; Thucydide explique la guerre par la crainte spartiate de sa puissance.",
        "testTip": "404 av. J.-C. : Athènes perd ; Thucydide explique la guerre par la crainte spartiate de sa puissance."
      },
      {
        "type": "ardoise",
        "natureId": "democratie-athenienne",
        "title": "Ardoise — Athènes et Sparte",
        "prompt": "Écris de mémoire :\n1) Définis la démocratie athénienne et le rôle de l'ecclésia.\n2) Présente les conditions de la citoyenneté et les groupes exclus.\n3) Explique l'action de Périclès (dates, misthos) et la critique des alliés de la ligue de Délos.\n4) Argumente en phrases rédigées, type sujet blanc : Athènes au Ve siècle est-elle une démocratie ? Réponds en deux temps, avec exemples.",
        "checklist": [
          "1) Démos + cratos, gouvernement direct des citoyens à l'ecclésia, Clisthène, Ve siècle, Acropole.",
          "2) Homme, plus de 20 ans, père et mère athéniens (451), service militaire ; femmes, esclaves, métèques exclus.",
          "3) Stratège 443-429, misthos pour fonctions publiques ; tribut de Délos (478) détourné selon les alliés.",
          "4) Argument en deux temps : invention du pouvoir du peuple, mais minorité citoyenne et domination des alliés ; Sparte en contre-modèle."
        ],
        "tip": "C'est la question du sujet blanc : définis, présente, puis nuance avec des exemples datés."
      }
    ]
  },
  {
    "id": 8,
    "title": "Rome, la Gaule et la romanisation",
    "subtitle": "De Romulus à Caracalla : conquêtes, empire, acculturation et héritages discutés.",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 8",
        "title": "Conquérir, romaniser, hériter",
        "body": "Accroche : Rome se raconte née d'une louve en 753 av. J.-C. ; les fouilles montrent des cabanes de bergers sur le Palatin. Légende et archéologie ne disent pas la même chose.\n\nRépublique 509-27 av. J.-C. : magistrats (consuls) et Sénat aristocratique, citoyens soldats. Conquêtes : Italie (VIe-IIIe s.), Méditerranée (IIIe-Ier s.), guerres puniques contre Carthage, Grèce en 146, Gaule par César 58-50 (Alésia 52, Vercingétorix). Crise des généraux : César contre Pompée (49), assassinat de César (44), Actium (31), Auguste premier empereur en 27 av. J.-C., pax romana, chute de l'Occident en 476 ap. J.-C.\n\nLa Gaule celtique (peuples rivaux, druides, oppida, artisanat) est romanisée : villes, voies, aqueducs, latin, droit, religion impériale puis christianisme. Processus lent et inégal : la Grèce résiste culturellement, la Gaule devient gallo-romaine. Acculturation : échanges réciproques, pas remplacement. Citoyenneté généralisée par l'édit de Caracalla en 212 ap. J.-C. à tous les hommes libres.\n\nRéactivation : la citoyenneté romaine s'élargit, à l'inverse de la citoyenneté athénienne étroite ; l'alphabet phénicien arrive à Rome via Grecs et Étrusques.\n\nÀ retenir : héritages réels (droit, langue, démocratie) mais matrices discutées.",
        "tip": "Chaîne romaine : 753, 509, 146, 52, 44, 31, 27 av. J.-C., puis 212 et 476 ap. J.-C."
      },
      {
        "type": "qcm",
        "natureId": "rome-republique-empire",
        "prompt": "Comment distinguer légende et archéologie pour la fondation de Rome ?",
        "options": [
          "La légende dit l'identité romaine ; l'archéologie montre des cabanes au Palatin au VIIIe s. et une unification étrusque au VIe s.",
          "L'archéologie a retrouvé la louve",
          "La légende de Romulus prouve la date de 753 av. J.-C."
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Rémus et Romulus, Rhéa Silvia, Mars et l'augure relèvent du récit ; les fouilles d'un processus lent.",
        "explanationWrong": "Rémus et Romulus, Rhéa Silvia, Mars et l'augure relèvent du récit ; les fouilles d'un processus lent.",
        "testTip": "Rémus et Romulus, Rhéa Silvia, Mars et l'augure relèvent du récit ; les fouilles d'un processus lent."
      },
      {
        "type": "axes",
        "natureId": "rome-republique-empire",
        "sentence": "Classe chaque date romaine.",
        "prompt": "République ou Empire ?",
        "axes": [
          {
            "label": "509 av. J.-C. : début du régime des magistrats et du Sénat",
            "options": [
              "République",
              "Empire"
            ],
            "answer": 0
          },
          {
            "label": "27 av. J.-C. : Octave devient Auguste",
            "options": [
              "République",
              "Empire"
            ],
            "answer": 1
          },
          {
            "label": "52 av. J.-C. : Alésia, César bat Vercingétorix",
            "options": [
              "République",
              "Empire"
            ],
            "answer": 0
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! République 509-27 av. J.-C. ; Empire à partir d'Auguste, en 27 av. J.-C.",
        "explanationWrong": "République 509-27 av. J.-C. ; Empire à partir d'Auguste, en 27 av. J.-C.",
        "testTip": "République 509-27 av. J.-C. ; Empire à partir d'Auguste, en 27 av. J.-C."
      },
      {
        "type": "qcm",
        "natureId": "gaule-romanisation-heritages",
        "prompt": "Qu'est-ce que la romanisation ?",
        "options": [
          "Le remplacement brutal et total des cultures conquises",
          "La diffusion progressive du mode de vie, de la langue et des institutions romaines dans les provinces",
          "La fondation de colonies grecques"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Urbanisme, voies, aqueducs, latin, droit, religion : processus lent et inégal.",
        "explanationWrong": "Urbanisme, voies, aqueducs, latin, droit, religion : processus lent et inégal.",
        "testTip": "Urbanisme, voies, aqueducs, latin, droit, religion : processus lent et inégal."
      },
      {
        "type": "duel",
        "natureId": "gaule-romanisation-heritages",
        "word": "acculturation",
        "sentenceA": "C'est une acculturation : échanges réciproques, comme la culture gallo-romaine, et Rome adopte elle-même la culture grecque.",
        "sentenceB": "La romanisation efface entièrement les cultures locales, sans échange.",
        "prompt": "Quelle phrase reprend le cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! La Grèce résiste culturellement, la Gaule se mélange vite : inégal et réciproque.",
        "explanationWrong": "La Grèce résiste culturellement, la Gaule se mélange vite : inégal et réciproque.",
        "testTip": "La Grèce résiste culturellement, la Gaule se mélange vite : inégal et réciproque."
      },
      {
        "type": "clickword",
        "natureId": "gaule-romanisation-heritages",
        "prompt": "Clique sur l'acte qui généralise la citoyenneté romaine à tous les hommes libres de l'Empire.",
        "tokens": [
          "La loi de 451 av. J.-C.",
          "L'édit de Caracalla en 212 ap. J.-C.",
          "La fondation de Massalia vers 600 av. J.-C.",
          "Le code d'Hammurabi vers 1750 av. J.-C."
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! 212 ap. J.-C. : aboutissement juridique de la romanisation, pas le Ier siècle.",
        "explanationWrong": "212 ap. J.-C. : aboutissement juridique de la romanisation, pas le Ier siècle.",
        "testTip": "212 ap. J.-C. : aboutissement juridique de la romanisation, pas le Ier siècle."
      },
      {
        "type": "qcm",
        "natureId": "rome-republique-empire",
        "prompt": "Quel enchaînement mène de la République à l'Empire ?",
        "options": [
          "Auguste (27), assassinat de César (44), Actium (31)",
          "Chute de Rome (476), puis Auguste (27 av. J.-C.)",
          "César contre Pompée (49), assassinat de César (44), Actium (31), Auguste empereur (27 av. J.-C.)"
        ],
        "answer": 2,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Crise des généraux, guerre civile, puis concentration du pouvoir entre les mains d'Auguste.",
        "explanationWrong": "Crise des généraux, guerre civile, puis concentration du pouvoir entre les mains d'Auguste.",
        "testTip": "Crise des généraux, guerre civile, puis concentration du pouvoir entre les mains d'Auguste."
      },
      {
        "type": "ardoise",
        "natureId": "gaule-romanisation-heritages",
        "title": "Ardoise — Rome, Gaule, héritages",
        "prompt": "Écris de mémoire :\n1) Présente la fondation de Rome en distinguant légende et archéologie, avec dates.\n2) Définis république et empire romains et date le passage de l'une à l'autre.\n3) Définis romanisation et acculturation, avec l'exemple contrasté de la Grèce et de la Gaule, jusqu'à Caracalla.\n4) Argumente en phrases rédigées, en répondant à la problématique : la Grèce et Rome sont-elles les matrices de l'Occident ? Héritages et limites, exemples précis.",
        "checklist": [
          "1) 753 av. J.-C., Romulus, louve, Tibre ; cabanes du Palatin VIIIe s., unification étrusque VIe s., sept collines.",
          "2) République 509-27, Sénat et magistrats ; empire dès Auguste en 27 av. J.-C. après César, Actium ; pax romana, 476 ap. J.-C.",
          "3) Diffusion villes, voies, latin, droit ; lente, inégale, réciproque ; gallo-romain ; édit de Caracalla 212 ap. J.-C.",
          "4) Argument structuré : héritages (démocratie, droit, langue, citoyenneté) et limites (exclusions, esclavage, conquêtes, cultures oubliées)."
        ],
        "tip": "Dernière ardoise = plan de dissertation miniature : définis, date, exemplifie, nuance."
      }
    ]
  }
];

const EXAM_BANK_L2 = [
  {
    "natureId": "humanite-civilisation",
    "sentence": "L'humanité représente une espèce et une culture.",
    "target": "espèce et une culture",
    "prompt": "Que recouvre cette formule du cours ?",
    "options": [
      "Écriture seule",
      "Biologie seule",
      "Genre homo et langage, art, transmission",
      "Techniques seules"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Sens biologique (genre homo) et sens culturel (langage, pensée, art, transmission).",
    "expWrong": "Sens biologique (genre homo) et sens culturel (langage, pensée, art, transmission).",
    "testTip": "Sens biologique (genre homo) et sens culturel (langage, pensée, art, transmission)."
  },
  {
    "natureId": "humanite-civilisation",
    "sentence": "La civilisation romaine s'achève en 476 ap. J.-C.",
    "target": "476 ap. J.-C.",
    "prompt": "À quoi correspond cette date ?",
    "options": [
      "Chute de l'Empire d'Occident",
      "Conquête de la Grèce",
      "Édit de Caracalla",
      "Fondation de Rome"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "476 ap. J.-C., jamais av. J.-C. : chute de l'Empire romain d'Occident.",
    "expWrong": "476 ap. J.-C., jamais av. J.-C. : chute de l'Empire romain d'Occident.",
    "testTip": "476 ap. J.-C., jamais av. J.-C. : chute de l'Empire romain d'Occident."
  },
  {
    "natureId": "hominisation",
    "sentence": "Lucy, retrouvée en Éthiopie, date d'environ 3,2 millions d'années.",
    "target": "3,2 millions d'années",
    "prompt": "Qui est Lucy ?",
    "options": [
      "Homo sapiens",
      "Australopithecus afarensis",
      "Homo erectus",
      "Homo habilis"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Australopithèque bipède d'environ 1 mètre, petit cerveau.",
    "expWrong": "Australopithèque bipède d'environ 1 mètre, petit cerveau.",
    "testTip": "Australopithèque bipède d'environ 1 mètre, petit cerveau."
  },
  {
    "natureId": "hominisation",
    "sentence": "Homo erectus sort d'Afrique il y a environ 1,8 million d'années.",
    "target": "sort d'Afrique",
    "prompt": "Quel autre jalon précède erectus ?",
    "options": [
      "La sédentarisation",
      "L'écriture cunéiforme",
      "Homo habilis et ses outils, vers 2,4 Ma",
      "Homo sapiens, vers 300 000 ans"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Habilis 2,4 Ma et premiers outils taillés, avant erectus 1,8 Ma.",
    "expWrong": "Habilis 2,4 Ma et premiers outils taillés, avant erectus 1,8 Ma.",
    "testTip": "Habilis 2,4 Ma et premiers outils taillés, avant erectus 1,8 Ma."
  },
  {
    "natureId": "hominisation",
    "sentence": "Les fossiles du Maroc étudiés par Hublin datent d'environ 300 000 ans.",
    "target": "300 000 ans",
    "prompt": "Que montrent-ils ?",
    "options": [
      "Une naissance parallèle mondiale",
      "Homo sapiens présent dans plusieurs régions d'Afrique",
      "L'arrivée en Europe",
      "L'invention de l'agriculture"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Origine africaine d'Homo sapiens, diffusion progressive ensuite.",
    "expWrong": "Origine africaine d'Homo sapiens, diffusion progressive ensuite.",
    "testTip": "Origine africaine d'Homo sapiens, diffusion progressive ensuite."
  },
  {
    "natureId": "paleolithique",
    "sentence": "Vers 400 000 ans, les humains maîtrisent le feu.",
    "target": "maîtrisent le feu",
    "prompt": "Quelle conséquence le cours retient-il ?",
    "options": [
      "Cuisson, lumière et protection",
      "La monnaie",
      "Les villages en dur",
      "L'écriture"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Cuisson des aliments, lumière, chaleur, protection, rassemblement.",
    "expWrong": "Cuisson des aliments, lumière, chaleur, protection, rassemblement.",
    "testTip": "Cuisson des aliments, lumière, chaleur, protection, rassemblement."
  },
  {
    "natureId": "paleolithique",
    "sentence": "Les peintures de Chauvet ont environ 36 000 ans.",
    "target": "36 000 ans",
    "prompt": "Quand la grotte a-t-elle été découverte ?",
    "options": [
      "En 1936",
      "En 1940",
      "En 1994",
      "En 2011"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Chauvet découverte en 1994 ; Lascaux en 1940, peintures de plus de 17 000 ans.",
    "expWrong": "Chauvet découverte en 1994 ; Lascaux en 1940, peintures de plus de 17 000 ans.",
    "testTip": "Chauvet découverte en 1994 ; Lascaux en 1940, peintures de plus de 17 000 ans."
  },
  {
    "natureId": "paleolithique",
    "sentence": "Pincevent, en Seine-et-Marne, livre foyers et sagaies.",
    "target": "Pincevent",
    "prompt": "Que prouve ce site ?",
    "options": [
      "Un village agricole",
      "Un campement organisé de chasseurs",
      "Une cité-État",
      "Une colonie grecque"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Taille du silex, peaux, viande : organisation sociale paléolithique.",
    "expWrong": "Taille du silex, peaux, viande : organisation sociale paléolithique.",
    "testTip": "Taille du silex, peaux, viande : organisation sociale paléolithique."
  },
  {
    "natureId": "neolithique",
    "sentence": "La révolution néolithique commence vers 10 000 av. J.-C. dans le Croissant fertile.",
    "target": "10 000 av. J.-C.",
    "prompt": "En quoi consiste-t-elle ?",
    "options": [
      "Passage à la production : agriculture et élevage",
      "Invention de l'alphabet",
      "Fondation des polis",
      "Prédation renforcée"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Blé, orge, mouton, chèvre : produire au lieu de prélever.",
    "expWrong": "Blé, orge, mouton, chèvre : produire au lieu de prélever.",
    "testTip": "Blé, orge, mouton, chèvre : produire au lieu de prélever."
  },
  {
    "natureId": "neolithique",
    "sentence": "Vere Gordon Childe forge l'expression en 1936.",
    "target": "1936",
    "prompt": "Pourquoi le mot « révolution » est-il débattu ?",
    "options": [
      "Processus trop rapide",
      "Processus lent, sur plusieurs milliers d'années",
      "Aucun changement réel",
      "Diffusion instantanée"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Man Makes Himself, 1936 : ampleur majeure, lenteur débattue.",
    "expWrong": "Man Makes Himself, 1936 : ampleur majeure, lenteur débattue.",
    "testTip": "Man Makes Himself, 1936 : ampleur majeure, lenteur débattue."
  },
  {
    "natureId": "premiers-etats-ecritures",
    "sentence": "L'écriture cunéiforme apparaît vers 3400-3300 av. J.-C. à Sumer.",
    "target": "cunéiforme",
    "prompt": "Quelle est sa fonction première ?",
    "options": [
      "Résultats sportifs",
      "Poésie épique",
      "Compter et gérer",
      "Correspondance diplomatique"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Comptabilité, religion et droit : naissance administrative de l'écrit.",
    "expWrong": "Comptabilité, religion et droit : naissance administrative de l'écrit.",
    "testTip": "Comptabilité, religion et droit : naissance administrative de l'écrit."
  },
  {
    "natureId": "premiers-etats-ecritures",
    "sentence": "Le code d'Hammurabi est gravé vers 1750 av. J.-C.",
    "target": "Hammurabi",
    "prompt": "Qui est Hammurabi ?",
    "options": [
      "Roi de Babylone",
      "Stratège athénien",
      "Marchand phénicien",
      "Pharaon d'Égypte"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Lois gravées : écriture comme droit et légitimité.",
    "expWrong": "Lois gravées : écriture comme droit et légitimité.",
    "testTip": "Lois gravées : écriture comme droit et légitimité."
  },
  {
    "natureId": "premiers-etats-ecritures",
    "sentence": "L'alphabet phénicien date d'environ 1050 av. J.-C.",
    "target": "1050 av. J.-C.",
    "prompt": "Quel trajet suit-il ensuite ?",
    "options": [
      "Gaulois puis Romains",
      "Romains puis Grecs",
      "Grecs, Étrusques, Romains",
      "Égyptiens puis Sumériens"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Consonnes phéniciennes, voyelles grecques, transmission aux Étrusques et Romains.",
    "expWrong": "Consonnes phéniciennes, voyelles grecques, transmission aux Étrusques et Romains.",
    "testTip": "Consonnes phéniciennes, voyelles grecques, transmission aux Étrusques et Romains."
  },
  {
    "natureId": "cites-grecques-colonisation",
    "sentence": "Massalia est fondée vers 600 av. J.-C. par des Phocéens.",
    "target": "Massalia",
    "prompt": "Quel est le statut d'une telle colonie ?",
    "options": [
      "Cité indépendante",
      "Comptoir sans lois",
      "Cité soumise à Athènes",
      "Province de la métropole"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Mêmes dieux et culture, mais lois, armée et monnaie propres.",
    "expWrong": "Mêmes dieux et culture, mais lois, armée et monnaie propres.",
    "testTip": "Mêmes dieux et culture, mais lois, armée et monnaie propres."
  },
  {
    "natureId": "cites-grecques-colonisation",
    "sentence": "Les Jeux olympiques sont fondés en 776 av. J.-C.",
    "target": "776 av. J.-C.",
    "prompt": "Que montrent-ils ?",
    "options": [
      "L'unité politique grecque",
      "L'unité culturelle des cités rivales",
      "La domination de Sparte",
      "La fin des guerres"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Trêve tous les quatre ans à Olympie, sanctuaire de Zeus.",
    "expWrong": "Trêve tous les quatre ans à Olympie, sanctuaire de Zeus.",
    "testTip": "Trêve tous les quatre ans à Olympie, sanctuaire de Zeus."
  },
  {
    "natureId": "democratie-athenienne",
    "sentence": "La loi de 451 av. J.-C. exige un père et une mère athéniens.",
    "target": "451 av. J.-C.",
    "prompt": "Quel effet produit-elle ?",
    "options": [
      "Supprime le service militaire",
      "Élargit la citoyenneté",
      "Réduit le nombre de citoyens",
      "Donne le vote aux femmes"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Citoyenneté athénienne étroite : hommes de plus de 20 ans, service militaire.",
    "expWrong": "Citoyenneté athénienne étroite : hommes de plus de 20 ans, service militaire.",
    "testTip": "Citoyenneté athénienne étroite : hommes de plus de 20 ans, service militaire."
  },
  {
    "natureId": "democratie-athenienne",
    "sentence": "Périclès, stratège dès 443 av. J.-C., fait voter le misthos.",
    "target": "misthos",
    "prompt": "À quoi sert le misthos ?",
    "options": [
      "Payer les trières",
      "Indemniser les fonctions publiques",
      "Financer les Jeux",
      "Payer les métèques"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Indemnité journalière pour que les pauvres participent ; critique des alliés de Délos.",
    "expWrong": "Indemnité journalière pour que les pauvres participent ; critique des alliés de Délos.",
    "testTip": "Indemnité journalière pour que les pauvres participent ; critique des alliés de Délos."
  },
  {
    "natureId": "guerres-monde-grec",
    "sentence": "La guerre du Péloponnèse dure de 431 à 404 av. J.-C.",
    "target": "431 à 404 av. J.-C.",
    "prompt": "Qui la remporte ?",
    "options": [
      "Sparte",
      "Les Perses",
      "Alexandre",
      "Athènes"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Défaite d'Athènes ; Thucydide en raconte les causes et les stratégies.",
    "expWrong": "Défaite d'Athènes ; Thucydide en raconte les causes et les stratégies.",
    "testTip": "Défaite d'Athènes ; Thucydide en raconte les causes et les stratégies."
  },
  {
    "natureId": "rome-republique-empire",
    "sentence": "Octave devient Auguste, premier empereur, en 27 av. J.-C.",
    "target": "27 av. J.-C.",
    "prompt": "Quel événement précède immédiatement ?",
    "options": [
      "Édit de Caracalla, 212 ap. J.-C.",
      "Alésia, 52 av. J.-C.",
      "Actium, 31 av. J.-C.",
      "Fondation de Rome, 753 av. J.-C."
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Victoire d'Octave sur Marc Antoine à Actium, puis empire et pax romana.",
    "expWrong": "Victoire d'Octave sur Marc Antoine à Actium, puis empire et pax romana.",
    "testTip": "Victoire d'Octave sur Marc Antoine à Actium, puis empire et pax romana."
  },
  {
    "natureId": "gaule-romanisation-heritages",
    "sentence": "L'édit de Caracalla généralise la citoyenneté en 212 ap. J.-C.",
    "target": "212 ap. J.-C.",
    "prompt": "À qui la citoyenneté est-elle accordée ?",
    "options": [
      "Aux seuls Italiens",
      "À tous les hommes libres de l'Empire",
      "Aux seuls notables gaulois",
      "Aux femmes libres"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Aboutissement juridique de la romanisation, pas au Ier siècle.",
    "expWrong": "Aboutissement juridique de la romanisation, pas au Ier siècle.",
    "testTip": "Aboutissement juridique de la romanisation, pas au Ier siècle."
  }
];

const EXAM_BANK_L2_S2 = [
  {
    "natureId": "humanite-civilisation",
    "sentence": "Une civilisation sans écriture n'est pas obligatoirement barbare.",
    "target": "barbare",
    "prompt": "Quel exemple du cours l'illustre ?",
    "options": [
      "La civilisation celtique",
      "Athènes démocratique",
      "Rome impériale",
      "Sumer cunéiforme"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Celtes : druides, oppida, artisanat, sans écriture généralisée.",
    "expWrong": "Celtes : druides, oppida, artisanat, sans écriture généralisée.",
    "testTip": "Celtes : druides, oppida, artisanat, sans écriture généralisée."
  },
  {
    "natureId": "humanite-civilisation",
    "sentence": "Le cours suit la flèche Afrique, Proche-Orient, Méditerranée, Gaule.",
    "target": "Afrique",
    "prompt": "Pourquoi commencer par l'Afrique ?",
    "options": [
      "Fondation de Rome",
      "Berceau de l'humanité",
      "Première démocratie",
      "Invention de l'alphabet"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Vestiges les plus anciens et origine d'Homo sapiens.",
    "expWrong": "Vestiges les plus anciens et origine d'Homo sapiens.",
    "testTip": "Vestiges les plus anciens et origine d'Homo sapiens."
  },
  {
    "natureId": "hominisation",
    "sentence": "Les grands singes sont nos cousins, pas nos ancêtres.",
    "target": "cousins",
    "prompt": "Que signifie cette précision ?",
    "options": [
      "Descente directe",
      "Même espèce",
      "Ancêtre commun, lignées séparées",
      "Aucun lien biologique"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Les paléontologues distinguent lignées cousines et ancêtres communs.",
    "expWrong": "Les paléontologues distinguent lignées cousines et ancêtres communs.",
    "testTip": "Les paléontologues distinguent lignées cousines et ancêtres communs."
  },
  {
    "natureId": "hominisation",
    "sentence": "Homo habilis fabrique les premiers outils taillés vers 2,4 Ma.",
    "target": "outils taillés",
    "prompt": "Quel critère d'humanité illustrent-ils ?",
    "options": [
      "Technique et transmission",
      "Écriture",
      "Citoyenneté",
      "Sédentarité"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Outils, cerveau, bipédie, feu : critères progressifs du genre Homo.",
    "expWrong": "Outils, cerveau, bipédie, feu : critères progressifs du genre Homo.",
    "testTip": "Outils, cerveau, bipédie, feu : critères progressifs du genre Homo."
  },
  {
    "natureId": "paleolithique",
    "sentence": "Jean Clottes publie Pourquoi l'art préhistorique ? en 2011.",
    "target": "Jean Clottes",
    "prompt": "Quelle interprétation défend-il ?",
    "options": [
      "Propagande royale",
      "Décoration gratuite",
      "Pensée symbolique",
      "Comptabilité"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Art pariétal et sépultures : croyances et symboles paléolithiques.",
    "expWrong": "Art pariétal et sépultures : croyances et symboles paléolithiques.",
    "testTip": "Art pariétal et sépultures : croyances et symboles paléolithiques."
  },
  {
    "natureId": "paleolithique",
    "sentence": "Lascaux est découverte en 1940 par trois adolescents et un chien.",
    "target": "1940",
    "prompt": "Quel âge ont ses peintures ?",
    "options": [
      "Plus de 17 000 ans",
      "10 000 ans",
      "3 400 ans",
      "36 000 ans"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ne pas confondre date de découverte et date des peintures.",
    "expWrong": "Ne pas confondre date de découverte et date des peintures.",
    "testTip": "Ne pas confondre date de découverte et date des peintures."
  },
  {
    "natureId": "neolithique",
    "sentence": "La sédentarisation suit l'agriculture et le stockage.",
    "target": "sédentarisation",
    "prompt": "Quelle manifestation l'accompagne ?",
    "options": [
      "Trières",
      "Villages, poterie, pierre polie",
      "Ziggourats",
      "Oppida romains"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Installation durable : l'homme ne se déplace plus pour se nourrir.",
    "expWrong": "Installation durable : l'homme ne se déplace plus pour se nourrir.",
    "testTip": "Installation durable : l'homme ne se déplace plus pour se nourrir."
  },
  {
    "natureId": "neolithique",
    "sentence": "L'agriculture atteint l'Europe vers 5 500 av. J.-C.",
    "target": "5 500 av. J.-C.",
    "prompt": "Que montre cet écart avec le Croissant fertile ?",
    "options": [
      "Invention européenne",
      "Refus total de l'agriculture",
      "Diffusion lente et inégale",
      "Diffusion instantanée"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Foyers multiples, diffusion sur des millénaires, pas partout pareil.",
    "expWrong": "Foyers multiples, diffusion sur des millénaires, pas partout pareil.",
    "testTip": "Foyers multiples, diffusion sur des millénaires, pas partout pareil."
  },
  {
    "natureId": "premiers-etats-ecritures",
    "sentence": "Les ziggourats dominent les cités de Sumer.",
    "target": "ziggourats",
    "prompt": "Que sont-elles ?",
    "options": [
      "Aqueducs",
      "Temples à étages",
      "Navires de guerre",
      "Tombes royales"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Lien entre pouvoir politique et religion dans la cité-État.",
    "expWrong": "Lien entre pouvoir politique et religion dans la cité-État.",
    "testTip": "Lien entre pouvoir politique et religion dans la cité-État."
  },
  {
    "natureId": "premiers-etats-ecritures",
    "sentence": "Glassner publie Écrire à Sumer en 2000.",
    "target": "Écrire à Sumer",
    "prompt": "Quelle thèse le cours en retient-il ?",
    "options": [
      "Écriture née pour compter et gérer",
      "Écriture inventée par les Grecs",
      "Alphabet dès 3400 av. J.-C.",
      "Écriture née pour la poésie"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Naissance administrative : comptes, temples, palais, puis lois.",
    "expWrong": "Naissance administrative : comptes, temples, palais, puis lois.",
    "testTip": "Naissance administrative : comptes, temples, palais, puis lois."
  },
  {
    "natureId": "premiers-etats-ecritures",
    "sentence": "Le pharaon gouverne l'Égypte le long du Nil.",
    "target": "Nil",
    "prompt": "Quel modèle politique s'oppose ici à Sumer ?",
    "options": [
      "Oligarchie militaire",
      "Cités morcelées",
      "État centralisé",
      "Démocratie directe"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Hiéroglyphes au service d'un roi-dieu et d'une administration unifiée.",
    "expWrong": "Hiéroglyphes au service d'un roi-dieu et d'une administration unifiée.",
    "testTip": "Hiéroglyphes au service d'un roi-dieu et d'une administration unifiée."
  },
  {
    "natureId": "cites-grecques-colonisation",
    "sentence": "À Delphes, la Pythie rend les oracles d'Apollon.",
    "target": "Pythie",
    "prompt": "Que montre Delphes ?",
    "options": [
      "Unité politique",
      "Sanctuaire partagé, unité culturelle",
      "Domination perse",
      "Colonie romaine"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Les Grecs consultent les dieux dans des sanctuaires communs.",
    "expWrong": "Les Grecs consultent les dieux dans des sanctuaires communs.",
    "testTip": "Les Grecs consultent les dieux dans des sanctuaires communs."
  },
  {
    "natureId": "cites-grecques-colonisation",
    "sentence": "La tyrannie désigne un dirigeant arrivé par la force.",
    "target": "tyrannie",
    "prompt": "Quel régime lui oppose le cours à Athènes ?",
    "options": [
      "Démocratie",
      "République romaine",
      "Monarchie pharaonique",
      "Oligarchie"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Oligarchie, tyrannie, démocratie : diversité politique grecque.",
    "expWrong": "Oligarchie, tyrannie, démocratie : diversité politique grecque.",
    "testTip": "Oligarchie, tyrannie, démocratie : diversité politique grecque."
  },
  {
    "natureId": "democratie-athenienne",
    "sentence": "Les citoyens athéniens se réunissent à l'ecclésia.",
    "target": "ecclésia",
    "prompt": "Quel type de démocratie est-ce ?",
    "options": [
      "Représentative",
      "Directe",
      "Oligarchique",
      "Impériale"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Vote direct des lois et de la guerre par les citoyens présents.",
    "expWrong": "Vote direct des lois et de la guerre par les citoyens présents.",
    "testTip": "Vote direct des lois et de la guerre par les citoyens présents."
  },
  {
    "natureId": "democratie-athenienne",
    "sentence": "Les métèques vivent à Athènes sans voter.",
    "target": "métèques",
    "prompt": "Qui sont-ils ?",
    "options": [
      "Soldats spartiates",
      "Esclaves affranchis citoyens",
      "Étrangers domiciliés, non-citoyens",
      "Magistrats élus"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Avec les femmes et les esclaves, ils sont exclus de la citoyenneté.",
    "expWrong": "Avec les femmes et les esclaves, ils sont exclus de la citoyenneté.",
    "testTip": "Avec les femmes et les esclaves, ils sont exclus de la citoyenneté."
  },
  {
    "natureId": "guerres-monde-grec",
    "sentence": "Salamine, en 480 av. J.-C., est une victoire navale grecque.",
    "target": "480 av. J.-C.",
    "prompt": "Contre qui ?",
    "options": [
      "Les Perses",
      "Carthage",
      "Rome",
      "Sparte"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Guerres médiques : Marathon 490, Salamine 480, ligue de Délos 478.",
    "expWrong": "Guerres médiques : Marathon 490, Salamine 480, ligue de Délos 478.",
    "testTip": "Guerres médiques : Marathon 490, Salamine 480, ligue de Délos 478."
  },
  {
    "natureId": "guerres-monde-grec",
    "sentence": "Alexandre règne de 336 à 323 av. J.-C.",
    "target": "336 à 323 av. J.-C.",
    "prompt": "Qu'appelle-t-on hellénisme ?",
    "options": [
      "Colonisation phénicienne",
      "Retrait grec",
      "Diffusion de la culture grecque en Orient",
      "Conquête romaine"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Langue, art, philosophie et cités grecques jusqu'à l'Indus.",
    "expWrong": "Langue, art, philosophie et cités grecques jusqu'à l'Indus.",
    "testTip": "Langue, art, philosophie et cités grecques jusqu'à l'Indus."
  },
  {
    "natureId": "rome-republique-empire",
    "sentence": "César bat Vercingétorix à Alésia en 52 av. J.-C.",
    "target": "Alésia",
    "prompt": "Dans quelle guerre ?",
    "options": [
      "Guerre des Gaules, 58-50 av. J.-C.",
      "Guerre du Péloponnèse",
      "Guerres médiques",
      "Guerres puniques"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Conquête de la Gaule celtique, préalable à sa romanisation.",
    "expWrong": "Conquête de la Gaule celtique, préalable à sa romanisation.",
    "testTip": "Conquête de la Gaule celtique, préalable à sa romanisation."
  },
  {
    "natureId": "gaule-romanisation-heritages",
    "sentence": "Les oppida sont des villes fortifiées gauloises.",
    "target": "oppida",
    "prompt": "Quelles fonctions y trouve-t-on ?",
    "options": [
      "Flotte de trières",
      "Artisanat et commerce",
      "Ecclésia et vote",
      "Temples à étages"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Centres économiques et politiques des peuples gaulois, avec les druides.",
    "expWrong": "Centres économiques et politiques des peuples gaulois, avec les druides.",
    "testTip": "Centres économiques et politiques des peuples gaulois, avec les druides."
  },
  {
    "natureId": "gaule-romanisation-heritages",
    "sentence": "La culture gallo-romaine naît d'un mélange rapide en Gaule.",
    "target": "gallo-romaine",
    "prompt": "Quel concept le cours utilise-t-il ?",
    "options": [
      "Sédentarisation",
      "Remplacement total",
      "Acculturation",
      "Colonisation grecque"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Échanges réciproques ; la Grèce, elle, résiste culturellement à Rome.",
    "expWrong": "Échanges réciproques ; la Grèce, elle, résiste culturellement à Rome.",
    "testTip": "Échanges réciproques ; la Grèce, elle, résiste culturellement à Rome."
  }
];

const PHRASES_SHEETS = [
  {
    "id": "habiter-milieu",
    "name": "Habiter, milieu, mode de vie",
    "shortName": "Habiter",
    "category": "variable",
    "summary": "Habiter, ce n'est pas seulement se loger : c'est pratiquer, organiser et aménager son espace de vie, dans un milieu qui naît de la relation entre une société et son environnement.",
    "pitfalls": "Ne pas réduire « habiter » à « se loger » ; ne pas confondre milieu et environnement : un même environnement peut donner différents milieux selon les sociétés.",
    "cours": "Habiter : observer la façon dont les individus pratiquent, organisent et aménagent leurs espaces de vie. Les 5 piliers de l'habiter sont se loger, se nourrir, travailler, se déplacer et se divertir. Le jour de l'évaluation, cette définition doit être sue par cœur, avec ses cinq piliers : c'est le fil rouge de tout le chapitre, des espaces de faible densité aux métropoles et aux littoraux.\n\nMilieu : le milieu n'est pas que l'environnement physique mais la relation qu'une société entretient avec lui, un même environnement peut donner différents milieux. Autrement dit, le milieu n'existe pas sans la société qui le vit : une même montagne peut être un obstacle pour des agriculteurs, un terrain de ski pour des touristes et un lieu de vie adapté pour des éleveurs. C'est pourquoi il faut éviter tout déterminisme : la nature ne décide pas seule de la façon d'habiter.\n\nMode de vie : ensemble organisé des pratiques spatiales et sociales dans lesquelles un humain s'adapte et transforme son environnement. Le mode de vie relie donc les cinq piliers d'habiter à un milieu donné : se nourrir par la pêche sur un littoral, par l'élevage nomade dans un désert chaud ou par l'agriculture irriguée dans une oasis, ce sont trois modes de vie différents, trois adaptations à des milieux différents.\n\nLe cadre du chapitre est l'échelle mondiale, à l'époque contemporaine. La problématique est : comment les sociétés humaines habitent-elles la diversité des milieux terrestres, et par quelles logiques s'organisent leurs modes de vie ? Trois situations permettent d'y répondre : habiter un espace de faible densité, habiter une métropole, habiter les littoraux.",
    "items": [
      {
        "title": "Habiter et ses 5 piliers",
        "desc": "Observer la façon dont les individus pratiquent, organisent et aménagent leurs espaces de vie ; 5 piliers : se loger, se nourrir, travailler, se déplacer, se divertir.",
        "words": "pratiquer, organiser, aménager",
        "example": "Sur un littoral : se loger dans une station balnéaire, travailler au port, se déplacer en bateau, se divertir à la plage."
      },
      {
        "title": "Milieu",
        "desc": "Le milieu n'est pas que l'environnement physique mais la relation qu'une société entretient avec lui ; un même environnement peut donner différents milieux.",
        "words": "relation société / environnement",
        "example": "La haute montagne : contrainte pour l'agriculture, atout pour les stations de ski."
      },
      {
        "title": "Mode de vie",
        "desc": "Ensemble organisé des pratiques spatiales et sociales dans lesquelles un humain s'adapte et transforme son environnement.",
        "words": "s'adapter et transformer",
        "example": "L'élevage nomade dans un désert chaud, la pêche dans un désert froid."
      },
      {
        "title": "Problématique du chapitre",
        "desc": "Comment les sociétés humaines habitent-elles la diversité des milieux terrestres, et par quelles logiques s'organisent leurs modes de vie ?",
        "words": "échelle mondiale, époque contemporaine",
        "example": "Trois réponses étudiées : faible densité, métropole, littoraux."
      }
    ]
  },
  {
    "id": "repartition-mondiale",
    "name": "Une humanité inégalement répartie",
    "shortName": "Répartition",
    "category": "variable",
    "summary": "Environ 8,2 milliards d'habitants en 2024, très inégalement répartis : de grands foyers de peuplement (Asie de l'Est et du Sud, Europe) et des espaces presque vides.",
    "pitfalls": "Faible densité ne veut pas dire vide : un désert humain est un espace très peu peuplé, pas un espace sans aucun habitant.",
    "cours": "En 2024, on était 8,2 milliards, mais cette population est inégalement répartie sur la surface de la terre. Les principales zones de population sont en Asie de l'Est et du Sud ainsi qu'en Europe : c'est la moitié de la population. On y ajoute, parmi les grands foyers de peuplement, la plaine indo-gangétique en Asie du Sud et le nord-est des États-Unis. À l'inverse, la population est particulièrement restreinte dans les chaînes de montagne, les forêts denses et les déserts chauds et froids.\n\nDensité : nombre d'habitants qui occupent un territoire donné : nombre d'habitants / nombre de km². Une faible densité, c'est moins de 30 hab/km². Un foyer de peuplement est une zone où la population se concentre durablement, avec de fortes densités. À l'opposé, un désert humain est un espace de très faible densité, presque sans population permanente — mais « presque » compte : des hommes y vivent, y circulent et y travaillent, autrement que dans les zones peuplées.\n\nCette répartition s'explique par des facteurs naturels — climat, eau, relief, sols fertiles, proximité des littoraux — mais aussi par des facteurs historiques et économiques : ancienneté du peuplement, agriculture ancienne dans les grandes plaines et les vallées fluviales, industrialisation, attractivité des métropoles et des ports. Les foyers de peuplement sont d'ailleurs quasiment tous proches d'un littoral, ce qui annonce la partie sur la littoralisation.\n\nPlus de la moitié de l'humanité vit désormais en ville — environ 57 % d'urbains dans le monde en 2023 — et certaines villes dépassent les 10 millions d'habitants. L'urbanisation et les mobilités transforment donc en permanence cette carte du peuplement : elle n'est pas figée.",
    "items": [
      {
        "title": "Densité",
        "desc": "Nombre d'habitants qui occupent un territoire donné : nombre d'habitants / nombre de km² ; faible densité = moins de 30 hab/km².",
        "words": "hab/km², seuil de 30",
        "example": "Un espace à 12 hab/km² est un espace de faible densité."
      },
      {
        "title": "Foyer de peuplement",
        "desc": "Zone de forte concentration durable de la population.",
        "words": "Asie de l'Est, Asie du Sud, Europe",
        "example": "La plaine indo-gangétique, le nord-est des États-Unis."
      },
      {
        "title": "Désert humain",
        "desc": "Espace de très faible densité, presque sans population permanente, mais pas totalement vide.",
        "words": "déserts, hautes montagnes, forêts denses",
        "example": "Le Sahara, l'Arctique, l'Amazonie."
      },
      {
        "title": "Facteurs de répartition",
        "desc": "Facteurs naturels (climat, eau, relief, littoral) et facteurs historiques et économiques (ancienneté du peuplement, agriculture, métropoles).",
        "words": "naturel + historique/économique",
        "example": "Les grandes plaines fluviales d'Asie, peuplées depuis des millénaires."
      }
    ]
  },
  {
    "id": "faible-densite",
    "name": "Habiter un espace de faible densité : les contraintes",
    "shortName": "Faible densité",
    "category": "variable",
    "summary": "Déserts chauds et froids, haute montagne, forêt dense : des milieux à fortes contraintes, où habiter est plus difficile — mais jamais impossible.",
    "pitfalls": "Contrainte ne veut pas dire fatalité : pas de déterminisme. Les sociétés s'adaptent et transforment parfois la contrainte en ressource ou en atout.",
    "cours": "Une contrainte est un élément du milieu qui rend l'installation et les activités humaines plus difficiles : sécheresse, gel, altitude, pente, isolement. Dans un désert chaud, la sécheresse rend impossible l'agriculture en dehors des oasis ; les habitants sont des éleveurs nomades. Dans un désert froid, le gel des sols rend l'agriculture difficile ; on se nourrit de la pêche et de l'élevage. En haute montagne, l'altitude, les pentes et l'enneigement rendent difficiles l'agriculture et les déplacements. Dans la forêt dense : forte biodiversité, humidité, isolement, cyclones et ouragans. Mais attention, comme le soulignent les notes : cela n'empêche pas l'installation des hommes, c'est seulement plus difficile.\n\nLe Digipad précise ces milieux à contraintes. Au Sahara, on habite les oasis, on pratique le nomadisme et l'irrigation, et le soleil devient une ressource avec l'énergie solaire. En Arctique et au Groenland, les Inuits vivent de la pêche et de la chasse ; la fonte des glaces, liée au réchauffement, ouvre de nouvelles routes maritimes mais fragilise leur mode de vie. Dans les Andes et l'Himalaya, l'agriculture en terrasses et l'étagement des cultures répondent à la pente et à l'altitude, et le tourisme valorise les paysages. En Amazonie et dans le bassin du Congo, la forêt tropicale abrite des peuples autochtones et une biodiversité exceptionnelle, menacées par le défrichement.\n\nIl faut donc distinguer quatre notions. Une ressource est un élément du milieu que les sociétés utilisent (eau d'une oasis, bois, minerais, soleil). Un atout est un élément qui favorise l'installation ou une activité (un paysage de montagne pour le tourisme). Un aménagement est une transformation volontaire de l'espace par les sociétés pour habiter ou exploiter un milieu (terrasses, irrigation, tunnel, port). L'adaptation est l'ensemble des réponses des sociétés aux contraintes de leur milieu. Le point commun : pas de déterminisme, les sociétés transforment la contrainte en ressource — avec des impacts, parfois lourds, sur l'environnement.",
    "items": [
      {
        "title": "Contrainte",
        "desc": "Élément du milieu qui rend l'installation et les activités humaines plus difficiles, sans les empêcher.",
        "words": "sécheresse, gel, altitude, isolement",
        "example": "La sécheresse au Sahara : agriculture seulement dans les oasis."
      },
      {
        "title": "Quatre milieux à contraintes",
        "desc": "Désert chaud (éleveurs nomades), désert froid (pêche, élevage), haute montagne (altitude, pentes, neige), forêt dense (humidité, isolement).",
        "words": "Sahara, Arctique, Andes/Himalaya, Amazonie/Congo",
        "example": "Les Inuits au Groenland ; les terrasses dans les Andes."
      },
      {
        "title": "Ressource, atout, aménagement",
        "desc": "Ressource : élément du milieu utilisé par les sociétés. Atout : élément qui favorise une activité. Aménagement : transformation volontaire de l'espace.",
        "words": "solaire, paysage, terrasses, irrigation",
        "example": "L'énergie solaire au Sahara ; les stations de ski en montagne."
      },
      {
        "title": "Adaptation, sans déterminisme",
        "desc": "Réponses des sociétés aux contraintes de leur milieu ; la nature ne décide pas seule de la façon d'habiter.",
        "words": "transformer la contrainte en ressource",
        "example": "La fonte arctique ouvre de nouvelles routes maritimes."
      }
    ]
  },
  {
    "id": "diagonale-vide",
    "name": "La diagonale du vide et les nouveaux usages",
    "shortName": "Diagonale du vide",
    "category": "variable",
    "summary": "Une notion à déconstruire : la « diagonale du vide » (Jean-Claude Bontron, 1976) est devenue la diagonale de faible densité, des espaces habités autrement, de plus en plus aménagés, exploités et touristiques.",
    "pitfalls": "Ne jamais écrire qu'un espace de faible densité est « vide » ou « désert » au sens d'abandonné : c'est une modalité d'occupation différente, et le vocabulaire péjoratif est à déconstruire.",
    "cours": "Dans l'enseignement scolaire de la géographie, les espaces de faible densité sont représentés à travers un vocabulaire péjoratif : faible densité = désert, vide. Jean-Claude Bontron a inventé cette « diagonale du vide » en 1976, pour désigner la bande de faible densité qui traverse la France. Mais les recherches récentes invitent au contraire à montrer qu'un espace de faible densité n'est pas synonyme d'absence d'habitant, mais une modalité d'occupation différente de celle des zones peuplées. Dès les années 1990, le regain démographique des régions les moins peuplées est observé. Cette diagonale a donc été rebaptisée « diagonale de faible densité ».\n\nCes espaces connaissent de nouveaux usages. D'abord, les États réalisent des aménagements : aéroports, tunnels, ponts, ports, qui désenclavent ces territoires et les relient aux zones peuplées. Ensuite, les espaces de faible densité sont de plus en plus exploités pour leurs ressources naturelles : mines, bois, hydrocarbures — leur faible peuplement rend cette exploitation plus facile, mais pose la question de ses impacts. Enfin, ces espaces sont aussi touristiques : certaines contraintes naturelles deviennent des atouts, comme les stations de ski en montagne, les stations balnéaires, ou les paysages des déserts froids et chauds qui attirent les visiteurs.\n\nHabiter un espace de faible densité, ce n'est donc pas habiter « rien » : c'est un mode de vie adapté à un milieu contraignant, avec des distances plus grandes, des services plus éloignés, mais aussi des ressources, des paysages et, depuis les années 1990, un regain démographique qui dément l'image du vide.",
    "items": [
      {
        "title": "Diagonale du vide",
        "desc": "Expression inventée par Jean-Claude Bontron en 1976 pour la bande française de faible densité ; vocabulaire péjoratif à déconstruire.",
        "words": "1976, Bontron",
        "example": "Rebaptisée « diagonale de faible densité »."
      },
      {
        "title": "Regain démographique",
        "desc": "Dès les années 1990, les régions les moins peuplées recommencent à gagner des habitants.",
        "words": "années 1990",
        "example": "La faible densité n'est pas une absence d'habitants."
      },
      {
        "title": "Aménager et exploiter",
        "desc": "Les États aménagent (aéroports, tunnels, ponts, ports) ; les ressources naturelles sont exploitées (mines, bois, hydrocarbures).",
        "words": "désenclaver, exploiter",
        "example": "Un tunnel sous une chaîne de montagne."
      },
      {
        "title": "La contrainte devient atout",
        "desc": "Les espaces de faible densité deviennent touristiques : la contrainte naturelle se transforme en atout.",
        "words": "stations de ski, stations balnéaires, paysages désertiques",
        "example": "Le ski en haute montagne, le tourisme dans le désert."
      }
    ]
  },
  {
    "id": "metropolisation",
    "name": "La métropolisation, un processus mondial",
    "shortName": "Métropolisation",
    "category": "invariable",
    "summary": "Les grandes villes concentrent population, activités et fonctions de commandement : c'est la métropolisation, un processus mondial mais inégal.",
    "pitfalls": "Mégapole ≠ mégalopole : une mégapole est une très grosse ville, une mégalopole est un ensemble de mégapoles proches. Et une métropole n'est pas n'importe quelle grande ville : elle concentre les fonctions de commandement, attire et rayonne.",
    "cours": "Métropolisation : processus par lequel les grandes villes concentrent la population mais aussi les activités et fonctions de commandement. Une métropole est une grande ville qui concentre la population, les activités et les fonctions de commandement ; elle attire et rayonne. Une mégapole est une très grosse ville mondiale — certaines villes dépassent les 10 millions d'habitants —, une mégalopole est un ensemble de mégapoles sur un territoire proche, reliées entre elles.\n\nAujourd'hui, plus de la moitié de l'humanité vit en ville : environ 57 % d'urbains dans le monde en 2023. Le processus de métropolisation est mondial, mais inégal. Dans les pays peu développés, l'exode rural — le départ des habitants des campagnes vers les villes — connaît un essor, et les métropoles absorbent cet exode, souvent plus vite qu'elles ne peuvent loger et équiper les nouveaux arrivants. Dans les métropoles des pays développés, la croissance se fait davantage par l'attraction des activités de commandement : sièges d'entreprises, banques, institutions politiques et culturelles.\n\nLe vocabulaire de l'agglomération complète ces définitions. Une agglomération, c'est une ville et ses banlieues. Une banlieue, ce sont les espaces habités qui entourent une grande ville et qui en dépendent. Un quartier d'affaires est un quartier constitué de grandes tours où se concentrent les banques, les bureaux, les commerces de luxe et les grands hôtels ; aux États-Unis, il s'appelle CBD (central business district). New York, étudiée en activité, illustre bien ce vocabulaire : une métropole mondiale, un CBD, une vaste agglomération de ville-centre et de banlieues — sans qu'il y ait de chiffres de cette activité à retenir.",
    "items": [
      {
        "title": "Métropolisation",
        "desc": "Processus par lequel les grandes villes concentrent la population mais aussi les activités et fonctions de commandement.",
        "words": "concentrer, commander",
        "example": "Environ 57 % d'urbains dans le monde en 2023."
      },
      {
        "title": "Métropole",
        "desc": "Grande ville qui concentre la population, les activités et les fonctions de commandement ; elle attire et rayonne.",
        "words": "attirer, rayonner",
        "example": "New York, exemple illustratif de métropole mondiale."
      },
      {
        "title": "Mégapole et mégalopole",
        "desc": "Une mégapole est une très grosse ville mondiale ; une mégalopole est un ensemble de mégapoles sur un territoire proche.",
        "words": "une ville / un ensemble de villes",
        "example": "Certaines mégapoles dépassent 10 millions d'habitants."
      },
      {
        "title": "Agglomération, banlieue, CBD",
        "desc": "Agglomération : une ville et ses banlieues. Banlieue : espaces habités qui entourent une grande ville et en dépendent. CBD : quartier d'affaires de grandes tours (banques, bureaux).",
        "words": "ville-centre + banlieues",
        "example": "Le CBD concentre banques, bureaux, commerces de luxe, grands hôtels."
      }
    ]
  },
  {
    "id": "metropole-fragmentee",
    "name": "Organisation socio-spatiale, fragmentation et durabilité",
    "shortName": "Métropole fragmentée",
    "category": "invariable",
    "summary": "Centre, banlieues, bidonvilles : les métropoles sont des espaces de très fortes inégalités, fragmentés, qui cherchent des réponses dans le développement durable.",
    "pitfalls": "Gentrification et bidonvilles sont deux faces des inégalités métropolitaines : dans les pays développés, les plus modestes sont repoussés en périphérie ; dans les pays en développement, les plus pauvres vivent en bidonvilles séparés des quartiers aisés.",
    "cours": "L'organisation socio-spatiale des métropoles est différenciée. On observe une concentration politique et culturelle dans les métropoles anciennes, en Europe notamment. Un étalement urbain se crée : la ville s'étend vers l'extérieur, et des zones résidentielles et des zones d'activité se créent en banlieue, surtout dans les pays riches. Dans les pays pauvres, on retrouve des bidonvilles : des quartiers d'habitat précaire, construits sans autorisation ni équipements de base (eau, électricité, assainissement), où vivent les plus pauvres.\n\nLes métropoles sont des espaces de très fortes inégalités : on parle de fragmentation, c'est-à-dire le découpage de la métropole en espaces socialement séparés, qui se côtoient sans vraiment se mélanger. Dans les pays développés, on a le problème de la gentrification : les populations aisées s'installent dans la ville-centre, font augmenter le coût de la vie et repoussent les plus modestes à la périphérie. Dans les pays émergents ou en voie de développement, les bidonvilles accueillent les plus pauvres mais sont séparés des populations aisées. L'activité sur New York illustrait cette fragmentation : des quartiers très différents au sein d'une même métropole, entre centre aisé, quartiers pauvres et banlieues pavillonnaires.\n\nOn observe aussi du gigantisme urbain : pollution, congestion des transports, insécurité, gestion des déchets. Pour répondre à ces problèmes, les métropoles intègrent les objectifs de développement durable : favoriser le développement économique en réduisant les inégalités et en limitant le gaspillage des ressources. Le développement durable, c'est donc tenir ensemble trois exigences : l'économie, la réduction des inégalités sociales et la protection de l'environnement.",
    "items": [
      {
        "title": "Étalement urbain",
        "desc": "Extension de la ville vers l'extérieur : zones résidentielles et zones d'activité se créent en banlieue, surtout dans les pays riches.",
        "words": "banlieue, zones d'activité",
        "example": "Les banlieues pavillonnaires autour des métropoles."
      },
      {
        "title": "Bidonville",
        "desc": "Quartier d'habitat précaire, sans autorisation ni équipements de base, où vivent les plus pauvres, surtout dans les pays pauvres et émergents.",
        "words": "habitat précaire, sans équipements",
        "example": "Les bidonvilles séparés des quartiers aisés."
      },
      {
        "title": "Gentrification",
        "desc": "Installation de populations aisées dans la ville-centre, qui fait augmenter le coût de la vie et repousse les plus modestes à la périphérie.",
        "words": "pays développés, ville-centre",
        "example": "Le centre devient trop cher pour les habitants modestes."
      },
      {
        "title": "Fragmentation et développement durable",
        "desc": "Fragmentation : métropole découpée en espaces socialement séparés. Développement durable : développement économique, réduction des inégalités, limitation du gaspillage des ressources.",
        "words": "inégalités, pollution, congestion, déchets",
        "example": "Répondre au gigantisme urbain sans creuser les inégalités."
      }
    ]
  },
  {
    "id": "littoraux-definitions",
    "name": "Habiter les littoraux : définitions et littoralisation",
    "shortName": "Littoralisation",
    "category": "invariable",
    "summary": "Océan, mer, littoral, côte : quatre définitions à ne pas confondre, et un processus mondial, la littoralisation.",
    "pitfalls": "Littoral ≠ côte : le littoral est un espace d'interface entre terre et mer, la côte n'est que la seule ligne de contact entre terre et mer.",
    "cours": "Océan : vaste étendue d'eau salée qui représente 71 % de la surface terrestre. Mer : c'est une partie de l'océan, qui possède un rapport fort au continent. Littoral : espace d'interface entre terre et mer. Côte : seule ligne de contact entre terre et mer. La distinction littoral / côte est un piège classique : le littoral a une épaisseur, côté terre comme côté mer, avec des habitants, des ports, des plages ; la côte n'est qu'une ligne, celle que l'on trace sur une carte.\n\nLittoralisation : concentration de population et d'activités sur le littoral. C'est une dynamique ancienne et mondiale : les littoraux attirent toujours plus les hommes. Selon les repères du cours, environ les deux tiers de la population mondiale vivent à moins de 100 km d'une côte, les foyers de peuplement sont quasiment tous proches d'un littoral, et la plupart des plus grandes métropoles mondiales — environ 7 des 10 plus grandes — sont situées sur une façade maritime. Le Digipad le formule autrement : la majorité de la population vit à moins de 200 km des côtes, et les mégalopoles et métropoles portuaires concentrent cette attractivité.\n\nPourquoi cette attraction ? Parce que le littoral permet d'habiter au sens plein : se loger, travailler (pêche, ports, tourisme), se déplacer et commercer par la mer, se nourrir, se divertir. Les fonctions du littoral sont donc multiples : habiter, travailler, circuler, se divertir. Mais cette concentration crée aussi des tensions, des risques et des besoins de protection, étudiés dans la fiche suivante.",
    "items": [
      {
        "title": "Océan et mer",
        "desc": "Océan : vaste étendue d'eau salée qui représente 71 % de la surface terrestre. Mer : partie de l'océan, qui possède un rapport fort au continent.",
        "words": "71 %, rapport au continent",
        "example": "Une mer borde un continent ; l'océan est l'immensité d'eau salée."
      },
      {
        "title": "Littoral",
        "desc": "Espace d'interface entre terre et mer.",
        "words": "interface, épaisseur",
        "example": "Ports, plages, stations balnéaires, zones humides."
      },
      {
        "title": "Côte",
        "desc": "Seule ligne de contact entre terre et mer.",
        "words": "une ligne",
        "example": "La ligne tracée sur la carte entre terre et mer."
      },
      {
        "title": "Littoralisation",
        "desc": "Concentration de population et d'activités sur le littoral, dynamique ancienne et mondiale.",
        "words": "environ 2/3 à moins de 100 km d'une côte",
        "example": "La plupart des plus grandes métropoles sont sur une façade maritime."
      }
    ]
  },
  {
    "id": "littoraux-convoites",
    "name": "Des littoraux convoités et fragiles",
    "shortName": "Littoraux convoités",
    "category": "invariable",
    "summary": "Pêche, ports et commerce maritime, tourisme : des activités spécifiques, des aménagements lourds, mais aussi conflits d'usage, risques et protection.",
    "pitfalls": "Un conflit d'usage n'oppose pas des « bons » et des « méchants » : plusieurs acteurs veulent utiliser le même espace littoral pour des activités incompatibles entre elles.",
    "cours": "Les littoraux portent des activités spécifiques. La première activité est la pêche comme activité économique : principalement pour les pays pauvres, historiquement, mais elle s'est développée aussi dans les pays riches. La seconde, ce sont les ZIP — zones industrialo-portuaires — et le commerce maritime : de grands ports où arrivent et partent les marchandises du monde entier, comme Rotterdam, Shanghai ou Dubaï. S'y ajoutent les stations balnéaires et le tourisme : les congés payés et les transports ont démocratisé le tourisme, avec les ports de plaisance et les résidences secondaires. Les aménagements sont lourds : ports, digues, polders — des terres gagnées sur la mer et protégées par des digues, comme aux Pays-Bas —, stations, marinas.\n\nMais le littoral est un milieu convoité et fragile. Les aménagements économiques ont détruit une partie de l'environnement du littoral : artificialisation des côtes, pollution. Le réchauffement climatique augmente le niveau des mers, les tempêtes, l'érosion et les phénomènes climatiques changent les côtes : submersion marine, recul du trait de côte. Un risque est la possibilité qu'un phénomène dangereux (tempête, submersion, érosion) touche des habitants et des activités ; la vulnérabilité est la fragilité des sociétés face à ce risque, selon leur exposition et leur capacité à s'y adapter.\n\nLes littoraux sont convoités par des acteurs aux intérêts différents — touristes, pêcheurs, industriels et défenseurs de l'environnement — qui entrent en conflit d'usage : ils veulent utiliser le même espace pour des activités incompatibles. À l'échelle mondiale, les États essayent de protéger les milieux marins par des aires marines protégées : des espaces marins où les activités sont réglementées pour protéger la biodiversité. Plus largement, la gestion intégrée des littoraux cherche à concilier activités, risques et protection. En conclusion du chapitre, les géographes explorent de nouvelles frontières — espaces polaires, grands fonds marins — et se questionnent sur la capacité d'adaptation des sociétés humaines au changement climatique.",
    "items": [
      {
        "title": "Activités littorales",
        "desc": "Pêche, ZIP et commerce maritime, stations balnéaires et tourisme démocratisé par les congés payés et les transports, ports de plaisance, résidences secondaires.",
        "words": "pêche, ZIP, tourisme",
        "example": "Rotterdam, Shanghai, Dubaï : grands ports mondiaux."
      },
      {
        "title": "Aménagements littoraux",
        "desc": "Ports, digues, polders (terres gagnées sur la mer), stations balnéaires, marinas.",
        "words": "polder, digue, marina",
        "example": "Les polders des Pays-Bas, protégés par des digues."
      },
      {
        "title": "Risque et vulnérabilité",
        "desc": "Risque : possibilité qu'un phénomène dangereux touche habitants et activités. Vulnérabilité : fragilité des sociétés face au risque. Érosion, submersion, montée des eaux.",
        "words": "tempêtes, érosion, submersion",
        "example": "Le réchauffement augmente le niveau des mers et les tempêtes."
      },
      {
        "title": "Conflit d'usage et protection",
        "desc": "Conflit d'usage : acteurs aux intérêts incompatibles pour le même espace (touristes, pêcheurs, industriels, défenseurs de l'environnement). Aires marines protégées et gestion intégrée.",
        "words": "convoité, fragile, protégé",
        "example": "Protéger les milieux marins sans arrêter toutes les activités."
      }
    ]
  }
];

const PHRASES_PITFALLS_MEMO = [
  {
    "word": "Faible densité ≠ vide",
    "caseA": "Un espace à 12 hab/km² est un espace de faible densité, habité autrement, avec des distances plus grandes.",
    "caseB": "Dire qu'un espace de faible densité est « vide » ou sans aucun habitant : c'est le vocabulaire péjoratif de la « diagonale du vide », à déconstruire."
  },
  {
    "word": "Contrainte ≠ fatalité",
    "caseA": "La sécheresse du Sahara rend l'agriculture impossible hors des oasis, mais les hommes s'adaptent : nomadisme, irrigation, énergie solaire.",
    "caseB": "Conclure que la nature interdit d'habiter un milieu : ce serait du déterminisme, alors que les sociétés transforment la contrainte en ressource."
  },
  {
    "word": "Littoral ≠ côte",
    "caseA": "Le littoral est un espace d'interface entre terre et mer, avec une épaisseur : ports, plages, habitants.",
    "caseB": "Réduire le littoral à la côte, qui n'est que la seule ligne de contact entre terre et mer."
  },
  {
    "word": "Mégapole ≠ mégalopole",
    "caseA": "Une mégapole est une très grosse ville mondiale, pouvant dépasser 10 millions d'habitants.",
    "caseB": "Appeler « mégalopole » une seule ville : une mégalopole est un ensemble de mégapoles sur un territoire proche."
  },
  {
    "word": "Milieu ≠ environnement",
    "caseA": "Le milieu est la relation qu'une société entretient avec son environnement : la montagne est un milieu différent pour un éleveur et pour un touriste skieur.",
    "caseB": "Réduire le milieu à l'environnement physique : un même environnement peut donner différents milieux."
  },
  {
    "word": "Métropole ≠ grande ville quelconque",
    "caseA": "Une métropole concentre population, activités et fonctions de commandement ; elle attire et rayonne.",
    "caseB": "Appeler « métropole » toute grande ville, sans fonctions de commandement ni rayonnement."
  },
  {
    "word": "Habiter ≠ se loger",
    "caseA": "Habiter, c'est pratiquer, organiser et aménager son espace de vie : se loger, se nourrir, travailler, se déplacer, se divertir.",
    "caseB": "Réduire habiter au seul logement, en oubliant les quatre autres piliers."
  },
  {
    "word": "Gentrification ≠ bidonville",
    "caseA": "La gentrification, dans les pays développés, repousse les plus modestes de la ville-centre vers la périphérie quand les aisés s'y installent.",
    "caseB": "Confondre avec les bidonvilles des pays pauvres et émergents, quartiers d'habitat précaire des plus pauvres, séparés des quartiers aisés."
  }
];

const PHRASES_STEPS_DATA = [
  {
    "id": 1,
    "title": "Habiter, milieu, mode de vie",
    "subtitle": "Les notions du chapitre et la répartition mondiale",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Habiter : 5 piliers, un milieu, des modes de vie",
        "body": "Habiter : observer la façon dont les individus pratiquent, organisent et aménagent leurs espaces de vie. Les 5 piliers de l'habiter sont se loger, se nourrir, travailler, se déplacer et se divertir.\n\nMilieu : le milieu n'est pas que l'environnement physique mais la relation qu'une société entretient avec lui ; un même environnement peut donner différents milieux. Mode de vie : ensemble organisé des pratiques spatiales et sociales dans lesquelles un humain s'adapte et transforme son environnement.\n\nEn 2024, on était 8,2 milliards, inégalement répartis : les principales zones de population sont en Asie de l'Est et du Sud ainsi qu'en Europe, soit la moitié de la population. Densité = nombre d'habitants / nombre de km² ; faible densité = moins de 30 hab/km². Les foyers de peuplement concentrent la population ; les déserts humains (déserts, hautes montagnes, forêts denses) sont presque sans population permanente.",
        "tip": "Pour l'évaluation : définition d'habiter par cœur, avec les 5 piliers, puis un exemple précis pour chaque notion."
      },
      {
        "type": "qcm",
        "natureId": "habiter-milieu",
        "prompt": "Quels sont les 5 piliers de l'habiter ?",
        "options": [
          "Se loger, se nourrir, travailler, se déplacer, se divertir",
          "Se loger, dormir, manger, regarder, attendre",
          "Construire, détruire, vendre, acheter, louer"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Les 5 piliers sont : se loger, se nourrir, travailler, se déplacer et se divertir.",
        "explanationWrong": "Les 5 piliers sont : se loger, se nourrir, travailler, se déplacer et se divertir.",
        "testTip": "Les 5 piliers sont : se loger, se nourrir, travailler, se déplacer et se divertir."
      },
      {
        "type": "clickword",
        "natureId": "habiter-milieu",
        "prompt": "Clique sur la définition exacte du milieu.",
        "tokens": [
          "Le milieu n'est que l'environnement physique, le même pour toutes les sociétés.",
          "Le milieu est la relation qu'une société entretient avec son environnement ; un même environnement peut donner différents milieux.",
          "Le milieu est l'ensemble des bâtiments d'une ville."
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Le milieu naît de la relation entre une société et son environnement.",
        "explanationWrong": "Le milieu naît de la relation entre une société et son environnement.",
        "testTip": "Le milieu naît de la relation entre une société et son environnement."
      },
      {
        "type": "duel",
        "natureId": "habiter-milieu",
        "word": "mode de vie",
        "sentenceA": "Le mode de vie est l'ensemble organisé des pratiques spatiales et sociales dans lesquelles un humain s'adapte et transforme son environnement.",
        "sentenceB": "Le mode de vie est le niveau de revenu moyen des habitants d'un pays.",
        "prompt": "Quelle phrase donne la définition du cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! La phrase A reprend la définition : pratiques spatiales et sociales, adaptation et transformation de l'environnement.",
        "explanationWrong": "La phrase A reprend la définition : pratiques spatiales et sociales, adaptation et transformation de l'environnement.",
        "testTip": "La phrase A reprend la définition : pratiques spatiales et sociales, adaptation et transformation de l'environnement."
      },
      {
        "type": "axes",
        "natureId": "repartition-mondiale",
        "sentence": "Classe chaque espace selon le peuplement.",
        "prompt": "Foyer de peuplement ou désert humain ?",
        "axes": [
          {
            "label": "Asie de l'Est",
            "options": [
              "Foyer de peuplement",
              "Désert humain"
            ],
            "answer": 0
          },
          {
            "label": "Sahara",
            "options": [
              "Foyer de peuplement",
              "Désert humain"
            ],
            "answer": 1
          },
          {
            "label": "Europe",
            "options": [
              "Foyer de peuplement",
              "Désert humain"
            ],
            "answer": 0
          },
          {
            "label": "Haute montagne himalayenne",
            "options": [
              "Foyer de peuplement",
              "Désert humain"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Asie de l'Est et Europe sont de grands foyers ; Sahara et haute montagne sont des déserts humains, de très faible densité.",
        "explanationWrong": "Asie de l'Est et Europe sont de grands foyers ; Sahara et haute montagne sont des déserts humains, de très faible densité.",
        "testTip": "Asie de l'Est et Europe sont de grands foyers ; Sahara et haute montagne sont des déserts humains, de très faible densité."
      },
      {
        "type": "qcm",
        "natureId": "repartition-mondiale",
        "prompt": "Comment calcule-t-on une densité de population ?",
        "options": [
          "Nombre de km² / nombre d'habitants",
          "Nombre d'habitants / nombre de km²",
          "Nombre d'habitants / nombre de villes"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Densité = nombre d'habitants qui occupent un territoire donné, divisé par sa superficie en km².",
        "explanationWrong": "Densité = nombre d'habitants qui occupent un territoire donné, divisé par sa superficie en km².",
        "testTip": "Densité = nombre d'habitants qui occupent un territoire donné, divisé par sa superficie en km²."
      },
      {
        "type": "qcm",
        "natureId": "repartition-mondiale",
        "prompt": "En 2024, combien d'habitants comptait la Terre, et où se concentrait la moitié de la population ?",
        "options": [
          "Environ 8,2 milliards, dont la moitié en Asie de l'Est et du Sud et en Europe",
          "Environ 5 milliards, dont la moitié en Afrique",
          "Environ 12 milliards, répartis également partout"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! 8,2 milliards en 2024, inégalement répartis : Asie de l'Est et du Sud et Europe regroupent la moitié de la population.",
        "explanationWrong": "8,2 milliards en 2024, inégalement répartis : Asie de l'Est et du Sud et Europe regroupent la moitié de la population.",
        "testTip": "8,2 milliards en 2024, inégalement répartis : Asie de l'Est et du Sud et Europe regroupent la moitié de la population."
      },
      {
        "type": "ardoise",
        "natureId": "habiter-milieu",
        "title": "Ardoise — Habiter et répartition mondiale",
        "prompt": "Écris de mémoire :\n1) Définis « habiter » et cite ses 5 piliers.\n2) Définis « milieu » et « mode de vie », en une phrase chacun.\n3) Définis la densité, donne le seuil de la faible densité et un exemple chiffré.\n4) Situe les grands foyers de peuplement et les grands déserts humains, avec un exemple précis de chaque.\n5) Argumente en quelques phrases : pourquoi la population mondiale est-elle inégalement répartie ? (facteurs naturels et facteurs historiques/économiques, exemples précis)",
        "checklist": [
          "1) Habiter = pratiquer, organiser, aménager ses espaces de vie ; se loger, se nourrir, travailler, se déplacer, se divertir.",
          "2) Milieu = relation d'une société avec son environnement ; mode de vie = pratiques spatiales et sociales, s'adapter et transformer.",
          "3) Densité = habitants / km² ; faible densité < 30 hab/km², ex. 12 hab/km².",
          "4) Foyers : Asie de l'Est, Asie du Sud (plaine indo-gangétique), Europe ; déserts humains : Sahara, Arctique, haute montagne, forêt dense.",
          "5) Argumentation : climat, eau, relief, littoraux + ancienneté du peuplement, agriculture, métropoles, avec exemples."
        ],
        "tip": "Relis chaque définition mot à mot : ce sont celles de tes notes, elles font foi."
      }
    ]
  },
  {
    "id": 2,
    "title": "Faible densité et contraintes",
    "subtitle": "Déserts, montagne, forêt dense : habiter malgré la contrainte",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Des milieux à contraintes, jamais inhabitables",
        "body": "Une contrainte rend l'installation plus difficile, sans l'empêcher : pas de déterminisme. Désert chaud : la sécheresse rend impossible l'agriculture en dehors des oasis, les habitants sont des éleveurs nomades (Sahara : oasis, irrigation, énergie solaire). Désert froid : le gel des sols rend l'agriculture difficile, on vit de la pêche et de l'élevage (Arctique/Groenland : les Inuits, la fonte qui ouvre de nouvelles routes). Haute montagne : altitude, pentes et enneigement gênent agriculture et déplacements (Andes/Himalaya : terrasses, étagement, tourisme). Forêt dense : biodiversité, humidité, isolement, cyclones et ouragans (Amazonie/Congo : peuples autochtones, défrichement).\n\nRessource = élément du milieu utilisé par les sociétés ; atout = élément qui favorise une activité ; aménagement = transformation volontaire de l'espace ; adaptation = réponses des sociétés aux contraintes. Les sociétés transforment la contrainte en ressource, avec des impacts.",
        "tip": "Réactivation : relie chaque milieu à habiter — comment s'y loge-t-on, s'y nourrit-on, y travaille-t-on ?"
      },
      {
        "type": "qcm",
        "natureId": "faible-densite",
        "prompt": "Dans un désert chaud comme le Sahara, comment les habitants s'adaptent-ils à la sécheresse ?",
        "options": [
          "Agriculture partout, sans irrigation",
          "Élevage nomade et agriculture seulement dans les oasis, avec irrigation",
          "Pêche en haute mer uniquement"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! La sécheresse rend impossible l'agriculture en dehors des oasis ; les habitants sont des éleveurs nomades.",
        "explanationWrong": "La sécheresse rend impossible l'agriculture en dehors des oasis ; les habitants sont des éleveurs nomades.",
        "testTip": "La sécheresse rend impossible l'agriculture en dehors des oasis ; les habitants sont des éleveurs nomades."
      },
      {
        "type": "axes",
        "natureId": "faible-densite",
        "sentence": "Associe chaque milieu à sa contrainte principale.",
        "prompt": "Quelle contrainte domine dans chaque milieu ?",
        "axes": [
          {
            "label": "Désert chaud (Sahara)",
            "options": [
              "Sécheresse",
              "Gel des sols",
              "Altitude et pentes"
            ],
            "answer": 0
          },
          {
            "label": "Désert froid (Arctique)",
            "options": [
              "Sécheresse",
              "Gel des sols",
              "Altitude et pentes"
            ],
            "answer": 1
          },
          {
            "label": "Haute montagne (Andes, Himalaya)",
            "options": [
              "Sécheresse",
              "Gel des sols",
              "Altitude et pentes"
            ],
            "answer": 2
          },
          {
            "label": "Forêt dense (Amazonie, Congo)",
            "options": [
              "Humidité et isolement",
              "Gel des sols",
              "Sécheresse"
            ],
            "answer": 0
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Sécheresse au Sahara, gel en Arctique, altitude et pentes en montagne, humidité et isolement en forêt dense.",
        "explanationWrong": "Sécheresse au Sahara, gel en Arctique, altitude et pentes en montagne, humidité et isolement en forêt dense.",
        "testTip": "Sécheresse au Sahara, gel en Arctique, altitude et pentes en montagne, humidité et isolement en forêt dense."
      },
      {
        "type": "duel",
        "natureId": "faible-densite",
        "word": "contrainte",
        "sentenceA": "Les contraintes naturelles empêchent définitivement toute installation humaine dans les déserts et les montagnes.",
        "sentenceB": "Les contraintes rendent l'installation plus difficile, mais les sociétés s'adaptent et transforment parfois la contrainte en ressource.",
        "prompt": "Quelle phrase est conforme au cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Pas de déterminisme : la contrainte n'est pas une fatalité, les sociétés s'adaptent.",
        "explanationWrong": "Pas de déterminisme : la contrainte n'est pas une fatalité, les sociétés s'adaptent.",
        "testTip": "Pas de déterminisme : la contrainte n'est pas une fatalité, les sociétés s'adaptent."
      },
      {
        "type": "clickword",
        "natureId": "faible-densite",
        "prompt": "Clique sur l'exemple où une contrainte devient une ressource.",
        "tokens": [
          "L'énergie solaire exploitée au Sahara, malgré la sécheresse.",
          "L'abandon définitif de toute activité en montagne.",
          "La disparition des oasis sous le sable."
        ],
        "correctIndex": 0,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Au Sahara, le soleil, lié à la sécheresse, devient une ressource : l'énergie solaire.",
        "explanationWrong": "Au Sahara, le soleil, lié à la sécheresse, devient une ressource : l'énergie solaire.",
        "testTip": "Au Sahara, le soleil, lié à la sécheresse, devient une ressource : l'énergie solaire."
      },
      {
        "type": "qcm",
        "natureId": "faible-densite",
        "prompt": "Dans les Andes et l'Himalaya, quelles adaptations répondent à la pente et à l'altitude ?",
        "options": [
          "Les polders et les digues",
          "L'agriculture en terrasses et l'étagement des cultures",
          "L'élevage nomade dans les oasis"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Terrasses et étagement permettent de cultiver en haute montagne malgré la pente et l'altitude.",
        "explanationWrong": "Terrasses et étagement permettent de cultiver en haute montagne malgré la pente et l'altitude.",
        "testTip": "Terrasses et étagement permettent de cultiver en haute montagne malgré la pente et l'altitude."
      },
      {
        "type": "qcm",
        "natureId": "habiter-milieu",
        "prompt": "Réactivation — En Arctique, les Inuits vivent de la pêche et de la chasse. Quel pilier de l'habiter est ici directement illustré, avec se loger ?",
        "options": [
          "Se nourrir",
          "Se divertir uniquement",
          "Aucun : ils n'habitent pas vraiment"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Pêche et chasse relèvent du pilier « se nourrir » : habiter un désert froid, c'est aussi y déployer ses activités.",
        "explanationWrong": "Pêche et chasse relèvent du pilier « se nourrir » : habiter un désert froid, c'est aussi y déployer ses activités.",
        "testTip": "Pêche et chasse relèvent du pilier « se nourrir » : habiter un désert froid, c'est aussi y déployer ses activités."
      },
      {
        "type": "ardoise",
        "natureId": "faible-densite",
        "title": "Ardoise — Contraintes et adaptations",
        "prompt": "Écris de mémoire :\n1) Définis « contrainte », « ressource », « atout » et « aménagement ».\n2) Présente les quatre milieux à contraintes avec, pour chacun, la contrainte principale et un exemple précis (Sahara, Arctique/Groenland, Andes/Himalaya, Amazonie/Congo).\n3) Donne deux exemples d'adaptation où la contrainte devient ressource ou atout.\n4) Argumente en quelques phrases : pourquoi faut-il refuser le déterminisme quand on explique le peuplement ?",
        "checklist": [
          "1) Contrainte = gêne l'installation sans l'empêcher ; ressource = élément utilisé ; atout = favorise une activité ; aménagement = transformation volontaire.",
          "2) Désert chaud/sécheresse, désert froid/gel, haute montagne/altitude-pentes-neige, forêt dense/humidité-isolement, exemples précis cités.",
          "3) Ex. : solaire au Sahara, stations de ski en montagne, terrasses dans les Andes, nouvelles routes arctiques.",
          "4) Argumentation : les sociétés s'adaptent et transforment leur milieu ; un même environnement donne différents milieux."
        ],
        "tip": "Un exemple précis par milieu : c'est ce qui rapporte les points en question de connaissances."
      }
    ]
  },
  {
    "id": 3,
    "title": "La diagonale du vide et les nouveaux usages",
    "subtitle": "Déconstruire une notion, valoriser la faible densité",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "De la « diagonale du vide » à la diagonale de faible densité",
        "body": "Jean-Claude Bontron a inventé la « diagonale du vide » en 1976 : un vocabulaire péjoratif qui assimilait faible densité à désert et à vide. Les recherches récentes montrent qu'un espace de faible densité n'est pas synonyme d'absence d'habitant, mais une modalité d'occupation différente de celle des zones peuplées. Dès les années 1990, le regain démographique des régions les moins peuplées est observé : la diagonale est rebaptisée « diagonale de faible densité ».\n\nNouveaux usages : les États aménagent (aéroports, tunnels, ponts, ports) ; les ressources naturelles sont exploitées (mines, bois, hydrocarbures) ; le tourisme valorise ces espaces, où la contrainte devient atout (stations de ski, stations balnéaires, paysages des déserts chauds et froids).",
        "tip": "Réactivation : faible densité = moins de 30 hab/km² — un seuil, pas un vide."
      },
      {
        "type": "qcm",
        "natureId": "diagonale-vide",
        "prompt": "Qui a inventé l'expression « diagonale du vide », et quand ?",
        "options": [
          "Jean-Claude Bontron, en 1976",
          "Jean-Claude Bontron, en 1990",
          "Un géographe américain, en 2020"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Jean-Claude Bontron, en 1976 ; le regain démographique, lui, s'observe dès les années 1990.",
        "explanationWrong": "Jean-Claude Bontron, en 1976 ; le regain démographique, lui, s'observe dès les années 1990.",
        "testTip": "Jean-Claude Bontron, en 1976 ; le regain démographique, lui, s'observe dès les années 1990."
      },
      {
        "type": "duel",
        "natureId": "diagonale-vide",
        "word": "faible densité",
        "sentenceA": "Un espace de faible densité est un espace vide, sans habitants ni activités.",
        "sentenceB": "Un espace de faible densité est habité autrement que les zones peuplées : c'est une modalité d'occupation différente.",
        "prompt": "Quelle phrase faut-il retenir pour l'évaluation ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! La phrase B déconstruit le vocabulaire péjoratif : faible densité ne veut pas dire vide.",
        "explanationWrong": "La phrase B déconstruit le vocabulaire péjoratif : faible densité ne veut pas dire vide.",
        "testTip": "La phrase B déconstruit le vocabulaire péjoratif : faible densité ne veut pas dire vide."
      },
      {
        "type": "axes",
        "natureId": "diagonale-vide",
        "sentence": "Classe chaque nouvel usage des espaces de faible densité.",
        "prompt": "Aménager, exploiter ou valoriser par le tourisme ?",
        "axes": [
          {
            "label": "Construire un tunnel ou un pont",
            "options": [
              "Aménager",
              "Exploiter les ressources",
              "Tourisme"
            ],
            "answer": 0
          },
          {
            "label": "Ouvrir une mine ou exploiter le bois",
            "options": [
              "Aménager",
              "Exploiter les ressources",
              "Tourisme"
            ],
            "answer": 1
          },
          {
            "label": "Créer une station de ski en montagne",
            "options": [
              "Aménager",
              "Exploiter les ressources",
              "Tourisme"
            ],
            "answer": 2
          },
          {
            "label": "Exploiter des hydrocarbures",
            "options": [
              "Aménager",
              "Exploiter les ressources",
              "Tourisme"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Aménagements des États, exploitation des ressources naturelles, tourisme où la contrainte devient atout.",
        "explanationWrong": "Aménagements des États, exploitation des ressources naturelles, tourisme où la contrainte devient atout.",
        "testTip": "Aménagements des États, exploitation des ressources naturelles, tourisme où la contrainte devient atout."
      },
      {
        "type": "clickword",
        "natureId": "diagonale-vide",
        "prompt": "Clique sur le fait qui a conduit à rebaptiser la diagonale du vide.",
        "tokens": [
          "Le regain démographique des régions les moins peuplées dès les années 1990.",
          "La disparition totale des habitants de ces régions.",
          "L'interdiction du mot « vide » par la loi."
        ],
        "correctIndex": 0,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Dès les années 1990, les régions les moins peuplées regagnent des habitants : on parle de diagonale de faible densité.",
        "explanationWrong": "Dès les années 1990, les régions les moins peuplées regagnent des habitants : on parle de diagonale de faible densité.",
        "testTip": "Dès les années 1990, les régions les moins peuplées regagnent des habitants : on parle de diagonale de faible densité."
      },
      {
        "type": "qcm",
        "natureId": "diagonale-vide",
        "prompt": "Pourquoi le vocabulaire « vide » et « désert » pour la faible densité est-il critiqué ?",
        "options": [
          "Parce qu'il est péjoratif et laisse croire à une absence d'habitants, alors que ces espaces sont habités autrement",
          "Parce que ces espaces sont en réalité très densément peuplés",
          "Parce que le mot « désert » ne s'emploie qu'en Afrique"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! C'est un vocabulaire péjoratif à déconstruire : faible densité n'est pas synonyme d'absence d'habitant.",
        "explanationWrong": "C'est un vocabulaire péjoratif à déconstruire : faible densité n'est pas synonyme d'absence d'habitant.",
        "testTip": "C'est un vocabulaire péjoratif à déconstruire : faible densité n'est pas synonyme d'absence d'habitant."
      },
      {
        "type": "qcm",
        "natureId": "faible-densite",
        "prompt": "Réactivation — Une station de ski en haute montagne illustre surtout…",
        "options": [
          "Une contrainte devenue atout touristique",
          "Un déterminisme naturel absolu",
          "Une littoralisation"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! L'enneigement, contrainte pour l'agriculture, devient un atout pour le tourisme de ski.",
        "explanationWrong": "L'enneigement, contrainte pour l'agriculture, devient un atout pour le tourisme de ski.",
        "testTip": "L'enneigement, contrainte pour l'agriculture, devient un atout pour le tourisme de ski."
      },
      {
        "type": "ardoise",
        "natureId": "diagonale-vide",
        "title": "Ardoise — Diagonale du vide et nouveaux usages",
        "prompt": "Écris de mémoire :\n1) Définis la « diagonale du vide » : auteur, date, et pourquoi l'expression est critiquée.\n2) Explique le changement de nom en « diagonale de faible densité » (regain dès les années 1990).\n3) Présente les trois nouveaux usages des espaces de faible densité, avec un exemple précis de chaque.\n4) Argumente en quelques phrases : un espace de faible densité est-il un espace sans avenir ? (habité autrement, aménagé, exploité, touristique)",
        "checklist": [
          "1) Jean-Claude Bontron, 1976 ; vocabulaire péjoratif assimilant faible densité à vide/désert.",
          "2) Regain démographique dès les années 1990 ; modalité d'occupation différente, pas absence d'habitants.",
          "3) Aménager (tunnels, ponts, ports, aéroports), exploiter (mines, bois, hydrocarbures), tourisme (ski, balnéaire, paysages).",
          "4) Argumentation nuancée avec exemples : contraintes réelles, mais ressources, atouts et regain."
        ],
        "tip": "Date + auteur + critique du mot « vide » : les trois éléments attendus."
      }
    ]
  },
  {
    "id": 4,
    "title": "La métropolisation",
    "subtitle": "Concentration mondiale, mégapoles et vocabulaire urbain",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Métropolisation : concentrer population et commandement",
        "body": "Métropolisation : processus par lequel les grandes villes concentrent la population mais aussi les activités et fonctions de commandement. Une métropole est une grande ville qui concentre population, activités et fonctions de commandement ; elle attire et rayonne. Une mégapole est une très grosse ville mondiale (certaines dépassent 10 millions d'habitants) ; une mégalopole est un ensemble de mégapoles sur un territoire proche.\n\nPlus de la moitié de l'humanité vit en ville : environ 57 % d'urbains en 2023. Le processus est inégal : dans les pays peu développés, l'exode rural connaît un essor et les métropoles absorbent cet exode. Vocabulaire : agglomération = une ville et ses banlieues ; banlieue = espaces habités qui entourent une grande ville et en dépendent ; quartier d'affaires / CBD = grandes tours, banques, bureaux, commerces de luxe, grands hôtels. New York, vue en activité, illustre ce vocabulaire, sans chiffres à retenir.",
        "tip": "Réactivation : les métropoles sont souvent dans les foyers de peuplement et près des littoraux."
      },
      {
        "type": "qcm",
        "natureId": "metropolisation",
        "prompt": "Quelle est la définition de la métropolisation ?",
        "options": [
          "Le départ des habitants des villes vers les campagnes",
          "Le processus par lequel les grandes villes concentrent la population, les activités et les fonctions de commandement",
          "La construction de stations balnéaires sur les littoraux"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! La métropolisation concentre population, activités et fonctions de commandement dans les grandes villes.",
        "explanationWrong": "La métropolisation concentre population, activités et fonctions de commandement dans les grandes villes.",
        "testTip": "La métropolisation concentre population, activités et fonctions de commandement dans les grandes villes."
      },
      {
        "type": "duel",
        "natureId": "metropolisation",
        "word": "mégapole / mégalopole",
        "sentenceA": "Une mégalopole est une très grosse ville mondiale de plus de 10 millions d'habitants.",
        "sentenceB": "Une mégapole est une très grosse ville mondiale ; une mégalopole est un ensemble de mégapoles sur un territoire proche.",
        "prompt": "Quelle phrase est exacte ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Mégapole = une très grosse ville ; mégalopole = un ensemble de mégapoles proches.",
        "explanationWrong": "Mégapole = une très grosse ville ; mégalopole = un ensemble de mégapoles proches.",
        "testTip": "Mégapole = une très grosse ville ; mégalopole = un ensemble de mégapoles proches."
      },
      {
        "type": "axes",
        "natureId": "metropolisation",
        "sentence": "Classe chaque terme du vocabulaire urbain.",
        "prompt": "À quoi correspond chaque terme ?",
        "axes": [
          {
            "label": "Agglomération",
            "options": [
              "Ville et ses banlieues",
              "Quartier d'affaires",
              "Ensemble de mégapoles"
            ],
            "answer": 0
          },
          {
            "label": "CBD",
            "options": [
              "Ville et ses banlieues",
              "Quartier d'affaires",
              "Ensemble de mégapoles"
            ],
            "answer": 1
          },
          {
            "label": "Mégalopole",
            "options": [
              "Ville et ses banlieues",
              "Quartier d'affaires",
              "Ensemble de mégapoles"
            ],
            "answer": 2
          },
          {
            "label": "Banlieue",
            "options": [
              "Espaces habités autour d'une grande ville, qui en dépendent",
              "Quartier d'affaires",
              "Ensemble de mégapoles"
            ],
            "answer": 0
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Agglomération = ville + banlieues ; CBD = quartier d'affaires ; mégalopole = ensemble de mégapoles proches.",
        "explanationWrong": "Agglomération = ville + banlieues ; CBD = quartier d'affaires ; mégalopole = ensemble de mégapoles proches.",
        "testTip": "Agglomération = ville + banlieues ; CBD = quartier d'affaires ; mégalopole = ensemble de mégapoles proches."
      },
      {
        "type": "clickword",
        "natureId": "metropolisation",
        "prompt": "Clique sur ce qui fait d'une grande ville une métropole.",
        "tokens": [
          "Elle concentre population, activités et fonctions de commandement ; elle attire et rayonne.",
          "Elle compte simplement beaucoup d'habitants, sans fonction particulière.",
          "Elle est située loin de tout littoral et de tout foyer de peuplement."
        ],
        "correctIndex": 0,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Une métropole ne se définit pas que par sa taille : commandement, attraction et rayonnement comptent.",
        "explanationWrong": "Une métropole ne se définit pas que par sa taille : commandement, attraction et rayonnement comptent.",
        "testTip": "Une métropole ne se définit pas que par sa taille : commandement, attraction et rayonnement comptent."
      },
      {
        "type": "qcm",
        "natureId": "metropolisation",
        "prompt": "Dans les pays peu développés, qu'est-ce qui alimente surtout la croissance des métropoles ?",
        "options": [
          "L'exode rural, que les métropoles absorbent",
          "Le retour massif des urbains vers les campagnes",
          "La baisse de la population des campagnes par émigration à l'étranger uniquement"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! L'exode rural connaît un essor dans les pays peu développés et les métropoles absorbent cet exode.",
        "explanationWrong": "L'exode rural connaît un essor dans les pays peu développés et les métropoles absorbent cet exode.",
        "testTip": "L'exode rural connaît un essor dans les pays peu développés et les métropoles absorbent cet exode."
      },
      {
        "type": "qcm",
        "natureId": "repartition-mondiale",
        "prompt": "Réactivation — Quelle part de l'humanité vit en ville aujourd'hui ?",
        "options": [
          "Environ un quart",
          "Plus de la moitié, environ 57 % en 2023",
          "Presque toute l'humanité, environ 95 %"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Plus de la moitié de l'humanité est urbaine : environ 57 % en 2023.",
        "explanationWrong": "Plus de la moitié de l'humanité est urbaine : environ 57 % en 2023.",
        "testTip": "Plus de la moitié de l'humanité est urbaine : environ 57 % en 2023."
      },
      {
        "type": "ardoise",
        "natureId": "metropolisation",
        "title": "Ardoise — Métropolisation",
        "prompt": "Écris de mémoire :\n1) Définis « métropolisation », « métropole », « mégapole » et « mégalopole ».\n2) Définis « agglomération », « banlieue » et « CBD / quartier d'affaires ».\n3) Explique pourquoi la métropolisation est un processus mondial mais inégal (exode rural dans les pays peu développés).\n4) Argumente en quelques phrases : une très grande ville est-elle forcément une métropole ? (taille contre fonctions de commandement, attraction, rayonnement)",
        "checklist": [
          "1) Métropolisation = concentration de population, activités, commandement ; mégapole = très grosse ville ; mégalopole = ensemble de mégapoles proches.",
          "2) Agglomération = ville + banlieues ; banlieue dépend de la grande ville ; CBD = tours, banques, bureaux.",
          "3) Mondial mais inégal : exode rural absorbé par les métropoles des pays peu développés ; environ 57 % d'urbains en 2023.",
          "4) Argumentation : la taille ne suffit pas, il faut commandement, attraction et rayonnement."
        ],
        "tip": "New York peut servir d'exemple illustratif, sans aucun chiffre de l'activité à réciter."
      }
    ]
  },
  {
    "id": 5,
    "title": "Organisation socio-spatiale et fragmentation",
    "subtitle": "Étalement, gentrification, bidonvilles, développement durable",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Des métropoles fragmentées, en quête de durabilité",
        "body": "Organisation socio-spatiale différenciée : concentration politique et culturelle dans les métropoles anciennes (Europe) ; étalement urbain, avec zones résidentielles et zones d'activité en banlieue (pays riches) ; bidonvilles dans les pays pauvres. Les métropoles sont des espaces de très fortes inégalités : c'est la fragmentation, un découpage en espaces socialement séparés.\n\nDans les pays développés, la gentrification : les populations aisées s'installent dans la ville-centre, font augmenter le coût de la vie et repoussent les plus modestes à la périphérie. Dans les pays émergents ou en voie de développement, les bidonvilles — habitat précaire sans équipements de base — accueillent les plus pauvres, séparés des populations aisées. Gigantisme urbain : pollution, congestion des transports, insécurité, gestion des déchets. Réponse : le développement durable, favoriser le développement économique en réduisant les inégalités et en limitant le gaspillage des ressources.",
        "tip": "Réactivation : habiter une métropole, c'est se loger, travailler, se déplacer… mais pas dans les mêmes conditions selon les quartiers."
      },
      {
        "type": "qcm",
        "natureId": "metropole-fragmentee",
        "prompt": "Qu'est-ce que la gentrification ?",
        "options": [
          "L'installation de populations aisées dans la ville-centre, qui fait monter le coût de la vie et repousse les plus modestes en périphérie",
          "La construction de bidonvilles en périphérie des villes pauvres",
          "L'extension des zones d'activité en banlieue"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Gentrification : les aisés investissent la ville-centre, les modestes sont repoussés à la périphérie.",
        "explanationWrong": "Gentrification : les aisés investissent la ville-centre, les modestes sont repoussés à la périphérie.",
        "testTip": "Gentrification : les aisés investissent la ville-centre, les modestes sont repoussés à la périphérie."
      },
      {
        "type": "axes",
        "natureId": "metropole-fragmentee",
        "sentence": "Classe chaque phénomène selon le contexte dominant du cours.",
        "prompt": "Pays développés ou pays pauvres/émergents ?",
        "axes": [
          {
            "label": "Gentrification de la ville-centre",
            "options": [
              "Pays développés",
              "Pays pauvres / émergents"
            ],
            "answer": 0
          },
          {
            "label": "Bidonvilles séparés des quartiers aisés",
            "options": [
              "Pays développés",
              "Pays pauvres / émergents"
            ],
            "answer": 1
          },
          {
            "label": "Zones résidentielles et d'activité en banlieue",
            "options": [
              "Pays développés",
              "Pays pauvres / émergents"
            ],
            "answer": 0
          },
          {
            "label": "Absorption de l'exode rural par la métropole",
            "options": [
              "Pays développés",
              "Pays pauvres / émergents"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Gentrification et étalement banlieusard dominent dans les pays développés ; bidonvilles et exode rural absorbé, dans les pays pauvres et émergents.",
        "explanationWrong": "Gentrification et étalement banlieusard dominent dans les pays développés ; bidonvilles et exode rural absorbé, dans les pays pauvres et émergents.",
        "testTip": "Gentrification et étalement banlieusard dominent dans les pays développés ; bidonvilles et exode rural absorbé, dans les pays pauvres et émergents."
      },
      {
        "type": "duel",
        "natureId": "metropole-fragmentee",
        "word": "fragmentation",
        "sentenceA": "La fragmentation désigne le découpage de la métropole en espaces socialement séparés, aux très fortes inégalités.",
        "sentenceB": "La fragmentation désigne le mélange harmonieux de toutes les populations dans chaque quartier.",
        "prompt": "Quelle phrase est conforme au cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Les métropoles sont fragmentées : des espaces socialement séparés, de très fortes inégalités.",
        "explanationWrong": "Les métropoles sont fragmentées : des espaces socialement séparés, de très fortes inégalités.",
        "testTip": "Les métropoles sont fragmentées : des espaces socialement séparés, de très fortes inégalités."
      },
      {
        "type": "clickword",
        "natureId": "metropole-fragmentee",
        "prompt": "Clique sur la définition du développement durable appliquée aux métropoles.",
        "tokens": [
          "Favoriser le développement économique en réduisant les inégalités et en limitant le gaspillage des ressources.",
          "Développer l'économie sans se soucier des inégalités ni des ressources.",
          "Arrêter toute activité économique dans les métropoles."
        ],
        "correctIndex": 0,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Économie, réduction des inégalités, limitation du gaspillage des ressources : les trois exigences ensemble.",
        "explanationWrong": "Économie, réduction des inégalités, limitation du gaspillage des ressources : les trois exigences ensemble.",
        "testTip": "Économie, réduction des inégalités, limitation du gaspillage des ressources : les trois exigences ensemble."
      },
      {
        "type": "qcm",
        "natureId": "metropole-fragmentee",
        "prompt": "Quels problèmes relèvent du « gigantisme urbain » ?",
        "options": [
          "Pollution, congestion des transports, insécurité, gestion des déchets",
          "Sécheresse, gel des sols, enneigement",
          "Érosion, submersion, montée des eaux"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Le gigantisme urbain, c'est pollution, congestion, insécurité et gestion des déchets.",
        "explanationWrong": "Le gigantisme urbain, c'est pollution, congestion, insécurité et gestion des déchets.",
        "testTip": "Le gigantisme urbain, c'est pollution, congestion, insécurité et gestion des déchets."
      },
      {
        "type": "qcm",
        "natureId": "metropolisation",
        "prompt": "Réactivation — L'étalement urbain, c'est…",
        "options": [
          "La concentration de toutes les activités dans le CBD",
          "L'extension de la ville vers l'extérieur, avec zones résidentielles et d'activité en banlieue",
          "Le départ des habitants vers les espaces de faible densité"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! L'étalement urbain crée des zones résidentielles et d'activité en banlieue, surtout dans les pays riches.",
        "explanationWrong": "L'étalement urbain crée des zones résidentielles et d'activité en banlieue, surtout dans les pays riches.",
        "testTip": "L'étalement urbain crée des zones résidentielles et d'activité en banlieue, surtout dans les pays riches."
      },
      {
        "type": "ardoise",
        "natureId": "metropole-fragmentee",
        "title": "Ardoise — Métropoles fragmentées",
        "prompt": "Écris de mémoire :\n1) Définis « étalement urbain », « bidonville », « gentrification » et « fragmentation ».\n2) Compare l'organisation socio-spatiale d'une métropole de pays développé et d'une métropole de pays pauvre ou émergent.\n3) Cite les problèmes du gigantisme urbain et la réponse par le développement durable, défini précisément.\n4) Argumente en quelques phrases : les métropoles sont-elles des espaces d'égalité des chances ou de fortes inégalités ? (exemples précis)",
        "checklist": [
          "1) Étalement = extension en banlieue ; bidonville = habitat précaire sans équipements ; gentrification = aisés au centre, modestes repoussés ; fragmentation = espaces socialement séparés.",
          "2) Pays développés : centre politique/culturel, banlieues, gentrification ; pays pauvres/émergents : bidonvilles séparés des quartiers aisés.",
          "3) Pollution, congestion, insécurité, déchets ; développement durable = économie + moins d'inégalités + moins de gaspillage des ressources.",
          "4) Argumentation appuyée sur gentrification, bidonvilles et fragmentation."
        ],
        "tip": "Compare toujours les deux contextes : pays développés / pays pauvres et émergents."
      }
    ]
  },
  {
    "id": 6,
    "title": "Littoraux : définitions et littoralisation",
    "subtitle": "Océan, mer, littoral, côte — et une concentration mondiale",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Quatre définitions, un processus : la littoralisation",
        "body": "Océan : vaste étendue d'eau salée qui représente 71 % de la surface terrestre. Mer : partie de l'océan, qui possède un rapport fort au continent. Littoral : espace d'interface entre terre et mer. Côte : seule ligne de contact entre terre et mer.\n\nLittoralisation : concentration de population et d'activités sur le littoral, dynamique ancienne et mondiale. Les littoraux attirent toujours plus les hommes : environ les deux tiers de la population mondiale vivent à moins de 100 km d'une côte, les foyers de peuplement sont quasiment tous proches d'un littoral, et la plupart des plus grandes métropoles mondiales — environ 7 des 10 plus grandes — sont sur une façade maritime. Fonctions du littoral : habiter, travailler, circuler, se divertir.",
        "tip": "Réactivation : les foyers de peuplement de l'étape 1 sont quasiment tous proches d'un littoral."
      },
      {
        "type": "qcm",
        "natureId": "littoraux-definitions",
        "prompt": "Quelle est la différence entre littoral et côte ?",
        "options": [
          "Le littoral est un espace d'interface entre terre et mer ; la côte n'est que la seule ligne de contact entre terre et mer",
          "Le littoral est une ligne ; la côte est un espace habité",
          "Ce sont deux synonymes exacts"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Littoral = espace d'interface, avec une épaisseur ; côte = seule ligne de contact terre/mer.",
        "explanationWrong": "Littoral = espace d'interface, avec une épaisseur ; côte = seule ligne de contact terre/mer.",
        "testTip": "Littoral = espace d'interface, avec une épaisseur ; côte = seule ligne de contact terre/mer."
      },
      {
        "type": "duel",
        "natureId": "littoraux-definitions",
        "word": "océan / mer",
        "sentenceA": "L'océan est une vaste étendue d'eau salée qui représente 71 % de la surface terrestre ; une mer est une partie de l'océan, en rapport fort avec le continent.",
        "sentenceB": "Une mer est plus vaste que l'océan et sans rapport avec le continent.",
        "prompt": "Quelle phrase reprend les définitions du cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Océan = 71 % de la surface terrestre ; mer = partie de l'océan, rapport fort au continent.",
        "explanationWrong": "Océan = 71 % de la surface terrestre ; mer = partie de l'océan, rapport fort au continent.",
        "testTip": "Océan = 71 % de la surface terrestre ; mer = partie de l'océan, rapport fort au continent."
      },
      {
        "type": "clickword",
        "natureId": "littoraux-definitions",
        "prompt": "Clique sur la définition de la littoralisation.",
        "tokens": [
          "Concentration de population et d'activités sur le littoral.",
          "Départ des populations des littoraux vers l'intérieur des terres.",
          "Protection des milieux marins par des aires marines protégées."
        ],
        "correctIndex": 0,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Littoralisation : concentration de population et d'activités sur le littoral.",
        "explanationWrong": "Littoralisation : concentration de population et d'activités sur le littoral.",
        "testTip": "Littoralisation : concentration de population et d'activités sur le littoral."
      },
      {
        "type": "axes",
        "natureId": "littoraux-definitions",
        "sentence": "Classe chaque élément : littoral ou côte ?",
        "prompt": "Espace d'interface ou simple ligne ?",
        "axes": [
          {
            "label": "Un port et ses quais",
            "options": [
              "Littoral",
              "Côte"
            ],
            "answer": 0
          },
          {
            "label": "La ligne tracée sur la carte entre terre et mer",
            "options": [
              "Littoral",
              "Côte"
            ],
            "answer": 1
          },
          {
            "label": "Une station balnéaire et sa plage",
            "options": [
              "Littoral",
              "Côte"
            ],
            "answer": 0
          },
          {
            "label": "Le trait de contact terre/mer",
            "options": [
              "Littoral",
              "Côte"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Ports et stations relèvent du littoral, espace d'interface ; la côte n'est que la ligne de contact.",
        "explanationWrong": "Ports et stations relèvent du littoral, espace d'interface ; la côte n'est que la ligne de contact.",
        "testTip": "Ports et stations relèvent du littoral, espace d'interface ; la côte n'est que la ligne de contact."
      },
      {
        "type": "qcm",
        "natureId": "littoraux-definitions",
        "prompt": "Quels repères du cours montrent l'attraction des littoraux ?",
        "options": [
          "Environ les deux tiers de la population à moins de 100 km d'une côte, et la plupart des plus grandes métropoles sur une façade maritime",
          "Presque personne ne vit près des côtes, trop dangereuses",
          "Les foyers de peuplement sont tous loin des littoraux"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Environ 2/3 de la population à moins de 100 km d'une côte ; environ 7 des 10 plus grandes métropoles sur une façade maritime.",
        "explanationWrong": "Environ 2/3 de la population à moins de 100 km d'une côte ; environ 7 des 10 plus grandes métropoles sur une façade maritime.",
        "testTip": "Environ 2/3 de la population à moins de 100 km d'une côte ; environ 7 des 10 plus grandes métropoles sur une façade maritime."
      },
      {
        "type": "qcm",
        "natureId": "metropolisation",
        "prompt": "Réactivation — Pourquoi métropolisation et littoralisation se renforcent-elles ?",
        "options": [
          "Parce que la plupart des plus grandes métropoles sont situées sur une façade maritime et concentrent population et activités",
          "Parce que les métropoles fuient les littoraux",
          "Parce que les littoraux sont des déserts humains"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Les grandes métropoles portuaires concentrent population et activités sur les littoraux.",
        "explanationWrong": "Les grandes métropoles portuaires concentrent population et activités sur les littoraux.",
        "testTip": "Les grandes métropoles portuaires concentrent population et activités sur les littoraux."
      },
      {
        "type": "ardoise",
        "natureId": "littoraux-definitions",
        "title": "Ardoise — Définitions et littoralisation",
        "prompt": "Écris de mémoire :\n1) Définis « océan », « mer », « littoral » et « côte », sans les confondre.\n2) Définis la littoralisation et donne les repères du cours qui la montrent (environ 2/3 à moins de 100 km, métropoles maritimes).\n3) Explique les fonctions du littoral pour habiter (se loger, travailler, circuler, se divertir, se nourrir).\n4) Argumente en quelques phrases : pourquoi les littoraux attirent-ils toujours plus les hommes ?",
        "checklist": [
          "1) Océan = eau salée, 71 % de la surface terrestre ; mer = partie de l'océan, rapport fort au continent ; littoral = interface ; côte = ligne.",
          "2) Littoralisation = concentration de population et d'activités sur le littoral, ancienne et mondiale, repères cités prudemment (« environ »).",
          "3) Fonctions : habiter, travailler (pêche, ports, tourisme), circuler/commercer, se divertir, se nourrir.",
          "4) Argumentation : activités, échanges maritimes, cadre de vie, foyers et métropoles proches des côtes."
        ],
        "tip": "Formule les chiffres du cours avec « environ » : ce sont des repères, pas des pièges de précision."
      }
    ]
  },
  {
    "id": 7,
    "title": "Littoraux convoités, risques, protection",
    "subtitle": "Conflits d'usage, vulnérabilité et méthode documentaire",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "Un milieu convoité et fragile — et comment analyser un document",
        "body": "Activités spécifiques : la pêche (historiquement surtout les pays pauvres, développée aussi dans les pays riches), les ZIP et le commerce maritime (Rotterdam, Shanghai, Dubaï), les stations balnéaires et le tourisme démocratisé par les congés payés et les transports, ports de plaisance et résidences secondaires. Aménagements : ports, digues, polders (terres gagnées sur la mer), stations, marinas.\n\nMilieu fragile : artificialisation, pollution ; réchauffement climatique, montée du niveau des mers, tempêtes, érosion, submersion. Risque = possibilité qu'un phénomène dangereux touche habitants et activités ; vulnérabilité = fragilité des sociétés face au risque. Conflit d'usage : touristes, pêcheurs, industriels et défenseurs de l'environnement veulent le même espace pour des activités incompatibles. Réponses : aires marines protégées, gestion intégrée des littoraux.\n\nMéthode question sur documents : présenter le document (nature, auteur/source, date, lieu, idée principale), prélever des informations précises, les expliquer avec les connaissances du cours (définitions, exemples), puis conclure en répondant à la question, sans réciter tout le cours.",
        "tip": "Réactivation : littoralisation + métropolisation = pression maximale sur les littoraux, d'où conflits et risques."
      },
      {
        "type": "qcm",
        "natureId": "littoraux-convoites",
        "prompt": "Qu'est-ce qu'un conflit d'usage sur un littoral ?",
        "options": [
          "Des acteurs aux intérêts incompatibles — touristes, pêcheurs, industriels, défenseurs de l'environnement — veulent utiliser le même espace",
          "Une guerre entre deux États pour une île",
          "Un désaccord entre touristes sur le choix d'une plage"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Touristes, pêcheurs, industriels et défenseurs de l'environnement convoitent le même espace pour des activités incompatibles.",
        "explanationWrong": "Touristes, pêcheurs, industriels et défenseurs de l'environnement convoitent le même espace pour des activités incompatibles.",
        "testTip": "Touristes, pêcheurs, industriels et défenseurs de l'environnement convoitent le même espace pour des activités incompatibles."
      },
      {
        "type": "axes",
        "natureId": "littoraux-convoites",
        "sentence": "Classe chaque élément du littoral convoité.",
        "prompt": "Activité, aménagement, risque ou protection ?",
        "axes": [
          {
            "label": "ZIP et commerce maritime à Rotterdam",
            "options": [
              "Activité",
              "Aménagement",
              "Risque"
            ],
            "answer": 0
          },
          {
            "label": "Polder protégé par une digue",
            "options": [
              "Activité",
              "Aménagement",
              "Protection"
            ],
            "answer": 1
          },
          {
            "label": "Submersion marine lors d'une tempête",
            "options": [
              "Aménagement",
              "Risque",
              "Protection"
            ],
            "answer": 1
          },
          {
            "label": "Aire marine protégée",
            "options": [
              "Activité",
              "Risque",
              "Protection"
            ],
            "answer": 2
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Activités (pêche, ZIP, tourisme), aménagements (ports, digues, polders), risques (érosion, submersion), protection (aires marines protégées).",
        "explanationWrong": "Activités (pêche, ZIP, tourisme), aménagements (ports, digues, polders), risques (érosion, submersion), protection (aires marines protégées).",
        "testTip": "Activités (pêche, ZIP, tourisme), aménagements (ports, digues, polders), risques (érosion, submersion), protection (aires marines protégées)."
      },
      {
        "type": "duel",
        "natureId": "littoraux-convoites",
        "word": "risque / vulnérabilité",
        "sentenceA": "Le risque est la fragilité des sociétés ; la vulnérabilité est le phénomène dangereux lui-même.",
        "sentenceB": "Le risque est la possibilité qu'un phénomène dangereux touche habitants et activités ; la vulnérabilité est la fragilité des sociétés face à ce risque.",
        "prompt": "Quelle phrase est exacte ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Risque = phénomène dangereux possible pour les sociétés ; vulnérabilité = leur fragilité face à ce risque.",
        "explanationWrong": "Risque = phénomène dangereux possible pour les sociétés ; vulnérabilité = leur fragilité face à ce risque.",
        "testTip": "Risque = phénomène dangereux possible pour les sociétés ; vulnérabilité = leur fragilité face à ce risque."
      },
      {
        "type": "clickword",
        "natureId": "littoraux-convoites",
        "prompt": "Clique sur ce qui a démocratisé le tourisme balnéaire.",
        "tokens": [
          "Les congés payés et les transports.",
          "La disparition des ports de plaisance.",
          "L'interdiction des résidences secondaires."
        ],
        "correctIndex": 0,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Congés payés et transports ont démocratisé le tourisme : stations balnéaires, ports de plaisance, résidences secondaires.",
        "explanationWrong": "Congés payés et transports ont démocratisé le tourisme : stations balnéaires, ports de plaisance, résidences secondaires.",
        "testTip": "Congés payés et transports ont démocratisé le tourisme : stations balnéaires, ports de plaisance, résidences secondaires."
      },
      {
        "type": "qcm",
        "natureId": "littoraux-convoites",
        "prompt": "Quels effets du réchauffement climatique fragilisent les littoraux ?",
        "options": [
          "Montée du niveau des mers, tempêtes plus fortes, érosion et submersion",
          "Gel permanent des côtes et disparition des plages par le froid",
          "Baisse du niveau des mers et recul de l'océan partout"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Le réchauffement augmente le niveau des mers, les tempêtes et l'érosion : les côtes changent.",
        "explanationWrong": "Le réchauffement augmente le niveau des mers, les tempêtes et l'érosion : les côtes changent.",
        "testTip": "Le réchauffement augmente le niveau des mers, les tempêtes et l'érosion : les côtes changent."
      },
      {
        "type": "qcm",
        "natureId": "littoraux-definitions",
        "prompt": "Réactivation — Face à un document sur un port aménagé, quelle démarche est attendue ?",
        "options": [
          "Présenter le document, prélever des informations, les expliquer avec le cours, conclure",
          "Réciter tout le cours de géographie sans parler du document",
          "Décrire seulement ses impressions personnelles"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Présenter, prélever, expliquer avec les connaissances, conclure : la méthode de la question sur documents.",
        "explanationWrong": "Présenter, prélever, expliquer avec les connaissances, conclure : la méthode de la question sur documents.",
        "testTip": "Présenter, prélever, expliquer avec les connaissances, conclure : la méthode de la question sur documents."
      },
      {
        "type": "ardoise",
        "natureId": "littoraux-convoites",
        "title": "Ardoise — Analyse de document et littoraux convoités",
        "prompt": "Écris de mémoire :\n1) Document décrit : photographie aérienne récente d'un grand port de commerce (grues, conteneurs, zone industrialo-portuaire), bordé d'une station balnéaire avec marina et résidences secondaires, et d'une zone humide protégée ; au premier plan, une digue protège des terres basses. Présente ce document (nature, lieu type, idée principale).\n2) Prélève dans ce document décrit trois informations précises et relie chacune à une notion du cours (littoralisation, ZIP, tourisme, aménagement, protection).\n3) Explique, avec tes connaissances, pourquoi ce littoral est à la fois attractif, convoité et fragile (conflit d'usage, risque, vulnérabilité).\n4) Argumente en quelques phrases, en conclusion : comment concilier activités littorales et protection du milieu ? (aires marines protégées, gestion intégrée, développement durable)",
        "checklist": [
          "1) Présentation : photographie aérienne, grand port littoral aménagé, idée principale = littoral attractif et aménagé.",
          "2) Trois prélèvements reliés aux notions : ZIP/commerce maritime, station balnéaire/marina/tourisme, digue/polder ou zone protégée.",
          "3) Attractif (activités, échanges, tourisme), convoité (conflit d'usage entre acteurs), fragile (érosion, submersion, pollution, vulnérabilité).",
          "4) Conclusion argumentée : aires marines protégées, gestion intégrée, développement durable, sans arrêter toutes les activités."
        ],
        "tip": "Présenter → prélever → expliquer avec le cours → conclure : ne récite pas, réponds à la question."
      }
    ]
  }
];

const PHRASES_EXAM_BANK_L2 = [
  {
    "natureId": "habiter-milieu",
    "sentence": "Habiter, c'est observer la façon dont les individus pratiquent, organisent et aménagent leurs espaces de vie.",
    "target": "aménagent",
    "prompt": "Dans cette définition, que signifie « aménager » son espace de vie ?",
    "options": [
      "Le transformer pour y vivre et y déployer ses activités",
      "Le quitter définitivement",
      "Le vendre au plus offrant",
      "L'interdire aux autres"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Habiter : pratiquer, organiser et aménager ses espaces de vie.",
    "expWrong": "Habiter : pratiquer, organiser et aménager ses espaces de vie.",
    "testTip": "Habiter : pratiquer, organiser et aménager ses espaces de vie."
  },
  {
    "natureId": "habiter-milieu",
    "sentence": "Se loger, se nourrir, travailler, se déplacer et se divertir sont les cinq piliers de l'habiter.",
    "target": "cinq piliers",
    "prompt": "À quoi renvoient ces cinq piliers ?",
    "options": [
      "Aux activités qui font habiter un espace",
      "Aux cinq continents peuplés",
      "Aux cinq plus grandes métropoles",
      "Aux cinq océans"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Les 5 piliers de l'habiter : se loger, se nourrir, travailler, se déplacer, se divertir.",
    "expWrong": "Les 5 piliers de l'habiter : se loger, se nourrir, travailler, se déplacer, se divertir.",
    "testTip": "Les 5 piliers de l'habiter : se loger, se nourrir, travailler, se déplacer, se divertir."
  },
  {
    "natureId": "habiter-milieu",
    "sentence": "Un même environnement peut donner différents milieux selon les sociétés qui y vivent.",
    "target": "milieux",
    "prompt": "Pourquoi un même environnement peut-il donner différents milieux ?",
    "options": [
      "Parce que le milieu est la relation d'une société avec son environnement",
      "Parce que l'environnement change chaque jour",
      "Parce que les cartes sont fausses",
      "Parce que les sociétés n'ont aucun lien avec la nature"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Le milieu n'est pas que l'environnement physique, mais la relation qu'une société entretient avec lui.",
    "expWrong": "Le milieu n'est pas que l'environnement physique, mais la relation qu'une société entretient avec lui.",
    "testTip": "Le milieu n'est pas que l'environnement physique, mais la relation qu'une société entretient avec lui."
  },
  {
    "natureId": "repartition-mondiale",
    "sentence": "Avec 12 habitants par km², ce territoire est un espace de faible densité.",
    "target": "faible densité",
    "prompt": "Quel est le seuil de la faible densité dans le cours ?",
    "options": [
      "Moins de 30 hab/km²",
      "Moins de 100 hab/km²",
      "Moins de 5 hab/km²",
      "Moins de 500 hab/km²"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Faible densité = moins de 30 hab/km² ; densité = habitants / km².",
    "expWrong": "Faible densité = moins de 30 hab/km² ; densité = habitants / km².",
    "testTip": "Faible densité = moins de 30 hab/km² ; densité = habitants / km²."
  },
  {
    "natureId": "repartition-mondiale",
    "sentence": "L'Asie de l'Est, l'Asie du Sud et l'Europe regroupent la moitié de la population mondiale.",
    "target": "moitié de la population mondiale",
    "prompt": "Comment appelle-t-on ces zones de forte concentration de population ?",
    "options": [
      "Des foyers de peuplement",
      "Des déserts humains",
      "Des diagonales du vide",
      "Des aires marines protégées"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ce sont les grands foyers de peuplement ; la Terre comptait environ 8,2 milliards d'habitants en 2024.",
    "expWrong": "Ce sont les grands foyers de peuplement ; la Terre comptait environ 8,2 milliards d'habitants en 2024.",
    "testTip": "Ce sont les grands foyers de peuplement ; la Terre comptait environ 8,2 milliards d'habitants en 2024."
  },
  {
    "natureId": "faible-densite",
    "sentence": "Au Sahara, l'agriculture n'est possible que dans les oasis, à cause de la sécheresse.",
    "target": "oasis",
    "prompt": "Quelle adaptation des habitants du désert chaud est aussi citée dans le cours ?",
    "options": [
      "L'élevage nomade",
      "La pêche en haute mer",
      "Les stations de ski",
      "Les polders"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Désert chaud : sécheresse, oasis, éleveurs nomades, irrigation, énergie solaire.",
    "expWrong": "Désert chaud : sécheresse, oasis, éleveurs nomades, irrigation, énergie solaire.",
    "testTip": "Désert chaud : sécheresse, oasis, éleveurs nomades, irrigation, énergie solaire."
  },
  {
    "natureId": "faible-densite",
    "sentence": "En Arctique, le gel des sols rend l'agriculture difficile et les Inuits vivent de la pêche.",
    "target": "gel des sols",
    "prompt": "De quel milieu à contraintes s'agit-il ?",
    "options": [
      "Un désert froid",
      "Un désert chaud",
      "Une forêt dense",
      "Un littoral touristique"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Désert froid : gel des sols, pêche et élevage ; la fonte ouvre de nouvelles routes maritimes.",
    "expWrong": "Désert froid : gel des sols, pêche et élevage ; la fonte ouvre de nouvelles routes maritimes.",
    "testTip": "Désert froid : gel des sols, pêche et élevage ; la fonte ouvre de nouvelles routes maritimes."
  },
  {
    "natureId": "faible-densite",
    "sentence": "Dans les Andes, les terrasses permettent de cultiver malgré la pente et l'altitude.",
    "target": "terrasses",
    "prompt": "Que montrent les terrasses andines ?",
    "options": [
      "Une adaptation qui transforme la contrainte",
      "Un déterminisme naturel absolu",
      "Une littoralisation",
      "Une gentrification"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Pas de déterminisme : les sociétés s'adaptent, ici par les terrasses et l'étagement.",
    "expWrong": "Pas de déterminisme : les sociétés s'adaptent, ici par les terrasses et l'étagement.",
    "testTip": "Pas de déterminisme : les sociétés s'adaptent, ici par les terrasses et l'étagement."
  },
  {
    "natureId": "diagonale-vide",
    "sentence": "Jean-Claude Bontron a inventé la diagonale du vide en 1976.",
    "target": "1976",
    "prompt": "Pourquoi cette expression est-elle aujourd'hui critiquée ?",
    "options": [
      "Elle est péjorative et laisse croire à un espace sans habitants",
      "Elle désigne un espace très dense",
      "Elle ne concerne que les littoraux",
      "Elle a été inventée pour les métropoles"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Vocabulaire péjoratif à déconstruire : faible densité n'est pas synonyme d'absence d'habitant.",
    "expWrong": "Vocabulaire péjoratif à déconstruire : faible densité n'est pas synonyme d'absence d'habitant.",
    "testTip": "Vocabulaire péjoratif à déconstruire : faible densité n'est pas synonyme d'absence d'habitant."
  },
  {
    "natureId": "diagonale-vide",
    "sentence": "Dès les années 1990, les régions les moins peuplées connaissent un regain démographique.",
    "target": "regain démographique",
    "prompt": "Quel nouveau nom a reçu la diagonale du vide ?",
    "options": [
      "Diagonale de faible densité",
      "Diagonale des métropoles",
      "Diagonale littorale",
      "Diagonale du plein"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Rebaptisée « diagonale de faible densité » après le regain dès les années 1990.",
    "expWrong": "Rebaptisée « diagonale de faible densité » après le regain dès les années 1990.",
    "testTip": "Rebaptisée « diagonale de faible densité » après le regain dès les années 1990."
  },
  {
    "natureId": "diagonale-vide",
    "sentence": "Les stations de ski montrent qu'une contrainte naturelle peut devenir un atout touristique.",
    "target": "atout",
    "prompt": "Quels autres nouveaux usages touchent les espaces de faible densité ?",
    "options": [
      "Aménagements des États et exploitation des ressources",
      "Uniquement l'abandon",
      "Seulement la gentrification",
      "Uniquement les bidonvilles"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Aménager (tunnels, ports…), exploiter (mines, bois, hydrocarbures), valoriser par le tourisme.",
    "expWrong": "Aménager (tunnels, ports…), exploiter (mines, bois, hydrocarbures), valoriser par le tourisme.",
    "testTip": "Aménager (tunnels, ports…), exploiter (mines, bois, hydrocarbures), valoriser par le tourisme."
  },
  {
    "natureId": "metropolisation",
    "sentence": "La métropolisation concentre population, activités et fonctions de commandement dans les grandes villes.",
    "target": "fonctions de commandement",
    "prompt": "Que concentre la métropolisation, en plus de la population ?",
    "options": [
      "Les activités et les fonctions de commandement",
      "Uniquement les espaces agricoles",
      "Les déserts humains",
      "Les aires marines protégées"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Métropolisation : concentration de la population, des activités et des fonctions de commandement.",
    "expWrong": "Métropolisation : concentration de la population, des activités et des fonctions de commandement.",
    "testTip": "Métropolisation : concentration de la population, des activités et des fonctions de commandement."
  },
  {
    "natureId": "metropolisation",
    "sentence": "Une mégalopole est un ensemble de mégapoles situées sur un territoire proche.",
    "target": "ensemble de mégapoles",
    "prompt": "Qu'est-ce qu'une mégapole, alors ?",
    "options": [
      "Une très grosse ville mondiale",
      "Un ensemble de villages",
      "Un quartier d'affaires",
      "Une banlieue pavillonnaire"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Mégapole = très grosse ville mondiale ; mégalopole = ensemble de mégapoles proches.",
    "expWrong": "Mégapole = très grosse ville mondiale ; mégalopole = ensemble de mégapoles proches.",
    "testTip": "Mégapole = très grosse ville mondiale ; mégalopole = ensemble de mégapoles proches."
  },
  {
    "natureId": "metropolisation",
    "sentence": "Dans les pays peu développés, les métropoles absorbent l'exode rural.",
    "target": "exode rural",
    "prompt": "Qu'est-ce que l'exode rural ?",
    "options": [
      "Le départ des habitants des campagnes vers les villes",
      "Le retour des urbains à la campagne",
      "La fuite des touristes des littoraux",
      "Le déplacement des nomades du désert"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "L'exode rural alimente la croissance des métropoles des pays peu développés.",
    "expWrong": "L'exode rural alimente la croissance des métropoles des pays peu développés.",
    "testTip": "L'exode rural alimente la croissance des métropoles des pays peu développés."
  },
  {
    "natureId": "metropole-fragmentee",
    "sentence": "La gentrification repousse les populations modestes de la ville-centre vers la périphérie.",
    "target": "gentrification",
    "prompt": "Qui s'installe dans la ville-centre lors d'une gentrification ?",
    "options": [
      "Des populations aisées",
      "Des éleveurs nomades",
      "Des pêcheurs",
      "Des touristes de passage uniquement"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Les aisés s'installent au centre, le coût de la vie augmente, les modestes sont repoussés en périphérie.",
    "expWrong": "Les aisés s'installent au centre, le coût de la vie augmente, les modestes sont repoussés en périphérie.",
    "testTip": "Les aisés s'installent au centre, le coût de la vie augmente, les modestes sont repoussés en périphérie."
  },
  {
    "natureId": "metropole-fragmentee",
    "sentence": "Dans les pays pauvres, les bidonvilles accueillent les plus pauvres, séparés des quartiers aisés.",
    "target": "bidonvilles",
    "prompt": "Qu'est-ce qu'un bidonville ?",
    "options": [
      "Un quartier d'habitat précaire sans équipements de base",
      "Un quartier d'affaires de grandes tours",
      "Une station balnéaire",
      "Une zone d'activité en banlieue"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Habitat précaire, sans autorisation ni eau, électricité, assainissement suffisants.",
    "expWrong": "Habitat précaire, sans autorisation ni eau, électricité, assainissement suffisants.",
    "testTip": "Habitat précaire, sans autorisation ni eau, électricité, assainissement suffisants."
  },
  {
    "natureId": "littoraux-definitions",
    "sentence": "Le littoral est un espace d'interface entre terre et mer.",
    "target": "interface",
    "prompt": "En quoi le littoral diffère-t-il de la côte ?",
    "options": [
      "La côte n'est que la seule ligne de contact terre/mer",
      "La côte est plus vaste que le littoral",
      "Ce sont des synonymes",
      "Le littoral est uniquement sous la mer"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Littoral = espace d'interface ; côte = seule ligne de contact entre terre et mer.",
    "expWrong": "Littoral = espace d'interface ; côte = seule ligne de contact entre terre et mer.",
    "testTip": "Littoral = espace d'interface ; côte = seule ligne de contact entre terre et mer."
  },
  {
    "natureId": "littoraux-definitions",
    "sentence": "La littoralisation concentre population et activités sur les littoraux du monde entier.",
    "target": "littoralisation",
    "prompt": "Quel repère du cours illustre cette concentration ?",
    "options": [
      "Environ 2/3 de la population à moins de 100 km d'une côte",
      "Presque personne ne vit près des côtes",
      "Les métropoles fuient les façades maritimes",
      "Les foyers de peuplement sont loin des mers"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Environ les deux tiers de la population mondiale vivent à moins de 100 km d'une côte.",
    "expWrong": "Environ les deux tiers de la population mondiale vivent à moins de 100 km d'une côte.",
    "testTip": "Environ les deux tiers de la population mondiale vivent à moins de 100 km d'une côte."
  },
  {
    "natureId": "littoraux-convoites",
    "sentence": "Touristes, pêcheurs, industriels et défenseurs de l'environnement entrent en conflit d'usage sur ce littoral.",
    "target": "conflit d'usage",
    "prompt": "Pourquoi ces acteurs sont-ils en conflit ?",
    "options": [
      "Ils veulent le même espace pour des activités incompatibles",
      "Ils veulent tous la même activité",
      "Ils ignorent l'existence du littoral",
      "Ils habitent tous le même quartier"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Un même espace convoité pour des usages incompatibles : c'est le conflit d'usage.",
    "expWrong": "Un même espace convoité pour des usages incompatibles : c'est le conflit d'usage.",
    "testTip": "Un même espace convoité pour des usages incompatibles : c'est le conflit d'usage."
  },
  {
    "natureId": "littoraux-convoites",
    "sentence": "Les aires marines protégées réglementent les activités pour protéger la biodiversité des milieux marins.",
    "target": "aires marines protégées",
    "prompt": "Dans quel objectif les États créent-ils ces aires ?",
    "options": [
      "Protéger les milieux marins fragiles",
      "Interdire toute présence humaine sur Terre",
      "Développer les ZIP",
      "Créer des stations balnéaires"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Protéger les milieux marins, dans une gestion intégrée des littoraux.",
    "expWrong": "Protéger les milieux marins, dans une gestion intégrée des littoraux.",
    "testTip": "Protéger les milieux marins, dans une gestion intégrée des littoraux."
  }
];

const PHRASES_EXAM_BANK_L2_S2 = [
  {
    "natureId": "habiter-milieu",
    "sentence": "Le mode de vie est l'ensemble organisé des pratiques spatiales et sociales d'un humain.",
    "target": "pratiques spatiales et sociales",
    "prompt": "Dans cette définition, que fait l'humain par rapport à son environnement ?",
    "options": [
      "Il s'y adapte et le transforme",
      "Il le subit sans jamais réagir",
      "Il l'ignore complètement",
      "Il le détruit toujours"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Mode de vie : pratiques dans lesquelles un humain s'adapte et transforme son environnement.",
    "expWrong": "Mode de vie : pratiques dans lesquelles un humain s'adapte et transforme son environnement.",
    "testTip": "Mode de vie : pratiques dans lesquelles un humain s'adapte et transforme son environnement."
  },
  {
    "natureId": "repartition-mondiale",
    "sentence": "En 2024, la Terre comptait environ 8,2 milliards d'habitants, inégalement répartis.",
    "target": "8,2 milliards",
    "prompt": "Où la population est-elle particulièrement restreinte ?",
    "options": [
      "Chaînes de montagne, forêts denses, déserts chauds et froids",
      "Asie de l'Est et Europe",
      "Plaines fluviales d'Asie du Sud",
      "Littoraux des foyers de peuplement"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Population restreinte dans les montagnes, forêts denses et déserts chauds et froids.",
    "expWrong": "Population restreinte dans les montagnes, forêts denses et déserts chauds et froids.",
    "testTip": "Population restreinte dans les montagnes, forêts denses et déserts chauds et froids."
  },
  {
    "natureId": "repartition-mondiale",
    "sentence": "La plaine indo-gangétique est un grand foyer de peuplement d'Asie du Sud.",
    "target": "foyer de peuplement",
    "prompt": "Quels facteurs expliquent les foyers de peuplement ?",
    "options": [
      "Facteurs naturels et facteurs historiques/économiques",
      "Uniquement le hasard",
      "Uniquement les contraintes",
      "Uniquement le tourisme"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Climat, eau, relief, littoral, mais aussi ancienneté du peuplement et activités.",
    "expWrong": "Climat, eau, relief, littoral, mais aussi ancienneté du peuplement et activités.",
    "testTip": "Climat, eau, relief, littoral, mais aussi ancienneté du peuplement et activités."
  },
  {
    "natureId": "faible-densite",
    "sentence": "En Amazonie et dans le bassin du Congo, la forêt dense est humide et isolée, mais riche en biodiversité.",
    "target": "biodiversité",
    "prompt": "Quelle menace pèse sur ces forêts tropicales selon le cours ?",
    "options": [
      "Le défrichement",
      "Le gel des sols",
      "La gentrification",
      "La congestion des transports"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Forêt tropicale : peuples autochtones et biodiversité menacés par le défrichement.",
    "expWrong": "Forêt tropicale : peuples autochtones et biodiversité menacés par le défrichement.",
    "testTip": "Forêt tropicale : peuples autochtones et biodiversité menacés par le défrichement."
  },
  {
    "natureId": "faible-densite",
    "sentence": "La fonte des glaces en Arctique ouvre de nouvelles routes maritimes.",
    "target": "nouvelles routes maritimes",
    "prompt": "Que montre cet exemple ?",
    "options": [
      "Une contrainte qui se transforme, avec des impacts sur les modes de vie",
      "La fin de toute habitation en Arctique",
      "Une littoralisation tropicale",
      "Un étalement urbain"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Les sociétés transforment la contrainte en ressource, avec des impacts, ici sur les Inuits.",
    "expWrong": "Les sociétés transforment la contrainte en ressource, avec des impacts, ici sur les Inuits.",
    "testTip": "Les sociétés transforment la contrainte en ressource, avec des impacts, ici sur les Inuits."
  },
  {
    "natureId": "faible-densite",
    "sentence": "Un aménagement comme un tunnel désenclave un espace de faible densité.",
    "target": "aménagement",
    "prompt": "Qu'est-ce qu'un aménagement ?",
    "options": [
      "Une transformation volontaire de l'espace par les sociétés",
      "Un phénomène naturel spontané",
      "Un quartier d'habitat précaire",
      "Une ligne de contact terre/mer"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Aménagement : transformation volontaire de l'espace pour habiter ou exploiter un milieu.",
    "expWrong": "Aménagement : transformation volontaire de l'espace pour habiter ou exploiter un milieu.",
    "testTip": "Aménagement : transformation volontaire de l'espace pour habiter ou exploiter un milieu."
  },
  {
    "natureId": "diagonale-vide",
    "sentence": "Un espace de faible densité est une modalité d'occupation différente de celle des zones peuplées.",
    "target": "modalité d'occupation différente",
    "prompt": "Quelle erreur faut-il éviter à propos de ces espaces ?",
    "options": [
      "Les dire vides ou sans habitants",
      "Les situer sur une carte",
      "Donner leur densité",
      "Citer leurs ressources"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Faible densité ≠ vide : ces espaces sont habités autrement.",
    "expWrong": "Faible densité ≠ vide : ces espaces sont habités autrement.",
    "testTip": "Faible densité ≠ vide : ces espaces sont habités autrement."
  },
  {
    "natureId": "diagonale-vide",
    "sentence": "Les espaces de faible densité sont exploités pour leurs mines, leur bois et leurs hydrocarbures.",
    "target": "hydrocarbures",
    "prompt": "De quel nouvel usage s'agit-il ?",
    "options": [
      "L'exploitation des ressources naturelles",
      "La gentrification",
      "La littoralisation",
      "La fragmentation"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Exploiter les ressources : mines, bois, hydrocarbures.",
    "expWrong": "Exploiter les ressources : mines, bois, hydrocarbures.",
    "testTip": "Exploiter les ressources : mines, bois, hydrocarbures."
  },
  {
    "natureId": "metropolisation",
    "sentence": "Une métropole attire et rayonne grâce à ses fonctions de commandement.",
    "target": "attire et rayonne",
    "prompt": "Une très grande ville sans fonctions de commandement est-elle une métropole ?",
    "options": [
      "Non, la taille seule ne suffit pas",
      "Oui, toujours",
      "Oui, si elle est en banlieue",
      "Non, sauf si elle est un bidonville"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Métropole : population, activités et fonctions de commandement ; elle attire et rayonne.",
    "expWrong": "Métropole : population, activités et fonctions de commandement ; elle attire et rayonne.",
    "testTip": "Métropole : population, activités et fonctions de commandement ; elle attire et rayonne."
  },
  {
    "natureId": "metropolisation",
    "sentence": "L'agglomération réunit la ville-centre et ses banlieues.",
    "target": "agglomération",
    "prompt": "Qu'est-ce qu'une banlieue ?",
    "options": [
      "Des espaces habités qui entourent une grande ville et en dépendent",
      "Le quartier d'affaires central",
      "Un ensemble de mégapoles",
      "Un espace de faible densité désertique"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Banlieue : espaces habités autour d'une grande ville, qui en dépendent.",
    "expWrong": "Banlieue : espaces habités autour d'une grande ville, qui en dépendent.",
    "testTip": "Banlieue : espaces habités autour d'une grande ville, qui en dépendent."
  },
  {
    "natureId": "metropolisation",
    "sentence": "Le CBD concentre banques, bureaux, commerces de luxe et grands hôtels dans de grandes tours.",
    "target": "CBD",
    "prompt": "Que signifie CBD et à quoi correspond-il ?",
    "options": [
      "Central business district, le quartier d'affaires",
      "Centre de bidonvilles dispersés",
      "Côte balnéaire développée",
      "Centre de basse densité"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "CBD : quartier d'affaires de grandes tours, banques et bureaux.",
    "expWrong": "CBD : quartier d'affaires de grandes tours, banques et bureaux.",
    "testTip": "CBD : quartier d'affaires de grandes tours, banques et bureaux."
  },
  {
    "natureId": "metropolisation",
    "sentence": "Environ 57 % de la population mondiale vivait en ville en 2023.",
    "target": "57 %",
    "prompt": "Que montre ce chiffre ?",
    "options": [
      "Plus de la moitié de l'humanité est urbaine",
      "Les villes se vident partout",
      "La population rurale domine largement",
      "L'urbanisation est terminée"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Plus de la moitié de l'humanité vit en ville : environ 57 % d'urbains en 2023.",
    "expWrong": "Plus de la moitié de l'humanité vit en ville : environ 57 % d'urbains en 2023.",
    "testTip": "Plus de la moitié de l'humanité vit en ville : environ 57 % d'urbains en 2023."
  },
  {
    "natureId": "metropole-fragmentee",
    "sentence": "L'étalement urbain crée des zones résidentielles et des zones d'activité en banlieue.",
    "target": "étalement urbain",
    "prompt": "Dans quels pays ce phénomène est-il surtout décrit dans le cours ?",
    "options": [
      "Dans les pays riches",
      "Dans les déserts froids",
      "Dans les forêts denses",
      "Sur les aires marines protégées"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Étalement urbain et banlieues résidentielles/d'activité, surtout dans les pays riches.",
    "expWrong": "Étalement urbain et banlieues résidentielles/d'activité, surtout dans les pays riches.",
    "testTip": "Étalement urbain et banlieues résidentielles/d'activité, surtout dans les pays riches."
  },
  {
    "natureId": "metropole-fragmentee",
    "sentence": "La fragmentation découpe la métropole en espaces socialement séparés.",
    "target": "fragmentation",
    "prompt": "Quel constat général le cours fait-il sur les métropoles ?",
    "options": [
      "Ce sont des espaces de très fortes inégalités",
      "Ce sont des espaces parfaitement égalitaires",
      "Ce sont des espaces de faible densité",
      "Ce sont des espaces sans activités"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Métropoles fragmentées, très fortes inégalités : gentrification d'un côté, bidonvilles de l'autre.",
    "expWrong": "Métropoles fragmentées, très fortes inégalités : gentrification d'un côté, bidonvilles de l'autre.",
    "testTip": "Métropoles fragmentées, très fortes inégalités : gentrification d'un côté, bidonvilles de l'autre."
  },
  {
    "natureId": "metropole-fragmentee",
    "sentence": "Le développement durable vise à réduire les inégalités et à limiter le gaspillage des ressources.",
    "target": "développement durable",
    "prompt": "À quels problèmes métropolitains répond-il ?",
    "options": [
      "Pollution, congestion, insécurité, gestion des déchets",
      "Sécheresse et gel des sols",
      "Érosion et submersion uniquement",
      "Absence totale d'habitants"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Réponse au gigantisme urbain : économie, moins d'inégalités, moins de gaspillage des ressources.",
    "expWrong": "Réponse au gigantisme urbain : économie, moins d'inégalités, moins de gaspillage des ressources.",
    "testTip": "Réponse au gigantisme urbain : économie, moins d'inégalités, moins de gaspillage des ressources."
  },
  {
    "natureId": "littoraux-definitions",
    "sentence": "L'océan, vaste étendue d'eau salée, représente 71 % de la surface terrestre.",
    "target": "71 %",
    "prompt": "Qu'est-ce qu'une mer, par rapport à l'océan ?",
    "options": [
      "Une partie de l'océan, en rapport fort avec le continent",
      "Une étendue d'eau douce",
      "Un espace sans rapport avec le continent",
      "La ligne de contact terre/mer"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Mer : partie de l'océan, qui possède un rapport fort au continent.",
    "expWrong": "Mer : partie de l'océan, qui possède un rapport fort au continent.",
    "testTip": "Mer : partie de l'océan, qui possède un rapport fort au continent."
  },
  {
    "natureId": "littoraux-definitions",
    "sentence": "La plupart des plus grandes métropoles mondiales sont situées sur une façade maritime.",
    "target": "façade maritime",
    "prompt": "Quel processus cette situation illustre-t-elle, avec la métropolisation ?",
    "options": [
      "La littoralisation",
      "La gentrification",
      "L'exode rural",
      "Le défrichement"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Environ 7 des 10 plus grandes métropoles sur une façade maritime : littoralisation et métropolisation se renforcent.",
    "expWrong": "Environ 7 des 10 plus grandes métropoles sur une façade maritime : littoralisation et métropolisation se renforcent.",
    "testTip": "Environ 7 des 10 plus grandes métropoles sur une façade maritime : littoralisation et métropolisation se renforcent."
  },
  {
    "natureId": "littoraux-convoites",
    "sentence": "Rotterdam, Shanghai et Dubaï sont de grands ports du commerce maritime mondial.",
    "target": "commerce maritime",
    "prompt": "Comment appelle-t-on les zones portuaires et industrielles de ces ports ?",
    "options": [
      "Des ZIP, zones industrialo-portuaires",
      "Des bidonvilles",
      "Des polders agricoles uniquement",
      "Des aires marines protégées"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "ZIP et commerce maritime, avec la pêche et le tourisme, structurent les littoraux.",
    "expWrong": "ZIP et commerce maritime, avec la pêche et le tourisme, structurent les littoraux.",
    "testTip": "ZIP et commerce maritime, avec la pêche et le tourisme, structurent les littoraux."
  },
  {
    "natureId": "littoraux-convoites",
    "sentence": "Aux Pays-Bas, les polders sont des terres gagnées sur la mer et protégées par des digues.",
    "target": "polders",
    "prompt": "De quel type d'intervention humaine s'agit-il ?",
    "options": [
      "D'un aménagement littoral",
      "D'un conflit d'usage",
      "D'une contrainte naturelle",
      "D'une gentrification"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ports, digues, polders, stations, marinas : les aménagements littoraux.",
    "expWrong": "Ports, digues, polders, stations, marinas : les aménagements littoraux.",
    "testTip": "Ports, digues, polders, stations, marinas : les aménagements littoraux."
  },
  {
    "natureId": "littoraux-convoites",
    "sentence": "La vulnérabilité des habitants du littoral augmente avec l'érosion et la submersion marine.",
    "target": "vulnérabilité",
    "prompt": "Qu'est-ce que la vulnérabilité ?",
    "options": [
      "La fragilité des sociétés face à un risque",
      "Le phénomène dangereux lui-même",
      "La protection par des digues",
      "La concentration des activités"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Risque = phénomène dangereux possible ; vulnérabilité = fragilité des sociétés face à ce risque.",
    "expWrong": "Risque = phénomène dangereux possible ; vulnérabilité = fragilité des sociétés face à ce risque.",
    "testTip": "Risque = phénomène dangereux possible ; vulnérabilité = fragilité des sociétés face à ce risque."
  }
];

const MUSIQUE_SHEETS = [
  {
    "id": "societe",
    "name": "Société, lien d'interdépendance et fait social",
    "shortName": "Société",
    "category": "variable",
    "summary": "Passer de la coexistence à une société juste et solidaire : des individus différents, liés par des règles, des institutions et des valeurs communes.",
    "pitfalls": [
      "Réduire la société à une simple juxtaposition d'individus qui coexistent sans lien.",
      "Opposer l'individu et la société : chez Durkheim, ils ne font qu'un.",
      "Oublier l'accroche et la problématique dans une réponse rédigée."
    ],
    "cours": "Le cours s'ouvre sur une accroche : en 2023, un sondage Ipsos indique que 80 % des collégiens français déclarent avoir été témoins d'une situation de harcèlement ou d'intimidation. Ce chiffre montre que vivre ensemble ne va pas de soi : à l'école, lieu de vie sociale, l'élève doit apprendre à vivre avec les autres, accepter de se soumettre à des règles communes et construire les conditions d'une égalité et d'une solidarité entre individus différents. La problématique du chapitre est donc : comment passer de la coexistence à une société juste et solidaire ? Le cadre est l'échelle française et européenne, à l'époque contemporaine.\n\nDéfinition des notes, à apprendre telle quelle — Société : « Ensemble d'individus vivant au même endroit et respectant des règles, institutions et valeurs ainsi que des liens d'inter-dépendance. » Trois éléments sont donc indispensables : des individus, un lieu commun, et surtout ce qui les relie (règles, institutions, valeurs). Sans règles ni valeurs partagées, il n'y a que coexistence, pas société.\n\nDéfinition des notes, à apprendre telle quelle — Lien d'interdépendance : « Elle permet à chacun de coopérer et faire des choix collectifs tout en restant différent. » L'interdépendance signifie que chacun dépend des autres et que les autres dépendent de lui : on coopère, on décide ensemble, sans pour autant devenir identiques. C'est ce lien qui transforme une coexistence en société.\n\nÉmile Durkheim (1895) explique les faits sociaux comme une manière d'agir, de penser et de sentir, extérieure à l'individu, qui s'impose à lui. Un fait social est donc une façon d'agir, de penser et de sentir qui existe avant l'individu, en dehors de lui, et qui le contraint : par exemple les règles de politesse, le règlement intérieur ou la loi. L'individu et la société ne s'opposent pas, ils ne font qu'un : l'individu est formé par la société dans laquelle il vit. Et si la règle de société n'est pas respectée, elle est sanctionnée — la sanction est le signe que la règle est bien un fait social qui s'impose.\n\nÀ l'école, cela se voit concrètement : les élèves, différents par leur origine, leurs convictions ou leurs goûts, partagent un même lieu, un règlement intérieur, des valeurs (liberté, égalité, fraternité, laïcité) et coopèrent en classe. Le harcèlement, au contraire, casse le lien d'interdépendance : il exclut un élève du groupe au lieu de le faire participer à la vie commune. Faire société, c'est donc construire activement ce lien, pas seulement cohabiter.",
    "items": [
      {
        "title": "Société",
        "desc": "Ensemble d'individus vivant au même endroit et respectant des règles, institutions et valeurs ainsi que des liens d'inter-dépendance.",
        "words": "individus, lieu commun, règles, institutions, valeurs",
        "example": "Les élèves d'un collège forment une société à petite échelle : même lieu, règlement intérieur, valeurs communes."
      },
      {
        "title": "Lien d'interdépendance",
        "desc": "Il permet à chacun de coopérer et de faire des choix collectifs tout en restant différent.",
        "words": "coopérer, choix collectifs, rester différent",
        "example": "Un travail de groupe réussi : chacun apporte quelque chose de différent pour un résultat commun."
      },
      {
        "title": "Fait social (Durkheim, 1895)",
        "desc": "Manière d'agir, de penser et de sentir extérieure à l'individu et qui s'impose à lui ; si la règle n'est pas respectée, elle est sanctionnée.",
        "words": "extérieur, s'impose, sanction",
        "example": "Le règlement intérieur s'impose à chaque élève, même à celui qui vient d'arriver dans l'école."
      },
      {
        "title": "Problématique du chapitre",
        "desc": "Comment passer de la coexistence à une société juste et solidaire ? Accroche : Ipsos 2023, 80 % des collégiens témoins de harcèlement ou d'intimidation.",
        "words": "coexistence, juste, solidaire, Ipsos 2023",
        "example": "Réagir face au harcèlement plutôt que rester simple témoin, c'est déjà faire société."
      }
    ]
  },
  {
    "id": "regle-loi",
    "name": "Règle commune, loi, droits et devoirs",
    "shortName": "Règle et loi",
    "category": "variable",
    "summary": "La règle commune organise la vie ensemble : règlement intérieur à l'école, loi votée par les représentants dans la République ; à chaque droit correspondent des devoirs.",
    "pitfalls": [
      "Confondre règle et loi : la loi est votée par les représentants du peuple, le règlement intérieur vaut dans un établissement.",
      "Penser qu'un droit n'entraîne aucun devoir : respecter les droits des autres est un devoir.",
      "Croire que la liberté, c'est faire tout ce qu'on veut : elle est limitée par celle des autres."
    ],
    "cours": "Une règle est une prescription qui organise un comportement dans un cadre donné et dont le non-respect peut être sanctionné : règle de jeu, règle de vie de classe, règlement intérieur d'un établissement. Le règlement intérieur est la règle commune de l'école ou du collège : il fixe les droits et les devoirs de chacun (horaires, respect des personnes et des biens, usages du numérique), il est connu de tous et s'applique à tous de la même façon. La charte de la laïcité à l'école (2013) fait partie de ces règles communes affichées et expliquées aux élèves.\n\nUne loi est une règle générale et obligatoire, votée par les représentants du peuple (le Parlement) et qui s'applique à tous sur le territoire de la République. Elle est encadrée par la Constitution du 4 octobre 1958, texte suprême qui organise les pouvoirs et garantit les droits. La Déclaration des droits de l'homme et du citoyen (DDHC) de 1789, article 6, précise que la loi est l'expression de la volonté générale et que tous les citoyens ont le droit de concourir à sa formation, personnellement ou par leurs représentants. La loi n'est donc pas imposée d'en haut sans les citoyens : ils participent à sa fabrication, directement ou en élisant leurs représentants.\n\nUn droit est une liberté ou une garantie reconnue à une personne et protégée par la loi : droit à l'éducation, liberté d'expression, droit au respect de la vie privée. Les droits fondamentaux sont énoncés dans la DDHC de 1789 ; les droits de l'enfant sont protégés par la Convention internationale des droits de l'enfant de 1989. Un devoir est ce qu'une personne est tenue de faire ou de ne pas faire : respecter la loi, respecter autrui, respecter les biens communs (le matériel de l'école, les espaces publics). Droits et devoirs vont ensemble : mon droit s'arrête où commence celui des autres, et respecter les droits des autres est mon devoir.\n\nC'est le sens de la liberté en République : la liberté de chacun est limitée par celle des autres. Être libre, ce n'est pas faire tout ce qu'on veut, c'est pouvoir agir sans nuire à autrui et dans le respect de la loi commune. De même, l'égalité signifie que tous sont égaux devant la loi, sans distinction d'origine, de sexe, de religion ou d'opinion : les discriminations, c'est-à-dire les traitements défavorables fondés sur ces critères, sont refusées et sanctionnées. Quand une règle ou une loi est transgressée, il y a sanction, mais aussi réparation du tort causé, dans le cadre d'une justice qui garantit un procès équitable.\n\nÀ l'école, l'élève apprend cette logique : il a des droits (être respecté, exprimer son opinion dans le cadre prévu, être protégé du harcèlement) et des devoirs (respecter le règlement intérieur, ses camarades, les adultes et le matériel). Le règlement intérieur n'est pas une loi, mais il apprend la même chose à petite échelle : une règle commune, connue de tous, égale pour tous, qui rend la vie ensemble possible.",
    "items": [
      {
        "title": "Règle / règlement intérieur",
        "desc": "Prescription qui organise les comportements dans un cadre donné ; le règlement intérieur est la règle commune de l'établissement, égale pour tous.",
        "words": "cadre donné, connue de tous, sanction possible",
        "example": "Le règlement intérieur interdit les téléphones en cours : il vaut dans l'école, pas dans la rue."
      },
      {
        "title": "Loi",
        "desc": "Règle générale et obligatoire votée par les représentants du peuple, encadrée par la Constitution de 1958 ; DDHC 1789, art. 6 : expression de la volonté générale.",
        "words": "votée, générale, Constitution 1958, volonté générale",
        "example": "La loi de 1905 sur la laïcité s'applique à tous, partout en France."
      },
      {
        "title": "Droit",
        "desc": "Liberté ou garantie reconnue à une personne et protégée par la loi (DDHC 1789, droits de l'enfant 1989).",
        "words": "garantie, protégée par la loi",
        "example": "Le droit à l'éducation garantit à chaque enfant d'aller à l'école."
      },
      {
        "title": "Devoir",
        "desc": "Ce qu'une personne est tenue de faire ou de ne pas faire : respecter la loi, autrui et les biens communs.",
        "words": "respecter la loi, autrui, biens communs",
        "example": "Respecter le matériel de la classe, bien commun, est un devoir de l'élève."
      }
    ]
  },
  {
    "id": "representer",
    "name": "Représenter les autres et servir l'intérêt général",
    "shortName": "Représenter",
    "category": "variable",
    "summary": "Démocratie représentative et démocratie directe, délégués de classe, responsabilité politique : représenter, c'est servir l'intérêt général, pas son intérêt personnel.",
    "pitfalls": [
      "Confondre intérêt général et somme des intérêts particuliers, ou intérêt du représentant.",
      "Croire que la démocratie directe, c'est élire des dirigeants : c'est le peuple qui décide directement.",
      "Oublier Manin : l'élection n'a pas toujours été considérée comme le procédé démocratique par excellence."
    ],
    "cours": "Les programmes d'EMC distinguent la démocratie représentative et la démocratie directe. Dans la démocratie représentative, des représentants sont élus par les citoyens et décident en leur nom : députés, conseillers municipaux, président de la République. Dans la démocratie directe, c'est le peuple lui-même qui décide directement, sans passer par des représentants, par exemple lors d'un référendum. Dans les deux cas, le but de la démocratie est de servir l'intérêt général.\n\nL'intérêt général est ce qui est bon pour l'ensemble de la collectivité, au-delà des intérêts particuliers de chacun. Il ne se confond ni avec l'intérêt personnel du représentant, ni avec la simple addition des intérêts privés : une décision d'intérêt général peut demander un effort à certains pour le bien de tous, par exemple financer l'école publique par l'impôt. Représenter les autres suppose donc une responsabilité politique : le représentant doit rendre compte de ses décisions devant ceux qui l'ont élu, et il peut être sanctionné politiquement, notamment en n'étant pas réélu.\n\nAu collège, les élèves découvrent cette notion de démocratie avec les délégués de classe : élus par leurs camarades, ils les représentent au conseil de classe, transmettent leurs demandes et leurs difficultés, et doivent le faire pour l'ensemble de la classe, pas pour leurs seuls amis. Le Code de l'éducation (article R.421-42 et suivants) organise le fonctionnement des instances représentatives des collégiens. C'est une première expérience de la représentation et de la responsabilité politique.\n\nTrois apports épistémologiques éclairent le cours. Pierre Kahn : l'EMC vise à faire acquérir aux élèves une culture civique qui articule valeurs, savoirs et pratiques — on n'apprend pas seulement des connaissances, on apprend à agir en citoyen. François Galichet distingue les modèles mimétique, analogique et réaliste, ce dernier consistant à faire vivre la pratique elle-même : élire de vrais délégués, c'est faire vivre la démocratie au lieu de seulement la décrire. Bernard Manin rappelle que l'élection n'a pas toujours été considérée comme le procédé démocratique par excellence : historiquement, le tirage au sort a aussi été regardé comme un procédé démocratique, l'élection étant parfois jugée plus aristocratique.\n\nL'apport législatif fonde cette représentation : la Constitution du 4 octobre 1958, article 3, affirme que la souveraineté nationale appartient au peuple, qui l'exerce par ses représentants et par la voie du référendum ; la DDHC de 1789, article 6, dit que la loi est l'expression de la volonté générale et que les citoyens concourent à sa formation personnellement ou par leurs représentants. Représenter, c'est donc exercer, au nom des autres, un pouvoir qui vient du peuple et qui doit servir l'intérêt général.",
    "items": [
      {
        "title": "Démocratie représentative / directe",
        "desc": "Représentative : des représentants élus décident au nom des citoyens. Directe : le peuple décide directement, par exemple par référendum.",
        "words": "élus, au nom de / peuple décide directement",
        "example": "Élire des députés = représentative ; voter à un référendum = directe."
      },
      {
        "title": "Intérêt général",
        "desc": "Ce qui est bon pour l'ensemble de la collectivité, au-delà des intérêts particuliers.",
        "words": "collectivité, au-delà du particulier",
        "example": "Financer l'école publique par l'impôt sert l'intérêt général, même sans enfant scolarisé."
      },
      {
        "title": "Responsabilité politique",
        "desc": "Le représentant doit rendre compte de ses décisions devant ceux qui l'ont élu ; il peut ne pas être réélu.",
        "words": "rendre compte, sanction politique",
        "example": "Un délégué qui ne transmet jamais les demandes de sa classe peut ne pas être réélu."
      },
      {
        "title": "Kahn, Galichet, Manin",
        "desc": "Kahn : culture civique (valeurs, savoirs, pratiques). Galichet : modèles mimétique, analogique, réaliste. Manin : l'élection n'a pas toujours été le procédé démocratique par excellence.",
        "words": "culture civique, faire vivre, tirage au sort",
        "example": "Élire de vrais délégués de classe relève du modèle réaliste de Galichet."
      }
    ]
  },
  {
    "id": "citoyennete",
    "name": "Valeurs et symboles de la République, citoyenneté",
    "shortName": "Citoyenneté",
    "category": "variable",
    "summary": "Liberté, égalité, fraternité : les valeurs de la République, ses symboles, et le citoyen qui vote à 18 ans, participe et s'engage.",
    "pitfalls": [
      "Réduire la citoyenneté au seul vote : elle comprend aussi la participation et l'engagement associatif.",
      "Confondre égalité et uniformité : être égaux en droits ne signifie pas être identiques.",
      "Oublier un symbole de la République ou confondre devise et hymne."
    ],
    "cours": "La République est le régime politique dans lequel le pouvoir appartient au peuple et s'exerce au nom de l'intérêt général, selon des lois égales pour tous, et non au profit d'un roi ou d'un groupe. En France, elle repose sur la Constitution du 4 octobre 1958 et sur des valeurs énoncées dans sa devise : « Liberté, Égalité, Fraternité ». Ces trois valeurs se complètent et se limitent mutuellement : la liberté de chacun est bornée par celle des autres, l'égalité garantit les mêmes droits à tous, la fraternité appelle à l'entraide entre citoyens.\n\nLa liberté est le droit de penser, de s'exprimer, de circuler et d'agir, dans les limites fixées par la loi pour protéger la liberté des autres. L'égalité est le principe selon lequel tous les citoyens ont les mêmes droits et sont égaux devant la loi, sans discrimination ; elle ne signifie pas uniformité — les citoyens restent différents, mais leurs droits sont les mêmes. La fraternité est le lien qui unit les citoyens comme des frères : elle se traduit par l'entraide et la solidarité envers les plus fragiles. À ces valeurs s'ajoute la laïcité, qui garantit la liberté de conscience et l'égalité des citoyens quelles que soient leurs convictions.\n\nLa République a aussi des symboles qui la rendent visible et rassemblent les citoyens : le drapeau bleu-blanc-rouge, l'hymne national, La Marseillaise, la figure de Marianne, la devise « Liberté, Égalité, Fraternité » inscrite au fronton des écoles et des mairies, et la fête nationale du 14 juillet. Ces symboles ne sont pas de simples décorations : ils rappellent les valeurs communes et l'histoire partagée.\n\nUn citoyen est une personne qui appartient à la collectivité politique, jouit de droits civils et politiques et a des devoirs envers elle. La citoyenneté est l'ensemble de ces droits et devoirs et la participation à la vie de la cité. En France, le droit de vote s'acquiert à 18 ans : voter, c'est participer aux choix collectifs et exercer sa part de souveraineté. Mais la citoyenneté ne se réduit pas au vote : elle comprend aussi la participation au débat démocratique, le respect des lois et des autres, et l'engagement associatif et le bénévolat, par lesquels on donne de son temps pour les autres. À l'école, l'élève apprend déjà la citoyenneté : débattre dans le respect, élire des délégués, respecter le règlement intérieur et les valeurs de la République.",
    "items": [
      {
        "title": "République",
        "desc": "Régime où le pouvoir appartient au peuple et s'exerce au nom de l'intérêt général, selon des lois égales pour tous (Constitution de 1958).",
        "words": "peuple, intérêt général, lois égales",
        "example": "La devise « Liberté, Égalité, Fraternité » est inscrite au fronton de l'école."
      },
      {
        "title": "Liberté, égalité, fraternité",
        "desc": "Liberté limitée par celle des autres ; égalité des droits devant la loi, sans discrimination ; fraternité = entraide entre citoyens.",
        "words": "limites, mêmes droits, entraide",
        "example": "Égaux en droits, les élèves restent différents : l'égalité n'est pas l'uniformité."
      },
      {
        "title": "Symboles de la République",
        "desc": "Drapeau bleu-blanc-rouge, La Marseillaise, Marianne, devise, 14 juillet.",
        "words": "drapeau, hymne, Marianne, devise, 14 juillet",
        "example": "Chanter La Marseillaise le 14 juillet rassemble les citoyens autour de valeurs communes."
      },
      {
        "title": "Citoyen et citoyenneté",
        "desc": "Personne jouissant de droits civils et politiques et ayant des devoirs ; vote à 18 ans, participation, engagement associatif et bénévolat.",
        "words": "droits et devoirs, vote 18 ans, engagement",
        "example": "Être bénévole dans une association, c'est exercer sa citoyenneté sans attendre de voter."
      }
    ]
  },
  {
    "id": "laicite",
    "name": "La laïcité à l'école",
    "shortName": "Laïcité",
    "category": "invariable",
    "summary": "Liberté de conscience et égalité des citoyens quelles que soient leurs convictions : la laïcité protège l'école du prosélytisme, sans être de l'athéisme.",
    "pitfalls": [
      "Confondre laïcité et athéisme ou agnosticisme : Baubérot insiste, ce n'est pas la même chose.",
      "Croire que la laïcité interdit de croire : elle garantit au contraire la liberté de conscience.",
      "Oublier la date et l'article : loi de 1905, article 2, « La République ne salarie ni ne subventionne aucun culte »."
    ],
    "cours": "Définition des notes, à apprendre telle quelle — Laïcité : « liberté de conscience et égalité des citoyens quelque soit leurs convictions. L'école est protégée du prosélytisme. » Deux idées sont donc au cœur de la laïcité : chacun est libre de croire ou de ne pas croire (liberté de conscience), et tous les citoyens sont égaux, quelle que soit leur conviction religieuse ou philosophique. La laïcité ne supprime pas les religions : elle garantit à chacun de pouvoir pratiquer la sienne, ou aucune, sans être avantagé ni défavorisé par l'État.\n\nJean Baubérot, historien et sociologue qui théorise la laïcité en France, explique que la laïcité résulte d'un compromis pacificateur : elle a permis de faire vivre ensemble des citoyens de convictions différentes en séparant le pouvoir politique des religions. Elle ne doit pas se confondre avec l'athéisme (ne pas croire en Dieu) ni avec l'agnostisme (ne pas se prononcer sur l'existence de Dieu) : un croyant peut être parfaitement laïque, et l'État laïque n'est ni croyant ni athée, il est neutre.\n\nLe fondement juridique est la loi du 9 décembre 1905 de séparation des Églises et de l'État. Son article 2 dispose : « La République ne reconnaît, ne salarie ni ne subventionne aucun culte » (les notes retiennent : « La République ne salarie ni ne subventionne aucun culte »). L'État ne finance donc aucune religion et n'en privilégie aucune ; en retour, les religions sont libres de s'organiser. C'est cette neutralité de l'État, et de l'école publique, qui garantit l'égalité des citoyens.\n\nÀ l'école, la laïcité protège les élèves du prosélytisme, c'est-à-dire de la volonté de convertir les autres à sa religion ou à ses convictions, de faire pression pour les imposer. L'école publique est un lieu neutre : les enseignants ne doivent manifester aucune conviction religieuse ou politique dans leur fonction, et les élèves ne doivent pas y être soumis à une pression religieuse. La charte de la laïcité à l'école (2013) rappelle ces principes aux élèves, aux parents et aux personnels ; elle est affichée dans les établissements et expliquée en classe.\n\nExemple à l'école, utile pour l'épreuve : dans une classe, des élèves de religions différentes, ou sans religion, apprennent ensemble les mêmes savoirs ; aucun ne peut imposer ses convictions aux autres ni être moqué pour les siennes, et l'enseignant traite chacun de la même façon. La laïcité rend ainsi possible l'égalité et le vivre-ensemble entre individus différents, ce qui répond à la problématique du chapitre : passer de la coexistence à une société juste et solidaire.",
    "items": [
      {
        "title": "Laïcité (définition des notes)",
        "desc": "Liberté de conscience et égalité des citoyens quelles que soient leurs convictions ; l'école est protégée du prosélytisme.",
        "words": "liberté de conscience, égalité, prosélytisme",
        "example": "Des élèves de convictions différentes apprennent ensemble, sans pression religieuse."
      },
      {
        "title": "Baubérot",
        "desc": "Historien et sociologue : la laïcité résulte d'un compromis pacificateur ; elle ne se confond ni avec l'athéisme ni avec l'agnostisme.",
        "words": "compromis pacificateur, ni athéisme ni agnosticisme",
        "example": "Un croyant peut défendre la laïcité : elle protège aussi sa liberté de croire."
      },
      {
        "title": "Loi de 1905, article 2",
        "desc": "Séparation des Églises et de l'État : « La République ne salarie ni ne subventionne aucun culte ».",
        "words": "1905, séparation, neutralité de l'État",
        "example": "L'État ne finance aucun culte et n'en privilégie aucun."
      },
      {
        "title": "Charte de la laïcité à l'école (2013)",
        "desc": "Texte affiché et expliqué dans les établissements qui rappelle les principes de la laïcité à l'école publique.",
        "words": "2013, affichée, école publique neutre",
        "example": "La charte est lue et discutée en classe en début d'année."
      }
    ]
  },
  {
    "id": "vie-privee",
    "name": "Droits de la personne, vie privée et numérique",
    "shortName": "Vie privée",
    "category": "invariable",
    "summary": "Avoir des droits en tant que personne et respecter ceux des autres : vie privée, droit à l'image, données personnelles, majorité numérique à 15 ans.",
    "pitfalls": [
      "Publier la photo d'un camarade sans son accord : le droit à l'image protège chaque personne.",
      "Confondre majorité numérique (15 ans) et majorité civile (18 ans, droit de vote).",
      "Dire « la RGPD » : on dit le RGPD, règlement général sur la protection des données."
    ],
    "cours": "Le troisième temps du cours porte sur les droits de la personne : avoir des droits en tant que personne et respecter ceux des autres, avec l'exemple du droit à la vie privée. La vie privée est la part de la vie d'une personne qui ne regarde qu'elle — son intimité, son image, ses informations personnelles — et que les autres n'ont pas le droit de divulguer sans son accord. Aujourd'hui, la vie privée, c'est aussi le numérique : les données personnelles, le droit à l'image et la majorité numérique.\n\nPlusieurs textes protègent ce droit. La Convention internationale des droits de l'enfant (1989), article 16, protège l'enfant de toute intrusion arbitraire dans sa vie privée ; son article 13 garantit la liberté d'expression et d'information, et son article 17 l'accès à une information adaptée. L'article 9 du Code civil français dit que « chacun a le droit au respect de sa vie privée ». Il existe donc des régimes de protection : la protection de la personnalité, avec le droit à l'image — on ne peut pas diffuser l'image d'une personne sans son autorisation — et la protection des données à caractère personnel (nom, adresse IP, données), encadrée depuis les années 1970.\n\nDeux dispositifs veillent sur les données personnelles. La CNIL, commission créée par la loi Informatique et libertés, contrôle l'usage des données personnelles et protège les citoyens. Le RGPD, règlement général sur la protection des données, impose le consentement éclairé pour la collecte des données personnelles : une entreprise ou un site ne peut pas collecter nos données sans nous informer et obtenir notre accord. Enfin, la loi du 7 juillet 2023 instaure à 15 ans la majorité numérique : à partir de 15 ans, un mineur peut s'inscrire seul sur un réseau social, sans autorisation parentale ; avant 15 ans, l'accord des parents est nécessaire.\n\nLe cours invite à ne pas diaboliser le numérique : il est prouvé que les réseaux sociaux ont un rôle de socialisation chez les adolescents, pour les amitiés et l'appartenance à un groupe. L'enjeu est donc un apprentissage de la responsabilité numérique : réfléchir avant de publier, protéger ses données et son image, et respecter la vie privée des autres. Publier la photo ou les informations d'un camarade sans son accord, ou relayer une rumeur sur lui, c'est porter atteinte à ses droits — et cela peut relever du harcèlement, l'accroche du chapitre.\n\nÀ l'école, cet apprentissage est concret : demander l'autorisation avant de photographier ou de filmer un camarade, ne pas diffuser une capture d'écran d'une conversation privée, paramétrer la confidentialité de ses comptes, signaler un contenu qui porte atteinte à quelqu'un. Respecter la vie privée des autres, en ligne comme dans la cour, est une condition du vivre-ensemble et de la confiance entre élèves.",
    "items": [
      {
        "title": "Vie privée",
        "desc": "Part de la vie d'une personne qui ne regarde qu'elle ; Code civil, art. 9 : « chacun a le droit au respect de sa vie privée ».",
        "words": "intimité, image, données, art. 9",
        "example": "Diffuser la photo d'un camarade sans son accord viole son droit à l'image."
      },
      {
        "title": "CIDE 1989",
        "desc": "Convention internationale des droits de l'enfant : art. 16 vie privée, art. 13 liberté d'expression et d'information, art. 17 accès à l'information.",
        "words": "1989, art. 16, art. 13, art. 17",
        "example": "Un enfant a le droit d'être protégé des intrusions dans sa vie privée, y compris en ligne."
      },
      {
        "title": "CNIL et RGPD",
        "desc": "La CNIL (loi Informatique et libertés) contrôle l'usage des données ; le RGPD impose le consentement éclairé pour leur collecte.",
        "words": "contrôle, consentement éclairé",
        "example": "Accepter ou refuser les cookies, c'est exercer son droit sur ses données personnelles."
      },
      {
        "title": "Majorité numérique",
        "desc": "15 ans, loi du 7 juillet 2023 : inscription sur un réseau social sans autorisation parentale ; avant, accord des parents.",
        "words": "15 ans, 7 juillet 2023, autorisation parentale",
        "example": "À 13 ans, l'inscription sur un réseau social demande l'accord des parents."
      }
    ]
  },
  {
    "id": "solidarite",
    "name": "Solidarité et faire société",
    "shortName": "Solidarité",
    "category": "invariable",
    "summary": "La solidarité, annoncée par le titre du chapitre : valeur et pratique d'entraide qui fait passer de la coexistence à une société juste et solidaire.",
    "pitfalls": [
      "Réduire la solidarité à la charité : elle est aussi une organisation collective, par exemple la protection sociale.",
      "Confondre solidarité et simple gentillesse ponctuelle : elle suppose un lien durable d'interdépendance.",
      "Oublier le lien avec l'accroche : réagir face au harcèlement, c'est déjà être solidaire."
    ],
    "cours": "La solidarité est le lien qui unit les membres d'une société et les engage à s'entraider : parce que chacun dépend des autres (le lien d'interdépendance), chacun doit aussi pouvoir compter sur les autres, en particulier lorsqu'il est en difficulté. Elle prolonge la fraternité, troisième valeur de la devise républicaine : la liberté et l'égalité donnent des droits, la fraternité et la solidarité disent ce que les citoyens se doivent les uns aux autres. C'est elle qui permet de passer de la coexistence — vivre côte à côte — à une société juste et solidaire, selon la problématique du chapitre.\n\nLa solidarité est d'abord une valeur, mais elle est aussi une pratique. Comme valeur, elle s'oppose à l'indifférence : ne pas rester simple témoin lorsqu'un camarade est harcelé, par exemple, alors que le sondage Ipsos de 2023 montre que 80 % des collégiens ont été témoins de harcèlement ou d'intimidation. Comme pratique, elle prend des formes concrètes : entraide entre élèves, aide à un camarade en difficulté, engagement associatif et bénévolat, par lesquels on donne de son temps pour les autres.\n\nLa solidarité existe aussi à l'échelle de la nation : on parle de solidarité nationale. Par l'impôt et les cotisations, l'ensemble des citoyens finance des services et des protections qui bénéficient à tous ou à ceux qui en ont le plus besoin : école publique, hôpital, protection sociale (maladie, vieillesse, chômage, famille). Chacun contribue selon ses moyens et reçoit selon ses besoins : ce n'est pas de la charité, qui dépend de la bonne volonté de chacun, mais une organisation collective et obligatoire, fondée sur l'égalité. La solidarité nationale corrige ainsi les inégalités de départ et rend l'égalité réelle, pas seulement formelle.\n\nÀ l'école, la solidarité s'apprend et se vit : entraide dans les apprentissages, tutorat entre élèves, attention portée à un nouvel élève ou à un camarade isolé, refus de participer au harcèlement et soutien à la victime, actions collectives (collecte, projet de classe au service des autres). Elle suppose le respect et la tolérance envers des individus différents, et elle renforce le lien d'interdépendance défini au début du cours : coopérer et faire des choix collectifs tout en restant différent.\n\nFaire société, au terme du chapitre, c'est donc articuler règle commune et solidarité : la règle (règlement intérieur, loi) fixe le cadre égal pour tous, la représentation fait décider l'intérêt général, la laïcité garantit la liberté de conscience, le respect de la vie privée protège chaque personne, et la solidarité fait vivre le lien entre les individus. Une société juste et solidaire n'est pas seulement une société où l'on coexiste sans se nuire : c'est une société où l'on se soutient mutuellement.",
    "items": [
      {
        "title": "Solidarité",
        "desc": "Lien qui unit les membres d'une société et les engage à s'entraider, en particulier envers les plus fragiles ; elle prolonge la fraternité.",
        "words": "entraide, interdépendance, fraternité",
        "example": "Soutenir un camarade harcelé au lieu de rester témoin, c'est être solidaire."
      },
      {
        "title": "Solidarité nationale",
        "desc": "Organisation collective financée par l'impôt et les cotisations : école publique, hôpital, protection sociale ; chacun contribue selon ses moyens.",
        "words": "impôt, protection sociale, égalité réelle",
        "example": "L'école publique gratuite pour tous est financée par la solidarité nationale."
      },
      {
        "title": "Solidarité à l'école",
        "desc": "Entraide, tutorat, accueil d'un nouvel élève, soutien à une victime de harcèlement, actions collectives.",
        "words": "entraide, tutorat, soutien",
        "example": "Un élève tuteur aide un camarade en difficulté en mathématiques."
      },
      {
        "title": "Engagement associatif",
        "desc": "Donner de son temps comme bénévole pour les autres : une pratique concrète de la solidarité et de la citoyenneté.",
        "words": "bénévolat, temps donné, citoyenneté",
        "example": "Être bénévole dans une association d'aide aux devoirs, c'est pratiquer la solidarité."
      }
    ]
  },
  {
    "id": "justice-respect",
    "name": "Respect, tolérance, débat, sanctions et justice",
    "shortName": "Respect et justice",
    "category": "invariable",
    "summary": "Vivre ensemble suppose respect et tolérance, débat démocratique, et, quand la règle est transgressée, sanctions, réparation et procès équitable.",
    "pitfalls": [
      "Confondre tolérance et tout accepter : on tolère les opinions, pas les atteintes aux droits des autres.",
      "Réduire la sanction à une punition : elle s'accompagne d'une réparation du tort causé.",
      "Oublier le procès équitable : même accusé, chacun a droit à une justice impartiale."
    ],
    "cours": "Le vivre-ensemble repose sur le respect : reconnaître à chaque personne sa dignité et ses droits, quelles que soient ses différences. Il suppose aussi la tolérance, c'est-à-dire accepter que d'autres pensent, croient ou vivent différemment de soi, sans chercher à les exclure ni à leur imposer ses convictions. Tolérer ne signifie pas tout accepter : on tolère les opinions et les croyances, mais pas les actes qui portent atteinte aux droits des autres, comme le harcèlement, les insultes racistes ou les discriminations. Les discriminations — traiter défavorablement une personne en raison de son origine, de son sexe, de sa religion ou de son handicap — sont contraires à l'égalité devant la loi et sont sanctionnées.\n\nDans une démocratie, les désaccords se règlent par le débat démocratique : chacun peut exprimer son opinion, écouter celle des autres, argumenter, puis décider collectivement, par le vote ou par les représentants. Le débat suppose des règles : écoute, respect de la parole de l'autre, arguments plutôt qu'insultes. À l'école, les débats en classe et l'élection des délégués apprennent cette pratique : on peut être en désaccord sans être ennemis, et la décision collective s'impose ensuite à tous, y compris à ceux qui n'étaient pas d'accord.\n\nQuand une règle commune ou une loi est transgressée, il y a sanction : une conséquence prévue à l'avance, proportionnée à la faute, qui rappelle que la règle s'impose à tous — c'est le sens de Durkheim : si la règle de société n'est pas respectée, elle est sanctionnée. La sanction n'a pas seulement pour but de punir : elle vise aussi la réparation du tort causé (s'excuser, réparer un bien abîmé, indemniser une victime) et la réintégration de celui qui a fauté dans la vie commune. À l'école, une sanction éducative peut par exemple consister à réparer ce qui a été dégradé plutôt qu'à seulement être puni.\n\nPour les infractions les plus graves, c'est la justice qui intervient : elle juge au nom de la société, selon des lois égales pour tous. Toute personne accusée a droit à un procès équitable : être jugée par un tribunal impartial, connaître ce qu'on lui reproche, se défendre, être présumée innocente tant que sa culpabilité n'est pas établie. Le procès équitable protège chaque citoyen contre l'arbitraire et garantit que la sanction, si elle tombe, est juste.\n\nRespect, tolérance, débat, sanction et réparation forment ainsi un ensemble cohérent : on prévient les conflits par le respect et le débat, on répare les torts quand la règle est transgressée, et la justice garantit les droits de chacun, y compris de celui qui a fauté. C'est à ces conditions que la coexistence devient une société juste et solidaire.",
    "items": [
      {
        "title": "Respect et tolérance",
        "desc": "Reconnaître la dignité et les droits de chacun ; accepter les différences d'opinion ou de croyance, sans tolérer les atteintes aux droits.",
        "words": "dignité, différences, limites",
        "example": "Écouter un camarade d'un avis différent sans le moquer, c'est le respecter."
      },
      {
        "title": "Débat démocratique",
        "desc": "Exprimer son opinion, écouter, argumenter, puis décider collectivement ; la décision s'impose ensuite à tous.",
        "words": "écoute, arguments, décision collective",
        "example": "Un débat de classe suivi d'un vote pour choisir un projet commun."
      },
      {
        "title": "Sanction et réparation",
        "desc": "Conséquence prévue et proportionnée à la transgression, accompagnée d'une réparation du tort causé.",
        "words": "proportionnée, réparer, réintégrer",
        "example": "Réparer le matériel dégradé plutôt que seulement être puni."
      },
      {
        "title": "Justice et procès équitable",
        "desc": "Tribunal impartial, droits de la défense, présomption d'innocence : nul ne peut être condamné arbitrairement.",
        "words": "impartial, se défendre, présomption d'innocence",
        "example": "Un accusé a le droit d'être défendu et jugé impartialement."
      }
    ]
  }
];

const MUSIQUE_PITFALLS_MEMO = [
  {
    "word": "Laïcité",
    "caseA": "La laïcité garantit la liberté de conscience : chacun peut croire ou ne pas croire, et l'État reste neutre (Baubérot : compromis pacificateur).",
    "caseB": "L'athéisme est une conviction personnelle (ne pas croire en Dieu) : la laïcité ne se confond ni avec lui ni avec l'agnostisme."
  },
  {
    "word": "Liberté",
    "caseA": "En République, la liberté de chacun est limitée par celle des autres et par la loi commune.",
    "caseB": "Faire tout ce qu'on veut, sans tenir compte des autres, n'est pas la liberté mais l'absence de règle."
  },
  {
    "word": "Égalité",
    "caseA": "L'égalité, c'est les mêmes droits pour tous et l'égalité devant la loi, sans discrimination.",
    "caseB": "L'uniformité serait être tous identiques : les citoyens restent différents, leurs droits sont les mêmes."
  },
  {
    "word": "Règle et loi",
    "caseA": "Le règlement intérieur est la règle commune d'un établissement ; il vaut dans l'école.",
    "caseB": "La loi est votée par les représentants du peuple et s'applique à tous, partout, sous la Constitution de 1958."
  },
  {
    "word": "Droit et devoir",
    "caseA": "Un droit est une garantie protégée par la loi, comme le droit à l'éducation ou au respect de la vie privée.",
    "caseB": "Un devoir est ce qu'on est tenu de faire : respecter la loi, autrui et les biens communs — dont les droits des autres."
  },
  {
    "word": "Élection",
    "caseA": "Aujourd'hui, l'élection des représentants est au cœur de la démocratie représentative (Constitution de 1958, art. 3).",
    "caseB": "Selon Bernard Manin, l'élection n'a pas toujours été considérée comme le procédé démocratique par excellence : le tirage au sort l'a aussi été."
  },
  {
    "word": "Solidarité",
    "caseA": "La solidarité est un lien d'entraide organisé, jusqu'à la solidarité nationale : impôt, protection sociale, école publique.",
    "caseB": "La charité dépend de la bonne volonté de chacun ; la solidarité nationale est collective, obligatoire et fondée sur l'égalité."
  },
  {
    "word": "Vie privée numérique",
    "caseA": "Chacun a droit au respect de sa vie privée (Code civil, art. 9) : image, données personnelles, consentement éclairé (le RGPD).",
    "caseB": "Tout publier, y compris la photo ou les informations d'un camarade sans son accord, porte atteinte à ses droits."
  }
];

const MUSIQUE_STEPS_DATA = [
  {
    "id": 1,
    "title": "Faire société",
    "subtitle": "Société, lien d'interdépendance, Durkheim, problématique",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "De la coexistence à la société juste et solidaire",
        "body": "Accroche : Ipsos 2023, 80 % des collégiens témoins de harcèlement ou d'intimidation. Problématique : comment passer de la coexistence à une société juste et solidaire ?\nSociété (définition des notes) : « Ensemble d'individus vivant au même endroit et respectant des règles, institutions et valeurs ainsi que des liens d'inter-dépendance. »\nLien d'interdépendance (notes) : « Elle permet à chacun de coopérer et faire des choix collectifs tout en restant différent. »\nDurkheim (1895) : les faits sociaux sont des manières d'agir, de penser et de sentir extérieures à l'individu, qui s'imposent à lui ; l'individu et la société ne font qu'un ; si la règle n'est pas respectée, elle est sanctionnée.",
        "tip": "Apprends les deux définitions mot pour mot : ce sont celles de tes notes."
      },
      {
        "type": "qcm",
        "natureId": "societe",
        "prompt": "Selon la définition des notes, une société suppose avant tout…",
        "options": [
          "Des individus vivant au même endroit, liés par des règles, des institutions et des valeurs",
          "Des individus tous identiques qui pensent la même chose",
          "Des individus qui coexistent sans aucune règle commune"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! La société = des individus, un lieu commun, et ce qui les relie : règles, institutions, valeurs et liens d'interdépendance.",
        "explanationWrong": "La société = des individus, un lieu commun, et ce qui les relie : règles, institutions, valeurs et liens d'interdépendance.",
        "testTip": "La société = des individus, un lieu commun, et ce qui les relie : règles, institutions, valeurs et liens d'interdépendance."
      },
      {
        "type": "qcm",
        "natureId": "societe",
        "prompt": "Que montre l'accroche du cours (Ipsos, 2023) ?",
        "options": [
          "80 % des collégiens ont été témoins de harcèlement ou d'intimidation",
          "80 % des collégiens ont été harcelés eux-mêmes",
          "80 % des collégiens refusent le règlement intérieur"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! 80 % des collégiens français déclarent avoir été témoins d'une situation de harcèlement ou d'intimidation : vivre ensemble ne va pas de soi.",
        "explanationWrong": "80 % des collégiens français déclarent avoir été témoins d'une situation de harcèlement ou d'intimidation : vivre ensemble ne va pas de soi.",
        "testTip": "80 % des collégiens français déclarent avoir été témoins d'une situation de harcèlement ou d'intimidation : vivre ensemble ne va pas de soi."
      },
      {
        "type": "clickword",
        "natureId": "societe",
        "prompt": "Clique sur l'élément qui transforme une coexistence en société.",
        "tokens": [
          "Des individus côte à côte",
          "Un lien d'interdépendance",
          "Chacun pour soi",
          "L'indifférence aux autres"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Le lien d'interdépendance permet de coopérer et de faire des choix collectifs tout en restant différent.",
        "explanationWrong": "Le lien d'interdépendance permet de coopérer et de faire des choix collectifs tout en restant différent.",
        "testTip": "Le lien d'interdépendance permet de coopérer et de faire des choix collectifs tout en restant différent."
      },
      {
        "type": "duel",
        "natureId": "societe",
        "word": "Fait social",
        "sentenceA": "Phrase A : « Le règlement intérieur s'impose à chaque élève, même nouvellement arrivé ; s'il n'est pas respecté, il y a sanction. »",
        "sentenceB": "Phrase B : « Chacun invente ses propres règles selon son envie du moment, sans conséquence. »",
        "prompt": "Quelle phrase illustre le fait social chez Durkheim (1895) ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Le fait social est extérieur à l'individu, s'impose à lui, et sa transgression est sanctionnée.",
        "explanationWrong": "Le fait social est extérieur à l'individu, s'impose à lui, et sa transgression est sanctionnée.",
        "testTip": "Le fait social est extérieur à l'individu, s'impose à lui, et sa transgression est sanctionnée."
      },
      {
        "type": "axes",
        "natureId": "societe",
        "sentence": "Classe chaque situation : coexistence simple ou faire société ?",
        "prompt": "Pour chaque situation, choisis la bonne catégorie.",
        "axes": [
          {
            "label": "Des passants qui se croisent sans se parler dans une gare",
            "options": [
              "Coexistence simple",
              "Faire société"
            ],
            "answer": 0
          },
          {
            "label": "Des élèves qui coopèrent en groupe et décident ensemble",
            "options": [
              "Coexistence simple",
              "Faire société"
            ],
            "answer": 1
          },
          {
            "label": "Soutenir un camarade harcelé au lieu de rester témoin",
            "options": [
              "Coexistence simple",
              "Faire société"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Faire société suppose un lien actif : coopérer, décider ensemble, se soutenir ; sinon, on ne fait que coexister.",
        "explanationWrong": "Faire société suppose un lien actif : coopérer, décider ensemble, se soutenir ; sinon, on ne fait que coexister.",
        "testTip": "Faire société suppose un lien actif : coopérer, décider ensemble, se soutenir ; sinon, on ne fait que coexister."
      },
      {
        "type": "qcm",
        "natureId": "societe",
        "prompt": "Chez Durkheim, l'individu et la société…",
        "options": [
          "S'opposent : la société écrase l'individu",
          "Ne font qu'un : l'individu est formé par la société où il vit",
          "N'ont aucun rapport l'un avec l'autre"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! « L'individu et la société ne s'opposent pas, ils ne font qu'un » : les faits sociaux forment l'individu.",
        "explanationWrong": "« L'individu et la société ne s'opposent pas, ils ne font qu'un » : les faits sociaux forment l'individu.",
        "testTip": "« L'individu et la société ne s'opposent pas, ils ne font qu'un » : les faits sociaux forment l'individu."
      },
      {
        "type": "ardoise",
        "natureId": "societe",
        "title": "Ardoise — Faire société",
        "prompt": "Écris de mémoire :\n1) Écris la définition de la société, telle qu'elle est dans tes notes.\n2) Écris la définition du lien d'interdépendance, telle qu'elle est dans tes notes.\n3) Explique en deux phrases ce qu'est un fait social chez Durkheim (1895), avec la sanction.\n4) Rédige un paragraphe argumenté : pourquoi l'école est-elle un lieu où l'on apprend à faire société ? Appuie-toi sur l'accroche Ipsos 2023 et donne un exemple précis à l'école.",
        "checklist": [
          "1) Société : ensemble d'individus, même endroit, règles, institutions, valeurs, liens d'interdépendance.",
          "2) Lien d'interdépendance : coopérer et faire des choix collectifs tout en restant différent.",
          "3) Fait social : manière d'agir, de penser et de sentir extérieure à l'individu, qui s'impose à lui ; règle non respectée = sanctionnée.",
          "4) Paragraphe : accroche Ipsos 2023 (80 % témoins), école lieu de vie sociale, règles communes, exemple précis (entraide, réaction au harcèlement…)."
        ],
        "tip": "Structure ton paragraphe : idée, explication, exemple à l'école. C'est le format attendu à l'épreuve."
      }
    ]
  },
  {
    "id": 2,
    "title": "La règle commune",
    "subtitle": "Règle, loi, droits et devoirs",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Règle, loi, droits, devoirs",
        "body": "Règle : prescription qui organise les comportements dans un cadre donné ; le règlement intérieur est la règle commune de l'établissement, égale pour tous.\nLoi : règle générale et obligatoire votée par les représentants du peuple, encadrée par la Constitution du 4 octobre 1958. DDHC 1789, art. 6 : la loi est l'expression de la volonté générale ; les citoyens concourent à sa formation personnellement ou par leurs représentants.\nDroit : garantie protégée par la loi (DDHC 1789 ; droits de l'enfant, 1989). Devoir : respecter la loi, autrui, les biens communs.\nLiberté limitée par celle des autres ; égalité devant la loi, refus des discriminations ; sanction et réparation, procès équitable.",
        "tip": "Règle ≠ loi, droit ≠ devoir : deux distinctions à savoir expliquer avec un exemple."
      },
      {
        "type": "qcm",
        "natureId": "regle-loi",
        "prompt": "Qu'est-ce qui distingue la loi du règlement intérieur ?",
        "options": [
          "La loi est votée par les représentants du peuple et s'applique à tous ; le règlement intérieur vaut dans un établissement",
          "Le règlement intérieur est voté par le Parlement ; la loi vaut dans une école",
          "Il n'y a aucune différence entre les deux"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! La loi est générale, votée par les représentants, sous la Constitution de 1958 ; le règlement intérieur est la règle commune d'un établissement.",
        "explanationWrong": "La loi est générale, votée par les représentants, sous la Constitution de 1958 ; le règlement intérieur est la règle commune d'un établissement.",
        "testTip": "La loi est générale, votée par les représentants, sous la Constitution de 1958 ; le règlement intérieur est la règle commune d'un établissement."
      },
      {
        "type": "qcm",
        "natureId": "regle-loi",
        "prompt": "Que dit l'article 6 de la DDHC de 1789 ?",
        "options": [
          "La loi est l'expression de la volonté générale et les citoyens concourent à sa formation, personnellement ou par leurs représentants",
          "Seul le roi peut faire les lois",
          "Les citoyens n'ont aucun rôle dans la fabrication des lois"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! DDHC, art. 6 : la loi exprime la volonté générale ; les citoyens participent à sa formation directement ou par leurs représentants.",
        "explanationWrong": "DDHC, art. 6 : la loi exprime la volonté générale ; les citoyens participent à sa formation directement ou par leurs représentants.",
        "testTip": "DDHC, art. 6 : la loi exprime la volonté générale ; les citoyens participent à sa formation directement ou par leurs représentants."
      },
      {
        "type": "clickword",
        "natureId": "regle-loi",
        "prompt": "Clique sur ce qui est un devoir de l'élève, et non un droit.",
        "tokens": [
          "Être respecté par ses camarades",
          "Exprimer son opinion dans le cadre prévu",
          "Respecter le matériel de la classe, bien commun",
          "Être protégé du harcèlement"
        ],
        "correctIndex": 2,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Respecter les biens communs est un devoir ; être respecté et protégé sont des droits.",
        "explanationWrong": "Respecter les biens communs est un devoir ; être respecté et protégé sont des droits.",
        "testTip": "Respecter les biens communs est un devoir ; être respecté et protégé sont des droits."
      },
      {
        "type": "duel",
        "natureId": "regle-loi",
        "word": "Liberté",
        "sentenceA": "Phrase A : « Je suis libre de m'exprimer, tant que je ne porte pas atteinte aux droits des autres ni à la loi. »",
        "sentenceB": "Phrase B : « Être libre, c'est faire tout ce que je veux, sans aucune limite. »",
        "prompt": "Quelle phrase donne le sens de la liberté en République ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! La liberté de chacun est limitée par celle des autres : ce n'est pas faire tout ce qu'on veut.",
        "explanationWrong": "La liberté de chacun est limitée par celle des autres : ce n'est pas faire tout ce qu'on veut.",
        "testTip": "La liberté de chacun est limitée par celle des autres : ce n'est pas faire tout ce qu'on veut."
      },
      {
        "type": "axes",
        "natureId": "regle-loi",
        "sentence": "Droit ou devoir ? Classe chaque élément.",
        "prompt": "Pour chaque élément, choisis s'il s'agit d'un droit ou d'un devoir.",
        "axes": [
          {
            "label": "Aller à l'école (droit à l'éducation)",
            "options": [
              "Droit",
              "Devoir"
            ],
            "answer": 0
          },
          {
            "label": "Respecter le règlement intérieur",
            "options": [
              "Droit",
              "Devoir"
            ],
            "answer": 1
          },
          {
            "label": "Être protégé des discriminations",
            "options": [
              "Droit",
              "Devoir"
            ],
            "answer": 0
          },
          {
            "label": "Respecter les biens communs",
            "options": [
              "Droit",
              "Devoir"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Droits et devoirs vont ensemble : mon droit s'arrête où commence celui des autres.",
        "explanationWrong": "Droits et devoirs vont ensemble : mon droit s'arrête où commence celui des autres.",
        "testTip": "Droits et devoirs vont ensemble : mon droit s'arrête où commence celui des autres."
      },
      {
        "type": "qcm",
        "natureId": "societe",
        "prompt": "Réactivation — Si la règle de société n'est pas respectée, chez Durkheim…",
        "options": [
          "Il ne se passe rien",
          "Elle est sanctionnée",
          "Elle disparaît aussitôt"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! La sanction est le signe que la règle est un fait social qui s'impose à l'individu.",
        "explanationWrong": "La sanction est le signe que la règle est un fait social qui s'impose à l'individu.",
        "testTip": "La sanction est le signe que la règle est un fait social qui s'impose à l'individu."
      },
      {
        "type": "ardoise",
        "natureId": "regle-loi",
        "title": "Ardoise — La règle commune",
        "prompt": "Écris de mémoire :\n1) Définis la règle et donne l'exemple du règlement intérieur.\n2) Définis la loi, avec la Constitution de 1958 et la DDHC de 1789 (art. 6).\n3) Définis droit et devoir, avec un exemple de chacun à l'école.\n4) Rédige un paragraphe argumenté : pourquoi une règle commune rend-elle la vie ensemble possible, au lieu de limiter la liberté ? Exemple précis à l'école.",
        "checklist": [
          "1) Règle : prescription dans un cadre donné ; règlement intérieur, règle commune de l'établissement, égale pour tous.",
          "2) Loi : votée par les représentants, générale et obligatoire, Constitution de 1958 ; DDHC art. 6, volonté générale, concourir personnellement ou par représentants.",
          "3) Droit : garantie protégée par la loi ; devoir : respecter la loi, autrui, les biens communs ; exemples à l'école.",
          "4) Paragraphe : liberté limitée par celle des autres, égalité devant la règle, exemple précis (règlement intérieur, débat en classe…)."
        ],
        "tip": "Pour chaque définition : le mot, le sens, un exemple. Ne récite pas, réponds à la question."
      }
    ]
  },
  {
    "id": 3,
    "title": "Représenter les autres",
    "subtitle": "Intérêt général, démocratie représentative et directe",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Représenter et servir l'intérêt général",
        "body": "Démocratie représentative : des représentants élus décident au nom des citoyens. Démocratie directe : le peuple décide directement (référendum). But : servir l'intérêt général, ce qui est bon pour l'ensemble de la collectivité, au-delà des intérêts particuliers.\nResponsabilité politique : le représentant rend compte devant ceux qui l'ont élu ; il peut ne pas être réélu.\nÀ l'école : les délégués de classe (Code de l'éducation, R.421-42 et suivants).\nKahn : culture civique (valeurs, savoirs, pratiques). Galichet : modèles mimétique, analogique, réaliste (faire vivre la pratique). Manin : l'élection n'a pas toujours été le procédé démocratique par excellence.\nConstitution de 1958, art. 3 : la souveraineté appartient au peuple, exercée par ses représentants et par référendum. DDHC 1789, art. 6.",
        "tip": "Exemple école prêt à l'emploi : les délégués de classe représentent tous leurs camarades, pas leurs seuls amis."
      },
      {
        "type": "qcm",
        "natureId": "representer",
        "prompt": "Dans une démocratie directe…",
        "options": [
          "Des représentants élus décident au nom des citoyens",
          "Le peuple décide directement, par exemple lors d'un référendum",
          "Un seul dirigeant décide pour tous"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Démocratie directe = le peuple décide directement ; représentative = des élus décident en son nom.",
        "explanationWrong": "Démocratie directe = le peuple décide directement ; représentative = des élus décident en son nom.",
        "testTip": "Démocratie directe = le peuple décide directement ; représentative = des élus décident en son nom."
      },
      {
        "type": "qcm",
        "natureId": "representer",
        "prompt": "Servir l'intérêt général, c'est…",
        "options": [
          "Défendre son intérêt personnel quand on est élu",
          "Agir pour ce qui est bon pour l'ensemble de la collectivité, au-delà des intérêts particuliers",
          "Additionner les intérêts privés de chacun"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! L'intérêt général dépasse les intérêts particuliers : il peut demander un effort à certains pour le bien de tous.",
        "explanationWrong": "L'intérêt général dépasse les intérêts particuliers : il peut demander un effort à certains pour le bien de tous.",
        "testTip": "L'intérêt général dépasse les intérêts particuliers : il peut demander un effort à certains pour le bien de tous."
      },
      {
        "type": "clickword",
        "natureId": "representer",
        "prompt": "Clique sur l'exemple de représentation à l'école.",
        "tokens": [
          "Le règlement intérieur",
          "Les délégués de classe élus par leurs camarades",
          "La charte de la laïcité affichée",
          "La sonnerie de début de cours"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Les délégués de classe, élus, représentent leurs camarades : Code de l'éducation, art. R.421-42 et suivants.",
        "explanationWrong": "Les délégués de classe, élus, représentent leurs camarades : Code de l'éducation, art. R.421-42 et suivants.",
        "testTip": "Les délégués de classe, élus, représentent leurs camarades : Code de l'éducation, art. R.421-42 et suivants."
      },
      {
        "type": "duel",
        "natureId": "representer",
        "word": "Élection",
        "sentenceA": "Phrase A : « L'élection a toujours été, partout et de tout temps, le seul procédé démocratique. »",
        "sentenceB": "Phrase B : « Selon Bernard Manin, l'élection n'a pas toujours été considérée comme le procédé démocratique par excellence. »",
        "prompt": "Quelle phrase est conforme au cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Manin rappelle que le tirage au sort a aussi été regardé comme un procédé démocratique.",
        "explanationWrong": "Manin rappelle que le tirage au sort a aussi été regardé comme un procédé démocratique.",
        "testTip": "Manin rappelle que le tirage au sort a aussi été regardé comme un procédé démocratique."
      },
      {
        "type": "axes",
        "natureId": "representer",
        "sentence": "Qui dit quoi ? Classe chaque apport.",
        "prompt": "Associe chaque idée à son auteur.",
        "axes": [
          {
            "label": "Culture civique : valeurs, savoirs et pratiques",
            "options": [
              "Pierre Kahn",
              "François Galichet",
              "Bernard Manin"
            ],
            "answer": 0
          },
          {
            "label": "Modèles mimétique, analogique et réaliste",
            "options": [
              "Pierre Kahn",
              "François Galichet",
              "Bernard Manin"
            ],
            "answer": 1
          },
          {
            "label": "L'élection n'a pas toujours été le procédé démocratique par excellence",
            "options": [
              "Pierre Kahn",
              "François Galichet",
              "Bernard Manin"
            ],
            "answer": 2
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Kahn = culture civique ; Galichet = trois modèles ; Manin = l'élection relativisée.",
        "explanationWrong": "Kahn = culture civique ; Galichet = trois modèles ; Manin = l'élection relativisée.",
        "testTip": "Kahn = culture civique ; Galichet = trois modèles ; Manin = l'élection relativisée."
      },
      {
        "type": "qcm",
        "natureId": "regle-loi",
        "prompt": "Réactivation — La loi est l'expression de la volonté générale : c'est…",
        "options": [
          "La DDHC de 1789, article 6",
          "La loi de 1905, article 2",
          "Le Code civil, article 9"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! DDHC 1789, art. 6 : les citoyens concourent à la formation de la loi personnellement ou par leurs représentants.",
        "explanationWrong": "DDHC 1789, art. 6 : les citoyens concourent à la formation de la loi personnellement ou par leurs représentants.",
        "testTip": "DDHC 1789, art. 6 : les citoyens concourent à la formation de la loi personnellement ou par leurs représentants."
      },
      {
        "type": "ardoise",
        "natureId": "representer",
        "title": "Ardoise — Représenter les autres",
        "prompt": "Écris de mémoire :\n1) Définis démocratie représentative et démocratie directe, avec un exemple de chacune.\n2) Définis l'intérêt général et la responsabilité politique.\n3) Cite Kahn, Galichet et Manin avec l'idée de chacun, en une phrase par auteur.\n4) Rédige un paragraphe argumenté : en quoi les délégués de classe font-ils apprendre la démocratie ? Exemple précis au collège, en t'appuyant sur Galichet ou Kahn.",
        "checklist": [
          "1) Représentative : élus qui décident au nom des citoyens ; directe : le peuple décide directement (référendum).",
          "2) Intérêt général : bien de l'ensemble de la collectivité ; responsabilité politique : rendre compte, pouvoir ne pas être réélu.",
          "3) Kahn culture civique ; Galichet modèles mimétique/analogique/réaliste ; Manin élection relativisée.",
          "4) Paragraphe : délégués élus, représentent toute la classe, modèle réaliste de Galichet / culture civique de Kahn, exemple précis."
        ],
        "tip": "Nom + idée + exemple : c'est ce qui distingue une réponse rédigée d'une récitation."
      }
    ]
  },
  {
    "id": 4,
    "title": "Valeurs de la République et citoyenneté",
    "subtitle": "Liberté, égalité, fraternité, symboles, vote à 18 ans",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Liberté, égalité, fraternité — et le citoyen",
        "body": "République : le pouvoir appartient au peuple, exercé au nom de l'intérêt général, selon des lois égales pour tous (Constitution de 1958). Devise : « Liberté, Égalité, Fraternité ».\nLiberté limitée par celle des autres ; égalité des droits devant la loi, sans discrimination (≠ uniformité) ; fraternité = entraide entre citoyens.\nSymboles : drapeau bleu-blanc-rouge, La Marseillaise, Marianne, devise, 14 juillet.\nCitoyen : droits civils et politiques et devoirs. Citoyenneté : vote à 18 ans, participation au débat, engagement associatif et bénévolat — pas seulement le vote.",
        "tip": "Cinq symboles à citer sans en oublier : drapeau, Marseillaise, Marianne, devise, 14 juillet."
      },
      {
        "type": "qcm",
        "natureId": "citoyennete",
        "prompt": "À quel âge acquiert-on le droit de vote en France ?",
        "options": [
          "À 15 ans",
          "À 18 ans",
          "À 21 ans"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Le droit de vote s'acquiert à 18 ans ; 15 ans, c'est la majorité numérique.",
        "explanationWrong": "Le droit de vote s'acquiert à 18 ans ; 15 ans, c'est la majorité numérique.",
        "testTip": "Le droit de vote s'acquiert à 18 ans ; 15 ans, c'est la majorité numérique."
      },
      {
        "type": "qcm",
        "natureId": "citoyennete",
        "prompt": "L'égalité en République signifie…",
        "options": [
          "Que tous les citoyens sont identiques",
          "Que tous ont les mêmes droits et sont égaux devant la loi, sans discrimination",
          "Que la loi s'applique différemment selon les personnes"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Égalité des droits ≠ uniformité : les citoyens restent différents, leurs droits sont les mêmes.",
        "explanationWrong": "Égalité des droits ≠ uniformité : les citoyens restent différents, leurs droits sont les mêmes.",
        "testTip": "Égalité des droits ≠ uniformité : les citoyens restent différents, leurs droits sont les mêmes."
      },
      {
        "type": "clickword",
        "natureId": "citoyennete",
        "prompt": "Clique sur ce qui n'est pas un symbole de la République.",
        "tokens": [
          "Le drapeau bleu-blanc-rouge",
          "La Marseillaise",
          "Marianne",
          "Le règlement intérieur d'un collège"
        ],
        "correctIndex": 3,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Symboles : drapeau, Marseillaise, Marianne, devise « Liberté, Égalité, Fraternité », 14 juillet.",
        "explanationWrong": "Symboles : drapeau, Marseillaise, Marianne, devise « Liberté, Égalité, Fraternité », 14 juillet.",
        "testTip": "Symboles : drapeau, Marseillaise, Marianne, devise « Liberté, Égalité, Fraternité », 14 juillet."
      },
      {
        "type": "duel",
        "natureId": "citoyennete",
        "word": "Citoyenneté",
        "sentenceA": "Phrase A : « Être citoyen, c'est seulement voter une fois adulte. »",
        "sentenceB": "Phrase B : « La citoyenneté comprend le vote à 18 ans, la participation au débat et l'engagement associatif. »",
        "prompt": "Quelle phrase est conforme au cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! La citoyenneté ne se réduit pas au vote : participation, respect des lois, bénévolat en font partie.",
        "explanationWrong": "La citoyenneté ne se réduit pas au vote : participation, respect des lois, bénévolat en font partie.",
        "testTip": "La citoyenneté ne se réduit pas au vote : participation, respect des lois, bénévolat en font partie."
      },
      {
        "type": "axes",
        "natureId": "citoyennete",
        "sentence": "Quelle valeur ? Classe chaque situation.",
        "prompt": "Associe chaque situation à la valeur de la devise qu'elle illustre.",
        "axes": [
          {
            "label": "Exprimer son opinion en classe dans le respect des autres",
            "options": [
              "Liberté",
              "Égalité",
              "Fraternité"
            ],
            "answer": 0
          },
          {
            "label": "La même loi et les mêmes droits pour tous, sans discrimination",
            "options": [
              "Liberté",
              "Égalité",
              "Fraternité"
            ],
            "answer": 1
          },
          {
            "label": "Aider un camarade en difficulté, par entraide",
            "options": [
              "Liberté",
              "Égalité",
              "Fraternité"
            ],
            "answer": 2
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Liberté limitée par celle des autres, égalité des droits, fraternité comme entraide.",
        "explanationWrong": "Liberté limitée par celle des autres, égalité des droits, fraternité comme entraide.",
        "testTip": "Liberté limitée par celle des autres, égalité des droits, fraternité comme entraide."
      },
      {
        "type": "qcm",
        "natureId": "representer",
        "prompt": "Réactivation — La souveraineté nationale appartient au peuple, qui l'exerce par ses représentants et par référendum : c'est…",
        "options": [
          "La Constitution de 1958, article 3",
          "La loi de 1905, article 2",
          "La Convention des droits de l'enfant, article 16"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Constitution du 4 octobre 1958, art. 3 : souveraineté du peuple, représentants et référendum.",
        "explanationWrong": "Constitution du 4 octobre 1958, art. 3 : souveraineté du peuple, représentants et référendum.",
        "testTip": "Constitution du 4 octobre 1958, art. 3 : souveraineté du peuple, représentants et référendum."
      },
      {
        "type": "ardoise",
        "natureId": "citoyennete",
        "title": "Ardoise — Valeurs et citoyenneté",
        "prompt": "Écris de mémoire :\n1) Définis la République et cite sa devise.\n2) Définis liberté, égalité et fraternité, en une phrase chacune.\n3) Cite les cinq symboles de la République vus en cours.\n4) Rédige un paragraphe argumenté : la citoyenneté se réduit-elle au vote ? Exemple précis à l'école ou dans une association.",
        "checklist": [
          "1) République : pouvoir au peuple, intérêt général, lois égales pour tous ; devise « Liberté, Égalité, Fraternité ».",
          "2) Liberté limitée par celle des autres ; égalité des droits devant la loi ; fraternité = entraide.",
          "3) Drapeau bleu-blanc-rouge, La Marseillaise, Marianne, devise, 14 juillet.",
          "4) Paragraphe : vote à 18 ans, mais aussi débat, délégués, bénévolat ; exemple précis."
        ],
        "tip": "Argumenter, c'est prendre position et la justifier par le cours et un exemple."
      }
    ]
  },
  {
    "id": 5,
    "title": "La laïcité à l'école",
    "subtitle": "Liberté de conscience, loi de 1905, charte de 2013",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "La laïcité : liberté de conscience et égalité",
        "body": "Définition des notes : « liberté de conscience et égalité des citoyens quelque soit leurs convictions. L'école est protégée du prosélytisme. »\nBaubérot : la laïcité résulte d'un compromis pacificateur ; elle ne se confond ni avec l'athéisme ni avec l'agnostisme.\nLoi du 9 décembre 1905, séparation des Églises et de l'État, art. 2 : « La République ne salarie ni ne subventionne aucun culte ». Neutralité de l'État et de l'école publique.\nProsélytisme : volonté de convertir les autres à ses convictions, de faire pression pour les imposer.\nCharte de la laïcité à l'école : 2013, affichée et expliquée dans les établissements.",
        "tip": "C'est la question type du sujet blanc : définir la laïcité + un exemple à l'école."
      },
      {
        "type": "qcm",
        "natureId": "laicite",
        "prompt": "La laïcité, selon la définition des notes, c'est…",
        "options": [
          "L'interdiction de toute religion",
          "La liberté de conscience et l'égalité des citoyens quelles que soient leurs convictions",
          "L'obligation d'être athée à l'école"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Liberté de conscience + égalité des citoyens ; l'école est protégée du prosélytisme.",
        "explanationWrong": "Liberté de conscience + égalité des citoyens ; l'école est protégée du prosélytisme.",
        "testTip": "Liberté de conscience + égalité des citoyens ; l'école est protégée du prosélytisme."
      },
      {
        "type": "qcm",
        "natureId": "laicite",
        "prompt": "Que dispose l'article 2 de la loi de 1905 ?",
        "options": [
          "« La République ne salarie ni ne subventionne aucun culte »",
          "« Chacun a le droit au respect de sa vie privée »",
          "« La loi est l'expression de la volonté générale »"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Loi de séparation des Églises et de l'État (1905), art. 2 : neutralité financière et politique de la République.",
        "explanationWrong": "Loi de séparation des Églises et de l'État (1905), art. 2 : neutralité financière et politique de la République.",
        "testTip": "Loi de séparation des Églises et de l'État (1905), art. 2 : neutralité financière et politique de la République."
      },
      {
        "type": "clickword",
        "natureId": "laicite",
        "prompt": "Clique sur la date de la charte de la laïcité à l'école.",
        "tokens": [
          "1789",
          "1905",
          "2013",
          "2023"
        ],
        "correctIndex": 2,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Charte de la laïcité à l'école : 2013, affichée et expliquée aux élèves, parents et personnels.",
        "explanationWrong": "Charte de la laïcité à l'école : 2013, affichée et expliquée aux élèves, parents et personnels.",
        "testTip": "Charte de la laïcité à l'école : 2013, affichée et expliquée aux élèves, parents et personnels."
      },
      {
        "type": "duel",
        "natureId": "laicite",
        "word": "Laïcité et athéisme",
        "sentenceA": "Phrase A : « Être laïque, c'est être athée et refuser toute religion. »",
        "sentenceB": "Phrase B : « Selon Baubérot, la laïcité est un compromis pacificateur qui ne se confond ni avec l'athéisme ni avec l'agnostisme. »",
        "prompt": "Quelle phrase est conforme au cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Un croyant peut être laïque : l'État neutre garantit la liberté de conscience de chacun.",
        "explanationWrong": "Un croyant peut être laïque : l'État neutre garantit la liberté de conscience de chacun.",
        "testTip": "Un croyant peut être laïque : l'État neutre garantit la liberté de conscience de chacun."
      },
      {
        "type": "axes",
        "natureId": "laicite",
        "sentence": "Laïque ou prosélyte ? Classe chaque situation à l'école.",
        "prompt": "Pour chaque situation, choisis la bonne catégorie.",
        "axes": [
          {
            "label": "Des élèves de convictions différentes apprennent ensemble, sans pression religieuse",
            "options": [
              "Conforme à la laïcité",
              "Prosélytisme"
            ],
            "answer": 0
          },
          {
            "label": "Un élève fait pression sur ses camarades pour les convertir à sa religion",
            "options": [
              "Conforme à la laïcité",
              "Prosélytisme"
            ],
            "answer": 1
          },
          {
            "label": "L'enseignant traite tous les élèves de la même façon, sans manifester ses convictions",
            "options": [
              "Conforme à la laïcité",
              "Prosélytisme"
            ],
            "answer": 0
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! L'école publique neutre protège les élèves du prosélytisme et garantit l'égalité.",
        "explanationWrong": "L'école publique neutre protège les élèves du prosélytisme et garantit l'égalité.",
        "testTip": "L'école publique neutre protège les élèves du prosélytisme et garantit l'égalité."
      },
      {
        "type": "qcm",
        "natureId": "citoyennete",
        "prompt": "Réactivation — Quelle valeur de la devise la laïcité sert-elle directement ?",
        "options": [
          "L'égalité des citoyens quelles que soient leurs convictions",
          "La fraternité comme entraide entre élèves",
          "La liberté de faire tout ce qu'on veut"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! La laïcité garantit l'égalité des citoyens et leur liberté de conscience.",
        "explanationWrong": "La laïcité garantit l'égalité des citoyens et leur liberté de conscience.",
        "testTip": "La laïcité garantit l'égalité des citoyens et leur liberté de conscience."
      },
      {
        "type": "ardoise",
        "natureId": "laicite",
        "title": "Ardoise — La laïcité à l'école",
        "prompt": "Écris de mémoire :\n1) Écris la définition de la laïcité, telle qu'elle est dans tes notes.\n2) Explique l'apport de Baubérot : compromis pacificateur, ni athéisme ni agnosticisme.\n3) Cite la loi de 1905, son objet et son article 2 ; puis la charte de la laïcité à l'école et sa date.\n4) Rédige un paragraphe argumenté, comme à l'épreuve : définis la laïcité et montre, par un exemple précis à l'école, comment elle rend le vivre-ensemble possible.",
        "checklist": [
          "1) Laïcité : liberté de conscience et égalité des citoyens quelles que soient leurs convictions ; école protégée du prosélytisme.",
          "2) Baubérot : compromis pacificateur ; laïcité ≠ athéisme, ≠ agnosticisme.",
          "3) Loi du 9 décembre 1905, séparation des Églises et de l'État, art. 2 cité ; charte de la laïcité à l'école, 2013.",
          "4) Paragraphe : définition, neutralité de l'école publique, exemple précis (élèves de convictions différentes, même enseignement, aucune pression)."
        ],
        "tip": "Question type du sujet blanc : définition exacte d'abord, exemple à l'école ensuite."
      }
    ]
  },
  {
    "id": 6,
    "title": "Vie privée et numérique",
    "subtitle": "Droit à l'image, données personnelles, majorité numérique",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Avoir des droits et respecter ceux des autres",
        "body": "Vie privée : part de la vie qui ne regarde que la personne (intimité, image, informations personnelles). Aujourd'hui aussi numérique : données personnelles, droit à l'image, majorité numérique.\nCIDE 1989 : art. 16, protection contre toute intrusion arbitraire dans la vie privée ; art. 13, liberté d'expression et d'information ; art. 17, accès à l'information.\nCode civil, art. 9 : « chacun a le droit au respect de sa vie privée ».\nCNIL (loi Informatique et libertés) : contrôle l'usage des données. Le RGPD impose le consentement éclairé pour la collecte des données personnelles.\nMajorité numérique : 15 ans, loi du 7 juillet 2023 (inscription sans autorisation parentale ; avant, accord des parents).\nNe pas diaboliser le numérique : rôle de socialisation chez les adolescents ; apprendre la responsabilité numérique.",
        "tip": "Trois articles à ne pas mélanger : CIDE art. 16, Code civil art. 9, loi de 1905 art. 2."
      },
      {
        "type": "qcm",
        "natureId": "vie-privee",
        "prompt": "Quel article protège l'enfant de toute intrusion arbitraire dans sa vie privée ?",
        "options": [
          "CIDE 1989, article 16",
          "DDHC 1789, article 6",
          "Constitution de 1958, article 3"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Convention internationale des droits de l'enfant (1989), art. 16 : vie privée de l'enfant.",
        "explanationWrong": "Convention internationale des droits de l'enfant (1989), art. 16 : vie privée de l'enfant.",
        "testTip": "Convention internationale des droits de l'enfant (1989), art. 16 : vie privée de l'enfant."
      },
      {
        "type": "qcm",
        "natureId": "vie-privee",
        "prompt": "La majorité numérique, fixée par la loi du 7 juillet 2023, est à…",
        "options": [
          "13 ans",
          "15 ans",
          "18 ans"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! À 15 ans, inscription sur un réseau social sans autorisation parentale ; avant, accord des parents requis.",
        "explanationWrong": "À 15 ans, inscription sur un réseau social sans autorisation parentale ; avant, accord des parents requis.",
        "testTip": "À 15 ans, inscription sur un réseau social sans autorisation parentale ; avant, accord des parents requis."
      },
      {
        "type": "clickword",
        "natureId": "vie-privee",
        "prompt": "Clique sur la phrase exacte de l'article 9 du Code civil.",
        "tokens": [
          "« La République ne salarie ni ne subventionne aucun culte »",
          "« Chacun a le droit au respect de sa vie privée »",
          "« La loi est l'expression de la volonté générale »"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Code civil, art. 9 : « chacun a le droit au respect de sa vie privée ».",
        "explanationWrong": "Code civil, art. 9 : « chacun a le droit au respect de sa vie privée ».",
        "testTip": "Code civil, art. 9 : « chacun a le droit au respect de sa vie privée »."
      },
      {
        "type": "duel",
        "natureId": "vie-privee",
        "word": "Responsabilité numérique",
        "sentenceA": "Phrase A : « Je publie la photo d'un camarade sans lui demander : c'est mon droit à l'image. »",
        "sentenceB": "Phrase B : « Je demande l'accord de mon camarade avant de publier sa photo : je respecte son droit à l'image. »",
        "prompt": "Quelle phrase respecte les droits de la personne ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Le droit à l'image protège chaque personne : diffuser son image exige son autorisation.",
        "explanationWrong": "Le droit à l'image protège chaque personne : diffuser son image exige son autorisation.",
        "testTip": "Le droit à l'image protège chaque personne : diffuser son image exige son autorisation."
      },
      {
        "type": "axes",
        "natureId": "vie-privee",
        "sentence": "Qui fait quoi ? Classe chaque dispositif.",
        "prompt": "Associe chaque rôle au bon dispositif.",
        "axes": [
          {
            "label": "Contrôler l'usage des données personnelles (loi Informatique et libertés)",
            "options": [
              "CNIL",
              "Le RGPD",
              "Majorité numérique"
            ],
            "answer": 0
          },
          {
            "label": "Imposer le consentement éclairé pour la collecte des données",
            "options": [
              "CNIL",
              "Le RGPD",
              "Majorité numérique"
            ],
            "answer": 1
          },
          {
            "label": "Permettre l'inscription seul sur un réseau social à 15 ans (loi du 7 juillet 2023)",
            "options": [
              "CNIL",
              "Le RGPD",
              "Majorité numérique"
            ],
            "answer": 2
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! CNIL = contrôle ; le RGPD = consentement éclairé ; majorité numérique = 15 ans, 2023.",
        "explanationWrong": "CNIL = contrôle ; le RGPD = consentement éclairé ; majorité numérique = 15 ans, 2023.",
        "testTip": "CNIL = contrôle ; le RGPD = consentement éclairé ; majorité numérique = 15 ans, 2023."
      },
      {
        "type": "qcm",
        "natureId": "laicite",
        "prompt": "Réactivation — « La République ne salarie ni ne subventionne aucun culte » : c'est…",
        "options": [
          "La loi de 1905, article 2",
          "Le Code civil, article 9",
          "La CIDE, article 16"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Loi de séparation des Églises et de l'État (1905), art. 2.",
        "explanationWrong": "Loi de séparation des Églises et de l'État (1905), art. 2.",
        "testTip": "Loi de séparation des Églises et de l'État (1905), art. 2."
      },
      {
        "type": "ardoise",
        "natureId": "vie-privee",
        "title": "Ardoise — Vie privée et numérique",
        "prompt": "Écris de mémoire :\n1) Définis la vie privée et cite l'article 9 du Code civil.\n2) Cite les articles 16, 13 et 17 de la CIDE de 1989 avec leur objet.\n3) Explique le rôle de la CNIL et du RGPD, puis la majorité numérique (âge et loi).\n4) Rédige un paragraphe argumenté : pourquoi faut-il apprendre la responsabilité numérique plutôt que diaboliser les réseaux sociaux ? Exemple précis à l'école.",
        "checklist": [
          "1) Vie privée : intimité, image, informations personnelles ; Code civil art. 9 cité exactement.",
          "2) CIDE 1989 : art. 16 vie privée, art. 13 liberté d'expression et d'information, art. 17 accès à l'information.",
          "3) CNIL contrôle les données ; le RGPD impose le consentement éclairé ; majorité numérique 15 ans, loi du 7 juillet 2023.",
          "4) Paragraphe : socialisation des adolescents, risques pour la vie privée, responsabilité numérique, exemple précis (photo d'un camarade, capture d'écran…)."
        ],
        "tip": "Équilibre attendu : ni diaboliser, ni tout publier — la responsabilité numérique."
      }
    ]
  },
  {
    "id": 7,
    "title": "Solidarité et faire société",
    "subtitle": "Entraide, solidarité nationale, bilan argumenté",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "De la règle commune à la solidarité",
        "body": "Solidarité : lien qui unit les membres d'une société et les engage à s'entraider, en particulier envers les plus fragiles ; elle prolonge la fraternité et le lien d'interdépendance.\nSolidarité nationale : organisation collective financée par l'impôt et les cotisations (école publique, hôpital, protection sociale) ; chacun contribue selon ses moyens, reçoit selon ses besoins. Ce n'est pas de la charité : c'est collectif, obligatoire, fondé sur l'égalité.\nÀ l'école : entraide, tutorat, accueil d'un nouvel élève, soutien à une victime de harcèlement (accroche Ipsos 2023), engagement associatif et bénévolat.\nBilan : règle commune + représentation + laïcité + respect de la vie privée + solidarité = passer de la coexistence à une société juste et solidaire.",
        "tip": "La solidarité est la réponse à la problématique : prépare ton bilan avec les étapes précédentes."
      },
      {
        "type": "qcm",
        "natureId": "solidarite",
        "prompt": "La solidarité nationale repose sur…",
        "options": [
          "La bonne volonté de chacun, comme la charité",
          "Une organisation collective financée par l'impôt et les cotisations, fondée sur l'égalité",
          "Les seuls dons des plus riches"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! École publique, hôpital, protection sociale : chacun contribue selon ses moyens et reçoit selon ses besoins.",
        "explanationWrong": "École publique, hôpital, protection sociale : chacun contribue selon ses moyens et reçoit selon ses besoins.",
        "testTip": "École publique, hôpital, protection sociale : chacun contribue selon ses moyens et reçoit selon ses besoins."
      },
      {
        "type": "qcm",
        "natureId": "solidarite",
        "prompt": "La solidarité prolonge quelle valeur de la devise républicaine ?",
        "options": [
          "La liberté",
          "L'égalité devant la loi",
          "La fraternité"
        ],
        "answer": 2,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! La fraternité dit ce que les citoyens se doivent les uns aux autres : entraide et solidarité.",
        "explanationWrong": "La fraternité dit ce que les citoyens se doivent les uns aux autres : entraide et solidarité.",
        "testTip": "La fraternité dit ce que les citoyens se doivent les uns aux autres : entraide et solidarité."
      },
      {
        "type": "clickword",
        "natureId": "solidarite",
        "prompt": "Clique sur la pratique de solidarité à l'école.",
        "tokens": [
          "Rester témoin d'un harcèlement sans réagir",
          "Soutenir un camarade harcelé et alerter un adulte",
          "Exclure un nouvel élève du groupe",
          "Publier la photo d'un camarade sans son accord"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Ne pas rester simple témoin : l'accroche Ipsos 2023 (80 % de témoins) appelle une réaction solidaire.",
        "explanationWrong": "Ne pas rester simple témoin : l'accroche Ipsos 2023 (80 % de témoins) appelle une réaction solidaire.",
        "testTip": "Ne pas rester simple témoin : l'accroche Ipsos 2023 (80 % de témoins) appelle une réaction solidaire."
      },
      {
        "type": "duel",
        "natureId": "solidarite",
        "word": "Solidarité ou charité ?",
        "sentenceA": "Phrase A : « L'école publique gratuite pour tous, financée par l'impôt, est une solidarité nationale fondée sur l'égalité. »",
        "sentenceB": "Phrase B : « L'école publique gratuite pour tous dépend de la générosité ponctuelle de quelques donateurs. »",
        "prompt": "Quelle phrase est conforme au cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! La solidarité nationale est collective et obligatoire ; la charité dépend de la bonne volonté de chacun.",
        "explanationWrong": "La solidarité nationale est collective et obligatoire ; la charité dépend de la bonne volonté de chacun.",
        "testTip": "La solidarité nationale est collective et obligatoire ; la charité dépend de la bonne volonté de chacun."
      },
      {
        "type": "axes",
        "natureId": "justice-respect",
        "sentence": "Bilan — À quelle notion rattacher chaque situation ?",
        "prompt": "Associe chaque situation à la notion du chapitre qu'elle illustre.",
        "axes": [
          {
            "label": "Les délégués transmettent les demandes de toute la classe",
            "options": [
              "Intérêt général",
              "Laïcité",
              "Vie privée",
              "Solidarité"
            ],
            "answer": 0
          },
          {
            "label": "Des élèves de convictions différentes apprennent ensemble sans pression religieuse",
            "options": [
              "Intérêt général",
              "Laïcité",
              "Vie privée",
              "Solidarité"
            ],
            "answer": 1
          },
          {
            "label": "Demander l'accord d'un camarade avant de publier sa photo",
            "options": [
              "Intérêt général",
              "Laïcité",
              "Vie privée",
              "Solidarité"
            ],
            "answer": 2
          },
          {
            "label": "Un élève tuteur aide un camarade en difficulté",
            "options": [
              "Intérêt général",
              "Laïcité",
              "Vie privée",
              "Solidarité"
            ],
            "answer": 3
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Représentation, laïcité, vie privée et solidarité font ensemble société.",
        "explanationWrong": "Représentation, laïcité, vie privée et solidarité font ensemble société.",
        "testTip": "Représentation, laïcité, vie privée et solidarité font ensemble société."
      },
      {
        "type": "qcm",
        "natureId": "societe",
        "prompt": "Réactivation — La problématique du chapitre est…",
        "options": [
          "Comment passer de la coexistence à une société juste et solidaire ?",
          "Comment supprimer toutes les règles communes ?",
          "Comment vivre sans jamais dépendre des autres ?"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! De la coexistence à une société juste et solidaire : c'est le fil rouge du CM7.",
        "explanationWrong": "De la coexistence à une société juste et solidaire : c'est le fil rouge du CM7.",
        "testTip": "De la coexistence à une société juste et solidaire : c'est le fil rouge du CM7."
      },
      {
        "type": "ardoise",
        "natureId": "solidarite",
        "title": "Ardoise — Solidarité et bilan du chapitre",
        "prompt": "Écris de mémoire :\n1) Définis la solidarité et son lien avec la fraternité et le lien d'interdépendance.\n2) Explique la solidarité nationale et en quoi elle diffère de la charité.\n3) Donne deux exemples précis de solidarité à l'école, dont un lié à l'accroche Ipsos 2023.\n4) Rédige le bilan argumenté du chapitre : comment passe-t-on de la coexistence à une société juste et solidaire ? Mobilise règle commune, représentation, laïcité, vie privée et solidarité, avec au moins deux exemples précis à l'école.",
        "checklist": [
          "1) Solidarité : entraide entre membres d'une société ; fraternité ; coopérer tout en restant différent.",
          "2) Solidarité nationale : impôt, cotisations, protection sociale ; collective et obligatoire, ≠ charité.",
          "3) Deux exemples à l'école : tutorat, accueil, soutien à une victime de harcèlement (Ipsos 2023, 80 % de témoins).",
          "4) Bilan structuré : problématique reprise, cinq notions mobilisées, deux exemples précis à l'école, conclusion."
        ],
        "tip": "C'est ton paragraphe de synthèse : il peut servir de conclusion à une réponse d'épreuve."
      }
    ]
  }
];

const MUSIQUE_EXAM_BANK_L2 = [
  {
    "natureId": "societe",
    "sentence": "En 2023, un sondage Ipsos indique que 80 % des collégiens ont été témoins de harcèlement.",
    "target": "80 %",
    "prompt": "Que montre cette accroche du cours ?",
    "options": [
      "80 % des collégiens témoins de harcèlement",
      "80 % des collégiens harcelés eux-mêmes",
      "80 % des collégiens absents du collège",
      "80 % des collégiens délégués de classe"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ipsos 2023 : 80 % des collégiens témoins de harcèlement ou d'intimidation.",
    "expWrong": "Ipsos 2023 : 80 % des collégiens témoins de harcèlement ou d'intimidation.",
    "testTip": "Ipsos 2023 : 80 % des collégiens témoins de harcèlement ou d'intimidation."
  },
  {
    "natureId": "societe",
    "sentence": "Une société est un ensemble d'individus vivant au même endroit et respectant des règles, institutions et valeurs.",
    "target": "règles, institutions et valeurs",
    "prompt": "Quels éléments relient les individus dans la définition des notes ?",
    "options": [
      "Les règles, institutions et valeurs",
      "La seule proximité géographique",
      "L'identité des opinions",
      "L'absence de toute contrainte"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Définition des notes : règles, institutions, valeurs et liens d'interdépendance.",
    "expWrong": "Définition des notes : règles, institutions, valeurs et liens d'interdépendance.",
    "testTip": "Définition des notes : règles, institutions, valeurs et liens d'interdépendance."
  },
  {
    "natureId": "societe",
    "sentence": "Le lien d'interdépendance permet de coopérer et de faire des choix collectifs tout en restant différent.",
    "target": "coopérer",
    "prompt": "Que permet le lien d'interdépendance ?",
    "options": [
      "Coopérer en restant différent",
      "Devenir tous identiques",
      "Éviter tout choix collectif",
      "Vivre sans les autres"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Coopérer et décider ensemble tout en restant différent.",
    "expWrong": "Coopérer et décider ensemble tout en restant différent.",
    "testTip": "Coopérer et décider ensemble tout en restant différent."
  },
  {
    "natureId": "societe",
    "sentence": "Durkheim, en 1895, décrit les faits sociaux comme extérieurs à l'individu et s'imposant à lui.",
    "target": "1895",
    "prompt": "À qui et à quelle date rattacher les faits sociaux ?",
    "options": [
      "Durkheim, 1895",
      "Baubérot, 1905",
      "Manin, 1789",
      "Kahn, 2013"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Émile Durkheim (1895) : faits sociaux extérieurs à l'individu, qui s'imposent à lui.",
    "expWrong": "Émile Durkheim (1895) : faits sociaux extérieurs à l'individu, qui s'imposent à lui.",
    "testTip": "Émile Durkheim (1895) : faits sociaux extérieurs à l'individu, qui s'imposent à lui."
  },
  {
    "natureId": "regle-loi",
    "sentence": "Le règlement intérieur est la règle commune de l'établissement, égale pour tous les élèves.",
    "target": "règlement intérieur",
    "prompt": "Qu'est-ce que le règlement intérieur ?",
    "options": [
      "La règle commune de l'établissement",
      "Une loi votée par le Parlement",
      "La Constitution de la République",
      "Un texte religieux"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Le règlement intérieur vaut dans l'établissement ; la loi vaut partout.",
    "expWrong": "Le règlement intérieur vaut dans l'établissement ; la loi vaut partout.",
    "testTip": "Le règlement intérieur vaut dans l'établissement ; la loi vaut partout."
  },
  {
    "natureId": "regle-loi",
    "sentence": "La loi est votée par les représentants du peuple et encadrée par la Constitution de 1958.",
    "target": "Constitution de 1958",
    "prompt": "Quel texte encadre la loi en France ?",
    "options": [
      "La Constitution de 1958",
      "Le règlement intérieur",
      "La charte de 2013",
      "Le Code civil, article 9"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Constitution du 4 octobre 1958, texte suprême.",
    "expWrong": "Constitution du 4 octobre 1958, texte suprême.",
    "testTip": "Constitution du 4 octobre 1958, texte suprême."
  },
  {
    "natureId": "regle-loi",
    "sentence": "Selon la DDHC de 1789, la loi est l'expression de la volonté générale.",
    "target": "volonté générale",
    "prompt": "La loi est l'expression de quoi, selon la DDHC, art. 6 ?",
    "options": [
      "De la volonté générale",
      "De la volonté du roi",
      "De l'intérêt d'un groupe",
      "De la tradition religieuse"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "DDHC 1789, art. 6 : citoyens concourant à la loi personnellement ou par leurs représentants.",
    "expWrong": "DDHC 1789, art. 6 : citoyens concourant à la loi personnellement ou par leurs représentants.",
    "testTip": "DDHC 1789, art. 6 : citoyens concourant à la loi personnellement ou par leurs représentants."
  },
  {
    "natureId": "representer",
    "sentence": "Dans la démocratie représentative, des représentants élus décident au nom des citoyens.",
    "target": "représentants élus",
    "prompt": "Qui décide dans la démocratie représentative ?",
    "options": [
      "Des représentants élus",
      "Le peuple directement",
      "Un dirigeant non élu",
      "Les juges"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Représentative = élus ; directe = le peuple décide directement.",
    "expWrong": "Représentative = élus ; directe = le peuple décide directement.",
    "testTip": "Représentative = élus ; directe = le peuple décide directement."
  },
  {
    "natureId": "representer",
    "sentence": "Le but de la démocratie est de servir l'intérêt général, au-delà des intérêts particuliers.",
    "target": "intérêt général",
    "prompt": "Quel est le but de la démocratie selon le cours ?",
    "options": [
      "Servir l'intérêt général",
      "Servir l'intérêt des élus",
      "Additionner les intérêts privés",
      "Éviter tout débat"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "L'intérêt général : le bien de l'ensemble de la collectivité.",
    "expWrong": "L'intérêt général : le bien de l'ensemble de la collectivité.",
    "testTip": "L'intérêt général : le bien de l'ensemble de la collectivité."
  },
  {
    "natureId": "representer",
    "sentence": "Les délégués de classe représentent leurs camarades au conseil de classe.",
    "target": "délégués de classe",
    "prompt": "Quel exemple de représentation le cours donne-t-il au collège ?",
    "options": [
      "Les délégués de classe",
      "Le règlement intérieur",
      "La Marseillaise",
      "Le droit à l'image"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Code de l'éducation, art. R.421-42 et suivants : instances représentatives des collégiens.",
    "expWrong": "Code de l'éducation, art. R.421-42 et suivants : instances représentatives des collégiens.",
    "testTip": "Code de l'éducation, art. R.421-42 et suivants : instances représentatives des collégiens."
  },
  {
    "natureId": "representer",
    "sentence": "Pierre Kahn parle d'une culture civique articulant valeurs, savoirs et pratiques.",
    "target": "culture civique",
    "prompt": "Quelle notion rattacher à Pierre Kahn ?",
    "options": [
      "La culture civique",
      "Le compromis pacificateur",
      "Le tirage au sort",
      "La majorité numérique"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Kahn : valeurs, savoirs et pratiques.",
    "expWrong": "Kahn : valeurs, savoirs et pratiques.",
    "testTip": "Kahn : valeurs, savoirs et pratiques."
  },
  {
    "natureId": "representer",
    "sentence": "Bernard Manin rappelle que l'élection n'a pas toujours été le procédé démocratique par excellence.",
    "target": "Manin",
    "prompt": "Qui relativise l'élection comme procédé démocratique ?",
    "options": [
      "Bernard Manin",
      "Jean Baubérot",
      "Pierre Kahn",
      "Émile Durkheim"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Manin : le tirage au sort a aussi été regardé comme démocratique.",
    "expWrong": "Manin : le tirage au sort a aussi été regardé comme démocratique.",
    "testTip": "Manin : le tirage au sort a aussi été regardé comme démocratique."
  },
  {
    "natureId": "citoyennete",
    "sentence": "La devise de la République est Liberté, Égalité, Fraternité.",
    "target": "Liberté, Égalité, Fraternité",
    "prompt": "Quelle est la devise de la République ?",
    "options": [
      "Liberté, Égalité, Fraternité",
      "Paix, Travail, Patrie",
      "Unité, Ordre, Progrès",
      "Foi, Loi, Roi"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Devise inscrite au fronton des écoles et des mairies.",
    "expWrong": "Devise inscrite au fronton des écoles et des mairies.",
    "testTip": "Devise inscrite au fronton des écoles et des mairies."
  },
  {
    "natureId": "citoyennete",
    "sentence": "Le droit de vote s'acquiert à 18 ans en France.",
    "target": "18 ans",
    "prompt": "À quel âge vote-t-on en France ?",
    "options": [
      "À 18 ans",
      "À 15 ans",
      "À 16 ans",
      "À 21 ans"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Vote à 18 ans ; majorité numérique à 15 ans.",
    "expWrong": "Vote à 18 ans ; majorité numérique à 15 ans.",
    "testTip": "Vote à 18 ans ; majorité numérique à 15 ans."
  },
  {
    "natureId": "laicite",
    "sentence": "La laïcité garantit la liberté de conscience et l'égalité des citoyens quelles que soient leurs convictions.",
    "target": "liberté de conscience",
    "prompt": "Que garantit la laïcité selon la définition des notes ?",
    "options": [
      "La liberté de conscience et l'égalité",
      "L'interdiction de croire",
      "L'athéisme obligatoire",
      "La supériorité d'une religion"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Liberté de conscience + égalité ; école protégée du prosélytisme.",
    "expWrong": "Liberté de conscience + égalité ; école protégée du prosélytisme.",
    "testTip": "Liberté de conscience + égalité ; école protégée du prosélytisme."
  },
  {
    "natureId": "laicite",
    "sentence": "La loi de 1905 sépare les Églises et l'État : la République ne salarie ni ne subventionne aucun culte.",
    "target": "1905",
    "prompt": "Quelle loi sépare les Églises et l'État ?",
    "options": [
      "La loi de 1905",
      "La loi du 7 juillet 2023",
      "La DDHC de 1789",
      "La Constitution de 1958"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Loi du 9 décembre 1905, art. 2.",
    "expWrong": "Loi du 9 décembre 1905, art. 2.",
    "testTip": "Loi du 9 décembre 1905, art. 2."
  },
  {
    "natureId": "laicite",
    "sentence": "La charte de la laïcité à l'école, affichée dans les établissements, date de 2013.",
    "target": "2013",
    "prompt": "De quand date la charte de la laïcité à l'école ?",
    "options": [
      "De 2013",
      "De 1905",
      "De 1989",
      "De 2023"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Charte de la laïcité à l'école : 2013.",
    "expWrong": "Charte de la laïcité à l'école : 2013.",
    "testTip": "Charte de la laïcité à l'école : 2013."
  },
  {
    "natureId": "vie-privee",
    "sentence": "L'article 9 du Code civil dit que chacun a le droit au respect de sa vie privée.",
    "target": "article 9 du Code civil",
    "prompt": "Quel texte dit « chacun a le droit au respect de sa vie privée » ?",
    "options": [
      "Le Code civil, article 9",
      "La loi de 1905, article 2",
      "La DDHC, article 6",
      "La CIDE, article 13"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Code civil, art. 9.",
    "expWrong": "Code civil, art. 9.",
    "testTip": "Code civil, art. 9."
  },
  {
    "natureId": "vie-privee",
    "sentence": "La majorité numérique est fixée à 15 ans par la loi du 7 juillet 2023.",
    "target": "15 ans",
    "prompt": "À quel âge la majorité numérique ?",
    "options": [
      "À 15 ans",
      "À 13 ans",
      "À 18 ans",
      "À 16 ans"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Loi du 7 juillet 2023 : inscription sans autorisation parentale dès 15 ans.",
    "expWrong": "Loi du 7 juillet 2023 : inscription sans autorisation parentale dès 15 ans.",
    "testTip": "Loi du 7 juillet 2023 : inscription sans autorisation parentale dès 15 ans."
  },
  {
    "natureId": "solidarite",
    "sentence": "La solidarité nationale finance l'école publique et la protection sociale par l'impôt et les cotisations.",
    "target": "solidarité nationale",
    "prompt": "Comment appelle-t-on cette organisation collective d'entraide ?",
    "options": [
      "La solidarité nationale",
      "La charité",
      "Le prosélytisme",
      "La coexistence"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Collective, obligatoire, fondée sur l'égalité : ce n'est pas de la charité.",
    "expWrong": "Collective, obligatoire, fondée sur l'égalité : ce n'est pas de la charité.",
    "testTip": "Collective, obligatoire, fondée sur l'égalité : ce n'est pas de la charité."
  }
];

const MUSIQUE_EXAM_BANK_L2_S2 = [
  {
    "natureId": "societe",
    "sentence": "La problématique du chapitre demande comment passer de la coexistence à une société juste et solidaire.",
    "target": "coexistence",
    "prompt": "De quoi faut-il passer à une société juste et solidaire ?",
    "options": [
      "De la coexistence",
      "De la dictature",
      "De l'isolement total",
      "Du vote à 18 ans"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Problématique du CM7 : coexistence → société juste et solidaire.",
    "expWrong": "Problématique du CM7 : coexistence → société juste et solidaire.",
    "testTip": "Problématique du CM7 : coexistence → société juste et solidaire."
  },
  {
    "natureId": "societe",
    "sentence": "Si la règle de société n'est pas respectée, elle est sanctionnée, écrit Durkheim.",
    "target": "sanctionnée",
    "prompt": "Que se passe-t-il si la règle n'est pas respectée, chez Durkheim ?",
    "options": [
      "Elle est sanctionnée",
      "Elle disparaît",
      "Rien ne se passe",
      "Elle devient une loi"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "La sanction prouve que le fait social s'impose à l'individu.",
    "expWrong": "La sanction prouve que le fait social s'impose à l'individu.",
    "testTip": "La sanction prouve que le fait social s'impose à l'individu."
  },
  {
    "natureId": "regle-loi",
    "sentence": "Un droit est une garantie protégée par la loi, comme le droit à l'éducation.",
    "target": "droit à l'éducation",
    "prompt": "Qu'est-ce qu'un droit ?",
    "options": [
      "Une garantie protégée par la loi",
      "Une obligation envers autrui",
      "Une sanction proportionnée",
      "Un symbole de la République"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Droit = garantie ; devoir = obligation.",
    "expWrong": "Droit = garantie ; devoir = obligation.",
    "testTip": "Droit = garantie ; devoir = obligation."
  },
  {
    "natureId": "regle-loi",
    "sentence": "Respecter la loi, autrui et les biens communs fait partie des devoirs du citoyen.",
    "target": "biens communs",
    "prompt": "Que doit respecter le citoyen, outre la loi et autrui ?",
    "options": [
      "Les biens communs",
      "Ses seuls intérêts",
      "Aucune règle",
      "Les convictions des autres"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Devoirs : loi, autrui, biens communs.",
    "expWrong": "Devoirs : loi, autrui, biens communs.",
    "testTip": "Devoirs : loi, autrui, biens communs."
  },
  {
    "natureId": "regle-loi",
    "sentence": "La liberté de chacun est limitée par celle des autres.",
    "target": "limitée par celle des autres",
    "prompt": "Par quoi la liberté de chacun est-elle limitée ?",
    "options": [
      "Par celle des autres",
      "Par rien du tout",
      "Par la seule religion",
      "Par le règlement intérieur uniquement"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Être libre, ce n'est pas faire tout ce qu'on veut.",
    "expWrong": "Être libre, ce n'est pas faire tout ce qu'on veut.",
    "testTip": "Être libre, ce n'est pas faire tout ce qu'on veut."
  },
  {
    "natureId": "regle-loi",
    "sentence": "L'égalité devant la loi interdit les discriminations fondées sur l'origine ou la religion.",
    "target": "discriminations",
    "prompt": "Qu'interdit l'égalité devant la loi ?",
    "options": [
      "Les discriminations",
      "Le débat démocratique",
      "L'engagement associatif",
      "La liberté de conscience"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Traiter défavorablement selon l'origine, le sexe, la religion : discrimination sanctionnée.",
    "expWrong": "Traiter défavorablement selon l'origine, le sexe, la religion : discrimination sanctionnée.",
    "testTip": "Traiter défavorablement selon l'origine, le sexe, la religion : discrimination sanctionnée."
  },
  {
    "natureId": "representer",
    "sentence": "Dans la démocratie directe, le peuple décide directement, par exemple par référendum.",
    "target": "référendum",
    "prompt": "Par quel moyen le peuple décide-t-il directement ?",
    "options": [
      "Par référendum",
      "Par ses représentants",
      "Par les juges",
      "Par les délégués de classe"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Démocratie directe = décision du peuple lui-même.",
    "expWrong": "Démocratie directe = décision du peuple lui-même.",
    "testTip": "Démocratie directe = décision du peuple lui-même."
  },
  {
    "natureId": "representer",
    "sentence": "La responsabilité politique oblige le représentant à rendre compte devant ceux qui l'ont élu.",
    "target": "rendre compte",
    "prompt": "Qu'oblige la responsabilité politique ?",
    "options": [
      "À rendre compte aux électeurs",
      "À garder ses décisions secrètes",
      "À servir son intérêt personnel",
      "À ne jamais être réélu"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Sanction politique possible : ne pas être réélu.",
    "expWrong": "Sanction politique possible : ne pas être réélu.",
    "testTip": "Sanction politique possible : ne pas être réélu."
  },
  {
    "natureId": "representer",
    "sentence": "François Galichet distingue les modèles mimétique, analogique et réaliste.",
    "target": "réaliste",
    "prompt": "Quel modèle de Galichet fait vivre la pratique elle-même ?",
    "options": [
      "Le modèle réaliste",
      "Le modèle mimétique",
      "Le modèle analogique",
      "Le modèle représentatif"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Réaliste = faire vivre la pratique, par exemple élire de vrais délégués.",
    "expWrong": "Réaliste = faire vivre la pratique, par exemple élire de vrais délégués.",
    "testTip": "Réaliste = faire vivre la pratique, par exemple élire de vrais délégués."
  },
  {
    "natureId": "representer",
    "sentence": "La Constitution de 1958, article 3, affirme que la souveraineté nationale appartient au peuple.",
    "target": "souveraineté nationale",
    "prompt": "À qui appartient la souveraineté nationale, selon l'art. 3 ?",
    "options": [
      "Au peuple",
      "Au président seul",
      "Au Parlement seul",
      "Aux juges"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Exercée par les représentants et par référendum.",
    "expWrong": "Exercée par les représentants et par référendum.",
    "testTip": "Exercée par les représentants et par référendum."
  },
  {
    "natureId": "citoyennete",
    "sentence": "Marianne, le drapeau bleu-blanc-rouge et La Marseillaise sont des symboles de la République.",
    "target": "Marianne",
    "prompt": "Lequel de ces éléments est un symbole de la République ?",
    "options": [
      "Marianne",
      "Le règlement intérieur",
      "La CNIL",
      "Le RGPD"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Symboles : drapeau, Marseillaise, Marianne, devise, 14 juillet.",
    "expWrong": "Symboles : drapeau, Marseillaise, Marianne, devise, 14 juillet.",
    "testTip": "Symboles : drapeau, Marseillaise, Marianne, devise, 14 juillet."
  },
  {
    "natureId": "citoyennete",
    "sentence": "L'engagement associatif et le bénévolat sont des formes de citoyenneté.",
    "target": "bénévolat",
    "prompt": "Quelle pratique relève de la citoyenneté, outre le vote ?",
    "options": [
      "Le bénévolat associatif",
      "Le prosélytisme",
      "La discrimination",
      "L'indifférence"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Citoyenneté = vote, participation, engagement.",
    "expWrong": "Citoyenneté = vote, participation, engagement.",
    "testTip": "Citoyenneté = vote, participation, engagement."
  },
  {
    "natureId": "laicite",
    "sentence": "Jean Baubérot décrit la laïcité comme un compromis pacificateur.",
    "target": "compromis pacificateur",
    "prompt": "Comment Baubérot décrit-il la laïcité ?",
    "options": [
      "Un compromis pacificateur",
      "Un athéisme d'État",
      "Une religion officielle",
      "Une interdiction de croire"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ni athéisme ni agnosticisme : un compromis qui fait vivre ensemble.",
    "expWrong": "Ni athéisme ni agnosticisme : un compromis qui fait vivre ensemble.",
    "testTip": "Ni athéisme ni agnosticisme : un compromis qui fait vivre ensemble."
  },
  {
    "natureId": "laicite",
    "sentence": "L'école est protégée du prosélytisme, c'est-à-dire de la pression pour convertir les autres.",
    "target": "prosélytisme",
    "prompt": "De quoi l'école est-elle protégée, selon les notes ?",
    "options": [
      "Du prosélytisme",
      "De la liberté de conscience",
      "De l'égalité des élèves",
      "Du débat"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Prosélytisme : convertir les autres à ses convictions par la pression.",
    "expWrong": "Prosélytisme : convertir les autres à ses convictions par la pression.",
    "testTip": "Prosélytisme : convertir les autres à ses convictions par la pression."
  },
  {
    "natureId": "vie-privee",
    "sentence": "La CIDE de 1989, article 16, protège l'enfant de toute intrusion arbitraire dans sa vie privée.",
    "target": "article 16",
    "prompt": "Quel article de la CIDE protège la vie privée de l'enfant ?",
    "options": [
      "L'article 16",
      "L'article 13",
      "L'article 17",
      "L'article 6"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "CIDE 1989 : art. 16 vie privée, art. 13 expression, art. 17 information.",
    "expWrong": "CIDE 1989 : art. 16 vie privée, art. 13 expression, art. 17 information.",
    "testTip": "CIDE 1989 : art. 16 vie privée, art. 13 expression, art. 17 information."
  },
  {
    "natureId": "vie-privee",
    "sentence": "Le RGPD impose le consentement éclairé pour la collecte des données personnelles.",
    "target": "consentement éclairé",
    "prompt": "Qu'impose le RGPD pour collecter des données personnelles ?",
    "options": [
      "Le consentement éclairé",
      "L'accord du maire",
      "Aucune condition",
      "La publication des données"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Le RGPD : informer et obtenir l'accord ; la CNIL contrôle.",
    "expWrong": "Le RGPD : informer et obtenir l'accord ; la CNIL contrôle.",
    "testTip": "Le RGPD : informer et obtenir l'accord ; la CNIL contrôle."
  },
  {
    "natureId": "vie-privee",
    "sentence": "La CNIL, créée par la loi Informatique et libertés, contrôle l'usage des données personnelles.",
    "target": "CNIL",
    "prompt": "Quelle commission contrôle l'usage des données personnelles ?",
    "options": [
      "La CNIL",
      "Le Parlement",
      "Le conseil de classe",
      "La mairie"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "CNIL : loi Informatique et libertés.",
    "expWrong": "CNIL : loi Informatique et libertés.",
    "testTip": "CNIL : loi Informatique et libertés."
  },
  {
    "natureId": "justice-respect",
    "sentence": "Toute personne accusée a droit à un procès équitable devant un tribunal impartial.",
    "target": "procès équitable",
    "prompt": "À quoi toute personne accusée a-t-elle droit ?",
    "options": [
      "À un procès équitable",
      "À être condamnée sans défense",
      "À choisir sa sanction",
      "À ignorer la loi"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Tribunal impartial, droits de la défense, présomption d'innocence.",
    "expWrong": "Tribunal impartial, droits de la défense, présomption d'innocence.",
    "testTip": "Tribunal impartial, droits de la défense, présomption d'innocence."
  },
  {
    "natureId": "justice-respect",
    "sentence": "La sanction s'accompagne d'une réparation du tort causé à la victime.",
    "target": "réparation",
    "prompt": "De quoi la sanction s'accompagne-t-elle ?",
    "options": [
      "D'une réparation du tort",
      "D'une discrimination",
      "D'un prosélytisme",
      "D'une exclusion définitive"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Sanction proportionnée + réparation + réintégration.",
    "expWrong": "Sanction proportionnée + réparation + réintégration.",
    "testTip": "Sanction proportionnée + réparation + réintégration."
  },
  {
    "natureId": "solidarite",
    "sentence": "Soutenir un camarade harcelé plutôt que rester témoin, c'est pratiquer la solidarité à l'école.",
    "target": "solidarité",
    "prompt": "Quelle valeur illustre le soutien à un camarade harcelé ?",
    "options": [
      "La solidarité",
      "La coexistence",
      "La neutralité de l'État",
      "La responsabilité politique"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Lien avec l'accroche Ipsos 2023 : ne pas rester simple témoin.",
    "expWrong": "Lien avec l'accroche Ipsos 2023 : ne pas rester simple témoin.",
    "testTip": "Lien avec l'accroche Ipsos 2023 : ne pas rester simple témoin."
  }
];

const METHODOLOGIE = [
  {
    "title": "Le format de l'épreuve",
    "body": "L'épreuve écrite comporte trois exercices, sur les contenus notionnels des trois parcours. L'exercice 1 porte sur l'EMC et vaut 5 points : ce sont des questions de connaissances. L'exercice 2 porte sur l'histoire et vaut 5 points : questions de connaissances également. L'exercice 3 porte sur la géographie et vaut 10 points : une première partie de connaissances, puis une question sur documents.\n\nDans les trois exercices, on te demande de définir, de dater, de situer et d'expliquer. Ce ne sont pas des QCM : les réponses sont rédigées, structurées, et appuyées sur des exemples précis, avec des dates, des lieux et des noms. Le vocabulaire disciplinaire doit être exact : les définitions apprises dans le cours sont le socle de chaque réponse."
  },
  {
    "title": "Répondre à une question de connaissances",
    "body": "Commence par la définition exacte de la notion, telle qu'elle figure dans ton cours. Enchaîne ensuite sur l'explication : à quoi sert cette notion, comment elle fonctionne, dans quel cadre elle s'inscrit. Termine par un ou deux exemples précis, datés et situés, qui montrent que tu sais mobiliser la notion et pas seulement la réciter.\n\nRéponds à la question posée, sans réciter tout le chapitre. Si la question demande de présenter Athènes au Ve siècle, une réponse organisée en deux ou trois idées, démocratie, citoyens, limites, vaut mieux qu'un catalogue. Une phrase d'introduction qui annonce ton propos, des idées séparées, et une phrase de conclusion courte donnent une réponse claire et complète."
  },
  {
    "title": "Analyser un document en géographie",
    "body": "Présente d'abord le document : sa nature (carte, photographie, texte, graphique, tableau), son auteur ou sa source si elle est indiquée, sa date, et le lieu ou le sujet représenté. Prélève ensuite les informations utiles : ce que le document montre concrètement, en citant des éléments précis, des chiffres, des lieux nommés.\n\nExplique ensuite avec tes connaissances du cours : relie ce que tu as prélevé aux notions, par exemple littoralisation, conflit d'usage, métropolisation ou fragmentation. Termine par une conclusion qui répond à la question et, si c'est pertinent, signale une limite du document : un point de vue, une date ancienne, un espace seulement partiellement représenté."
  },
  {
    "title": "Gérer son temps et relire",
    "body": "Répartis ton temps selon les points : l'exercice de géographie vaut la moitié de la note, il mérite environ la moitié du temps. Garde quelques minutes à la fin pour relire : vérifie les dates, l'orthographe des noms propres et des notions, et que chaque question a bien reçu une réponse.\n\nLes critères de correction sont l'exactitude des connaissances, la présence des notions attendues, la précision des exemples, la clarté et l'organisation de la réponse, et pour les documents, la qualité de l'analyse : nature, auteur, date, idée principale et limites. Une réponse courte mais exacte, définie et exemplifiée rapporte plus qu'une longue récitation approximative."
  }
];

const SUJETS_BLANCS = [
  {
    "id": "sujet1",
    "title": "Sujet blanc n°1",
    "subtitle": "Au format du sujet blanc du cours : EMC 5 pts, histoire 5 pts, géographie 10 pts.",
    "exercices": [
      {
        "title": "Exercice 1 — EMC : questions de connaissances",
        "points": "5 points",
        "questions": [
          {
            "q": "Définissez la laïcité et donnez un exemple de son application à l'école.",
            "points": "2,5 points",
            "correction": "La laïcité est la liberté de conscience et l'égalité des citoyens quelles que soient leurs convictions. L'État est neutre : il ne reconnaît, ne salarie ni ne subventionne aucun culte, selon la loi de séparation des Églises et de l'État de 1905, et chacun est libre de croire ou de ne pas croire. Jean Baubérot la présente comme un compromis pacificateur, à ne pas confondre avec l'athéisme ou l'agnosticisme.\n\nÀ l'école publique, la laïcité protège les élèves du prosélytisme : la charte de la laïcité à l'école, de 2013, rappelle que l'école est un lieu neutre où les convictions de chacun sont respectées et où aucun élève ne peut imposer ses croyances aux autres. Par exemple, les enseignements sont dispensés sans référence à une religion, et les élèves apprennent à vivre ensemble malgré leurs différences de convictions."
          },
          {
            "q": "Présentez les droits et les devoirs du citoyen dans la République française.",
            "points": "2,5 points",
            "correction": "Le citoyen dispose de droits garantis par la République : la liberté, l'égalité devant la loi et la fraternité forment sa devise. La Déclaration des droits de l'homme et du citoyen de 1789 proclame ces droits, et son article 6 précise que la loi est l'expression de la volonté générale, à laquelle les citoyens concourent personnellement ou par leurs représentants. Le citoyen peut voter à partir de 18 ans, participer à la vie démocratique et s'engager, par exemple dans une association.\n\nEn contrepartie, il a des devoirs : respecter la loi, respecter autrui et les biens communs, et contribuer à l'intérêt général. Droits et devoirs sont liés : la liberté de chacun s'arrête là où commence celle des autres, et c'est le respect de règles communes qui permet de vivre ensemble dans une société juste."
          }
        ]
      },
      {
        "title": "Exercice 2 — Histoire : questions de connaissances",
        "points": "5 points",
        "questions": [
          {
            "q": "Datez et expliquez la révolution néolithique.",
            "points": "2,5 points",
            "correction": "La révolution néolithique commence vers 10 000 av. J.-C., notamment dans le Croissant fertile, en Mésopotamie, puis se diffuse de façon inégale, en Chine, en Amérique et en Europe vers 5500 av. J.-C. Les humains domestiquent les plantes, blé et orge, et les animaux, mouton, chèvre, bœuf et porc : c'est la naissance de l'agriculture et de l'élevage.\n\nCe changement entraîne la sédentarisation : n'ayant plus besoin de se déplacer pour se nourrir, les humains fondent des villages, fabriquent de la poterie, polissent la pierre, et des inégalités sociales apparaissent. Le préhistorien Vere Gordon Childe a parlé de « révolution » en 1936, mais les historiens débattent le terme car le processus a duré plusieurs milliers d'années, contrairement à la révolution industrielle, accomplie en un siècle."
          },
          {
            "q": "Présentez Athènes au Ve siècle av. J.-C. : démocratie, citoyens et limites.",
            "points": "2,5 points",
            "correction": "Au Ve siècle av. J.-C., Athènes est une cité-État démocratique. Clisthène lui a donné son organisation politique, et Périclès, stratège à partir de 443 av. J.-C., en est la figure marquante : une indemnité journalière permet aux citoyens de participer aux fonctions publiques. Les citoyens se réunissent à l'ecclésia pour décider des affaires de la cité : le pouvoir appartient au peuple, démos et cratos.\n\nMais cette démocratie a des limites fortes : la citoyenneté est réservée aux hommes nés d'un père et d'une mère athéniens, âgés de plus de 20 ans et ayant accompli leur service militaire. Les femmes, les esclaves et les métèques, étrangers résidant à Athènes, sont exclus du vote. La démocratie athénienne est donc un modèle fondateur, mais réservé à une minorité des habitants de la cité."
          }
        ]
      },
      {
        "title": "Exercice 3 — Géographie : connaissances et documents",
        "points": "10 points",
        "questions": [
          {
            "q": "Définissez « habiter » et « littoral ».",
            "points": "3 points",
            "correction": "Habiter, c'est observer la façon dont les individus pratiquent, organisent et aménagent leurs espaces de vie. Les cinq piliers d'habiter sont se loger, se nourrir, travailler, se déplacer et se divertir. Habiter ne se réduit donc pas au logement : c'est l'ensemble des activités déployées dans un espace, en relation avec un milieu, c'est-à-dire la relation qu'une société entretient avec son environnement.\n\nLe littoral est un espace d'interface entre terre et mer. Il ne faut pas le confondre avec la côte, qui est la seule ligne de contact entre terre et mer : le littoral est un espace plus large, où se concentrent populations et activités, ce qu'on appelle la littoralisation."
          },
          {
            "q": "À partir des documents, décrivez les aménagements des littoraux, expliquez leur attractivité, puis présentez les risques et conflits qui les menacent et les réponses apportées.",
            "points": "7 points",
            "documents": "Document A — Description d'une photographie du port de Rotterdam (Pays-Bas) : de vastes bassins creusés dans la terre, des quais bordés de grues et de conteneurs empilés, des entrepôts, des voies ferrées et des autoroutes qui relient le port à l'intérieur des terres. Des digues protègent les installations, construites en partie sur des terres gagnées sur la mer.\n\nDocument B — Description d'une photographie d'une station balnéaire française : une plage de sable bordée d'une digue-promenade, des immeubles de résidences secondaires face à la mer, un port de plaisance rempli de voiliers, et à l'arrière, un marais salant et une dune en partie érodée, protégée par des ganivelles et des panneaux interdisant le piétinement.\n\nDocument C — Repères du cours : environ deux tiers de la population mondiale vivent à moins de 100 km d'une côte ; la plupart des plus grandes métropoles mondiales sont situées sur une façade maritime ; la pêche, le commerce maritime et le tourisme sont les grandes activités littorales.",
            "correction": "Les documents montrent des littoraux fortement aménagés. Le document A présente un grand port de commerce : bassins, quais, grues, conteneurs, entrepôts et liaisons ferroviaires et autoroutières, protégés par des digues, avec des terres gagnées sur la mer. Le document B montre un littoral touristique : plage, digue-promenade, résidences secondaires, port de plaisance, mais aussi un marais salant et une dune protégée. Le document C rappelle l'ampleur du phénomène : environ deux tiers de l'humanité vivent à moins de 100 km d'une côte.\n\nCette attractivité s'explique par les fonctions du littoral : habiter, travailler, circuler et se divertir. La pêche, le commerce maritime avec ses zones industrialo-portuaires, et le tourisme, démocratisé par les congés payés et les transports, concentrent populations et activités : c'est la littoralisation, ancienne et mondiale, visible aussi à Shanghai, Dubaï ou New York.\n\nMais ces espaces convoités sont fragiles. Touristes, pêcheurs, industriels et défenseurs de l'environnement entrent en conflit d'usage pour un même espace. Les aménagements détruisent les milieux, l'artificialisation progresse, et le réchauffement climatique élève le niveau des mers, accentue l'érosion et les tempêtes. Les réponses combinent protection, digues, protection des dunes comme sur le document B, aires marines protégées, et gestion intégrée des littoraux pour concilier activités et préservation."
          }
        ]
      }
    ]
  },
  {
    "id": "sujet2",
    "title": "Sujet blanc n°2",
    "subtitle": "Même format, autres notions : solidarité et numérique, écritures et romanisation, métropoles.",
    "exercices": [
      {
        "title": "Exercice 1 — EMC : questions de connaissances",
        "points": "5 points",
        "questions": [
          {
            "q": "Définissez la solidarité et montrez comment elle se vit à l'école.",
            "points": "2,5 points",
            "correction": "La solidarité est le lien qui unit les membres d'une société et les conduit à s'entraider : chacun dépend des autres, c'est le lien d'interdépendance, et cette dépendance crée des responsabilités réciproques. Elle prolonge la fraternité, troisième terme de la devise républicaine, et se traduit par des pratiques concrètes : entraide, engagement associatif et bénévolat, mais aussi par des institutions, comme la protection sociale, qui organisent la solidarité à l'échelle du pays.\n\nÀ l'école, la solidarité se vit au quotidien : aider un camarade en difficulté, refuser de laisser un élève isolé, réagir face au harcèlement au lieu d'en être simple témoin. Elle construit les conditions d'une égalité réelle entre des individus différents, et fait passer de la simple coexistence à une société juste et solidaire."
          },
          {
            "q": "Expliquez comment le droit à la vie privée est protégé, notamment dans le numérique.",
            "points": "2,5 points",
            "correction": "Chacun a droit au respect de sa vie privée, selon l'article 9 du Code civil, et la Convention internationale des droits de l'enfant de 1989, en son article 16, protège l'enfant de toute intrusion arbitraire dans sa vie privée. Ce droit couvre aussi le numérique : données personnelles, droit à l'image et traces laissées en ligne.\n\nPlusieurs protections existent : la CNIL veille au respect de la loi informatique et libertés, et le RGPD impose le consentement éclairé pour la collecte des données personnelles. La loi du 7 juillet 2023 fixe la majorité numérique à 15 ans : avant cet âge, l'inscription à un réseau social demande l'autorisation des parents. Il ne s'agit pas de diaboliser le numérique, qui joue un rôle de socialisation chez les adolescents, mais d'apprendre la responsabilité numérique."
          }
        ]
      },
      {
        "title": "Exercice 2 — Histoire : questions de connaissances",
        "points": "5 points",
        "questions": [
          {
            "q": "Expliquez la naissance des premiers États et des premières écritures.",
            "points": "2,5 points",
            "correction": "Après la sédentarisation néolithique, les sociétés s'organisent en cités-États, villes fortifiées dotées d'une fiscalité, d'une organisation politique et d'une armée, comme à Sumer en Mésopotamie, avec ses ziggourats, ou en Égypte, gouvernée par le pharaon le long du Nil.\n\nC'est dans ce contexte de besoin de comptabilité, de religion et de droit que naît l'écriture : l'écriture cunéiforme sumérienne vers 3400-3300 av. J.-C., les hiéroglyphes en Égypte. Ses fonctions sont de compter et gérer, d'écrire les lois, comme le code d'Hammurabi vers 1750 av. J.-C., de garder la mémoire et d'affirmer le pouvoir. Plus tard, l'alphabet phénicien, vers 1050 av. J.-C., transmettra un système de consonnes aux Grecs, puis aux Étrusques et aux Romains : il ne faut pas confondre l'invention de l'écriture et celle de l'alphabet."
          },
          {
            "q": "Définissez la romanisation et montrez qu'elle est un processus lent et inégal.",
            "points": "2,5 points",
            "correction": "La romanisation est la diffusion du mode de vie romain dans les provinces conquises : urbanisme, langue latine, culture, droit et religion. Après la guerre des Gaules menée par César de 58 à 50 av. J.-C., marquée par Alésia en 52, la Gaule celtique, avec ses peuples, ses druides et ses oppida, entre dans l'Empire d'Auguste, fondé en 27 av. J.-C., et connaît la pax romana, avec villes, voies et aqueducs.\n\nCe processus est lent et inégal : la culture grecque, ancienne et prestigieuse, est difficilement influencée, tandis qu'en Gaule le mélange culturel se fait vite et efficacement. La romanisation devient complète avec l'extension de la citoyenneté romaine, généralisée à tous les hommes libres de l'Empire par l'édit de Caracalla en 212 ap. J.-C., avant la chute de l'Empire d'Occident en 476 ap. J.-C."
          }
        ]
      },
      {
        "title": "Exercice 3 — Géographie : connaissances et documents",
        "points": "10 points",
        "questions": [
          {
            "q": "Définissez la métropolisation et la fragmentation des métropoles.",
            "points": "3 points",
            "correction": "La métropolisation est le processus par lequel les grandes villes concentrent la population mais aussi les activités et les fonctions de commandement. Une métropole attire et rayonne au-delà de son territoire ; une mégapole est une très grosse ville mondiale, et une mégalopole un ensemble de mégapoles sur un territoire proche. Le processus est mondial mais inégal : exode rural massif dans les pays peu développés, croissance des grandes métropoles dans les pays riches, alors que plus de la moitié de l'humanité vit désormais en ville.\n\nLa fragmentation désigne les fortes inégalités internes aux métropoles : concentration politique et culturelle dans les centres anciens, étalement urbain en banlieue, bidonvilles dans les pays pauvres, et gentrification dans les pays développés, quand l'installation des populations aisées en centre-ville fait augmenter le coût de la vie et repousse les plus modestes en périphérie."
          },
          {
            "q": "À partir des documents, décrivez l'organisation d'une métropole, expliquez ses inégalités, puis présentez les défis de durabilité qu'elle doit relever.",
            "points": "7 points",
            "documents": "Document A — Description d'une carte d'agglomération : au centre, un quartier d'affaires de tours, la bourse et les principaux musées ; autour, des quartiers d'habitation denses ; en périphérie, une vaste banlieue de pavillons et de zones d'activité, reliée au centre par autoroutes et lignes de train de banlieue ; un aéroport international à l'écart. Un quartier proche du centre est signalé comme « en cours de rénovation, prix en forte hausse », un autre, en bordure, comme « habitat précaire ».\n\nDocument B — Tableau fictif d'entraînement, revenus et pauvreté selon les quartiers d'une métropole : quartier d'affaires et centre rénové, revenu médian élevé, faible part de population sous le seuil de pauvreté ; banlieue pavillonnaire, revenu médian moyen ; quartier d'habitat précaire, revenu médian deux fois plus faible que le centre, forte part de population sous le seuil de pauvreté.\n\nDocument C — Repères du cours : les métropoles concentrent population, activités et fonctions de commandement ; gigantisme urbain, pollution, congestion des transports, insécurité et gestion des déchets y sont des problèmes majeurs ; les métropoles intègrent les objectifs de développement durable.",
            "correction": "Le document A montre une organisation socio-spatiale différenciée : un centre concentrant quartier d'affaires, bourse et culture, des quartiers d'habitation, puis un étalement urbain de banlieues pavillonnaires et de zones d'activité, reliées par les transports, avec un aéroport international. C'est la métropolisation : la grande ville concentre population, activités et fonctions de commandement, et rayonne sur son territoire.\n\nLe document B révèle une métropole fragmentée : les revenus et la pauvreté varient fortement selon les quartiers. Le centre rénové, aux prix en forte hausse, illustre la gentrification, qui repousse les plus modestes vers la périphérie, tandis que l'habitat précaire concentre les plus pauvres, séparés des populations aisées, comme les bidonvilles dans les pays émergents. New York, étudiée en activité, illustre ce type de contrastes entre centre, quartiers pauvres et banlieues, sans que ses chiffres soient à apprendre.\n\nLe document C rappelle les défis : pollution, congestion, insécurité, déchets. Pour y répondre, les métropoles intègrent les objectifs de développement durable : favoriser le développement économique en réduisant les inégalités et en limitant le gaspillage des ressources, par exemple en développant les transports collectifs et en rénovant sans exclure les habitants modestes."
          }
        ]
      }
    ]
  }
];

const ALL_SHEETS = [...NATURES_SHEETS, ...PHRASES_SHEETS, ...MUSIQUE_SHEETS];
const MUSIQUE_SHEET_IDS = new Set(MUSIQUE_SHEETS.map((s) => s.id));
const NATURES_SHEET_IDS = new Set(NATURES_SHEETS.map((s) => s.id));
const PHRASES_SHEET_IDS = new Set(PHRASES_SHEETS.map((s) => s.id));


// ============================================================================
// 5. UTILITAIRES, MARKDOWN PROPRE, PARSEUR [[QCM]] & GEMINI API
// ============================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


// Mélange l'ordre des réponses d'une carte pour éviter tout motif prévisible
// (ex. alternance régulière dérivation/composition dans les classements).
function shuffleCard(card) {
  if (!card || typeof card !== 'object') return card;
  if (card.type === 'axes' && Array.isArray(card.axes)) {
    return {
      ...card,
      axes: shuffle(card.axes).map((ax) => {
        if (!Array.isArray(ax.options)) return ax;
        const order = shuffle(ax.options.map((_, i) => i));
        return { ...ax, options: order.map((i) => ax.options[i]), answer: order.indexOf(ax.answer) };
      })
    };
  }
  if (card.type === 'duel' && card.sentenceA && card.sentenceB) {
    if (Math.random() >= 0.5) return card;
    const swapAB = (s) => (typeof s === 'string'
      ? s.replace(/phrase A/g, 'phrase ').replace(/phrase B/g, 'phrase A').replace(/phrase /g, 'phrase B')
         .replace(/Phrase A/g, 'Phrase ').replace(/Phrase B/g, 'Phrase A').replace(/Phrase /g, 'Phrase B')
      : s);
    return {
      ...card,
      sentenceA: card.sentenceB,
      sentenceB: card.sentenceA,
      answer: card.answer === 0 ? 1 : 0,
      prompt: swapAB(card.prompt),
      hint: swapAB(card.hint),
      explanationRight: swapAB(card.explanationRight),
      explanationWrong: swapAB(card.explanationWrong),
      testTip: swapAB(card.testTip)
    };
  }
  if (Array.isArray(card.options) && typeof card.answer === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), answer: order.indexOf(card.answer) };
  }
  if (Array.isArray(card.options) && typeof card.correctIndex === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), correctIndex: order.indexOf(card.correctIndex) };
  }
  return card;
}

function QuestionImage({ image, imageAlt }) {
  if (!image) return null;
  return (
    <div className="flex justify-center">
      <img
        src={`${import.meta.env.BASE_URL}images/${image}`}
        alt={imageAlt || ''}
        loading="lazy"
        className="max-w-full max-h-72 sm:max-h-80 w-auto rounded-2xl border border-[#E7E5E0] object-contain"
      />
    </div>
  );
}

function renderHighlighted(sentence, target) {
  if (!target || !sentence) return sentence;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const sentenceNorm = norm(sentence);
  // Candidats : cible exacte, cible sans tirets de morphème (spir-, dé-, -ons), puis chaque mot de la cible
  const clean = target.replace(/^-+|-+$/g, '').trim();
  const candidates = [target, clean, ...clean.split(/\s+/)].filter((c) => c && c.length >= 2);
  for (const cand of candidates) {
    const idx = sentenceNorm.indexOf(norm(cand));
    if (idx === -1) continue;
    // Étendre aux lettres du mot entier quand la cible est un morphème interne (spir- dans Respirer)
    let start = idx;
    let end = idx + cand.length;
    if (cand !== target || target.includes('-')) {
      while (start > 0 && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[start - 1])) start--;
      while (end < sentence.length && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[end])) end++;
    }
    return (
      <>
        {sentence.slice(0, start)}
        <span className="inline-block px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-100/90 text-indigo-950 font-semibold underline decoration-indigo-400 decoration-2 underline-offset-4">
          {sentence.slice(start, end)}
        </span>
        {sentence.slice(end)}
      </>
    );
  }
  return sentence;
}

function renderEqualHighlighted(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Parseur Markdown React propre : aucun astérisque brut (* ou **) ne s'affiche jamais
function renderInlineMarkdown(text) {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#1C1917]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <span key={idx} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-stone-200/70 text-indigo-900 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    // Nettoie tout astérisque isolé éventuel
    return <span key={idx}>{part.replace(/\*\*/g, '')}</span>;
  });
}


// Convertit la notation LaTeX éventuelle de l'IA ($\\rightarrow$, etc.) en symboles Unicode lisibles
function cleanLatexText(text) {
  if (!text || typeof text !== 'string') return text;
  const symbols = {
    rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    to: '→', gets: '←', mapsto: '↦', longrightarrow: '⟶',
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
    infty: '∞', partial: '∂', nabla: '∇', sqrt: '√',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
    Delta: 'Δ', Sigma: 'Σ', Pi: 'Π', Omega: 'Ω',
    in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', emptyset: '∅',
    degree: '°', circ: '°', percent: '%', euro: '€',
    ldots: '…', cdots: '…', dots: '…',
    checkmark: '✓', times_: '✗'
  };
  let out = text;
  // \frac{a}{b} -> a/b ; \text{...}, \textbf{...}, \textit{...} -> contenu
  out = out.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  out = out.replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|operatorname|boxed)\{([^{}]*)\}/g, '$1');
  // symboles connus
  out = out.replace(/\\([A-Za-z]+)/g, (m, name) => (name in symbols ? symbols[name] : m));
  // délimiteurs mathématiques
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  out = out.replace(/\$([^$\n]*)\$/g, '$1');
  out = out.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  // exposants / indices simples : x^2 -> x², x_1 -> x₁ (chiffres uniquement)
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sub = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  out = out.replace(/\^\{?([0-9-]+)\}?/g, (m, d) => d.split('').map((c) => sup[c] || c).join(''));
  out = out.replace(/_\{?([0-9]+)\}?/g, (m, d) => d.split('').map((c) => sub[c] || c).join(''));
  // accolades restantes de regroupement LaTeX
  out = out.replace(/\\([{}%$#&_])/g, '$1');
  return out;
}

function MarkdownText({ text }) {
  if (!text) return null;
  text = cleanLatexText(text);
  text = text.split('\n').filter((l) => !/^\s*\|?[\s:|-]+\|\s*$/.test(l)).map((l) => l.trim().startsWith('|') ? l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()).filter(Boolean).join(' · ') : l).join('\n');
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      elements.push(
        <ol key={`ol_${keyPrefix}`} className="list-decimal list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={`ul_${keyPrefix}`} className="list-disc list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      elements.push(<div key={`sp_${idx}`} className="h-1.5" />);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      flushList(idx);
      elements.push(
        <div key={`h_${idx}`} className="font-bold text-[#1C1917] text-xs mt-1.5 mb-0.5">
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
      return;
    }

    const ulMatch = line.match(/^[-•*]\s+(.*)$/);
    if (ulMatch) {
      if (listType === 'ol') flushList(idx);
      listType = 'ul';
      listItems.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (listType === 'ul') flushList(idx);
      listType = 'ol';
      listItems.push(olMatch[1]);
      return;
    }

    flushList(idx);
    elements.push(
      <p key={`p_${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <div className="space-y-1">{elements}</div>;
}

// Parseur de blocs [[QCM]] ... [[/QCM]] générés à la volée par Gemini
function parseAssistantResponse(rawText) {
  rawText = cleanLatexText(rawText || '');
  const segments = [];
  const regex = /\[\[QCM\]\]([\s\S]*?)\[\[\/QCM\]\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: 'text', content: before });

    const block = match[1];
    const getField = (name) => {
      const m = block.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n(?:QUESTION|PHRASE|OPTIONS|REPONSE|NATURE|EXPLICATION)\\s*:|$)`, 'i'));
      return m ? m[1].trim() : '';
    };

    const question = getField('QUESTION');
    const phrase = getField('PHRASE');
    const optionsRaw = getField('OPTIONS');
    const reponseRaw = getField('REPONSE');
    const nature = getField('NATURE');
    const explication = getField('EXPLICATION');

    const options = optionsRaw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const correctIndex = parseInt(reponseRaw, 10);

    if (question && options.length >= 2 && !Number.isNaN(correctIndex) && correctIndex >= 0 && correctIndex < options.length) {
      segments.push({
        type: 'qcm',
        qcm: shuffleCard({ question, phrase, options, correctIndex, nature: nature || 'Général', explication })
      });
    } else {
      segments.push({ type: 'text', content: block.trim() });
    }
    lastIndex = regex.lastIndex;
  }

  const after = rawText.slice(lastIndex).trim();
  if (after) segments.push({ type: 'text', content: after });

  if (segments.length === 0) {
    segments.push({ type: 'text', content: rawText.trim() });
  }
  return segments;
}



function formatAxesSummary(axes, selection = null) {
  if (!Array.isArray(axes)) return '';
  const labels = [];
  axes.forEach((ax, idx) => {
    const chosenIdx = selection ? selection[idx] : ax.answer;
    if (chosenIdx === undefined) return;
    if (ax.optional && chosenIdx === 0) return;
    const val = ax.options?.[chosenIdx];
    if (val) labels.push(val);
  });
  return labels.length > 0 ? labels.join(' · ') : 'Aucune';
}


function mapNatureNameToId(name, topic) {
  const n = String(name || '').toLowerCase();
  const rules = [
    ['hominisation', 'hominisation'], ['paléolithique', 'paleolithique'],
    ['néolithique', 'neolithique'], ['écriture', 'premiers-etats-ecritures'],
    ['cité', 'cites-grecques-colonisation'], ['colon', 'cites-grecques-colonisation'], ['athènes', 'democratie-athenienne'],
    ['démocratie athénienne', 'democratie-athenienne'], ['spart', 'democratie-athenienne'],
    ['rome', 'rome-republique-empire'], ['romanisation', 'gaule-romanisation-heritages'],
    ['gaule', 'gaule-romanisation-heritages'], ['civilisation', 'humanite-civilisation'],
    ['humanité', 'humanite-civilisation'],
    ['habiter', 'habiter-milieu'], ['densité', 'faible-densite'],
    ['diagonale', 'diagonale-vide'], ['contrainte', 'faible-densite'],
    ['métropolisation', 'metropolisation'], ['métropole', 'metropole-fragmentee'],
    ['gentrification', 'metropole-fragmentee'], ['fragmentation', 'metropole-fragmentee'],
    ['littoral', 'littoraux-definitions'], ['côte', 'littoraux-definitions'],
    ['laïcité', 'laicite'], ['solidarité', 'solidarite'],
    ['vie privée', 'vie-privee'], ['numérique', 'vie-privee'],
    ['citoyen', 'citoyennete'], ['république', 'citoyennete'],
    ['intérêt général', 'representer'], ['représent', 'representer'],
    ['règle', 'regle-loi'], ['loi', 'regle-loi'], ['société', 'societe'],
    ['durkheim', 'societe']
  ];
  for (const [kw, id] of rules) if (n.includes(kw)) return id;
  const fallback = { natures: 'humanite-civilisation', phrases: 'habiter-milieu', physique: 'societe' };
  return fallback[topic] || 'humanite-civilisation';
}


const LEGACY_STORAGE_KEY = 'hgemcmaitre_zen_v0';
const STORAGE_KEY = 'hgemcmaitre_zen_v1';
const TOPIC_STORAGE_KEY = 'hgemcmaitre_topic_v1';

const API_KEY_STORAGE = 'grammamaitre_gemini_api_key_v1';
const P2P_PREFIX = 'grammamaitre-key-v1-';

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

function saveApiKey(key) {
  try {
    if (key) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // ignore
  }
}

function generateP2PCode(length = 5) {
  // Alphabet sans caractères ambigus (0/O, 1/I/L)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function detectDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Appareil inconnu';
  const ua = navigator.userAgent || '';
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Mobile Android';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Appareil mobile / web';
}

let peerJsLoaderPromise = null;
function loadPeerJS() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Navigateur requis'));
  if (window.Peer) return Promise.resolve(window.Peer);
  if (peerJsLoaderPromise) return peerJsLoaderPromise;

  const urls = [
    'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
  ];

  peerJsLoaderPromise = new Promise((resolve, reject) => {
    const tryLoad = (idx) => {
      if (idx >= urls.length) {
        peerJsLoaderPromise = null;
        reject(new Error('Impossible de charger le module P2P (vérifie ta connexion internet).'));
        return;
      }
      const script = document.createElement('script');
      script.src = urls[idx];
      script.async = true;
      script.onload = () => {
        if (window.Peer) resolve(window.Peer);
        else tryLoad(idx + 1);
      };
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return peerJsLoaderPromise;
}

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};

// --- Double techno : Relais HTTPS/SSE chiffré de bout en bout (AES-GCM via Web Crypto) ---
async function deriveRelayContext(code) {
  const clean = code.trim().toUpperCase();
  const enc = new TextEncoder();
  let topicHash = '';
  let cryptoKey = null;

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-topic-v2-${clean}`));
    topicHash = Array.from(new Uint8Array(hashBuf))
      .slice(0, 12)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const keyBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-aes-v2-${clean}`));
    cryptoKey = await window.crypto.subtle.importKey('raw', keyBuf, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  } else {
    // Fallback simple si contexte non-HTTPS
    topicHash = `fallback-${clean.toLowerCase()}`;
  }

  return { topic: `gm-key-${topicHash}`, cryptoKey };
}

async function encryptRelayMessage(cryptoKey, payloadObj) {
  const json = JSON.stringify(payloadObj);
  if (!cryptoKey || !window.crypto?.subtle) {
    return `plain:${btoa(unescape(encodeURIComponent(json)))}`;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder().encode(json);
  const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, enc);
  const combined = new Uint8Array(iv.length + cipherBuf.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuf), iv.length);
  let bin = '';
  for (let i = 0; i < combined.length; i++) bin += String.fromCharCode(combined[i]);
  return `aes:${btoa(bin)}`;
}

async function decryptRelayMessage(cryptoKey, rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  try {
    if (rawStr.startsWith('plain:')) {
      return JSON.parse(decodeURIComponent(escape(atob(rawStr.slice(6)))));
    }
    if (rawStr.startsWith('aes:') && cryptoKey && window.crypto?.subtle) {
      const bin = atob(rawStr.slice(4));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const iv = bytes.slice(0, 12);
      const data = bytes.slice(12);
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    }
  } catch {
    return null;
  }
  return null;
}


let mqttLoaderPromise = null;
function loadMqtt() {
  if (window.mqtt) return Promise.resolve(window.mqtt);
  if (mqttLoaderPromise) return mqttLoaderPromise;
  mqttLoaderPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js';
    s.onload = () => window.mqtt ? resolve(window.mqtt) : reject(new Error('mqtt'));
    s.onerror = () => { mqttLoaderPromise = null; reject(new Error('mqtt')); };
    document.head.appendChild(s);
  });
  return mqttLoaderPromise;
}
let sharedMqttClient = null;
async function getMqttClient() {
  const mqtt = await loadMqtt();
  if (sharedMqttClient && sharedMqttClient.connected) return sharedMqttClient;
  const client = mqtt.connect('wss://public.cloud.shiftr.io:443', { username: 'public', password: 'public', clientId: 'gm_' + Math.random().toString(36).slice(2, 12), reconnectPeriod: 2000, connectTimeout: 8000 });
  sharedMqttClient = client;
  await new Promise((resolve, reject) => { client.once('connect', resolve); client.once('error', reject); setTimeout(() => reject(new Error('mqtt timeout')), 9000); });
  return client;
}
async function subscribeRelay(topic, cryptoKey, onPayload) {
  const client = await getMqttClient();
  const fullTopic = 'gm-key-relay/' + topic;
  client.subscribe(fullTopic);
  const handler = async (tpc, msg) => {
    if (tpc !== fullTopic) return;
    const payload = await decryptRelayMessage(cryptoKey, msg.toString());
    if (payload) onPayload(payload);
  };
  client.on('message', handler);
  return { close: () => { try { client.unsubscribe(fullTopic); client.removeListener('message', handler); } catch {} } };
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const client = await getMqttClient();
  await new Promise((resolve, reject) => client.publish('gm-key-relay/' + topic, body, { qos: 1 }, (e) => e ? reject(e) : resolve()));
}



const DEFAULT_TOPIC_PROGRESS = {
  completedSteps: [],
  bestExamL1: null,
  bestExamL2: null,
  stats: {},
  recentErrors: []
};

const DEFAULT_EVAL_META = {
  attempts: 0,
  bestScore: null,
  lastScore: null,
  seenSentences: []
};

const DEFAULT_ALL_PROGRESS = {
  natures: { ...DEFAULT_TOPIC_PROGRESS },
  phrases: { ...DEFAULT_TOPIC_PROGRESS },
  physique: { ...DEFAULT_TOPIC_PROGRESS },
  evaluations: {
    natures: { ...DEFAULT_EVAL_META },
    phrases: { ...DEFAULT_EVAL_META },
    physique: { ...DEFAULT_EVAL_META },
    general: { ...DEFAULT_EVAL_META }
  }
};

function normalizeTopicProgress(raw) {
  return { ...DEFAULT_TOPIC_PROGRESS, ...(raw || {}) };
}

function normalizeEvalMeta(raw, legacyBest = null, legacyHistory = []) {
  const base = { ...DEFAULT_EVAL_META, ...(raw || {}) };
  if (!Array.isArray(base.seenSentences)) base.seenSentences = [];
  if (base.bestScore === null && typeof legacyBest === 'number') {
    base.bestScore = legacyBest;
  }
  if (base.attempts === 0 && (typeof legacyBest === 'number' || (Array.isArray(legacyHistory) && legacyHistory.length > 0))) {
    base.attempts = Math.max(1, Array.isArray(legacyHistory) ? legacyHistory.length : 0);
  }
  return base;
}

function loadAllProgress() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      const nat = normalizeTopicProgress(parsed.natures);
      const phr = normalizeTopicProgress(parsed.phrases);
      const mus = normalizeTopicProgress(parsed.physique);
      const evals = parsed.evaluations || {};
      return {
        natures: nat,
        phrases: phr,
        physique: mus,
        evaluations: {
          natures: normalizeEvalMeta(evals.natures, parsed.natures?.bestExamL2, parsed.natures?.examHistory?.l2),
          phrases: normalizeEvalMeta(evals.phrases, parsed.phrases?.bestExamL2, parsed.phrases?.examHistory?.l2),
          physique: normalizeEvalMeta(evals.physique, parsed.physique?.bestExamL2, parsed.physique?.examHistory?.l2),
          general: normalizeEvalMeta(evals.general)
        }
      };
    }
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV3) {
      const old = JSON.parse(rawV3);
      return {
        natures: normalizeTopicProgress(old),
        phrases: normalizeTopicProgress(null),
        physique: normalizeTopicProgress(null),
        evaluations: {
          natures: normalizeEvalMeta(null, old?.bestExamL2),
          phrases: normalizeEvalMeta(null),
          physique: normalizeEvalMeta(null),
          general: normalizeEvalMeta(null)
        }
      };
    }
    return DEFAULT_ALL_PROGRESS;
  } catch {
    return DEFAULT_ALL_PROGRESS;
  }
}

function loadSavedTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
    return saved === 'phrases' || saved === 'physique' ? saved : 'natures';
  } catch {
    return 'natures';
  }
}

function buildLocalEvaluationQuestions(mode, attemptIndex = 0) {
  const banks = {
    natures: [EXAM_BANK_L2, EXAM_BANK_L2_S2],
    phrases: [PHRASES_EXAM_BANK_L2, PHRASES_EXAM_BANK_L2_S2],
    physique: [MUSIQUE_EXAM_BANK_L2, MUSIQUE_EXAM_BANK_L2_S2]
  };
  if (banks[mode]) {
    const [b1, b2] = banks[mode];
    if (attemptIndex === 0) return shuffle(b1).slice(0, 20);
    if (attemptIndex === 1) return shuffle(b2).slice(0, 20);
    return shuffle([...b2, ...b1]).slice(0, 20);
  }
  // mode === 'general' : histoire + géographie + EMC mélangées
  const pick = (modeKey, n) => {
    const [b1, b2] = banks[modeKey];
    const pool = attemptIndex === 0 ? b1 : attemptIndex === 1 ? b2 : [...b2, ...b1];
    return shuffle(pool).slice(0, n);
  };
  return shuffle([...pick('natures', 7), ...pick('phrases', 6), ...pick('physique', 7)]);
}


async function callGroq(systemInstruction, messages, apiKey, maxTokens = 900) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45000);
  let response;
  try {
    response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [
          { role: 'system', content: systemInstruction + " N'utilise jamais de notation LaTeX : écris les symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." },
          ...messages.map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.rawText || m.text || '' }))
        ],
        max_tokens: maxTokens,
        temperature: 0.4
      }),
      signal: controller.signal
    });
  } finally { clearTimeout(timer); }
  if (!response.ok) {
    throw new Error(response.status === 429 ? 'Quota IA gratuit atteint pour le moment, réessaie dans quelques minutes.' : 'Clé API refusée, vérifie ta clé.');
  }
  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (text) return text;
  throw new Error('Réponse vide');
}

async function callGeminiWithBackoff(systemInstruction, messages, apiKey) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }
  if (cleanKey.startsWith('gsk_')) return callGroq(systemInstruction, messages, cleanKey);
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.rawText || m.text || '' }]
  }));

  const payload = {
    contents,
    generationConfig: { maxOutputTokens: 2048, temperature: 0.7 },
    systemInstruction: {
      parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }]
    }
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 45000);
      let response;
      try {
        response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
      } finally { clearTimeout(timer); }
      if (!response.ok) {
        if ([400, 401, 403, 429].includes(response.status)) {
          throw new Error(response.status === 429 ? 'Quota IA gratuit atteint pour le moment, réessaie dans quelques minutes.' : 'Clé API refusée, vérifie ta clé.');
        }
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const text = (data?.candidates?.[0]?.content?.parts || []).filter((part) => part.text && !part.thought).map((part) => part.text).join('\n').trim();
      if (text) return text;
      throw new Error('Réponse vide');
    } catch (err) {
      if (/Quota IA|Clé API refusée/.test(err.message || '')) throw err;
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}




async function generateAdaptiveExam({ mode, allProgress, evalMeta, apiKey, signal }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }

  const naturesStats = allProgress.natures?.stats || {};
  const phrasesStats = allProgress.phrases?.stats || {};
  const physiqueStats = allProgress.physique?.stats || {};
  const combinedStats =
    mode === 'natures'
      ? naturesStats
      : mode === 'phrases'
      ? phrasesStats
      : mode === 'physique'
      ? physiqueStats
      : { ...naturesStats, ...phrasesStats, ...physiqueStats };

  const combinedErrors =
    mode === 'natures'
      ? allProgress.natures?.recentErrors || []
      : mode === 'phrases'
      ? allProgress.phrases?.recentErrors || []
      : mode === 'physique'
      ? allProgress.physique?.recentErrors || []
      : [...(allProgress.natures?.recentErrors || []), ...(allProgress.phrases?.recentErrors || []), ...(allProgress.physique?.recentErrors || [])].slice(0, 10);

  const validSheets =
    mode === 'natures'
      ? NATURES_SHEETS
      : mode === 'phrases'
      ? PHRASES_SHEETS
      : mode === 'physique'
      ? MUSIQUE_SHEETS
      : ALL_SHEETS;
  const validNatureIds = validSheets.map((s) => s.id);

  const refScore = typeof evalMeta?.lastScore === 'number' ? evalMeta.lastScore : evalMeta?.bestScore;
  let adaptiveDirective = 'Niveau d\'évaluation complet et rigoureux (précision des notions et pièges classiques).';
  if (typeof refScore === 'number') {
    if (refScore < 12) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : consolide les fondamentaux avec des phrases claires tout en gardant le niveau d'exigence de l'évaluation, en ciblant prioritairement les notions ratées.`;
    } else if (refScore < 17) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : bon niveau intermédiaire — mélange un tiers de révision ciblée sur les erreurs récentes et deux tiers de pièges précis.`;
    } else {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : excellent niveau — augmente subtilement la richesse des phrases, les confusions délicates entre notions proches et les pièges de dates.`;
    }
  }

  const weakStats = Object.entries(combinedStats)
    .map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, rate, wrong: s.wrong };
    })
    .filter((x) => x.wrong > 0 && validNatureIds.includes(x.id))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const weakSummary = weakStats.length
    ? weakStats.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
    : 'Aucune lacune particulière détectée.';

  const recentErrorsSummary = combinedErrors
    .slice(0, 8)
    .map((e) => `- "${e.sentence}" (cible: ${e.target}) : répondu "${e.chosen}" au lieu de "${e.correct}"`)
    .join('\n') || 'Aucune erreur récente.';

  const avoidList = (evalMeta?.seenSentences || []).slice(-40).join(' | ');

  const naturesSpec = `HISTOIRE (CM2, des origines de l'humanité aux civilisations antiques) :
- Humanité et civilisation, cadre environ 3 millions d'années av. J.-C. à 476 ap. J.-C., Afrique, Proche-Orient, Méditerranée, Gaule.
- Hominisation : Lucy 3,2 Ma, Homo habilis, Homo erectus et le feu, Homo sapiens environ 300 000 ans ; bipédie, outils, langage, pratiques funéraires.
- Paléolithique : nomadisme, chasse-cueillette-pêche, feu vers 400 000 ans, art pariétal Chauvet 36 000 ans et Lascaux 17 000 ans.
- Révolution néolithique dès 10 000 av. J.-C., Croissant fertile, agriculture, élevage, sédentarisation, Childe 1936, processus lent débattu.
- Premiers États et écritures : Sumer cunéiforme 3400-3300 av. J.-C., Hammurabi vers 1750, Égypte et pharaon, alphabet phénicien vers 1050 av. J.-C.
- Cités grecques, colonisation VIIIe-VIe s., Massalia vers 600, démocratie athénienne, Clisthène, Périclès stratège dès 443 mort en 429, exclus femmes esclaves métèques, Sparte, guerres médiques 490 et 480, Péloponnèse 431-404, Alexandre 336-323.
- Rome : fondation légendaire 753 av. J.-C., République 509-27 av. J.-C., guerre des Gaules 58-50, Alésia 52, Empire d'Auguste 27 av. J.-C., romanisation lente et inégale, Caracalla 212 ap. J.-C., chute de l'Empire d'Occident 476 ap. J.-C.
- Pour ces questions, "target" doit apparaître EXACTEMENT tel quel dans "sentence".`;

  const phrasesSpec = `GÉOGRAPHIE (CM5, habiter le monde) :
- Habiter : pratiquer, organiser, aménager ses espaces de vie ; cinq piliers se loger, se nourrir, travailler, se déplacer, se divertir ; milieu, mode de vie.
- Répartition mondiale inégale, environ 8,2 milliards, foyers Asie de l'Est et du Sud, Europe, nord-est des États-Unis ; déserts humains ; densité, contrainte, ressource, atout, aménagement, risque, vulnérabilité, adaptation.
- Faible densité inférieure à 30 hab/km2, diagonale du vide de Bontron 1976 rebaptisée diagonale de faible densité, nouveaux usages, tourisme, ressources.
- Milieux à contraintes : Sahara et oasis, Arctique et Inuits, haute montagne et terrasses, forêt tropicale ; pas de déterminisme.
- Métropolisation, métropole, mégapole, mégalopole, étalement urbain, banlieue, bidonvilles, fragmentation, gentrification, développement durable ; plus de la moitié de l'humanité en ville, environ 57 % en 2023.
- Littoraux : océan, mer, littoral interface, côte ligne de contact, littoralisation, pêche, commerce maritime, tourisme, conflits d'usage, érosion, submersion, aires marines protégées.
- Activité New York : exemple illustratif seulement, aucune donnée chiffrée à mémoriser, ne pose aucune question sur ses chiffres.
- Pour les questions de géographie, crée majoritairement des QCM (4 choix) ET 3 à 4 questions interactives de type "axes" !
- Format EXACT d'une question "axes" :
  "type": "axes", "axes": [
    {"label":"Espace","options":["Littoral","Côte"],"answer":0},
    {"label":"Densité","options":["Forte","Faible"],"answer":1}
  ]
  (2 ou 3 axes binaires vérifiés 2 fois !).
- Pour les questions "axes", mets "target": "" et la situation analysée dans "sentence".`;

  const physiqueSpec = `EMC (CM7, vivre ensemble et faire société, de la règle commune à la solidarité) :
- Société, lien d'interdépendance, Durkheim 1895 et faits sociaux, accroche harcèlement.
- Règle, loi, droit, devoir ; règlement intérieur ; Constitution de 1958 article 3 ; DDHC 1789 article 6, loi expression de la volonté générale ; Code de l'éducation R.421-42, délégués.
- Démocratie représentative et directe, intérêt général, responsabilité politique, Kahn culture civique, Galichet, Manin et l'élection.
- Liberté, égalité, fraternité, symboles de la République, citoyenneté, vote à 18 ans, engagement associatif.
- Laïcité : liberté de conscience, égalité quelles que soient les convictions, loi de 1905, Baubérot, charte de la laïcité à l'école 2013, prosélytisme.
- Vie privée et numérique : CIDE 1989 article 16, Code civil article 9, CNIL, RGPD et consentement, majorité numérique 15 ans, loi du 7 juillet 2023.
- Solidarité : entraide, fraternité, protection sociale, solidarité à l'école.
- Pour les questions d'EMC, crée majoritairement des QCM (4 choix) ET 3 à 4 questions interactives de type "axes" !
- Format EXACT d'une question "axes" :
  "type": "axes", "axes": [
    {"label":"Notion","options":["Droit","Devoir"],"answer":0},
    {"label":"Cadre","options":["École","Famille"],"answer":0}
  ]
  (2 ou 3 axes binaires vérifiés 2 fois !).
- Pour les questions "axes", mets "target": "" et la situation analysée dans "sentence".`;

  const modeRules =
    mode === 'natures'
      ? `SUJET DEMANDÉ : 20 questions QCM exclusivement sur L'HISTOIRE.\n${naturesSpec}`
      : mode === 'phrases'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur LA GÉOGRAPHIE (dont 4 questions de type "axes" et 16 QCM).\n${phrasesSpec}`
      : mode === 'physique'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur L'EMC (dont 4 questions de type "axes" et 16 QCM).\n${physiqueSpec}`
      : `SUJET DEMANDÉ : ÉVALUATION GÉNÉRALE MÉLANGÉE — 7 questions histoire + 6 questions géographie + 7 questions EMC (dont 2 à 3 questions de type "axes").\n\n${naturesSpec}\n\n${phrasesSpec}\n\n${physiqueSpec}`;

  const systemInstruction = `Tu es un enseignant expert en histoire, géographie et EMC, limité strictement aux contenus notionnels CM2, CM5 et CM7 décrits ci-dessous, sans aucune notion hors programme. Tu crées un sujet d'évaluation inédit de EXACTEMENT 20 questions en français.

${modeRules}

ADAPTATION AU PROFIL :
- Calibrage : ${adaptiveDirective}
- Points faibles à retravailler en priorité : ${weakSummary}
- Erreurs récentes :
${recentErrorsSummary}
- Phrases déjà vues à NE PAS réutiliser : ${avoidList || 'aucune'}

CONTRAINTES ABSOLUES DE FIABILITÉ :
0. QUESTIONS COURTES ET DU COURS UNIQUEMENT : énoncé bref (une phrase courte), options très courtes (1 à 4 mots, jamais de phrases complètes ni d'explications dans les options), uniquement les notions et exemples du cours décrits ci-dessus, rien qui n'y figure pas. L'élève doit pouvoir répondre d'un clic, sans long texte à lire.
1. Retourne UNIQUEMENT un tableau JSON valide de 20 objets (aucun texte avant ou après).
2. Pour un QCM classique, chaque objet contient :
   - "natureId" : une des valeurs exactes suivantes : ${validNatureIds.join(', ')}
   - "sentence" : phrase française naturelle, inédite et sans faute
   - "target" : mot ou groupe exact présent dans sentence ou "" (pour les questions axes)
   - "prompt" : consigne OBLIGATOIRE, explicite et courte, qui nomme l'élément visé et demande exactement ce que les options permettent de trancher (ex. si les options sont « pluriel fautif / pluriel correct », le prompt demande si le pluriel est correct). INTERDITS : les libellés génériques « quelle est la nature précise ou le groupe ? », « quelle est la bonne réponse ? » ou tout énoncé qui ne correspond pas aux options.
   - "options" : tableau de EXACTEMENT 4 choix TOUS DIFFÉRENTS les uns des autres (jamais deux options exactement identiques, jamais deux options qui disent la même chose avec d'autres mots ; des options proches mais réellement différentes restent possibles), courts et parallèles dans leur formulation, sans ambiguïté grammaticale, une seule réponse défendable. Pour une question de date, propose 4 dates différentes et demande laquelle est correcte. Évite les dates discutées par les historiens : choisis un repère sans ambiguïté du cours.
   - "answer" : entier 0, 1, 2 ou 3
   - "hint", "expRight", "expWrong", "testTip"
3. Pour une question "axes" (géographie ou EMC), chaque objet contient :
   - "type": "axes"
   - "natureId": "sv_ecosysteme" ou "ph_etats" selon la matière
   - "sentence", "target": "", "prompt", "axes" (2 ou 3 axes binaires d'analyse)
   - "hint", "expRight", "expWrong", "testTip"`;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }] }],
    systemInstruction: { parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }] },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.75
    }
  };

  let rawText = '';
  if (cleanKey.startsWith('gsk_')) {
    rawText = await callGroq(systemInstruction, [{ role: 'user', text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }], cleanKey, 6000);
  } else {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    rawText = (data?.candidates?.[0]?.content?.parts || []).filter((part) => part.text && !part.thought).map((part) => part.text).join('\n');
  }
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  let parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed) && Array.isArray(parsed?.questions)) {
    parsed = parsed.questions;
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Format de sujet invalide');
  }

  const validated = [];
  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const sentence = String(item.sentence || '').trim();
    if (!sentence) continue;

    // Cas question interactive "axes" (4 couples d'opposés + Emphatique)
    if (item.type === 'axes' && Array.isArray(item.axes) && item.axes.length >= 2 && mode !== 'natures') {
      const cleanAxes = [];
      let allAxesValid = true;
      for (const ax of item.axes) {
        const opts = Array.isArray(ax?.options) ? ax.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
        const ans = Number(ax?.answer);
        if (opts.length < 2 || opts.length > 3 || !Number.isInteger(ans) || ans < 0 || ans >= opts.length) {
          allAxesValid = false;
          break;
        }
        cleanAxes.push({
          label: String(ax.label || `Couple ${cleanAxes.length + 1}`).trim(),
          options: opts,
          answer: ans,
          optional: Boolean(ax.optional || opts[0]?.toLowerCase() === 'absente')
        });
      }
      if (allAxesValid && cleanAxes.length >= 2) {
        validated.push({
          type: 'axes',
          natureId: mode === 'physique' ? 'ph_etats' : 'sv_ecosysteme',
          sentence,
          target: '',
          prompt: String(item.prompt || 'Analyse sur chaque axe :').trim(),
          axes: cleanAxes,
          hint: String(item.hint || 'Décompose le mot en préfixe, radical et suffixe.').trim(),
          expRight: String(item.expRight || formatAxesSummary(cleanAxes)).trim(),
          expWrong: String(item.expWrong || 'Relis chaque axe de l\'analyse un par un.').trim(),
          testTip: String(item.testTip || 'Replacer l\'œuvre dans sa période et son domaine.').trim()
        });
      }
      continue;
    }

    const rawPrompt = String(item.prompt || '').trim();
    if (!rawPrompt || /nature précise|bonne réponse/i.test(rawPrompt)) continue;
    const options = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
    const answer = Number(item.answer);
    if (options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) continue;
    if (new Set(options.map((o) => o.toLowerCase().trim())).size !== 4) continue;

    let natureId = validNatureIds.includes(item.natureId) ? item.natureId : '';
    if (!natureId) {
      const guessTopic = mode === 'phrases' || mode === 'physique' ? mode : 'natures';
      const mapped = mapNatureNameToId(item.natureId || options[answer], guessTopic);
      natureId = validNatureIds.includes(mapped) ? mapped : validNatureIds[0];
    }

    const isPhraseQuestion = PHRASES_SHEET_IDS.has(natureId);
    let target = String(item.target || '').trim();
    if (isPhraseQuestion) {
      target = '';
    } else if (target && !sentence.toLowerCase().includes(target.toLowerCase())) {
      continue;
    }

    validated.push({
      natureId,
      sentence,
      target,
      prompt: String(
        item.prompt || 'Choisis la bonne réponse :'
      ).trim(),
      options,
      answer,
      hint: String(item.hint || 'Décompose le mot en préfixe, radical et suffixe.').trim(),
      expRight: String(item.expRight || `La bonne réponse est bien « ${options[answer]} ».`).trim(),
      expWrong: String(item.expWrong || 'Relis bien la question et les indices du cours.').trim(),
      testTip: String(item.testTip || 'Vérifie toujours avec la règle de la fiche liée.').trim()
    });
  }

  if (validated.length < 12) {
    throw new Error('Sujet incomplet');
  }

  if (validated.length < 20) {
    const fallbackPool = buildLocalEvaluationQuestions(mode, 1);
    const existingSentences = new Set(validated.map((q) => q.sentence.toLowerCase()));
    for (const fb of fallbackPool) {
      if (validated.length >= 20) break;
      if (!existingSentences.has(fb.sentence.toLowerCase())) {
        validated.push(fb);
        existingSentences.add(fb.sentence.toLowerCase());
      }
    }
  }

  return validated.slice(0, 20);
}


// ============================================================================
// 6. COMPOSANT PRINCIPAL
// ============================================================================

const EVAL_CATALOG = [
  {
    id: 'natures',
    title: 'Histoire',
    subtitle: 'Origines de l’humanité, Grèce, Rome et Gaule.'
  },
  {
    id: 'phrases',
    title: 'Géographie',
    subtitle: 'Habiter le monde : densités, métropoles, littoraux.'
  },
  {
    id: 'physique',
    title: 'EMC',
    subtitle: 'Vivre ensemble : règles, laïcité, solidarité.'
  },
  {
    id: 'general',
    title: 'Évaluation générale',
    subtitle: 'Histoire, géographie et EMC mélangées, comme le jour J.'
  }
];


export default function App() {
  const [topic, setTopic] = useState(loadSavedTopic); // 'natures' | 'phrases'
  const [tab, setTab] = useState('parcours'); // 'parcours' | 'fiches' | 'examen'
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeStepId, setActiveStepId] = useState(null);
  const [examConfig, setExamConfig] = useState(null);
  const [examLoading, setExamLoading] = useState(null); // { mode, title, done } | null
  const [confirmReset, setConfirmReset] = useState(false);
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const examAbortRef = useRef(null);

  const activeSteps = topic === 'natures' ? STEPS_DATA : topic === 'phrases' ? PHRASES_STEPS_DATA : MUSIQUE_STEPS_DATA;
  const progress = allProgress[topic] || DEFAULT_TOPIC_PROGRESS;

  const handleSelectTopic = useCallback((nextTopic) => {
    setTopic(nextTopic);
    setConfirmReset(false);
    try {
      localStorage.setItem(TOPIC_STORAGE_KEY, nextTopic);
    } catch {
      // ignore
    }
  }, []);

  const handleUpdateApiKey = useCallback((newKey) => {
    const trimmed = (newKey || '').trim();
    setApiKey(trimmed);
    saveApiKey(trimmed);
  }, []);

  const [liveContext, setLiveContext] = useState({
    screen: 'Parcours (accueil)',
    exercise: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore
    }
  }, [allProgress]);

  const recordResult = useCallback(
    (natureId, isCorrect, errorMeta = null) => {
      setAllProgress((prevAll) => {
        const targetTopic = NATURES_SHEET_IDS.has(natureId)
          ? 'natures'
          : PHRASES_SHEET_IDS.has(natureId)
          ? 'phrases'
          : MUSIQUE_SHEET_IDS.has(natureId)
          ? 'physique'
          : topic;
        const prev = prevAll[targetTopic] || DEFAULT_TOPIC_PROGRESS;
        const key = natureId || 'general';
        const current = prev.stats[key] || { right: 0, wrong: 0 };
        const updatedStats = {
          ...prev.stats,
          [key]: {
            right: current.right + (isCorrect ? 1 : 0),
            wrong: current.wrong + (isCorrect ? 0 : 1)
          }
        };
        let updatedErrors = prev.recentErrors;
        if (!isCorrect && errorMeta) {
          updatedErrors = [errorMeta, ...prev.recentErrors].slice(0, 10);
        }
        return {
          ...prevAll,
          [targetTopic]: { ...prev, stats: updatedStats, recentErrors: updatedErrors }
        };
      });
    },
    [topic]
  );

  const markStepDone = useCallback(
    (stepId) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        return {
          ...prevAll,
          [topic]: {
            ...prev,
            completedSteps: prev.completedSteps.includes(stepId)
              ? prev.completedSteps
              : [...prev.completedSteps, stepId]
          }
        };
      });
    },
    [topic]
  );

  const saveEvaluationResult = useCallback((mode, score, questions) => {
    setAllProgress((prevAll) => {
      const prevMeta = prevAll.evaluations?.[mode] || { ...DEFAULT_EVAL_META };
      const newSentences = (questions || []).map((q) => q?.sentence).filter(Boolean);
      const mergedSeen = Array.from(new Set([...(prevMeta.seenSentences || []), ...newSentences])).slice(-60);
      const updatedMeta = {
        attempts: (prevMeta.attempts || 0) + 1,
        bestScore: prevMeta.bestScore === null ? score : Math.max(prevMeta.bestScore, score),
        lastScore: score,
        seenSentences: mergedSeen
      };

      const nextAll = {
        ...prevAll,
        evaluations: {
          ...prevAll.evaluations,
          [mode]: updatedMeta
        }
      };

      if (mode === 'natures' || mode === 'phrases' || mode === 'physique') {
        const tProg = prevAll[mode] || DEFAULT_TOPIC_PROGRESS;
        nextAll[mode] = {
          ...tProg,
          bestExamL2: tProg.bestExamL2 === null ? score : Math.max(tProg.bestExamL2, score)
        };
      }

      return nextAll;
    });
  }, []);

  const handleStartEvaluation = useCallback(
    async (mode) => {
      const meta = allProgress.evaluations?.[mode] || DEFAULT_EVAL_META;
      const item = EVAL_CATALOG.find((e) => e.id === mode) || EVAL_CATALOG[0];
      const attempts = meta.attempts || 0;

      // 1re fois : toujours le sujet fixe déjà prêt (fonctionne immédiatement sans clé API)
      if (attempts === 0) {
        const questions = buildLocalEvaluationQuestions(mode, 0);
        setExamConfig({
          mode,
          title: item.title,
          questions,
          isRetryErrors: false
        });
        return;
      }

      // 2e fois et suivantes : si clé API configurée, barre de chargement + création d'un nouveau sujet adapté
      if (apiKey) {
        if (examAbortRef.current) {
          try {
            examAbortRef.current.abort();
          } catch {
            // ignore
          }
        }
        const controller = new AbortController();
        examAbortRef.current = controller;

        setExamLoading({ mode, title: item.title, done: false });

        try {
          const generated = await generateAdaptiveExam({
            mode,
            allProgress,
            evalMeta: meta,
            apiKey,
            signal: controller.signal
          });

          if (controller.signal.aborted) return;
          setExamLoading({ mode, title: item.title, done: true });
          await new Promise((r) => setTimeout(r, 260));
          if (controller.signal.aborted) return;

          setExamLoading(null);
          setExamConfig({
            mode,
            title: item.title,
            questions: generated,
            isRetryErrors: false
          });
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
          // Secours silencieux sur la 2e banque locale si erreur réseau/API
          setExamLoading(null);
        }
      }

      // Sans clé API (ou secours réseau) : lance une nouvelle série locale variée
      const fallbackQuestions = buildLocalEvaluationQuestions(mode, attempts);
      setExamConfig({
        mode,
        title: item.title,
        questions: fallbackQuestions,
        isRetryErrors: false
      });
    },
    [allProgress, apiKey]
  );

  const handleCancelExamLoading = useCallback(() => {
    if (examAbortRef.current) {
      try {
        examAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    setExamLoading(null);
  }, []);

  const handleReset = () => {
    setAllProgress((prevAll) => ({
      ...prevAll,
      [topic]: normalizeTopicProgress(null),
      evaluations: {
        ...prevAll.evaluations,
        [topic]: { ...DEFAULT_EVAL_META }
      }
    }));
    setConfirmReset(false);
  };

  useEffect(() => {
    if (activeStepId === null && examConfig === null && examLoading === null) {
      const topicLabel = topic === 'natures' ? 'Histoire' : topic === 'phrases' ? 'Géographie' : 'EMC';
      const labels = {
        parcours: `${topicLabel} — Parcours (${activeSteps.length} étapes)`,
        fiches: `${topicLabel} — Fiches de révision`,
        examen: 'Évaluations /20',
        epreuve: 'Méthodologie et sujets blancs'
      };
      setLiveContext({ screen: labels[tab] || 'Accueil', exercise: null });
    }
  }, [tab, topic, activeStepId, examConfig, examLoading, activeSteps.length]);

  const nextStep = activeSteps.find((s) => !progress.completedSteps.includes(s.id)) || activeSteps[0];

  const assistantProgress = useMemo(() => {
    if (examConfig?.mode === 'general' || tab === 'examen') {
      return {
        ...progress,
        stats: { ...(allProgress.natures?.stats || {}), ...(allProgress.phrases?.stats || {}), ...(allProgress.physique?.stats || {}) },
        recentErrors: [
          ...(allProgress.natures?.recentErrors || []),
          ...(allProgress.phrases?.recentErrors || []),
          ...(allProgress.physique?.recentErrors || [])
        ].slice(0, 10)
      };
    }
    return progress;
  }, [allProgress, progress, examConfig, tab]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {activeStepId !== null ? (
        <StepPlayer
          step={activeSteps.find((s) => s.id === activeStepId)}
          totalSteps={activeSteps.length}
          onClose={() => setActiveStepId(null)}
          onComplete={() => markStepDone(activeStepId)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onNextStep={
            activeStepId < activeSteps.length
              ? () => setActiveStepId(activeStepId + 1)
              : () => {
                  setActiveStepId(null);
                  setTab('examen');
                }
          }
        />
      ) : examLoading !== null ? (
        <ExamLoadingScreen
          title={examLoading.title}
          done={examLoading.done}
          onCancel={handleCancelExamLoading}
        />
      ) : examConfig !== null ? (
        <ExamPlayer
          mode={examConfig.mode}
          examTitle={examConfig.title}
          initialQuestions={examConfig.questions}
          isRetryErrors={Boolean(examConfig.isRetryErrors)}
          onClose={() => setExamConfig(null)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onFinish={(score) => {
            if (!examConfig.isRetryErrors) {
              saveEvaluationResult(examConfig.mode, score, examConfig.questions);
            }
          }}
          onRetryErrors={(wrongQs) =>
            setExamConfig({
              ...examConfig,
              questions: wrongQs,
              isRetryErrors: true
            })
          }
          onNewEvaluation={() => {
            const m = examConfig.mode;
            setExamConfig(null);
            handleStartEvaluation(m);
          }}
        />
      ) : (
        <>
          <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E0]">
            <div className="max-w-2xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => setTab('parcours')}
                className="font-bold text-base sm:text-lg tracking-tight text-[#1C1917] shrink-0"
              >
                HGEMC Maître
              </button>

              <nav className="hidden sm:flex items-center gap-1">
                {[
                  { id: 'parcours', label: 'Parcours' },
                  { id: 'fiches', label: 'Fiches' },
                  { id: 'examen', label: 'Examen' },
                  { id: 'epreuve', label: 'Sujets blancs' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition shrink-0 ${
                      tab === item.id
                        ? 'bg-[#1C1917] text-white'
                        : 'text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-0.5 shrink-0">
                <UpdateDot />
                <a
                  href="https://valouche-22.github.io/Les-Maitres/"
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Les Maîtres"
                  aria-label="Retour au menu des Maîtres"
                >
                  <LayoutGrid className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setShowKeyModal(true)}
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Clé API"
                  aria-label="Paramètres clé API"
                >
                  <Key className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-2xl mx-auto px-4 sm:px-5 py-5 sm:py-8 pb-36 sm:pb-24 space-y-6">
            {/* SÉLECTEUR DE CHAPITRE (UNIQUEMENT SUR PARCOURS ET FICHES) */}
            {tab !== 'examen' && tab !== 'epreuve' && (
              <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => handleSelectTopic('natures')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'natures'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Histoire</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'natures' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.natures.completedSteps.length}/{STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('phrases')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'phrases'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Géographie</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'phrases' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.phrases.completedSteps.length}/{PHRASES_STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('physique')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'physique'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">EMC</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'physique' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.physique.completedSteps.length}/{MUSIQUE_STEPS_DATA.length}
                  </span>
                </button>
              </div>
            )}



            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {topic === 'natures' ? 'Parcours : Histoire' : topic === 'phrases' ? 'Parcours : Géographie' : 'Parcours : EMC'}
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      {topic === 'natures'
                        ? 'Des origines de l’humanité aux civilisations antiques : Grèce et Rome.'
                        : topic === 'phrases'
                        ? 'Habiter dans le monde : diversité des milieux et des modes de vie.'
                        : 'Vivre ensemble et faire société : de la règle commune à la solidarité.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-500">
                    <span>{progress.completedSteps.length} / {activeSteps.length} étapes terminées</span>
                    <span>{Math.round((progress.completedSteps.length / activeSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(progress.completedSteps.length / activeSteps.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSteps.map((s) => {
                    const done = progress.completedSteps.includes(s.id);
                    const isCurrent = s.id === nextStep.id;
                    const exoCount = s.cards.filter((c) => c.type !== 'memo').length;
                    return (
                      <div
                        key={s.id}
                        className={`p-4 sm:p-5 rounded-3xl border transition duration-200 ${
                          isCurrent
                            ? 'bg-white border-indigo-200 shadow-xs'
                            : 'bg-white/80 border-[#E7E5E0] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                                done
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isCurrent
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : 'bg-stone-100 text-stone-500'
                              }`}
                            >
                              {done ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1C1917] text-sm sm:text-base">{s.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                                {s.subtitle} · {exoCount} exercices
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStepId(s.id)}
                            className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                              isCurrent
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {done ? 'Refaire' : isCurrent && progress.completedSteps.length > 0 ? 'Reprendre' : 'Commencer'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 text-center">
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="text-xs text-stone-400 hover:text-stone-600 transition py-2"
                    >
                      Réinitialiser ma progression ({topic === 'natures' ? 'Histoire' : topic === 'phrases' ? 'Géographie' : 'EMC'})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E7E5E0] text-xs">
                      <span className="text-stone-600">Remettre à zéro ce chapitre ?</span>
                      <button onClick={handleReset} className="font-semibold text-rose-600 hover:underline">
                        Oui
                      </button>
                      <button onClick={() => setConfirmReset(false)} className="text-stone-400 hover:text-stone-600">
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'fiches' && <SheetsView topic={topic} />}

            {tab === 'examen' && (
              <ExamIntroView
                evaluations={allProgress.evaluations}
                onStart={handleStartEvaluation}
              />
            )}

            {tab === 'epreuve' && <EpreuveView />}
          </main>

          {/* BARRE DE NAVIGATION MOBILE FIXE EN BAS (3 ONGLETS) */}
          <nav
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            aria-label="Navigation mobile"
          >
            <div className="grid grid-cols-4 gap-1 max-w-md mx-auto">
              {[
                { id: 'parcours', label: 'Parcours', Icon: Map },
                { id: 'fiches', label: 'Fiches', Icon: BookOpen },
                { id: 'examen', label: 'Examen', Icon: GraduationCap },
                { id: 'epreuve', label: 'Sujets', Icon: PenTool }
              ].map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition active:scale-95 ${
                      active ? 'text-indigo-600 bg-indigo-50/70 font-semibold' : 'text-stone-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* MODAL CLÉ API & PARTAGE P2P */}
      {showKeyModal && (
        <ApiKeyP2PModal
          apiKey={apiKey}
          onSaveKey={handleUpdateApiKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}

      {/* ASSISTANT DISCRET */}
      <FloatingAssistant
        topic={examConfig?.mode === 'phrases' || examConfig?.mode === 'physique' || examConfig?.mode === 'natures' ? examConfig.mode : topic}
        liveContext={liveContext}
        progress={assistantProgress}
        onRecordResult={recordResult}
        apiKey={apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />
    </div>
  );
}


// ============================================================================
// 7. BLOC DE CORRECTION PÉDAGOGIQUE + FICHE INTÉGRÉE
// ============================================================================

function InlineSheetDrawer({ natureId }) {
  const [open, setOpen] = useState(false);
  const sheet = ALL_SHEETS.find((s) => s.id === natureId);
  if (!sheet) return null;

  const categoryLabels = {
    variable: 'Histoire, géographie, EMC',
    invariable: 'Histoire, géographie, EMC',
    type: 'Histoire, géographie, EMC',
    forme: 'Histoire, géographie, EMC'
  };

  return (
    <div className="pt-2 border-t border-black/5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
      >
        <BookOpen className="w-3.5 h-3.5" />
        {open ? 'Masquer la fiche liée' : `Voir la fiche liée (${sheet.name})`}
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] space-y-3 text-left">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {categoryLabels[sheet.category] || 'Fiche'} — {sheet.name}
            </div>
            <p className="text-xs text-stone-600 mt-1">{sheet.summary}</p>
          </div>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {sheet.items.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                <div className="font-semibold text-[#1C1917]">
                  {it.title} <span className="font-normal text-stone-500">— {it.desc}</span>
                </div>
                <div className="font-mono text-[11px] text-stone-700">{it.words}</div>
                <div className="italic text-stone-500">Ex : {it.example}</div>
              </div>
            ))}
          </div>
          {sheet.pitfalls && (
            <div className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              <strong>Piège à éviter :</strong> {sheet.pitfalls}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackBlock({ isCorrect, correctLabel, explanationRight, explanationWrong, testTip, natureId, onContinue, continueLabel = 'Continuer (Entrée)' }) {
  return (
    <div
      className={`rounded-3xl p-5 border space-y-3.5 ${
        isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1.5 flex-1">
          <div className={`font-bold ${isCorrect ? 'text-emerald-900' : 'text-amber-950'}`}>
            {isCorrect ? 'Bonne réponse ! Pourquoi tu as eu bon :' : `Pas tout à fait — Bonne réponse : ${correctLabel}`}
          </div>
          {isCorrect ? (
            <p className="text-stone-700 leading-relaxed">{explanationRight}</p>
          ) : (
            <div className="space-y-1.5 text-stone-700 leading-relaxed">
              <p>{explanationWrong}</p>
              <p className="text-stone-800"><strong>Pourquoi « {correctLabel} » :</strong> {explanationRight}</p>
            </div>
          )}
          {testTip && (
            <div className="text-xs font-medium text-stone-700 bg-white/80 px-3 py-2 rounded-xl border border-black/5">
              💡 <strong>Test infaillible :</strong> {testTip}
            </div>
          )}
        </div>
      </div>

      <InlineSheetDrawer natureId={natureId} />

      <button
        onClick={onContinue}
        className={`w-full py-3.5 sm:py-3 rounded-2xl font-semibold text-sm text-white transition active:scale-[0.98] ${
          isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1C1917] hover:bg-stone-800'
        }`}
      >
        {continueLabel === 'Continuer (Entrée)' ? (
          <>
            Continuer <span className="hidden sm:inline">(Entrée)</span>
          </>
        ) : (
          continueLabel
        )}
      </button>
    </div>
  );
}



// ============================================================================
// 8. LECTEUR D'ÉTAPE (MODE FOCUS + COUPLES D'OPPOSÉS + ARDOISE + BOUCLE ERREURS)
// ============================================================================

function StepPlayer({ step, totalSteps, onClose, onComplete, onRecordResult, onContextChange, onNextStep }) {
  const [queue, setQueue] = useState(() => step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false })));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [axesSelection, setAxesSelection] = useState({});
  const [axesSubmitted, setAxesSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [ardoiseRevealed, setArdoiseRevealed] = useState(false);
  const [ardoiseChecked, setArdoiseChecked] = useState({});
  const [ardoiseTimerOn, setArdoiseTimerOn] = useState(false);
  const [ardoiseSeconds, setArdoiseSeconds] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState({});

  useEffect(() => {
    setQueue(step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false })));
    setIndex(0);
    setFinished(false);
    setSelectedOpt(null);
    setAxesSelection({});
    setAxesSubmitted(false);
    setShowHint(false);
    setArdoiseRevealed(false);
    setArdoiseChecked({});
    setArdoiseTimerOn(false);
    setArdoiseSeconds(0);
    setFirstTryCorrect(0);
    setSeenIds({});
  }, [step]);

  const card = queue[index];
  const interactiveTotal = useMemo(() => step.cards.filter((c) => c.type !== 'memo').length, [step.cards]);

  useEffect(() => {
    if (!ardoiseTimerOn || ardoiseRevealed || card?.type !== 'ardoise') return;
    const id = setInterval(() => setArdoiseSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ardoiseTimerOn, ardoiseRevealed, card]);

  useEffect(() => {
    if (finished || !card) {
      onContextChange({ screen: `Étape ${step.id} terminée (${step.title})`, exercise: null });
      return;
    }
    if (card.type === 'memo') {
      onContextChange({ screen: `Étape ${step.id} : ${step.title} (Mémo)`, exercise: { type: 'memo', sentence: card.title || step.title, target: step.title, prompt: 'Mémo affiché à l\'écran', options: [], userChoice: null, correctAnswer: card.body || card.text || '' } });
      return;
    }
    if (card.type === 'ardoise') {
      onContextChange({
        screen: `Étape ${step.id} : ${step.title} (Exercice sur ardoise)`,
        exercise: { type: 'ardoise', sentence: card.prompt, target: card.title, prompt: card.prompt, options: card.checklist, userChoice: null, correctAnswer: card.checklist.join(' ; ') }
      });
      return;
    }
    if (card.type === 'axes') {
      const expectedStr = formatAxesSummary(card.axes);
      const userStr = axesSubmitted
        ? formatAxesSummary(card.axes, axesSelection)
        : null;
      onContextChange({
        screen: `Étape ${step.id} : ${step.title}`,
        exercise: {
          type: 'axes',
          sentence: card.sentence || '',
          target: '',
          prompt: card.prompt,
          options: card.axes.map((a) => a.options.join(' / ')),
          userChoice: userStr,
          correctAnswer: expectedStr,
          explanation: card.explanationRight
        }
      });
      return;
    }
    const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
    const optionsList = card.type === 'clickword' ? card.tokens : card.options;
    onContextChange({
      screen: `Étape ${step.id} : ${step.title}`,
      exercise: {
        type: card.type,
        sentence: card.type === 'duel' ? `A : ${card.sentenceA} | B : ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || '',
        target: card.target || card.word || '',
        prompt: card.prompt,
        options: optionsList,
        userChoice: selectedOpt !== null ? optionsList[selectedOpt] : null,
        correctAnswer: optionsList[correctIdx],
        explanation: card.explanationRight
      }
    });
  }, [step, card, finished, selectedOpt, axesSubmitted, axesSelection, onContextChange]);

  const goNext = useCallback(
    (shouldRepeat = false) => {
      let nextQueue = queue;
      if (shouldRepeat && card) {
        nextQueue = [...queue, { ...card, _uid: `${card._uid}_r${queue.length}`, _isRetry: true }];
        setQueue(nextQueue);
      }
      if (index + 1 >= nextQueue.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((i) => i + 1);
        setSelectedOpt(null);
        setAxesSelection({});
        setAxesSubmitted(false);
        setShowHint(false);
        setArdoiseRevealed(false);
        setArdoiseChecked({});
        setArdoiseTimerOn(false);
        setArdoiseSeconds(0);
      }
    },
    [queue, card, index, onComplete]
  );

  const handleArdoiseDecision = useCallback(
    (isMastered) => {
      if (!card) return;
      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isMastered) setFirstTryCorrect((n) => n + 1);
      }
      onRecordResult(
        card.natureId,
        isMastered,
        !isMastered
          ? {
              sentence: card.prompt,
              target: card.title,
              chosen: 'À revoir sur ardoise',
              correct: card.checklist[0] || card.title,
              natureId: card.natureId
            }
          : null
      );
      goNext(!isMastered);
    },
    [card, seenIds, onRecordResult, goNext]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (selectedOpt !== null || !card) return;
      setSelectedOpt(choiceIdx);
      const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
      const isRight = choiceIdx === correctIdx;
      const optionsList = card.type === 'clickword' ? card.tokens : card.options;

      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isRight) setFirstTryCorrect((n) => n + 1);
      }

      onRecordResult(
        card.natureId,
        isRight,
        !isRight
          ? {
              sentence: card.type === 'duel' ? `${card.sentenceA} / ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || card.prompt,
              target: card.target || card.word || '',
              chosen: optionsList[choiceIdx],
              correct: optionsList[correctIdx],
              natureId: card.natureId
            }
          : null
      );
    },
    [selectedOpt, card, seenIds, onRecordResult]
  );

  const allAxesPicked =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((_, idx) => axesSelection[idx] !== undefined);

  const axesAllRight =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

  const handleSubmitAxes = useCallback(() => {
    if (!card || card.type !== 'axes' || axesSubmitted || !allAxesPicked) return;
    setAxesSubmitted(true);
    const isRight = card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

    const baseId = card._uid.split('_r')[0];
    if (!seenIds[baseId]) {
      setSeenIds((prev) => ({ ...prev, [baseId]: true }));
      if (isRight) setFirstTryCorrect((n) => n + 1);
    }

    onRecordResult(
      card.natureId,
      isRight,
      !isRight
        ? {
            sentence: card.sentence,
            target: card.prompt,
            chosen: formatAxesSummary(card.axes, axesSelection),
            correct: formatAxesSummary(card.axes),
            natureId: card.natureId
          }
        : null
    );
  }, [card, axesSubmitted, allAxesPicked, axesSelection, seenIds, onRecordResult]);

  useEffect(() => {
    if (finished || !card) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (card.type === 'memo' && e.key === 'Enter') {
        e.preventDefault();
        goNext(false);
        return;
      }
      if (card.type === 'axes') {
        if (e.key.toLowerCase() === 'h' && !axesSubmitted && card.hint) {
          e.preventDefault();
          setShowHint((h) => !h);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!axesSubmitted && allAxesPicked) handleSubmitAxes();
          else if (axesSubmitted) goNext(!axesAllRight);
        }
        return;
      }
      if (e.key.toLowerCase() === 'h' && selectedOpt === null && card.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if ((card.type === 'qcm' || card.type === 'duel') && selectedOpt === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < card.options.length) handleAnswer(idx);
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
        goNext(selectedOpt !== correctIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, card, selectedOpt, axesSubmitted, allAxesPicked, axesAllRight, goNext, handleAnswer, handleSubmitAxes]);

  const progressPct = finished ? 100 : Math.round((index / queue.length) * 100);
  const correctIdx =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.correctIndex : card.answer
      : -1;
  const optionsList =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.tokens : card.options
      : [];
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-20">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? queue.length : index + 1}/{queue.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-6 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1C1917]">Étape {step.id} terminée !</h2>
                <p className="text-sm text-stone-500 mt-1">
                  Réussi du premier coup : {firstTryCorrect} / {interactiveTotal}
                </p>
              </div>
              <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                <button
                  onClick={onNextStep}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  {step.id < totalSteps ? 'Étape suivante' : 'Passer à l\'Examen'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl text-stone-500 hover:bg-stone-100 text-sm font-medium transition">
                  Retour au parcours
                </button>
              </div>
            </div>
          ) : card.type === 'memo' ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {card.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917]">{card.title}</h2>
              <p className="text-sm sm:text-base text-stone-700 whitespace-pre-line leading-relaxed">
                {card.body}
              </p>
              {card.tip && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex gap-3 text-sm text-amber-900">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{card.tip}</span>
                </div>
              )}
              <button
                onClick={() => goNext(false)}
                className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition inline-flex items-center justify-center gap-2"
              >
                Commencer les exercices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : card.type === 'ardoise' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit cet exercice sur ardoise pour bien ancrer
                </div>
              )}
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <PenTool className="w-3.5 h-3.5" /> {card.title}
                  </span>

                  {!ardoiseRevealed && (
                    <button
                      type="button"
                      onClick={() => setArdoiseTimerOn((t) => !t)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                        ardoiseTimerOn
                          ? 'bg-stone-100 border-stone-300 text-[#1C1917]'
                          : 'bg-white border-[#E7E5E0] text-stone-400 hover:text-stone-600'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      {ardoiseTimerOn ? formatTime(ardoiseSeconds) : 'Chrono'}
                    </button>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed whitespace-pre-line">{card.prompt}</p>

                {!ardoiseRevealed ? (
                  <button
                    onClick={() => setArdoiseRevealed(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    J'ai écrit sur mon ardoise — Vérifier
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-[#E7E5E0]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Coche ce que tu as bien écrit sur ton ardoise :
                    </div>
                    <div className="space-y-2">
                      {card.checklist.map((item, idx) => {
                        const isChecked = Boolean(ardoiseChecked[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setArdoiseChecked((c) => ({ ...c, [idx]: !c[idx] }))}
                            className={`w-full text-left p-3.5 rounded-2xl border text-sm transition flex items-start gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                                : 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-700 hover:border-stone-300'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {card.tip && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                        💡 {card.tip}
                      </div>
                    )}

                    <InlineSheetDrawer natureId={card.natureId} />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleArdoiseDecision(false)}
                        className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-sm transition"
                      >
                        À revoir
                      </button>
                      <button
                        onClick={() => handleArdoiseDecision(true)}
                        className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        C'est bon !
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : card.type === 'axes' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 shadow-xs">
                <QuestionImage image={card.image} imageAlt={card.imageAlt} />
                <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-2 leading-relaxed">
                  {card.sentence}
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-600 text-center">{card.prompt}</p>

                <div className="space-y-2.5">
                  {card.axes.map((ax, axIdx) => {
                    const picked = axesSelection[axIdx];
                    const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                    return (
                      <div key={axIdx} className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                          {ax.label}
                        </div>
                        <div className={`grid ${cols} gap-2`}>
                          {ax.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            let cls = isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                              : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40';
                            if (axesSubmitted) {
                              if (optIdx === ax.answer) {
                                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected) {
                                cls = 'bg-amber-50 border-amber-400 text-amber-950 line-through';
                              } else {
                                cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={axesSubmitted}
                                onClick={() => setAxesSelection((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!axesSubmitted && (
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      disabled={!allAxesPicked}
                      onClick={handleSubmitAxes}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Valider mes choix
                    </button>

                    {card.hint && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {showHint ? (
                            'Masquer l\'indice'
                          ) : (
                            <>
                              Indice & méthode <span className="hidden sm:inline">(H)</span>
                            </>
                          )}
                        </button>
                        {showHint && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                            <strong>Méthode :</strong> {card.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {axesSubmitted && (
                <FeedbackBlock
                  isCorrect={axesAllRight}
                  correctLabel={formatAxesSummary(card.axes)}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(!axesAllRight)}
                />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs">
                <QuestionImage image={card.image} imageAlt={card.imageAlt} />
                {card.type === 'duel' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 text-center">
                      Duel de piège{card.word ? ` — Indice : « ${card.word} »` : ''}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">A</span>
                      {renderHighlighted(card.sentenceA, card.word)}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">B</span>
                      {renderHighlighted(card.sentenceB, card.word)}
                    </div>
                  </div>
                )}

                {card.type === 'qcm' && card.sentence && (
                  <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                    {renderHighlighted(card.sentence, card.target)}
                  </div>
                )}

                <p className="text-base font-semibold text-stone-700 text-center">{card.prompt}</p>

                {(card.type === 'qcm' || card.type === 'duel') && (
                  <div className="space-y-2.5">
                    {card.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50/30';
                      if (answered) {
                        if (idx === card.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (idx === selectedOpt) cls = 'bg-amber-50 border-amber-400 text-amber-950';
                        else cls = 'bg-white border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition active:scale-[0.99] flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {card.type === 'clickword' && (
                  <div className="flex flex-wrap justify-center gap-2.5 py-3">
                    {card.tokens.map((tok, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50';
                      if (answered) {
                        if (idx === card.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                        else if (idx === selectedOpt) cls = 'bg-amber-100 border-amber-400 text-amber-950';
                        else cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`px-4 py-2.5 rounded-2xl border text-lg font-medium transition ${cls}`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOpt === null && card.hint && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {showHint ? (
                        'Masquer l\'indice'
                      ) : (
                        <>
                          Indice & méthode <span className="hidden sm:inline">(H)</span>
                        </>
                      )}
                    </button>
                    {showHint && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                        <strong>Méthode :</strong> {card.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedOpt !== null && (
                <FeedbackBlock
                  isCorrect={selectedOpt === correctIdx}
                  correctLabel={optionsList[correctIdx]}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(selectedOpt !== correctIdx)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 9. ONGLET FICHES (ACCORDÉON + MODE MASQUER + 4 COUPLES + EMPHATIQUE)
// ============================================================================


function SheetsView({ topic }) {
  const [openId, setOpenId] = useState(null);
  const [hideMode, setHideMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setOpenId(null);
    setRevealed({});
  }, [topic]);

  const toggleRow = (key) => {
    if (!hideMode) return;
    setRevealed((r) => ({ ...r, [key]: !r[key] }));
  };

  const sheetsSource = topic === 'natures' ? NATURES_SHEETS : topic === 'phrases' ? PHRASES_SHEETS : MUSIQUE_SHEETS;
  const pitfallsSource = topic === 'natures' ? CLASSIC_PITFALLS_MEMO : topic === 'phrases' ? PHRASES_PITFALLS_MEMO : MUSIQUE_PITFALLS_MEMO;

  const renderGroup = (title, colorClass, category) => (
    <div className="space-y-3">
      <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${colorClass}`}>{title}</h2>
      <div className="space-y-2.5">
        {sheetsSource.filter((s) => s.category === category).map((sheet) => {
          const isOpen = openId === sheet.id;
          return (
            <div key={sheet.id} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : sheet.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
              >
                <div className="pr-2">
                  <div className="font-semibold text-[#1C1917]">{sheet.name}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{sheet.summary}</div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
                  {sheet.cours && (
                    <div className="space-y-3 pb-2">
                      {sheet.cours.split('\n\n').map((para, pi) => (
                        <p key={pi} className="text-sm sm:text-base text-stone-700 leading-relaxed">{para}</p>
                      ))}
                    </div>
                  )}
                  {sheet.pitfalls && (
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                      <strong>Piège à éviter :</strong> {sheet.pitfalls}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Fiches de cours</h1>
          <p className="text-sm text-stone-500 mt-1">
            100 % fidèles à tes cours d'histoire-géographie-EMC ({topic === 'natures' ? 'Histoire' : topic === 'phrases' ? 'Géographie' : 'EMC'}).
          </p>
        </div>
        <button
          onClick={() => {
            setHideMode((h) => !h);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
            hideMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-stone-600 border-[#E7E5E0] hover:border-stone-300'
          }`}
        >
          {hideMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Mode révision {hideMode ? 'actif' : '(masquer)'}
        </button>
      </div>

      {topic === 'natures' ? (
        <>
          {renderGroup('Origines, paléolithique, néolithique, écritures', 'text-indigo-600', 'variable')}
          {renderGroup('Grèce, Athènes, Rome et romanisation', 'text-emerald-600', 'invariable')}
        </>
      ) : topic === 'physique' ? (
        <>
          {renderGroup('Société, règles, représentation, République', 'text-indigo-600', 'variable')}
          {renderGroup('Laïcité, vie privée, solidarité', 'text-emerald-600', 'invariable')}
        </>
      ) : (
        <>
          {renderGroup('Habiter, densités et milieux à contraintes', 'text-indigo-600', 'variable')}
          {renderGroup('Métropoles et littoraux', 'text-emerald-600', 'invariable')}
        </>
      )}

      <div className="space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 px-1">
          {topic === 'natures'
            ? 'Mémo des pièges classiques (Histoire)'
            : topic === 'phrases'
            ? 'Mémo des pièges classiques (Géographie)'
            : 'Mémo des pièges classiques (EMC)'}
        </h2>
        <div className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
          <button
            onClick={() => setOpenId(openId === 'pitfalls' ? null : 'pitfalls')}
            className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
          >
            <div>
              <div className="font-semibold text-[#1C1917]">
                {topic === 'natures' ? 'Les pièges incontournables en histoire' : topic === 'phrases' ? 'Les pièges incontournables en géographie' : 'Les pièges incontournables en EMC'}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {topic === 'natures'
                  ? '476 ap. J.-C., alphabet et écriture, colonie indépendante, démocratie limitée...'
                  : topic === 'phrases'
                  ? 'faible densité et vide, littoral et côte, mégapole et mégalopole...'
                  : 'laïcité et athéisme, liberté et licence, règle et loi, solidarité...'}
              </div>
            </div>
            {openId === 'pitfalls' ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {openId === 'pitfalls' && (
            <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
              {pitfallsSource.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                  <div className="font-bold text-indigo-800">{p.word}</div>
                  <div className="text-stone-700">• {p.caseA}</div>
                  <div className="text-stone-700">• {p.caseB}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// ONGLET SUJETS BLANCS : méthodologie de l'épreuve + sujets rédigés corrigés
// ============================================================================

function EpreuveView() {
  const [sujetId, setSujetId] = useState(SUJETS_BLANCS[0].id);
  const [openMetho, setOpenMetho] = useState(0);
  const [revealed, setRevealed] = useState({});
  const sujet = SUJETS_BLANCS.find((s) => s.id === sujetId) || SUJETS_BLANCS[0];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Méthodologie de l'épreuve</h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Trois exercices rédigés : EMC 5 points, histoire 5 points, géographie 10 points avec documents.
        </p>
      </div>

      <div className="space-y-2.5">
        {METHODOLOGIE.map((m, i) => (
          <div key={m.title} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
            <button
              onClick={() => setOpenMetho(openMetho === i ? -1 : i)}
              className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
            >
              <span className="font-semibold text-[#1C1917] text-sm sm:text-base">{m.title}</span>
              {openMetho === i ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
            </button>
            {openMetho === i && (
              <div className="px-5 pb-5 space-y-3">
                {m.body.split('\n\n').map((para, pi) => (
                  <p key={pi} className="text-sm sm:text-base text-stone-700 leading-relaxed">{para}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Sujets blancs corrigés</h2>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Rédige ta réponse de mémoire, sur ardoise ou dans le cadre, puis révèle la correction modèle.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
        {SUJETS_BLANCS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => { setSujetId(s.id); setRevealed({}); }}
            className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
              sujetId === s.id ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-[#1C1917]'
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      <p className="text-xs sm:text-sm text-stone-500">{sujet.subtitle}</p>

      {sujet.exercices.map((ex) => (
        <div key={ex.title} className="space-y-3">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-bold text-[#1C1917] text-base sm:text-lg">{ex.title}</h3>
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full shrink-0">{ex.points}</span>
          </div>
          {ex.questions.map((qq, qi) => {
            const key = `${sujet.id}-${ex.title}-${qi}`;
            const open = Boolean(revealed[key]);
            return (
              <div key={key} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-3">
                <p className="text-sm sm:text-base font-medium text-[#1C1917] leading-relaxed">
                  {qq.q} <span className="text-xs text-stone-400">({qq.points})</span>
                </p>
                {qq.documents && (
                  <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5">
                    {qq.documents.split('\n\n').map((para, pi) => (
                      <p key={pi} className="text-xs sm:text-sm text-stone-700 leading-relaxed">{para}</p>
                    ))}
                  </div>
                )}
                <textarea
                  rows={5}
                  placeholder="Rédige ta réponse ici, de mémoire : définition, explication, exemples précis…"
                  className="w-full rounded-2xl border border-[#E7E5E0] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-300"
                />
                <button
                  type="button"
                  onClick={() => setRevealed((r) => ({ ...r, [key]: !open }))}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {open ? 'Masquer la correction modèle' : 'Révéler la correction modèle'}
                </button>
                {open && (
                  <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 space-y-2.5">
                    {qq.correction.split('\n\n').map((para, pi) => (
                      <p key={pi} className="text-sm text-stone-800 leading-relaxed">{para}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// 10. ONGLET EXAMEN (3 ÉVALUATIONS SIMPLES + BARRE DE CHARGEMENT)
// ============================================================================

function ExamLoadingScreen({ title, done, onCancel }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done]);

  const statusText = done
    ? 'Prêt !'
    : seconds < 8
    ? 'Analyse du parcours…'
    : seconds < 25
    ? 'Création du nouveau questionnaire…'
    : 'Vérification des questions et corrigés…';

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1 text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {title}
          </div>
          <h2 className="text-xl font-bold text-[#1C1917]">
            Préparation de l'évaluation
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-stone-200 border-t-indigo-600 animate-spin" />
          <div className="text-xs text-stone-500">
            {statusText}
          </div>
          {!done && seconds >= 30 && (
            <div className="text-[11px] text-stone-400 text-center">
              Ça peut prendre un moment, l'IA rédige et vérifie chaque question.
            </div>
          )}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl text-xs font-medium text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

function ExamIntroView({ evaluations, onStart }) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Évaluations /20</h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          20 questions par évaluation, avec correction détaillée et fiches liées.
        </p>
      </div>

      <div className="space-y-3">
        {EVAL_CATALOG.map((item, idx) => {
          const meta = evaluations?.[item.id] || DEFAULT_EVAL_META;
          const doneOnce = (meta.attempts || 0) > 0;
          const isGeneral = item.id === 'general';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition duration-200 ${
                isGeneral
                  ? 'bg-white border-indigo-200 shadow-xs'
                  : 'bg-white/90 border-[#E7E5E0] hover:bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                      doneOnce
                        ? 'bg-emerald-100 text-emerald-700'
                        : isGeneral
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {doneOnce ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#1C1917] text-sm sm:text-base">
                        {item.title}
                      </span>
                      {meta.bestScore !== null && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          Record : {meta.bestScore}/20
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onStart(item.id)}
                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                    isGeneral
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-[#1C1917] hover:bg-stone-800 text-white'
                  }`}
                >
                  {doneOnce ? 'Nouveau sujet' : 'Commencer'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



function isExamAnswerCorrect(item, ans) {
  if (!item) return false;
  if (item.type === 'axes') {
    if (!ans || typeof ans !== 'object') return false;
    return item.axes.every((ax, idx) => ans[idx] === ax.answer);
  }
  return ans === item.answer;
}

function ExamPlayer({
  mode,
  examTitle,
  initialQuestions: rawQuestions,
  isRetryErrors,
  onClose,
  onRecordResult,
  onContextChange,
  onFinish,
  onRetryErrors,
  onNewEvaluation
}) {
  const initialQuestions = useMemo(() => (rawQuestions || []).map(shuffleCard), [rawQuestions]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draftAxes, setDraftAxes] = useState({});
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctionMode, setCorrectionMode] = useState(null); // 'immediate' | 'end'
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setDraftAxes({});
    setFinished(false);
    setShowHint(false);
    setCorrectionMode(null);
    setFeedback(null);
  }, [initialQuestions]);

  const q = initialQuestions[index];
  const getQuestionPrompt = useCallback((item) => {
    if (item?.prompt) return item.prompt;
    if (item?.target) return `À propos de « ${item.target} » : quelle est la bonne réponse ?`;
    return 'Quelle est la bonne réponse ?';
  }, []);

  useEffect(() => {
    if (finished || !q) {
      onContextChange({ screen: `Évaluation « ${examTitle} » terminée`, exercise: null });
      return;
    }
    const isAxes = q.type === 'axes';
    onContextChange({
      screen: `Évaluation « ${examTitle} » (Question ${index + 1}/${initialQuestions.length})`,
      exercise: {
        type: isAxes ? 'axes' : 'exam',
        sentence: q.sentence,
        target: q.target || '',
        prompt: getQuestionPrompt(q),
        options: isAxes ? q.axes.map((a) => a.options.join(' / ')) : q.options,
        userChoice: null,
        correctAnswer: isAxes ? formatAxesSummary(q.axes) : q.options[q.answer],
        explanation: q.expRight
      }
    });
  }, [finished, q, index, initialQuestions.length, examTitle, onContextChange, getQuestionPrompt]);

  const advanceWithAnswer = useCallback(
    (recordedAns, isRight, chosenStr, correctStr) => {
      onRecordResult(
        q.natureId,
        isRight,
        !isRight
          ? {
              sentence: q.sentence,
              target: q.target || getQuestionPrompt(q),
              chosen: chosenStr,
              correct: correctStr,
              natureId: q.natureId
            }
          : null
      );
      const updated = { ...answers, [index]: recordedAns };
      setAnswers(updated);
      if (correctionMode === 'immediate') {
        setFeedback({ isRight, chosenStr, correctStr });
        return;
      }
      setDraftAxes({});
      setShowHint(false);
      if (index + 1 >= initialQuestions.length) {
        const finalScore = initialQuestions.reduce(
          (acc, item, i) => acc + (isExamAnswerCorrect(item, updated[i]) ? 1 : 0),
          0
        );
        setFinished(true);
        onFinish(finalScore);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [answers, index, initialQuestions, q, onFinish, onRecordResult, getQuestionPrompt, correctionMode]
  );

  const continueAfterFeedback = useCallback(() => {
    setFeedback(null);
    setDraftAxes({});
    setShowHint(false);
    if (index + 1 >= initialQuestions.length) {
      const finalScore = initialQuestions.reduce(
        (acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0),
        0
      );
      setFinished(true);
      onFinish(finalScore);
    } else {
      setIndex((i) => i + 1);
    }
  }, [answers, index, initialQuestions, onFinish]);

  const handlePick = useCallback(
    (optIdx) => {
      const isRight = optIdx === q.answer;
      advanceWithAnswer(optIdx, isRight, q.options[optIdx], q.options[q.answer]);
    },
    [q, advanceWithAnswer]
  );

  const allDraftAxesPicked =
    q?.type === 'axes' &&
    Array.isArray(q.axes) &&
    q.axes.every((_, idx) => draftAxes[idx] !== undefined);

  const handleSubmitDraftAxes = useCallback(() => {
    if (!q || q.type !== 'axes' || !allDraftAxesPicked) return;
    const isRight = q.axes.every((ax, idx) => draftAxes[idx] === ax.answer);
    const chosenStr = formatAxesSummary(q.axes, draftAxes);
    const correctStr = formatAxesSummary(q.axes);
    advanceWithAnswer({ ...draftAxes }, isRight, chosenStr, correctStr);
  }, [q, allDraftAxesPicked, draftAxes, advanceWithAnswer]);

  useEffect(() => {
    if (finished || !q || correctionMode === null) return;
    const onKeyDown = (e) => {
      if (feedback) {
        if (e.key === 'Enter') {
          e.preventDefault();
          continueAfterFeedback();
        }
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if (q.type === 'axes') {
        if (e.key === 'Enter' && allDraftAxesPicked) {
          e.preventDefault();
          handleSubmitDraftAxes();
        }
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) handlePick(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, q, allDraftAxesPicked, handlePick, handleSubmitDraftAxes, correctionMode, feedback, continueAfterFeedback]);

  const score = initialQuestions.reduce((acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0), 0);
  const wrongItems = initialQuestions.filter((item, i) => !isExamAnswerCorrect(item, answers[i]));
  const progressPct = finished ? 100 : Math.round(((index + 1) / initialQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-24">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? initialQuestions.length : index + 1}/{initialQuestions.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {isRetryErrors ? 'Rattrapage des erreurs' : examTitle}
                </div>
                <div className="text-5xl font-bold text-indigo-600">
                  {score} <span className="text-2xl text-stone-300">/ {initialQuestions.length}</span>
                </div>
                <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                  {wrongItems.length > 0 && (
                    <button
                      onClick={() => onRetryErrors(wrongItems)}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rejouer uniquement mes erreurs ({wrongItems.length})
                    </button>
                  )}
                  <button
                    onClick={onNewEvaluation}
                    className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Nouvelle évaluation
                  </button>
                  <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-stone-500 hover:text-stone-800 text-sm transition">
                    Retour aux évaluations
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-500 px-1">Correction détaillée</h3>
                {initialQuestions.map((item, i) => {
                  const isOk = isExamAnswerCorrect(item, answers[i]);
                  const isAxes = item.type === 'axes';
                  const userLabel = isAxes
                    ? formatAxesSummary(item.axes, answers[i])
                    : item.options[answers[i]];
                  const correctLabel = isAxes
                    ? formatAxesSummary(item.axes)
                    : item.options[item.answer];
                  return (
                    <div key={i} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-medium text-[#1C1917]">{renderHighlighted(item.sentence, item.target)}</div>
                        {isOk ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-amber-600 shrink-0" />}
                      </div>
                      {item.prompt && <div className="text-xs text-stone-500">{item.prompt}</div>}
                      {!isOk && <div className="text-xs text-amber-800">Ta réponse : {userLabel}</div>}
                      <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {correctLabel}</div>
                      <p className="text-xs text-stone-600">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
                      <div className="text-xs text-stone-500">💡 {item.testTip}</div>
                      <InlineSheetDrawer natureId={item.natureId} />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : correctionMode === null ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-5 shadow-xs text-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">{examTitle}</div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Comment veux-tu la correction ?</h2>
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => setCorrectionMode('immediate')}
                  className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition text-left"
                >
                  Au fur et à mesure
                  <span className="block text-xs font-normal text-indigo-100 mt-0.5">Tu vois la bonne réponse et l'explication après chaque question, pour apprendre de tes erreurs tout de suite.</span>
                </button>
                <button
                  onClick={() => setCorrectionMode('end')}
                  className="w-full py-4 px-5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition text-left"
                >
                  À la fin, comme un vrai examen
                  <span className="block text-xs font-normal text-stone-300 mt-0.5">Aucun retour avant la dernière question, puis la correction détaillée complète.</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
              {mode === 'general' && (
                <div className="text-center">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[11px] font-medium">
                    {PHRASES_SHEET_IDS.has(q.natureId) ? 'Géographie' : MUSIQUE_SHEET_IDS.has(q.natureId) ? 'EMC' : 'Histoire'}
                  </span>
                </div>
              )}
              <QuestionImage image={q.image} imageAlt={q.imageAlt} />
              <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                {renderHighlighted(q.sentence, q.target)}
              </div>
              <p className="text-sm font-semibold text-stone-500 text-center">
                {getQuestionPrompt(q)}
              </p>

              {q.type === 'axes' ? (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    {q.axes.map((ax, axIdx) => {
                      const picked = draftAxes[axIdx];
                      const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                      return (
                        <div key={axIdx} className="space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                            {ax.label}
                          </div>
                          <div className={`grid ${cols} gap-2`}>
                            {ax.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={!!feedback}
                                  onClick={() => setDraftAxes((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                  className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${
                                    feedback && optIdx === ax.answer
                                      ? 'bg-emerald-600 border-emerald-600 text-white font-semibold shadow-xs'
                                      : feedback && isSelected
                                      ? 'bg-amber-500 border-amber-500 text-white font-semibold shadow-xs'
                                      : isSelected
                                      ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                                      : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!feedback && (
                  <button
                    type="button"
                    disabled={!allDraftAxesPicked}
                    onClick={handleSubmitDraftAxes}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    Valider mes choix
                  </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      disabled={!!feedback}
                      onClick={() => handlePick(idx)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition flex items-center justify-between gap-2 ${
                        feedback && idx === q.answer
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : feedback && answers[index] === idx
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-[#E7E5E0] hover:border-indigo-400 hover:bg-indigo-50/40 text-[#1C1917] active:scale-[0.99]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 text-sm ${feedback.isRight ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
                  <div className={`font-bold ${feedback.isRight ? 'text-emerald-800' : 'text-amber-800'}`}>
                    {feedback.isRight ? 'Exact !' : 'Pas tout à fait.'}
                  </div>
                  {!feedback.isRight && <div className="text-xs text-amber-800">Ta réponse : {feedback.chosenStr}</div>}
                  <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {feedback.correctStr}</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{feedback.isRight ? q.expRight : `${q.expWrong || ''} ${q.expRight || ''}`}</p>
                  {q.testTip && <div className="text-xs text-stone-500">💡 {q.testTip}</div>}
                  <button
                    onClick={continueAfterFeedback}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    {index + 1 >= initialQuestions.length ? 'Voir mon résultat' : 'Question suivante'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {q.hint && (
                <div className="pt-1 text-center">
                  <button onClick={() => setShowHint((h) => !h)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition">
                    <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Masquer l\'indice' : 'Indice & méthode (H)'}
                  </button>
                  {showHint && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                      <strong>Méthode :</strong> {q.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 11. ASSISTANT DISCRET (GÉNÉRATEUR DE QCM À LA VOLÉE + MARKDOWN PROPRE)
// ============================================================================

function ChatQcmCard({ qcm, onAnswered, onFollowUp }) {
  const [picked, setPicked] = useState(null);

  const handleChoose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswered(idx === qcm.correctIndex, qcm.options[idx]);
  };

  return (
    <div className="mt-2 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5 text-xs">
      {qcm.nature && (
        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          Exercice sur mesure · {qcm.nature}
        </div>
      )}
      {qcm.phrase && (
        <div className="text-sm font-medium text-[#1C1917] leading-relaxed">
          {renderEqualHighlighted(qcm.phrase)}
        </div>
      )}
      <div className="font-semibold text-stone-700">{renderInlineMarkdown(qcm.question)}</div>
      <div className="space-y-1.5">
        {qcm.options.map((opt, idx) => {
          let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400';
          if (picked !== null) {
            if (idx === qcm.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
            else if (idx === picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-white border-[#E7E5E0] text-stone-400';
          }
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-3 py-2 rounded-xl border transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2">
          <div
            className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
              picked === qcm.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {picked === qcm.correctIndex ? 'Bonne réponse !' : `Pas tout à fait — Bonne réponse : ${qcm.options[qcm.correctIndex]}`}
            </div>
            {qcm.explication && <MarkdownText text={qcm.explication} />}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFollowUp(`Crée-moi un autre QCM sur ce même point (${qcm.nature}) avec une nouvelle phrase.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Un autre sur ce point
            </button>
            <button
              type="button"
              onClick={() => onFollowUp(`Explique-moi autrement la règle de ce QCM (${qcm.nature}) avec une astuce simple.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Explique autrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


function UpdateDot() {
  const [updating, setUpdating] = useState(false);
  useEffect(() => {
    let alive = true;
    const repo = window.location.pathname.split('/').filter(Boolean)[0] || '';
    const check = async () => {
      try {
        const res = await fetch('https://valouche-22.github.io/Les-Maitres/status.json?t=' + Date.now(), { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (alive) setUpdating(Array.isArray(data.updating) && data.updating.includes(repo));
      } catch {}
    };
    check();
    const id = setInterval(check, 30000);
    return () => { alive = false; clearInterval(id); };
  }, []);
  if (!updating) return null;
  return <span title="Modification en cours sur cette plateforme" aria-label="Modification en cours" className="update-dot pointer-events-none" />;
}



function FloatingAssistant({ topic, liveContext, progress, onRecordResult, apiKey, onOpenKeyModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [blockedUntil, setBlockedUntil] = useState(0);
  const [nowTick, setNowTick] = useState(Date.now());
  useEffect(() => {
    if (!blockedUntil) return;
    const id = setInterval(() => setNowTick(Date.now()), 500);
    return () => clearInterval(id);
  }, [blockedUntil]);
  const blockSecondsLeft = Math.max(0, Math.ceil((blockedUntil - nowTick) / 1000));
  const isBlocked = blockSecondsLeft > 0;
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      rawText: 'Bonjour ! Je suis là si tu bloques sur un exercice d\'histoire, de géographie ou d\'EMC, si tu veux comprendre un piège ou t\'entraîner à rédiger une réponse. Définition d\'abord, puis explication et exemple précis.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur un exercice d\'histoire, de géographie ou d\'EMC, si tu veux comprendre un piège ou t\'entraîner à rédiger une réponse. Définition d\'abord, puis explication et exemple précis.' }]
    }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const buildSystemPrompt = useCallback(() => {
    const activeSteps = topic === 'natures' ? STEPS_DATA : topic === 'phrases' ? PHRASES_STEPS_DATA : MUSIQUE_STEPS_DATA;

    const statsEntries = Object.entries(progress.stats).map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, right: s.right, wrong: s.wrong, rate };
    });
    const weak = statsEntries.filter((e) => e.wrong > 0).sort((a, b) => a.rate - b.rate).slice(0, 3);

    const statsSummary = statsEntries.length
      ? statsEntries.map((e) => `${e.name}: ${e.right}/${e.right + e.wrong} (${e.rate}%)`).join(', ')
      : 'Aucune statistique enregistrée.';

    const weakSummary = weak.length
      ? weak.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
      : 'Aucune lacune détectée pour le moment.';

    const errorsSummary = progress.recentErrors.length
      ? progress.recentErrors
          .map((e, i) => `${i + 1}. "${e.sentence}" (cible: "${e.target}") -> choisi "${e.chosen}", attendu "${e.correct}" (${e.natureId})`)
          .join('\n')
      : 'Aucune erreur récente.';

    const currentExoSummary = liveContext.exercise
      ? `Exercice affiché : "${liveContext.exercise.sentence}" | Cible : "${liveContext.exercise.target}" | Consigne : "${liveContext.exercise.prompt}" | Choix : ${(liveContext.exercise.options || []).join(', ')} | Réponse élève : ${liveContext.exercise.userChoice || 'pas encore répondu'} | Bonne réponse : ${liveContext.exercise.correctAnswer}`
      : 'Aucun exercice affiché à l\'écran.';

    return `Tu es un tuteur d'histoire, de géographie et d'EMC calme, précis, concis et bienveillant intégré dans la plateforme "HGEMC Maître".
Tu aides un étudiant de L1 Licence professorat des écoles (ISFEC Bretagne) à réviser pour son évaluation écrite du 6 janvier 2027, qui porte uniquement sur les contenus notionnels CM2 (histoire), CM5 (géographie) et CM7 (EMC). Quand tu proposes un entraînement, reste sur le chapitre actif et les notions du cours ci-dessous, sans didactique ni méthodes des autres CM.
- Histoire (CM2) : humanité et civilisation ; hominisation, Lucy, Homo habilis, erectus, sapiens ; paléolithique, feu, art pariétal ; révolution néolithique et sédentarisation ; premiers États et écritures, Sumer, Hammurabi, Égypte, alphabet phénicien ; cités grecques et colonisation ; démocratie athénienne, Clisthène, Périclès, exclus ; Sparte, guerres médiques et du Péloponnèse ; Rome, République, guerre des Gaules, Empire, romanisation, Caracalla 212, chute 476 ap. J.-C.
- Géographie (CM5) : habiter et ses cinq piliers, milieu, mode de vie ; répartition mondiale et foyers ; faible densité et diagonale du vide ; milieux à contraintes ; métropolisation, fragmentation, gentrification, développement durable ; littoraux, littoralisation, conflits d'usage, risques et protection. L'activité New York est un exemple illustratif, ses chiffres ne sont pas à apprendre.
- EMC (CM7) : société et lien d'interdépendance, Durkheim ; règle, loi, droits et devoirs ; représentation et intérêt général ; valeurs et symboles de la République, citoyenneté ; laïcité, loi de 1905, charte de 2013 ; vie privée et numérique, CNIL, RGPD, majorité numérique à 15 ans ; solidarité.
- Chapitre actif : ${topic === 'natures' ? 'Histoire' : topic === 'phrases' ? 'Géographie' : 'EMC'}
- Épreuve : réponses rédigées, définir, dater, situer, expliquer, argumenter avec exemples précis ; géographie avec question sur documents.
Reste centré sur ce cours, mais accepte les connaissances générales vraiment liées au sujet sans bloquer au premier écart. Réponses claires, pas excessivement longues, mise en page simple, aucun tableau ni plan d'études non demandé. QCM seulement quand il aide, sur le chapitre actif.`;
  }, [topic, liveContext, progress]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading || isBlocked) return;

    const userMsg = { role: 'user', rawText: trimmed, segments: [{ type: 'text', content: trimmed }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      let replyRaw = await callGeminiWithBackoff(buildSystemPrompt(), newMessages.slice(-10), apiKey);
      const blockMatch = replyRaw.match(/\[\[BLOQUE:(30|60|180)\]\]/);
      if (blockMatch) {
        setBlockedUntil(Date.now() + Number(blockMatch[1]) * 1000);
        replyRaw = replyRaw.replace(/\[\[BLOQUE:(30|60|180)\]\]/g, '').trim();
      }
      const segments = parseAssistantResponse(replyRaw);
      setMessages((prev) => [...prev, { role: 'assistant', rawText: replyRaw, segments }]);
    } catch (err) {
      const isNoKey = err?.message === 'NO_API_KEY';
      const errText = isNoKey
        ? 'Aucune clé API n\'est configurée. Clique sur l\'icône clé en haut pour en ajouter une.'
        : 'Désolé, je n\'ai pas réussi à joindre l\'assistant pour le moment. Vérifie ta clé ou réessaie dans un instant.';
      setMessages((prev) => [...prev, { role: 'assistant', rawText: errText, segments: [{ type: 'text', content: errText }] }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C1917] sm:bg-white/95 border border-[#1C1917] sm:border-[#E7E5E0] text-white sm:text-stone-600 hover:sm:text-[#1C1917] hover:sm:border-stone-300 shadow-md sm:shadow-xs text-xs font-semibold sm:font-medium transition active:scale-95"
        aria-label="Ouvrir l'assistant d'aide"
      >
        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-white/80 sm:text-stone-400" />
        Aide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[380px] sm:h-[540px] sm:max-h-[82vh] bg-white sm:rounded-3xl sm:border border-[#E7E5E0] shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3.5 sm:py-3 border-b border-[#E7E5E0] flex items-center justify-between bg-[#FAF9F6]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 sm:text-stone-400" />
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant HG-EMC</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            title="Clé API"
            aria-label="Configurer la clé API"
          >
            <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {!apiKey && (
        <div className="px-4 py-2 bg-stone-50 border-b border-[#E7E5E0] flex items-center justify-between gap-2 text-xs text-stone-600">
          <span>Clé API non configurée.</span>
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-white font-medium text-[11px] shrink-0 active:scale-95 transition"
          >
            Configurer
          </button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            {m.segments.map((seg, sIdx) =>
              seg.type === 'text' ? (
                <div
                  key={sIdx}
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1C1917] text-white rounded-br-md'
                      : 'bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? seg.content : <MarkdownText text={seg.content} />}
                </div>
              ) : (
                <div key={sIdx} className="w-full">
                  <ChatQcmCard
                    qcm={seg.qcm}
                    onAnswered={(isRight, chosenLabel) => {
                      const natureId = mapNatureNameToId(seg.qcm.nature, topic);
                      onRecordResult(
                        natureId,
                        isRight,
                        !isRight
                          ? {
                              sentence: seg.qcm.phrase || seg.qcm.question,
                              target: seg.qcm.nature,
                              chosen: chosenLabel,
                              correct: seg.qcm.options[seg.qcm.correctIndex],
                              natureId
                            }
                          : null
                      );
                    }}
                    onFollowUp={(msg) => sendMessage(msg)}
                  />
                </div>
              )
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Réflexion...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#E7E5E0] bg-[#FAF9F6]/70 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                liveContext.exercise
                  ? 'Aide-moi sur l\'exercice affiché sans me donner tout de suite la réponse.'
                  : 'Par quoi me conseilles-tu de commencer dans ce chapitre ?'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            {liveContext.exercise ? 'Aide sur cet exo' : 'Conseil révision'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => sendMessage('Quelles sont mes lacunes actuelles d\'après mes erreurs ?')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Mes lacunes
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                topic === 'natures'
                  ? 'Crée-moi un QCM sur mesure sur l\'histoire (mes lacunes ou un piège classique).'
                  : topic === 'physique' ? 'Crée-moi un QCM sur mesure sur l\'EMC (mes lacunes ou un piège classique).' : 'Crée-moi un QCM sur mesure sur la géographie (mes lacunes ou un piège classique).'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Crée-moi un QCM
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isBlocked ? `Conversation bloquée, encore ${blockSecondsLeft} s...` : "Pose une question ou demande un exercice..."} disabled={isBlocked}
            className="flex-1 bg-white border border-[#E7E5E0] rounded-2xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            disabled={loading || isBlocked || !input.trim()}
            className="p-2.5 sm:p-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white transition"
            aria-label="Envoyer"
          >
            <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}





// ============================================================================
// 13. GESTION CLÉ API + PARTAGE DOUBLE TECHNO (WEBRTC P2P + RELAIS HTTPS E2EE)
// ============================================================================

function ApiKeyP2PModal({ apiKey, onSaveKey, onClose }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'receive' | 'share'

  // --- État Partage (Host) ---
  const [shareCode, setShareCode] = useState('');
  const [hostStatus, setHostStatus] = useState('idle'); // 'idle' | 'starting' | 'waiting' | 'error'
  const [hostError, setHostError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pendingReq, setPendingReq] = useState(null); // { reqId, deviceName, conn?, via }
  const [sentCount, setSentCount] = useState(0);
  const hostPeerRef = useRef(null);
  const hostEsRef = useRef(null);
  const hostPollRef = useRef(null);
  const hostRelayRef = useRef(null); // { topic, cryptoKey, senderId }
  const seenReqIdsRef = useRef(new Set());

  // --- État Réception (Client) ---
  const [codeInput, setCodeInput] = useState('');
  const [clientStatus, setClientStatus] = useState('idle'); // 'idle' | 'connecting' | 'waiting_approval' | 'success' | 'error'
  const [clientMessage, setClientMessage] = useState('');
  const clientPeerRef = useRef(null);
  const clientEsRef = useRef(null);
  const clientTimeoutRef = useRef(null);
  const clientDoneRef = useRef(false);

  // --- État Manuel ---
  const [manualKey, setManualKey] = useState(apiKey || '');
  const [manualSaved, setManualSaved] = useState(false);

  const cleanupHost = useCallback(() => {
    if (hostPeerRef.current) {
      try {
        hostPeerRef.current.destroy();
      } catch {
        // ignore
      }
      hostPeerRef.current = null;
    }
    if (hostEsRef.current) {
      try {
        hostEsRef.current.close();
      } catch {
        // ignore
      }
      hostEsRef.current = null;
    }
    if (hostPollRef.current) { clearInterval(hostPollRef.current); hostPollRef.current = null; }
    hostRelayRef.current = null;
    seenReqIdsRef.current.clear();
    setPendingReq(null);
    setHostStatus('idle');
    setShareCode('');
  }, []);

  const cleanupClient = useCallback(() => {
    if (clientTimeoutRef.current) {
      clearTimeout(clientTimeoutRef.current);
      clientTimeoutRef.current = null;
    }
    if (clientPeerRef.current) {
      try {
        clientPeerRef.current.destroy();
      } catch {
        // ignore
      }
      clientPeerRef.current = null;
    }
    if (clientEsRef.current) {
      try {
        clientEsRef.current.close();
      } catch {
        // ignore
      }
      clientEsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupHost();
      cleanupClient();
    };
  }, [cleanupHost, cleanupClient]);

  const switchMode = (nextMode) => {
    if (nextMode !== 'share') cleanupHost();
    if (nextMode !== 'receive') {
      cleanupClient();
      setClientStatus('idle');
      setClientMessage('');
    }
    setMode(nextMode);
  };

  // --- Démarrer le partage (Double techno : WebRTC + Relais HTTPS/SSE E2EE) ---
  const startSharing = async () => {
    if (!apiKey) {
      setHostError('Ajoute d\'abord ta clé API dans l\'onglet « Ma clé ».');
      setHostStatus('error');
      return;
    }
    cleanupHost();
    setHostError('');
    setHostStatus('starting');

    try {
      const code = generateP2PCode(5);
      const senderId = `host_${Math.random().toString(36).slice(2, 10)}`;
      const { topic, cryptoKey } = await deriveRelayContext(code);
      hostRelayRef.current = { topic, cryptoKey, senderId };

      const handleIncomingRequest = (reqId, deviceName, conn = null) => {
        const key = reqId || `${deviceName}_${Date.now()}`;
        if (seenReqIdsRef.current.has(key)) {
          // Si on reçoit la même demande sur le 2e canal, on attache juste la connexion WebRTC si dispo
          if (conn) {
            setPendingReq((curr) => (curr && curr.reqId === key ? { ...curr, conn } : curr));
          }
          return;
        }
        seenReqIdsRef.current.add(key);
        setPendingReq({
          reqId: key,
          deviceName: typeof deviceName === 'string' ? deviceName : 'Un appareil',
          conn
        });
      };

      // Techno 1 : Relais HTTPS/SSE chiffré de bout en bout (fonctionne sur tous les mobiles 4G/5G/iOS/Android)
      subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.type === 'REQUEST_KEY') handleIncomingRequest(payload.reqId, payload.deviceName, null);
      }).then((sub) => { hostEsRef.current = sub; }).catch(() => {});


      // Dès que le canal HTTPS est prêt, on affiche immédiatement le code (pas besoin d'attendre WebRTC)
      setShareCode(code);
      setHostStatus('waiting');

      // Techno 2 : WebRTC P2P direct (en parallèle, silencieux si bloqué par un réseau mobile/pare-feu)
      loadPeerJS()
        .then((Peer) => {
          if (!hostRelayRef.current || hostRelayRef.current.senderId !== senderId) return;
          const peer = new Peer(`${P2P_PREFIX}${code}`, PEER_CONFIG);
          hostPeerRef.current = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (data) => {
              if (data && data.type === 'REQUEST_KEY') {
                handleIncomingRequest(data.reqId, data.deviceName, conn);
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE reste actif
          });
        })
        .catch(() => {
          // Silencieux : le relais HTTPS E2EE reste actif
        });
    } catch (err) {
      setHostError(err?.message || 'Impossible d\'ouvrir le partage.');
      setHostStatus('error');
    }
  };

  const handleApproveRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);
    let sent = false;

    // Envoi via WebRTC si connecté
    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'API_KEY', reqId: req.reqId, apiKey });
        sent = true;
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 1200);
      } catch {
        // fallback sur relais
      }
    }

    // Envoi via Relais HTTPS E2EE (garantit la réception sur mobile)
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'API_KEY',
          reqId: req.reqId,
          senderId,
          apiKey
        });
        sent = true;
      } catch {
        // ignore si WebRTC a déjà envoyé
      }
    }

    if (sent) {
      setSentCount((c) => c + 1);
    } else {
      setHostError('Échec de l\'envoi. Demande à l\'autre appareil de réessayer.');
    }
  };

  const handleRejectRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);

    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'REJECTED', reqId: req.reqId });
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 400);
      } catch {
        // ignore
      }
    }
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'REJECTED',
          reqId: req.reqId,
          senderId
        });
      } catch {
        // ignore
      }
    }
  };

  const handleCopyCode = async () => {
    if (!shareCode) return;
    try {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  // --- Demander la clé via code (Double techno : Relais HTTPS/SSE E2EE + WebRTC P2P) ---
  const requestKeyByCode = async (e) => {
    if (e) e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 5) {
      setClientStatus('error');
      setClientMessage('Entre le code de 4 ou 5 caractères affiché sur l\'autre écran.');
      return;
    }

    cleanupClient();
    clientDoneRef.current = false;
    setClientStatus('connecting');
    setClientMessage('Envoi de la demande...');

    const reqId = `req_${Math.random().toString(36).slice(2, 10)}`;
    const senderId = `client_${Math.random().toString(36).slice(2, 10)}`;
    const deviceName = detectDeviceLabel();

    const finishSuccess = (receivedKey) => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      onSaveKey(receivedKey.trim());
      setManualKey(receivedKey.trim());
      cleanupClient();
      setClientStatus('success');
      setClientMessage('Clé API reçue et enregistrée sur cet appareil.');
    };

    const finishRejected = () => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('La demande a été refusée par l\'autre appareil.');
    };

    clientTimeoutRef.current = setTimeout(() => {
      if (clientDoneRef.current) return;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('Aucune réponse : vérifie que le code est exact et que l\'autre écran est ouvert sur « Partager ».');
    }, 30000);

    try {
      const { topic, cryptoKey } = await deriveRelayContext(cleaned);

      // Techno 1 : Relais HTTPS/SSE E2EE (écoute d'abord, puis POST de la demande)
      const sub = await subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.reqId && payload.reqId !== reqId) return;
        if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) finishSuccess(payload.apiKey);
        else if (payload.type === 'REJECTED') finishRejected();
      });
      clientEsRef.current = sub;

      await sendRelayMessage(topic, cryptoKey, {
        type: 'REQUEST_KEY',
        reqId,
        senderId,
        deviceName
      });

      if (!clientDoneRef.current) {
        setClientStatus('waiting_approval');
        setClientMessage('Demande envoyée — valide sur l\'autre écran pour recevoir la clé.');
      }

      // Techno 2 : WebRTC P2P en parallèle (silencieux si bloqué sur mobile)
      loadPeerJS()
        .then((Peer) => {
          if (clientDoneRef.current) return;
          const peer = new Peer(PEER_CONFIG);
          clientPeerRef.current = peer;
          peer.on('open', () => {
            if (clientDoneRef.current) return;
            const conn = peer.connect(`${P2P_PREFIX}${cleaned}`, { reliable: true });
            conn.on('open', () => {
              conn.send({ type: 'REQUEST_KEY', reqId, deviceName });
            });
            conn.on('data', (data) => {
              if (data && data.type === 'API_KEY' && typeof data.apiKey === 'string' && data.apiKey.trim()) {
                finishSuccess(data.apiKey);
              } else if (data && data.type === 'REJECTED') {
                finishRejected();
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE gère la transmission
          });
        })
        .catch(() => {
          // Silencieux
        });
    } catch {
      if (!clientDoneRef.current) {
        cleanupClient();
        setClientStatus('error');
        setClientMessage('Impossible d\'envoyer la demande. Vérifie ta connexion internet.');
      }
    }
  };

  const maskedKey = apiKey
    ? `${apiKey.slice(0, 6)}••••••••${apiKey.slice(-4)}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E7E5E0] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="font-bold text-sm sm:text-base text-[#1C1917]">Clé API</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Onglets */}
        <div className="px-4 pt-3 pb-1 bg-white">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-stone-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('manual')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'manual' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Ma clé
            </button>
            <button
              type="button"
              onClick={() => switchMode('receive')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'receive' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Recevoir
            </button>
            <button
              type="button"
              onClick={() => switchMode('share')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'share' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Partager
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* ONGLET MA CLÉ (PAR DÉFAUT) */}
          {mode === 'manual' && (
            <div className="space-y-4">
              {apiKey && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 truncate">{maskedKey}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveKey('');
                      setManualKey('');
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-100 transition shrink-0"
                    title="Supprimer la clé"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">Clé API IA gratuite (Groq gsk_… ou Gemini AIza…)</label>
                <input
                  type="password"
                  value={manualKey}
                  onChange={(e) => {
                    setManualKey(e.target.value);
                    setManualSaved(false);
                  }}
                  placeholder="gsk_... ou AIzaSy..."
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-sm font-mono text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-500"
                />
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Stockée uniquement dans ton navigateur (localStorage).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSaveKey(manualKey);
                  setManualSaved(true);
                  setTimeout(() => setManualSaved(false), 2000);
                }}
                disabled={!manualKey.trim()}
                className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition"
              >
                {manualSaved ? 'Clé enregistrée !' : 'Enregistrer'}
              </button>
            </div>
          )}

          {/* ONGLET RECEVOIR */}
          {mode === 'receive' && (
            <div className="space-y-4">
              <div className="text-xs text-stone-600 leading-relaxed">
                Entre le code à 5 caractères affiché sur un autre appareil connecté pour lui demander sa clé.
              </div>

              <form onSubmit={requestKeyByCode} className="space-y-3">
                <input
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={5}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="EX: K7M9P"
                  disabled={clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full text-center font-mono text-2xl sm:text-3xl font-bold tracking-[0.25em] py-3.5 px-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] placeholder:text-stone-300 focus:outline-none focus:border-indigo-500 uppercase"
                />

                <button
                  type="submit"
                  disabled={codeInput.trim().length < 4 || clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  {clientStatus === 'connecting' || clientStatus === 'waiting_approval' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {clientStatus === 'connecting' ? 'Envoi...' : 'En attente de validation...'}
                    </>
                  ) : (
                    'Demander la clé'
                  )}
                </button>
              </form>

              {clientMessage && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    clientStatus === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : clientStatus === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                  }`}
                >
                  {clientStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : clientStatus === 'error' ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0 mt-0.5" />
                  )}
                  <span>{clientMessage}</span>
                </div>
              )}

              {clientStatus === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {/* ONGLET PARTAGER */}
          {mode === 'share' && (
            <div className="space-y-4">
              {!apiKey ? (
                <div className="p-4 rounded-2xl bg-stone-50 border border-[#E7E5E0] text-xs text-stone-600 space-y-2.5">
                  <p>Ajoute d'abord ta clé dans l'onglet <strong>Ma clé</strong> pour pouvoir la partager.</p>
                  <button
                    type="button"
                    onClick={() => switchMode('manual')}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs"
                  >
                    Aller à Ma clé
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-xs text-stone-600 leading-relaxed">
                    Affiche un code temporaire pour transmettre ta clé de manière chiffrée à un autre appareil (mobile ou PC).
                  </div>

                  {hostStatus === 'idle' || hostStatus === 'error' ? (
                    <button
                      type="button"
                      onClick={startSharing}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Générer un code
                    </button>
                  ) : hostStatus === 'starting' ? (
                    <div className="py-6 flex flex-col items-center gap-2 text-xs text-stone-500">
                      <Loader2 className="w-5 h-5 animate-spin text-stone-500" />
                      Préparation...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E7E5E0] text-center space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Code à saisir sur l'autre appareil
                        </div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#1C1917] select-all pl-2">
                          {shareCode}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-xs font-medium text-stone-600 transition"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? 'Copié' : 'Copier'}
                          </button>
                          <button
                            type="button"
                            onClick={cleanupHost}
                            className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-rose-200 text-xs font-medium text-stone-500 hover:text-rose-600 transition"
                          >
                            Arrêter
                          </button>
                        </div>
                      </div>

                      {pendingReq ? (
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-indigo-950">
                              <div className="font-bold">Demande reçue</div>
                              <p className="mt-0.5">
                                <strong>{pendingReq.deviceName}</strong> demande ta clé API.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleRejectRequest}
                              className="py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition"
                            >
                              Refuser
                            </button>
                            <button
                              type="button"
                              onClick={handleApproveRequest}
                              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition"
                            >
                              Accepter et envoyer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-500 py-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          En attente d'une demande...
                        </div>
                      )}

                      {sentCount > 0 && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          Clé transmise ({sentCount} appareil{sentCount > 1 ? 's' : ''}).
                        </div>
                      )}
                    </div>
                  )}

                  {hostError && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                      {hostError}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
