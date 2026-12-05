const support = {
  duel:"2 Mystical Space Typhoon|2 Forbidden Lance|2 Waboku|1 Book of Moon|1 Compulsory Evacuation Device",
  urgence:"2 Mystical Space Typhoon|2 Enemy Controller|2 Mirror Force|1 Book of Moon|1 Torrential Tribute",
  terrain:"2 Mystical Space Typhoon|2 Breakthrough Skill|2 Call of the Haunted|1 Book of Moon|1 Torrential Tribute",
  defense:"2 Mystical Space Typhoon|2 Shrink|2 Sakuretsu Armor|1 Book of Moon|1 Compulsory Evacuation Device",
  pression:"2 Mystical Space Typhoon|2 Enemy Controller|2 Call of the Haunted|1 Dark Hole|1 Compulsory Evacuation Device",
  pieges:"2 Mystical Space Typhoon|2 Fiendish Chain|2 Dimensional Prison|1 Book of Moon|1 Torrential Tribute",
  riposte:"2 Mystical Space Typhoon|2 Forbidden Chalice|2 Threatening Roar|1 Dark Hole|1 Compulsory Evacuation Device",
};

function deck(identity,tactic,core,extra = "") {
  const [id,name,familyLabel,style,mechanic,rank,pack,ace,archive] = identity.split("|");
  if (!support[pack]) throw new Error("Unknown support for " + id);
  return {id,name,familyLabel,style,mechanic,rank,ace,tactic,archive,main:core.trim()+"|"+support[pack],extra,wave:2};
}

const archives = [
  {id:"hopeless",name:"Hopeless Dragon Edison",theme:"Yeux Rouges · Dragons TÉNÈBRES",mechanic:"tribute",url:"https://ygoprodeck.com/deck/hopeless-dragon-607376"},
  {id:"reptilianne",name:"Wrath of the Reptilianne",theme:"Reptilia · ATK à zéro",mechanic:"control",url:"https://ygoprodeck.com/deck/wrath-of-the-reptilianne-484105"},
  {id:"jinzo",name:"Jinzo Edison",theme:"Jinzo · Méchabot",mechanic:"tribute",url:"https://ygoprodeck.com/deck/jinzo-edison-532588"},
  {id:"reptile-control",name:"Reptile Control Edison",theme:"Alien · Reptilia",mechanic:"control",url:"https://ygoprodeck.com/deck/diabellstar-snake-eye-447469"},
  {id:"zombie-hero",name:"Zombies Edison",theme:"Zombies · HÉROS",mechanic:"synchro",url:"https://ygoprodeck.com/deck/zombies-edison-format-314508"},
  {id:"rock-stun",name:"Rock Stun Edison",theme:"Rocher · Koa’ki Meiru",mechanic:"control",url:"https://ygoprodeck.com/deck/rock-stun-edison-744645"},
  {id:"samurai-2010",name:"Six Samurai Edison",theme:"Six Samouraïs · Avant les Légendaires",mechanic:"combat",hatDeck:"le-serment-des-six",url:"https://ygoprodeck.com/deck/six-samurai-edison-chris-bermudez-747141"},
  {id:"poissons-2010",name:"Edison Fish",theme:"Coelacanthe · Poissons · Synchro",mechanic:"synchro",url:"https://ygoprodeck.com/deck/edison-fish-520883"},
  {id:"level-2010",name:"Level Deck Edison",theme:"Dragon Armé · Horus",mechanic:"combat",url:"https://ygoprodeck.com/deck/level-deck-edison-706034"},
  {id:"cloudians-2010",name:"Wolki – Marken",theme:"Nuagien · Compteurs Brume",mechanic:"control",hatDeck:"nuages-a-vendre",url:"https://ygoprodeck.com/deck/wolki-marken-744606"},
  {id:"chain-burn",name:"Edison Chain Burn",theme:"Chaînes · Dégâts d’effet",mechanic:"control",url:"https://ygoprodeck.com/deck/edison-chain-burn-632729/"},
  {id:"alien-2010",name:"Alien Edison",theme:"Alien · Compteurs A",mechanic:"control",hatDeck:"allo-la-terre",url:"https://ygoprodeck.com/deck/alien-edison-366024"},
];

