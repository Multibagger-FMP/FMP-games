/*
  LES 20 CARTES DU JEU "MULTIBAGGER OU MIRAGE"
  =============================================
  Ce fichier contient uniquement le contenu du jeu. Il peut etre modifie
  sans toucher au code : le jeu le charge automatiquement.

  Chaque carte a 5 champs :
    ticker  : le nom affiche dans la pastille violette
    teaser  : l'accroche affichee au joueur avant qu'il note
    score   : la note reelle sur 20 (nombre ENTIER, sert au calcul des points)
    display : la note affichee au joueur (texte, peut contenir une virgule "16,5")
    explain : le verdict d'une ou deux phrases affiche apres la reponse

  Regles d'edition :
    - garder les guillemets doubles autour des textes
    - garder la virgule en fin de chaque ligne
    - si un texte contient un guillemet double, ecrire \" a la place
    - le nombre de cartes est libre (le jeu s'adapte), 20 est le format prevu
*/

const cards = [
  { ticker:"XMR · Monero", teaser:"La crypto que les États veulent interdire.", score:18, display:"18", explain:"Chaque delisting réduit le flottant. Le prix suit." },
  { ticker:"EVO · Evolution AB", teaser:"Le casino en ligne qui filme de vraies croupières, pas des algorithmes.", score:15, display:"15", explain:"Moat total sur un marché addictif et récurrent." },
  { ticker:"LUNR · Intuitive Machines", teaser:"La première boîte privée à faire alunir un vaisseau depuis 1972.", score:17, display:"16,5", explain:"Personne d'autre n'a réussi cet alunissage. Le marché spatial la suit maintenant." },
  { ticker:"AOF · ATOSS Software", teaser:"Un logiciel RH allemand, invisible et ultra-rentable.", score:16, display:"16", explain:"Le B2B ennuyeux fait les meilleurs rendements." },
  { ticker:"IONQ", teaser:"L'ordinateur quantique qui promet de casser tous les codes.", score:16, display:"16", explain:"L'avance technologique est réelle. Le marché va rattraper la thèse." },
  { ticker:"SERV · Serve Robotics", teaser:"Des robots qui livrent les repas sur les trottoirs de Los Angeles.", score:16, display:"16", explain:"Uber ne met pas de capital dans un pari sans issue. Le signal est clair." },
  { ticker:"SPCX · SpaceX", teaser:"La fusée la plus réutilisée de l'histoire spatiale.", score:16, display:"16", explain:"Le monopole du lancement, coté en bourse." },
  { ticker:"CELH · Celsius Holdings", teaser:"Une boisson énergétique qui vise Coca-Cola.", score:16, display:"16", explain:"Le marché sous-estime la marque. Position validée." },
  { ticker:"CBAV · Clinica Baviera", teaser:"Une petite valeur que personne ne surveille encore.", score:15, display:"15", explain:"Le signal est là. Le marché n'a pas encore réagi." },
  { ticker:"RCAT · Red Cat Holdings", teaser:"Des drones militaires made in USA.", score:15, display:"14,5", explain:"Bonne boîte. Pas un x100, le TAM ne le permet pas." },
  { ticker:"DSY · Dassault Systèmes", teaser:"Le logiciel qui fait naître les avions avant qu'ils existent.", score:14, display:"14", explain:"Excellente boîte. Déjà valorisée comme telle." },
  { ticker:"ABVX · Abivax", teaser:"Un médicament contre la colite qui attend son feu vert réglementaire.", score:13, display:"13", explain:"Tout dépend d'un résultat clinique binaire. Trop risqué pour un multibagger." },
  { ticker:"GAW · Games Workshop", teaser:"Des figurines en plastique vendues plus cher que de l'or au gramme.", score:12, display:"12", explain:"Marque culte, marché trop étroit pour x100." },
  { ticker:"TMDX · TransMedics", teaser:"Une machine qui garde les organes vivants hors du corps.", score:12, display:"11,5", explain:"Moat total sur un marché de niche. Pas assez grand pour x100." },
  { ticker:"MSTR · Strategy", teaser:"Une boîte logicielle devenue un pari à effet de levier sur Bitcoin.", score:11, display:"11", explain:"Le point d'entrée n'est pas encore là. Il approche vite." },
  { ticker:"AAPL · Apple", teaser:"Le géant que tout le monde croit déjà connaître.", score:11, display:"11", explain:"Déjà trop gros pour multiplier. Le moat est réel, le multibagger non." },
  { ticker:"ASML", teaser:"La seule boîte au monde qui sait graver les puces les plus avancées.", score:10, display:"10", explain:"Monopole total, mais déjà valorisé à sa juste valeur." },
  { ticker:"TSM · TSMC", teaser:"L'usine qui fabrique les puces de la moitié du monde.", score:9, display:"9", explain:"Trop grosse, trop connue. Le potentiel x100 a déjà été capturé." },
  { ticker:"TAO · Bittensor", teaser:"Le token IA que tout Crypto Twitter s'arrache.", score:7, display:"7", explain:"Un protocole solide ne sauve pas un token mal conçu." },
  { ticker:"RENDER", teaser:"Le rendu 3D décentralisé, porté par le hype Nvidia.", score:7, display:"7", explain:"La force du protocole ne profite pas aux détenteurs du token." },
];