const decks = [
  deck("les-cendres-du-dragon-noir|Les Cendres du dragon noir|Yeux Rouges · Dragons Normaux|Monstres Normaux · Dégâts d’effet|fusion|early|duel|Inferno Fire Blast|hopeless",
    "Règle Ancestrale pose le Dragon Noir, ou Sanctuaire prépare sa réanimation par Vouivre. Salve de Feu peut infliger son ATK d’origine. Garde aussi le plan Fusion avec Dragon Crâne Noir.",
    `3 Red-Eyes Black Dragon|2 Red-Eyes Darkness Dragon|1 Red-Eyes Darkness Metal Dragon|3 Red-Eyes Wyvern|
    3 Masked Dragon|2 Black Dragon's Chick|2 Summoned Skull|2 Exploder Dragon|3 Inferno Fire Blast|
    3 Dragon Shrine|3 Ancient Rules|2 Dragon's Mirror|3 Summoner's Art`,
    "2 Black Skull Dragon|2 Five-Headed Dragon|1 Number 11: Big Eye|1 Number 74: Master of Blades|1 Mecha Phantom Beast Dracossack"),
  deck("la-lame-du-chasseur|La Lame du chasseur|Buster Blader · Magiciens|Fusion · Destruction de Dragons|fusion|early|terrain|Dark Paladin",
    "Emblème cherche Buster Blader. Prisma peut envoyer Magicien Sombre depuis le Deck en révélant Paladin des Ténèbres. Polymérisation fait le reste. Garde une carte en main pour contrer une Magie.",
    `3 Buster Blader|3 Skilled White Magician|3 King of the Swamp|3 Elemental HERO Prisma|3 Elemental HERO Neos Alius|
    2 Dark Magician|3 Breaker the Magical Warrior|3 Emblem of Dragon Destroyer|3 Polymerization|
    2 Fusion Recovery|1 Reinforcement of the Army|1 E - Emergency Call|2 Miracle Fusion`,
    "3 Dark Paladin|2 Elemental HERO Absolute Zero|2 Elemental HERO The Shining|1 Heroic Champion - Excalibur|1 Number 39: Utopia"),
  deck("les-aimants-du-vieux-musee|Les Aimants du vieux musée|Guerriers Magnétiques · Roche|Trois pièces · Assemblage|tribute|odd|defense|Valkyrion the Magna Warrior",
    "Utilise les Normaux pour tenir la table jusqu’à réunir Alpha, Beta et Gamma. Valkyrion peut se sacrifier pour ramener les trois Guerriers du Cimetière. Avec deux Niveaux 4, tu as un second plan en Xyz.",
    `3 Alpha The Magnet Warrior|3 Beta The Magnet Warrior|3 Gamma The Magnet Warrior|2 Valkyrion the Magna Warrior|
    3 Gigantes|3 Block Golem|3 Giant Soldier of Stone|3 Rock Bombardment|3 Release from Stone|
    2 Solidarity|2 Heart of the Underdog|2 Common Charity`,
    "1 Number 39: Utopia|1 Diamond Dire Wolf|1 Gagaga Cowboy|1 Number 101: Silent Honor ARK|1 Gem-Knight Pearl"),
  deck("la-porte-a-trois-serrures|La Porte à trois serrures|Gardien de la Porte · Kazejin, Suijin et Sanga|Sacrifice · Boss en trois parties|tribute|odd|urgence|Gate Guardian",
    "Mausolée et Poupée de Sacrifice aident à poser les trois gardiens. Chaque gardien peut encaisser une attaque en annulant l’ATK adverse pour ce combat, une fois. Réunis les trois sur le terrain pour invoquer Gardien de la Porte.",
    `2 Gate Guardian|3 Kazejin|3 Suijin|3 Sanga of the Thunder|3 Marshmallon|2 Battle Fader|2 The First Monarch|
    3 Tribute Doll|3 Mausoleum of the Emperor|2 Terraforming|3 Soul Exchange|1 Soul Charge|2 A Hero Emerges`,
    "1 Number 11: Big Eye|1 Mecha Phantom Beast Dracossack|1 Number 74: Master of Blades"),
  deck("le-barillet-tourne|Le Barillet tourne|Dragon Revolver · Machines TÉNÈBRES|Pièces lancées · Fusion|fusion|odd|riposte|Gatling Dragon",
    "Fais tourner les Dragons Revolver et utilise Deuxième Chance pour relancer les pièces. Forteresse prépare une menace quand le hasard te lâche. Pour Gatling, garde une cible de ton côté si tu risques de réussir trop de lancers.",
    `3 Barrel Dragon|3 Blowback Dragon|3 Twin-Barrel Dragon|3 Cyber Phoenix|3 Machina Gearframe|
    2 Machina Fortress|3 Dekoichi the Battlechanted Locomotive|3 Polymerization|2 Fusion Recovery|
    3 Second Coin Toss|2 Creature Swap|1 Limiter Removal|1 Double Summon`,
    "3 Gatling Dragon|2 Gear Gigant X|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy|1 Constellar Ptolemy M7"),
  deck("la-grande-maree-d-atlantide|La Grande Marée d’Atlantide|Umi · Monstres Normaux EAU|Terrain · Attaquants sans Sacrifice|tribute|early|duel|Levia-Dragon - Daedalus",
    "L’Océan Légendaire baisse les Niveaux de tes monstres EAU. Tu peux poser Giga Gagagigo sans Sacrifice. Daedalus envoie l’Océan au Cimetière pour nettoyer le terrain autour de lui.",
    `3 Giga Gagagigo|3 Terrorking Salmon|3 7 Colored Fish|3 Gagagigo|2 Levia-Dragon - Daedalus|1 Ocean Dragon Lord - Neo-Daedalus|
    3 Warrior of Atlantis|2 Mother Grizzly|3 A Legendary Ocean|2 Terraforming|2 Salvage|2 Fish Depth Charge|3 Tornado Wall`,
    "2 Bahamut Shark|1 Number 47: Nightmare Shark|1 Number 101: Silent Honor ARK|1 Abyss Dweller|1 Gagaga Cowboy"),
  deck("le-roi-des-abysses|Le Roi des abysses|Coelacanthe · Poissons|Essaim · Synchro et Xyz|synchro|inter|terrain|Superancient Deepsea King Coelacanth|poissons-2010",
    "Invoque Coelacanthe avec une Anguille Rase ou Grande Vague Petite Vague. Son effet appelle les petits Poissons. Utilise-les comme matériaux, leurs effets sont annulés pendant qu’ils restent sur le terrain.",
    `3 Superancient Deepsea King Coelacanth|3 Oyster Meister|3 Royal Swamp Eel|3 Fishborg Archer|3 Golden Flying Fish|
    3 Metabo-Shark|2 Unshaven Angler|3 Fish Depth Charge|3 Surface|2 Moray of Greed|
    2 Big Wave Small Wave|2 Salvage`,
    "1 Armory Arm|1 Ally of Justice Catastor|1 Armades, Keeper of Boundaries|1 Black Rose Dragon|1 Scrap Dragon|1 Stardust Dragon|1 Bahamut Shark|1 Number 47: Nightmare Shark|1 Abyss Dweller"),
  deck("le-reacteur-de-fer|Le Réacteur de fer|Koa’ki Meiru · Rocher et Bête-Guerrier|Entretien · Ripostes ciblées|control|inter|pieges|Koa'ki Meiru Urnight|rock-stun",
    "Noyau de Diamant stabilise tes ressources. Révèle un Noyau pour qu’Urnight recrute une réponse ciblée. Les Rocher couvrent chacun un type d’effet mais demandent des ressources pour rester en jeu.",
    `3 Koa'ki Meiru Urnight|3 Koa'ki Meiru Crusader|3 Koa'ki Meiru Guardian|3 Koa'ki Meiru Sandman|
    3 Koa'ki Meiru Boulder|3 Koa'ki Meiru Wall|2 Koa'ki Meiru Tornado|3 Iron Core of Koa'ki Meiru|
    3 Diamond Core of Koa'ki Meiru|2 Core Transport Unit|2 Fire Formation - Tenki|2 Pot of Duality`,
    "1 Brotherhood of the Fire Fist - Tiger King|1 Brotherhood of the Fire Fist - Cardinal|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy|1 Diamond Dire Wolf|1 Abyss Dweller"),
  deck("echec-au-roi-demon|Échec au roi démon|Archdémon · Échiquier|Terrain · Prise de contrôle|control|inter|pression|Archfiend Emperor, the First Lord of Horror",
    "Général cherche Pandémonium. L’Empereur guide tes reprises de terrain et Falling Down vole un monstre adverse tant que tu lui gardes un Archdémon. Les petites pièces alimentent le Cimetière.",
    `3 Archfiend Heiress|3 Archfiend Cavalry|3 Archfiend Emperor, the First Lord of Horror|3 Archfiend General|
    3 Terrorking Archfiend|2 Desrook Archfiend|2 Shadowknight Archfiend|1 Archfiend Commander|
    3 Pandemonium|3 Archfiend Palabyrinth|2 Falling Down|2 Terraforming|2 Sinister Yorishiro`,
    "1 Number 101: Silent Honor ARK|1 Maestroke the Symphony Djinn|1 Gagaga Cowboy|1 Leviair the Sea Dragon|1 Number 39: Utopia"),
  deck("le-serment-d-eatos|Le Serment d’Eatos|Gardien Eatos · Équipements|Retour du boss · Équipements|combat|odd|duel|Guardian Eatos",
    "Pose Eatos tôt, quand ton Cimetière est vide de monstres. Si elle est détruite, Dreadscythe peut prendre le relais et équiper sa propre faux. L’Épée ou un Équipement générique donne une autre façon de gagner le combat.",
    `3 Guardian Eatos|2 Guardian Dreadscythe|3 Arsenal Summoner|3 Photon Thrasher|2 Cyber Dragon|
    2 Guardian of Order|2 Goblindbergh|3 Shining Angel|3 Celestial Sword - Eatos|2 Reaper Scythe - Dreadscythe|
    2 Hidden Armory|2 D.D.R. - Different Dimension Reincarnation|2 United We Stand|1 Mage Power`,
    "2 Starliege Paladynamo|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy|1 Number 39: Utopia"),
  deck("geoglyphes-au-clair-de-lune|Géoglyphes au clair de lune|Esprits de la Terre|Terrain · Attaques directes|tribute|odd|defense|Earthbound Immortal Aslla piscu",
    "Installe un Terrain et prépare les deux Sacrifices. Les Esprits attaquent directement. Si Aslla quitte le Terrain par un effet adverse, il peut détruire les monstres adverses face recto et infliger des dégâts.",
    `3 Earthbound Immortal Aslla piscu|2 Earthbound Immortal Ccapac Apu|2 Earthbound Immortal Uru|
    1 Earthbound Immortal Wiraqocha Rasca|3 Hardened Armed Dragon|3 Battle Fader|3 Mist Valley Falcon|
    3 Gravekeeper's Spy|3 Mausoleum of the Emperor|2 Terraforming|3 Earthbound Whirlwind|
    2 Offering to the Immortals|2 Earthbound Wave`,
    "1 Number 39: Utopia|1 Number 101: Silent Honor ARK|1 Diamond Dire Wolf|1 Gagaga Cowboy"),
  deck("les-dragons-en-negatif|Les Dragons en négatif|Corrompu · Dragons|Terrain · Boss à 4 000 ATK|combat|inter|urgence|Malefic Cyber End Dragon",
    "Un Terrain maintient tes Dragons Corrompus en vie. Bannir Cyber Ultime depuis l’Extra permet de poser le boss à 4 000 ATK. Garde Dragon Poussière d’Étoile Corrompu si le Terrain a besoin d’être protégé.",
    `3 Malefic Cyber End Dragon|3 Malefic Stardust Dragon|2 Malefic Blue-Eyes White Dragon|2 Malefic Red-Eyes Black Dragon|
    2 Blue-Eyes White Dragon|2 Red-Eyes Black Dragon|3 Gravekeeper's Commandant|3 Malefic Parallel Gear|
    3 Malefic World|2 Necrovalley|2 Terraforming|3 Malefic Claw Stream|2 Trade-In`,
    "3 Cyber End Dragon|3 Stardust Dragon|2 Malefic Paradox Dragon|1 Divine Dragon Knight Felgrand|1 Number 39: Utopia"),
  deck("le-jardin-de-pierre|Le Jardin de pierre|Reptilia|ATK à zéro · Cimetière|control|inter|riposte|Reptilianne Vaskii|reptilianne",
    "Naga et Gorgone font tomber des menaces à 0 ATK. Vaskii peut sacrifier deux monstres face recto à 0 ATK, y compris chez l’adversaire. Hydre fait piocher si tu détruis de tels monstres avec son propre effet.",
    `3 Reptilianne Gardna|3 Reptilianne Naga|3 Reptilianne Scylla|3 Reptilianne Gorgon|2 Reptilianne Vaskii|
    2 Reptilianne Medusa|3 Reptilianne Viper|1 Kagetokage|3 Reptilianne Spawn|2 Reptilianne Poison|
    2 Viper's Rebirth|3 Snake Rain|2 Scapegoat`,
    "2 Reptilianne Hydra|1 Armades, Keeper of Boundaries|1 Black Rose Dragon|1 Stardust Dragon|2 King of the Feral Imps|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy"),
  deck("les-portes-du-vent|Les Portes du vent|Vallée de Brume · Harpie Danseuse|Retours en main · Invocation en chaîne|synchro|inter|duel|Mist Valley Apex Avian",
    "Récupère tes cartes avec Faucon ou Danseuse. Vent Divin appelle un VENT après un retour en main. Avian peut renvoyer un camarade Vallée de Brume pour annuler une activation.",
    `3 Mist Valley Falcon|3 Mist Valley Soldier|3 Mist Valley Shaman|3 Mist Valley Thunderbird|3 Mist Valley Baby Roc|
    3 Harpie Dancer|2 Mist Valley Apex Avian|1 Divine Wind of Mist Valley|2 Terraforming|3 Icarus Attack|
    2 Big Bang Shot|2 Swallow's Nest|2 Monster Reincarnation`,
    "2 Mist Valley Thunder Lord|1 Stardust Dragon|1 Scrap Dragon|1 Black Rose Dragon|1 Ally of Justice Catastor|1 Ice Beast Zerofyne|1 Number 101: Silent Honor ARK"),
  deck("la-salle-des-prototypes|La Salle des prototypes|Genex · Allié Genex|Synchro · Attributs variés|synchro|inter|pieges|Genex Ally Triforce",
    "Ondine met un EAU au Cimetière et cherche Contrôleur. Triforce gagne un effet différent selon l’Attribut de son matériau non-Syntoniseur. Par exemple, un LUMIÈRE lui permet de récupérer un monstre du même Attribut en défense face verso.",
    `3 Genex Undine|3 Genex Controller|2 Genex Recycled|1 Genex Ally Birdman|2 Genex Ally Duradark|2 Genex Neutron|
    2 Genex Power Planner|2 Genex Worker|2 Genex Turbine|1 Genex Blastfan|2 Iron Call|2 Double Summon|
    2 Pot of Duality|2 Tin Goldfish|2 Night Beam|1 Foolish Burial|1 Limiter Removal`,
    "2 Genex Ally Triforce|1 Genex Ally Axel|1 Genex Ally Triarm|1 Hydro Genex|1 Armades, Keeper of Boundaries|1 Black Rose Dragon|1 Stardust Dragon|1 Gear Gigant X"),
  deck("la-balade-des-oiseaux|La Balade des oiseaux|Gusto|Synchro · Dégâts de combat renvoyés|synchro|odd|riposte|Daigusto Sphreez",
    "Les oiseaux se remplacent quand ils tombent au combat. Pilica aide à monter une Synchro VENT. Avec Sphreez en jeu, tes petits Gusto peuvent attaquer un gros monstre et renvoyer tes dégâts de combat.",
    `3 Gusto Gulldo|3 Gusto Egul|3 Winda, Priestess of Gusto|3 Pilica, Descendant of Gusto|2 Gusto Squirro|
    2 Gusto Falco|2 Kamui, Hope of Gusto|2 Caam, Serenity of Gusto|3 Contact with Gusto|
    2 Emergency Teleport|3 Whirlwind of Gusto|2 Blessings for Gusto|2 Creature Swap`,
    "3 Daigusto Sphreez|3 Daigusto Gulldos|1 Daigusto Eguls|1 Daigusto Phoenix|1 Stardust Dragon"),
  deck("les-lances-du-canyon|Les Lances du canyon|Dragunité|Synchro · Dragons équipés|synchro|inter|terrain|Dragunity Knight - Vajrayana",
    "Dux équipe Phalanx depuis le Cimetière. Fais ressortir Phalanx pour monter une Synchro. Légionnaire avec Aklys offre une ligne de retrait si tu dois d’abord dégager la table.",
    `3 Dragunity Dux|3 Dragunity Legionnaire|3 Dragunity Phalanx|3 Dragunity Aklys|2 Dragunity Arma Mystletainn|
    2 Dragunity Arma Leyvaten|2 Dragunity Darkspear|2 Dragunity Corsesca|3 Dragon Mastery|
    3 Cards of Consonance|2 Dragon Shrine|2 A Wingbeat of Giant Dragon|1 Foolish Burial|1 Gold Sarcophagus`,
    "3 Dragunity Knight - Vajrayana|2 Dragunity Knight - Gae Dearg|1 Dragunity Knight - Barcha|1 Dragunity Knight - Trident|1 Stardust Dragon|1 Scrap Dragon|1 Crimson Blader|1 Black Rose Dragon"),
  deck("le-fort-de-glace|Le Fort de glace|Barrière de Glace|Réanimation · Synchro EAU|synchro|inter|pieges|Gungnir, Dragon of the Ice Barrier",
    "Médaille cherche Prior ou le Général manquant. Prior peut ranimer un Général, mais sa propre Invocation Spéciale de la main limite tes gros renforts pour le tour. Gungnir peut échanger des cartes de ta main contre des cartes adverses.",
    `3 Strategist of the Ice Barrier|3 Prior of the Ice Barrier|3 Defender of the Ice Barrier|3 Cryomancer of the Ice Barrier|
    2 General Gantala of the Ice Barrier|2 General Raiho of the Ice Barrier|2 General Grunard of the Ice Barrier|
    2 Geomancer of the Ice Barrier|3 Medallion of the Ice Barrier|2 Magic Triangle of the Ice Barrier|
    2 Mirror of the Ice Barrier|3 Salvage|2 Surface`,
    "2 Gungnir, Dragon of the Ice Barrier|1 Dewloren, Tiger King of the Ice Barrier|1 Armades, Keeper of Boundaries|1 Black Rose Dragon|1 Stardust Dragon|1 Bahamut Shark|1 Number 47: Nightmare Shark|1 Abyss Dweller"),
  deck("la-foret-se-rebiffe|La Forêt se rebiffe|Naturia|Terrain résistant · Synchro|synchro|inter|urgence|Naturia Barkion",
    "Falaise et Cerises préparent la reprise. Cosmobeet donne un Syntoniseur sur une Invocation Normale adverse. Barkion peut répondre aux Pièges en dépensant le Cimetière.",
    `3 Naturia Cliff|3 Naturia Cherries|3 Naturia Cosmobeet|3 Naturia Pumpkin|2 Naturia Marron|
    2 Naturia Rosewhip|2 Naturia Dragonfly|2 Naturia Butterfly|3 Leodrake's Mane|3 Landoise's Luminous Moss|
    2 Mark of the Rose|2 Pot of Duality|2 Miracle Fertilizer`,
    "2 Naturia Barkion|2 Naturia Beast|1 Naturia Landoise|1 Naturia Leodrake|1 Black Rose Dragon|1 Scrap Dragon|1 Stardust Dragon"),
  deck("les-empreintes-en-feu|Les Empreintes en feu|Jurrac · Dinosaures FEU|Agression · Recrutement au combat|combat|early|duel|Jurrac Giganoto",
    "Guaiba recrute après un combat gagné. Aeolo se sacrifie pour ressortir un petit Jurrac. Giganoto transforme chaque Jurrac au Cimetière en bonus d’ATK pour toute la meute.",
    `3 Jurrac Guaiba|3 Jurrac Velo|3 Jurrac Monoloph|3 Jurrac Aeolo|2 Jurrac Stauriko|2 Jurrac Herra|
    2 Jurrac Titano|2 Jurrac Dino|3 Fossil Dig|3 Big Evolution Pill|2 Fossil Excavation|
    2 Survival Instinct|2 Solidarity`,
    "3 Jurrac Giganoto|1 Jurrac Velphito|1 Jurrac Meteor|1 Evolzar Laggia|1 Evolzar Dolkka|1 Ally of Justice Catastor|1 Black Rose Dragon"),
  deck("les-voleurs-de-synchros|Les Voleurs de Synchros|Meklord · Machines|Destruction · Vol des Synchros|combat|odd|riposte|Meklord Emperor Wisel",
    "Détruis une de tes Machines par effet pour appeler un Empereur. Wisel peut s’équiper d’une Synchro adverse. Contre un deck sans Synchros, les Armées se renforcent et les Pièges ouvrent le terrain.",
    `3 Meklord Army of Wisel|3 Meklord Army of Skiel|3 Meklord Army of Granel|3 Meklord Emperor Wisel|
    2 Meklord Emperor Skiel|2 Meklord Emperor Granel|2 Scrap Recycler|2 Meklord Astro Mekanikle|
    3 Meklord Fortress|3 Mektimed Blast|2 Meklord Factory|2 Chaos Infinity|2 Double Cyclone`,
    "2 Gear Gigant X|1 Number 101: Silent Honor ARK|1 Number 39: Utopia|1 Diamond Dire Wolf|1 Gagaga Cowboy"),
  deck("le-virage-tech-genus|Le Virage Tech Genus|T.G. · Synchronique|Petits monstres · Synchro accélérée|synchro|inter|urgence|T.G. Blade Blaster",
    "Striker et Loup de Guerre déploient des Niveaux différents. Descends d’abord sur les Synchros T.G. de faible Niveau, puis combine-les pour le Blaster. Échange TG1-EM1 permet de reprendre le terrain quand une petite pièce est menacée.",
    `3 T.G. Warwolf|2 T.G. Striker|3 T.G. Rush Rhino|2 T.G. Cyber Magician|2 T.G. Jet Falcon|3 Junk Synchron|
    2 Doppelwarrior|1 Dandylion|2 T.G. Catapult Dragon|3 TGX3-DX2|3 TG1-EM1|2 TGX300|
    1 Reinforcement of the Army|1 Foolish Burial|1 Mind Control|1 One for One`,
    "2 T.G. Blade Blaster|1 T.G. Halberd Cannon|1 T.G. Hyper Librarian|2 T.G. Wonder Magician|2 T.G. Power Gladiator|2 T.G. Recipro Dragonfly|1 Junk Warrior|1 Junk Destroyer|1 Armades, Keeper of Boundaries|1 Formula Synchron|1 Stardust Dragon"),
  deck("le-tonnerre-d-asgard|Le Tonnerre d’Asgard|Nordique · Ases|Jetons · Synchro de Niveau 10|synchro|inter|duel|Thor, Lord of the Aesir",
    "Tanngrisnir perd un combat puis laisse deux Jetons de Niveau 3. Guldfaxe est de Niveau 4 et complète Thor. Gungnir dégage une carte adverse en gardant une Bête Nordique pour plus tard.",
    `3 Tanngrisnir of the Nordic Beasts|3 Tanngnjostr of the Nordic Beasts|3 Guldfaxe of the Nordic Beasts|
    3 Vanadis of the Nordic Ascendant|2 Valkyrie of the Nordic Ascendant|2 Dverg of the Nordic Alfar|
    2 Svartalf of the Nordic Alfar|2 Ljosalf of the Nordic Alfar|3 Gleipnir, the Fetters of Fenrir|
    3 Nordic Relic Gungnir|2 Nordic Relic Laevateinn|2 Nordic Relic Megingjord|2 Pot of Duality`,
    "2 Thor, Lord of the Aesir|2 Odin, Father of the Aesir|1 Loki, Lord of the Aesir|1 Black Rose Dragon|1 Stardust Dragon|1 Scrap Dragon|1 Armades, Keeper of Boundaries|1 Leviair the Sea Dragon"),
  deck("la-couronne-rouge|La Couronne rouge|Résonateur · Dragon Archdémon|Synchro · Double Syntoniseur|synchro|inter|terrain|Red Nova Dragon",
    "Dragon Vice de Niveau 5 et Résonateur des Ténèbres de Niveau 3 font Dragon Archdémon. Avec deux Syntoniseurs qui totalisent quatre Niveaux, transforme-le en Dragon Nova Rouge.",
    `3 Dark Resonator|3 Creation Resonator|2 Flare Resonator|2 Clock Resonator|2 Force Resonator|2 Barrier Resonator|
    3 Vice Dragon|2 Power Invader|1 Dark Armed Dragon|3 Resonator Call|3 Resonant Destruction|
    2 Red Dragon Vase|2 Instant Fusion|2 Monster Reincarnation`,
    "3 Red Dragon Archfiend|2 Red Nova Dragon|1 Scrap Dragon|1 Black Rose Dragon|1 Stardust Dragon|1 Armades, Keeper of Boundaries|1 Crimson Blader|2 Flame Swordsman"),
  deck("le-recif-des-requins|Le Récif des requins|Requins · Poissons EAU|Niveaux variables · Xyz|xyz|early|defense|Bahamut Shark",
    "Marteau pose un petit EAU depuis la main. Requin-Lance fait monter les Poissons de Niveau 3 au Niveau 4. Bahamut appelle Requin Cauchemar depuis l’Extra et te donne un autre angle d’attaque.",
    `3 Spear Shark|3 Mermaid Shark|3 Shark Stickers|3 Hammer Shark|3 Big Jaws|2 Shark Cruiser|1 Deep Sea Diva|
    2 Aqua Spirit|3 Aqua Jet|2 Fish and Swaps|1 Salvage|2 Torrential Reborn|2 Surface|2 Xyz Reborn`,
    "2 Bahamut Shark|2 Number 47: Nightmare Shark|1 Number 32: Shark Drake|1 Submersible Carrier Aero Shark|1 Abyss Dweller|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy"),
  deck("la-revanche-des-numeros|La Revanche des Numéros|Gagaga · Gogogo · Utopie|Niveaux ajustables · Xyz|xyz|early|pieges|Number 39: Utopia",
    "Magicien prend le Niveau voulu et Fille le copie. Quand ils servent ensemble à un Xyz, Fille peut faire tomber à 0 ATK un monstre adverse Invoqué Spécialement. Gogogo assure un Rang 4 plus direct.",
    `3 Gagaga Magician|3 Gagaga Girl|3 Gagaga Clerk|2 Gagaga Gardna|2 Gagaga Child|3 Gogogo Golem|
    2 Gogogo Giant|2 Gogogo Ghost|3 Gagagarevenge|3 Gagagabolt|2 Gagagashield|2 Onomatopaira|
    2 Rank-Up-Magic Limited Barian's Force`,
    "2 Number 39: Utopia|1 Number C39: Utopia Ray|1 Number C39: Utopia Ray V|1 Number C39: Utopia Ray Victory|1 Number 39: Utopia Roots|1 Gagaga Cowboy|1 Number 101: Silent Honor ARK|1 Number 61: Volcasaurus|1 Number 11: Big Eye"),
  deck("l-observatoire-des-photons|L’Observatoire des photons|Galactique · Photon|Dragons · Rang 8|xyz|inter|duel|Number 62: Galaxy-Eyes Prime Photon Dragon",
    "Magicien peut devenir Niveau 8 pour activer Expédition. Chevalier aide à ramener le Dragon Photon du Cimetière. Essaie de garder le Dragon Photon sous Numéro 62 pour infliger tous ses dégâts.",
    `3 Galaxy Wizard|3 Galaxy Knight|3 Galaxy-Eyes Photon Dragon|3 Photon Thrasher|3 Photon Crusher|
    2 Photon Lizard|2 Photon Satellite|1 Photon Pirate|3 Galaxy Expedition|3 Galaxy Zero|
    2 Accellight|2 Trade-In|2 Photon Trident`,
    "2 Number 62: Galaxy-Eyes Prime Photon Dragon|1 Number 107: Galaxy-Eyes Tachyon Dragon|1 Neo Galaxy-Eyes Photon Dragon|1 Divine Dragon Knight Felgrand|1 Hieratic Sun Dragon Overlord of Heliopolis|1 Starliege Paladynamo|1 Photon Papilloperative|1 Number 101: Silent Honor ARK"),
  deck("la-lecon-de-geometrie|La Leçon de géométrie|Mur du Labyrinthe · Défense|Murs · Dégâts de combat doublés|control|odd|defense|Stone Statue of the Aztecs",
    "La Statue double les dégâts quand un ennemi se cogne à sa DEF. Canyon et Bouclier D2 rendent le piège encore plus violent. Shogun peut attaquer en restant en défense si l’adversaire refuse de foncer dans les murs.",
    `3 Labyrinth Wall|3 Stone Statue of the Aztecs|3 Total Defense Shogun|3 Big Shield Gardna|2 Giant Soldier of Stone|
    2 Shield Warrior|2 Wall Shadow|2 Hieracosphinx|3 Canyon|3 D2 Shield|2 Magical Labyrinth|
    2 Field Barrier|2 Staunch Defender`,
    "1 Number 39: Utopia|1 Gagaga Cowboy|1 Wind-Up Zenmaines|1 Number 17: Leviathan Dragon"),
  deck("l-addition-s-il-vous-plait|L’Addition, s’il vous plaît|Appropriate · Bistro Butcher|Pioche adverse · Pioche miroir|control|odd|terrain|Appropriate",
    "Le Boucher fait piocher l’adversaire quand il lui inflige des dégâts de combat. Avec Appropriation face recto, ses pioches hors Draw Phase te font piocher aussi. Garde les cadeaux pour quand le piège est prêt.",
    `3 The Bistro Butcher|3 Dark Mimic LV1|3 Sasuke Samurai #3|2 Skelengel|2 Cardcar D|2 Marshmallon|
    2 Cyber Valley|3 Mystic Tomato|3 Appropriate|3 Dark World Dealings|2 Cup of Ace|
    2 Dark Bribe|2 Disturbance Strategy`,
    "1 Wind-Up Zenmaines|1 Number 17: Leviathan Dragon|1 Gachi Gachi Gantetsu|1 Number 39: Utopia"),
  deck("la-princesse-des-bougies|La Princesse des bougies|Princesse de Feu · Gain de LP|Soin · Dégâts d’effet|control|odd|riposte|Fire Princess",
    "Laisse la Princesse en jeu puis multiplie les petits soins. Une seule Coccinelle peut déclencher 500 dégâts chaque tour. Absorption de Magie transforme les activations des deux camps en occasions de brûler.",
    `3 Fire Princess|3 Cure Mermaid|3 Darklord Marie|3 Dancing Fairy|3 Nimble Momonga|3 Golden Ladybug|2 Battle Fader|
    3 Solemn Wishes|2 Spell Absorption|2 Poison of the Old Man|3 Goblin Thief|2 Emergency Provisions`,
    "1 Gachi Gachi Gantetsu|1 Daigusto Phoenix|1 Leviair the Sea Dragon|1 Number 39: Utopia|1 Gagaga Cowboy"),
  deck("la-mauvaise-surprise|La Mauvaise Surprise|Chain Burn · Dégâts d’effet|Chaînes · Dégâts sans attaque|control|odd|riposte|Chain Strike|chain-burn",
    "Monte une longue chaîne de Pièges et termine avec Chaîne Explosive. Trio Ojama augmente les dégâts de Desserts Seuls et de Tonneau Secret. L’adversaire peut jouer autour en surveillant le nombre de cartes qu’il engage.",
    `3 Cardcar D|3 Battle Fader|2 Swift Scarecrow|2 Lava Golem|2 Chain Strike|3 Just Desserts|3 Secret Barrel|
    1 Ceasefire|2 Magic Cylinder|3 Accumulated Fortune|2 Reckless Greed|2 Ojama Trio|
    2 Good Goblin Housekeeping|2 Legacy of Yata-Garasu`),
  deck("les-cinq-pieces-du-puzzle|Les Cinq Pièces du puzzle|Exodia · Monstres Normaux|Pioche en chaîne · Victoire alternative|control|odd|defense|Exodia the Forbidden One|exodia",
    "Pose un Normal pour gagner du temps pendant que Cœur de l’Opprimé enchaîne les pioches. Toute la main compte pour réunir les cinq pièces. Les monstres à 1 900 ATK peuvent gagner à l’ancienne si le puzzle ne vient pas.",
    `1 Exodia the Forbidden One|1 Right Arm of the Forbidden One|1 Left Arm of the Forbidden One|
    1 Right Leg of the Forbidden One|1 Left Leg of the Forbidden One|3 Skull Red Bird|3 Gemini Elf|3 Luster Dragon|
    3 Giant Soldier of Stone|3 Island Turtle|3 Mystical Elf|3 Insect Knight|3 Heart of the Underdog|
    2 Common Charity|1 White Elephant's Gift`,
    "1 Number 39: Utopia|1 Gagaga Cowboy|1 Diamond Dire Wolf|1 Number 101: Silent Honor ARK"),
  deck("le-message-de-minuit|Le Message de minuit|Tableau de la Destinée · Démons|Compte à rebours · Victoire alternative|control|odd|duel|Destiny Board",
    "Retourne le Tableau et garde de la place pour les quatre Messages dans tes Zones Magie/Piège. Les Démons servent de tampon et préparent Nécrofear si l’adversaire casse le compte à rebours.",
    `3 Destiny Board|2 Spirit Message "I"|2 Spirit Message "N"|2 Spirit Message "A"|2 Spirit Message "L"|
    3 Dark Necrofear|3 Giant Germ|3 Mystic Tomato|3 Dark Jeroid|3 Newdoria|2 Marshmallon|2 Kuriboh|2 Goblin King`,
    "1 Gagaga Cowboy|1 Number 39: Utopia|1 Number 101: Silent Honor ARK|1 Maestroke the Symphony Djinn"),
  deck("derriere-le-sphinx|Derrière le Sphinx|Exxod · Roche|Retournements · Dégâts répétés|control|odd|duel|Exxod, Master of The Guard",
    "Sacrifie un Sphinx pour Exxod. Le Sphinx Gardien remonte les monstres adverses et peut se recacher. Livre de Taiyou ou Lumière du Désert retourne tes TERRE plus tôt et déclenche Exxod.",
    `2 Exxod, Master of The Guard|3 Guardian Sphinx|3 Criosphinx|3 Hieracosphinx|3 Golem Sentry|
    3 Medusa Worm|3 Swarm of Scarabs|3 Book of Taiyou|3 Desert Sunlight|
    2 A Feint Plan|2 Ordeal of a Traveler|2 Stumbling`,
    "1 Number 39: Utopia|1 Gagaga Cowboy|1 Diamond Dire Wolf|1 Wind-Up Zenmaines"),
  deck("le-fossile-qui-grandit|Le Fossile qui grandit|Tyranno Infini · Dinosaures|Bannissement · ATK variable|combat|early|urgence|Tyranno Infinity",
    "Instinct de Survie bannit des Dinosaures du Cimetière. Tyranno Infini gagne 1 000 ATK par Dinosaure banni. La Pilule offre un autre plan avec Tyranno Ultime si tu dois d’abord attaquer toute la ligne adverse.",
    `3 Tyranno Infinity|2 Ultimate Tyranno|2 Super Conductor Tyranno|3 Hydrogeddon|3 Black Brachios|
    3 Sabersaurus|2 Gilasaurus|2 Miracle Jurassic Egg|3 Fossil Dig|3 Survival Instinct|
    2 Fossil Excavation|2 Big Evolution Pill|2 Jurassic World`,
    "1 Evolzar Laggia|1 Evolzar Dolkka|1 Evolzar Solda|1 Gagaga Cowboy|1 Number 101: Silent Honor ARK|1 Number 39: Utopia"),
  deck("plus-un-piege|Plus un piège|Jinzo · Machines TÉNÈBRES|Sacrifice · Réanimation|tribute|inter|pression|Jinzo|jinzo",
    "Enterrement peut envoyer Jinzo - Returner au Cimetière pour ramener Jinzo si ce dernier est déjà au Cimetière. Amplificateur épargne tes propres Pièges de son effet. Utilise tes Pièges avant de poser Jinzo si tu ne l’as pas.",
    `3 Jinzo|3 Jinzo - Returner|2 Jinzo - Lord|3 Armageddon Knight|3 Dark Grepher|2 Jinzo #7|
    2 Cyber Dragon|2 Genex Ally Duradark|2 Amplifier|3 Psychic Shockwave|1 Foolish Burial|
    1 Monster Gate|2 Reasoning|3 Dark Eruption`,
    "2 Chimeratech Fortress Dragon|1 Gear Gigant X|1 Number 101: Silent Honor ARK|1 Photon Strike Bounzer|1 Gagaga Cowboy|1 Constellar Ptolemy M7"),
  deck("dragons-a-l-entrainement|Dragons à l’entraînement|Dragon Armé · LV|Évolution · Combats gagnés|combat|early|pieges|Armed Dragon LV7|level-2010",
    "Dragon Masqué aide à poser Niveau 3 pour ta prochaine Standby Phase. Niveau 5 évolue après avoir détruit un monstre au combat si tu le gardes jusqu’à la End Phase. Garde des monstres à défausser pour le retrait.",
    `3 Armed Dragon LV3|3 Armed Dragon LV5|3 Armed Dragon LV7|1 Armed Dragon LV10|3 Masked Dragon|
    3 Exploder Dragon|2 Troop Dragon|2 Hardened Armed Dragon|3 Level Up!|2 Level Modulation|
    3 Stamping Destruction|2 Dragon Shrine|2 Dragon's Rebirth`,
    "1 Number 11: Big Eye|1 Number 74: Master of Blades|1 Mecha Phantom Beast Dracossack|1 Wind-Up Zenmaines|1 Number 17: Leviathan Dragon"),
  deck("le-metal-a-des-crocs|Le Métal a des crocs|Cyber Ténébreux · Dragons de Niveau 3|Équipements · Fusion|fusion|inter|terrain|Cyberdark Dragon",
    "Les petites Machines équipent un Dragon du Cimetière. Dragon Chasseur est une bonne réserve d’ATK. Impact réunit Corne, Tranchant et Quille depuis la main, le Terrain ou le Cimetière pour le boss.",
    `3 Cyberdark Horn|3 Cyberdark Edge|3 Cyberdark Keel|3 Hunter Dragon|3 Masked Dragon|
    2 Troop Dragon|2 Delta Flyer|1 Red-Eyes Darkness Metal Dragon|3 Cyberdark Impact!|
    3 Polymerization|2 Dragon Shrine|2 Overload Fusion|2 Fusion Recovery`,
    "3 Cyberdark Dragon|1 Gear Gigant X|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy|1 Black Rose Dragon|1 Ally of Justice Catastor"),
  deck("le-garage-en-retard|Le Garage en retard|Véhicroids|Fusion · Véhicules spécialisés|fusion|early|defense|Super Vehicroid Jumbo Drill",
    "Expressroid récupère les deux véhicules manquants. Connexion monte Jumbo Drill avec protection contre la destruction par effet. Jetroid peut surprendre l’adversaire avec des Pièges de la main quand on l’attaque.",
    `3 Steamroid|3 Drillroid|3 Submarineroid|2 Truckroid|2 Expressroid|2 Gyroid|2 Jetroid|
    2 Rescueroid|1 Ambulanceroid|3 Vehicroid Connection Zone|2 Polymerization|2 Fusion Recovery|
    1 Limiter Removal|1 Smashing Ground|3 Wonder Garage`,
    "3 Super Vehicroid Jumbo Drill|1 Steam Gyroid|1 Ambulance Rescueroid|2 Gear Gigant X|1 Number 39: Utopia|1 Gagaga Cowboy"),
  deck("une-piece-dans-la-borne|Une pièce dans la borne|Victoire Viper · Gradius|Jetons · Machines de combat|combat|odd|duel|Victory Viper XX03",
    "Victoire Viper choisit entre bonus, destruction et Jeton en gagnant un combat. Capsule de Puissance déclenche un de ces choix sans attendre. Accumule des Machines pour Limiter Removal quand le combat peut conclure.",
    `3 Victory Viper XX03|3 Blue Thunder T-45|3 Delta Tri|3 Jade Knight|2 Falchionβ|2 Gradius|
    2 Gradius' Option|2 Lord British Space Fighter|3 Power Capsule|3 Solidarity|
    1 Limiter Removal|1 Machina Armored Unit|2 Double Summon|2 United We Stand`,
    "2 Gear Gigant X|1 Starliege Paladynamo|1 Number 39: Utopia|1 Gagaga Cowboy|1 Number 101: Silent Honor ARK"),
];

module.exports = {decks,archives};
