const archives = [
  {id:"quickdraw",name:"Quickdraw Dandywarrior",theme:"Synchronique · Plantes",mechanic:"synchro",url:"https://ygoprodeck.com/deck/quickdraw-dandywarrior-edison-702027"},
  {id:"frog-monarch",name:"Monarch Frogs",theme:"Grenouilles · Monarques",mechanic:"tribute",url:"https://ygoprodeck.com/deck/monarch-frogs-edison-544760"},
  {id:"diva-hero",name:"Diva HERO",theme:"Diva des Profondeurs · HÉROS",mechanic:"fusion",url:"https://ygoprodeck.com/deck/edison-format-2-diva-hero-262400/"},
  {id:"zombies",name:"Edison Zombies",theme:"Zombies · Cimetière",mechanic:"synchro",url:"https://ygoprodeck.com/deck/edison-zombies-668971"},
  {id:"vayu",name:"Vayu Turbo",theme:"Aile Noire · Cimetière",mechanic:"synchro",url:"https://ygoprodeck.com/deck/vayu-turbo-385951"},
  {id:"disaster-dragon",name:"Disaster Dragon",theme:"Dragons · Yeux Rouges",mechanic:"tribute",url:"https://ygoprodeck.com/deck/tenpai-dragon-540748"},
  {id:"machina",name:"Machina Gadgets",theme:"Méchabot · Gadgets",mechanic:"combat",url:"https://ygoprodeck.com/deck/machina-gadgets-310916"},
  {id:"flamvell",name:"Flamvell Synchro Assault Mode",theme:"Flamvell · Synchro",mechanic:"synchro",url:"https://ygoprodeck.com/deck/edison-format-1-flamvell-synchro-assault-mode-262272"},
  {id:"gravekeeper",name:"Gravekeeper Edison",theme:"Protecteurs du Tombeau",mechanic:"control",url:"https://ygoprodeck.com/deck/gravekeeper-edison-334206"},
  {id:"x-saber",name:"Edison X-Sabers",theme:"Sabre X · Synchro",mechanic:"synchro",url:"https://ygoprodeck.com/deck/edison-x-sabers-510723"},
  {id:"gigavise",name:"Edison Gigavise",theme:"Gigaplante · Gémeaux",mechanic:"synchro",url:"https://ygoprodeck.com/deck/edison-gigavise-589640"},
  {id:"twilight",name:"Edison Twilight",theme:"Chaos · Seigneur Lumière",mechanic:"combat",url:"https://ygoprodeck.com/deck/edison-twilight-531293/"},
  {id:"gladiator",name:"Gladiator Beast Edison",theme:"Bête Gladiateur",mechanic:"fusion",url:"https://ygoprodeck.com/deck/gladiator-beast-edison-654587"},
  {id:"exodia",name:"Exodia Edison",theme:"Exodia · Pioche",mechanic:"control",url:"https://ygoprodeck.com/deck/exodia-edison-march-2010-279955"},
  {id:"fairies",name:"Edison Fairies",theme:"Fées · LUMIÈRE",mechanic:"tribute",url:"https://ygoprodeck.com/deck/edison-fairies-715560"},
  {id:"hero-beat",name:"HERO Beat Edison",theme:"HÉROS · Gémeaux",mechanic:"combat",url:"https://ygoprodeck.com/deck/hero-edison-deck-545693"},
  {id:"blackwing",name:"Blackwing Edison",theme:"Aile Noire · Synchro",mechanic:"synchro",url:"https://ygoprodeck.com/deck/1-best-blackwing-deck-for-edison-format-695625"},
];

const decks = [
  {
    id:"le-forage-des-dandy",name:"Le Forage des Dandy",familyLabel:"Quickdraw · Plantes",style:"Jetons · Synchro",rank:"inter",mechanic:"synchro",archive:"quickdraw",
    ace:"Drill Warrior",tactic:"Défausse Dandylion pour sortir Hors-la-Loi Synchronique. Les Jetons servent à la Synchro. Guerrier Foreur peut se bannir, revenir puis reprendre un monstre du Cimetière.",
    main:`
      3 Quickdraw Synchron|3 Junk Synchron|2 Doppelwarrior|1 Debris Dragon|1 Dandylion|2 Lonefire Blossom|1 Spore|
      2 Ryko, Lightsworn Hunter|2 Super-Nimble Mega Hamster|2 Caius the Shadow Monarch|1 Tytannial, Princess of Camellias|
      1 Foolish Burial|1 Charge of the Light Brigade|2 Mystical Space Typhoon|2 Enemy Controller|2 Scapegoat|
      1 One for One|1 Book of Moon|1 Dark Hole|1 Mind Control|2 Call of the Haunted|2 Breakthrough Skill|
      2 Waboku|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Drill Warrior|1 Junk Destroyer|1 Junk Archer|1 Junk Warrior|1 Nitro Warrior|1 Road Warrior|1 Junk Berserker|1 Black Rose Dragon|1 Stardust Dragon|1 Armades, Keeper of Boundaries|1 T.G. Hyper Librarian|1 Formula Synchron"
  },
  {
    id:"le-trone-du-marais",name:"Le Trône du marais",familyLabel:"Grenouilles · Monarques",style:"Sacrifice · Retour",rank:"inter",mechanic:"tribute",archive:"frog-monarch",
    ace:"Caius the Shadow Monarch",tactic:"Rainette revient quand tu n’as pas de Magie ou Piège sur le terrain. Sacrifie-la pour Caius ou Raiza, ou utilise-la pour emprunter un monstre adverse avec Contrôleur d’Ennemi.",
    main:`
      3 Swap Frog|3 Treeborn Frog|2 Dupe Frog|2 Ronintoadin|3 Caius the Shadow Monarch|3 Raiza the Storm Monarch|
      2 Thestalos the Firestorm Monarch|2 Battle Fader|1 Gorz the Emissary of Darkness|1 Tragoedia|
      3 Soul Exchange|3 Enemy Controller|3 Mystical Space Typhoon|2 Creature Swap|1 Foolish Burial|
      1 One for One|1 Book of Moon|1 Dark Hole|2 Forbidden Lance|1 Salvage`,
    extra:"2 Gachi Gachi Gantetsu|2 Daigusto Phoenix|2 Herald of Pure Light|1 Number 96: Dark Mist|1 Photon Strike Bounzer|1 Constellar Ptolemy M7|1 Number 25: Force Focus"
  },
  {
    id:"les-heros-du-grand-bleu",name:"Les Héros du grand bleu",familyLabel:"Diva · HÉROS Élémentaire",style:"Fusion · EAU",rank:"inter",mechanic:"fusion",archive:"diva-hero",
    ace:"Elemental HERO Absolute Zero",tactic:"Diva appelle un Serpent de Mer, pour une Synchro ou un matériau EAU. Prépare un HÉROS au Cimetière avec Polymérisation, puis relance avec Fusion Miraculeuse. Zéro Absolu balaie les monstres adverses en quittant le Terrain.",
    main:`
      1 Deep Sea Diva|2 Spined Gillman|2 Snowman Eater|3 Elemental HERO Neos Alius|2 Elemental HERO Ocean|
      2 Elemental HERO Woodsman|1 Elemental HERO Bubbleman|2 Goblindbergh|1 Elemental HERO Prisma|2 Elemental HERO Ice Edge|
      3 E - Emergency Call|3 Miracle Fusion|2 Polymerization|1 Reinforcement of the Army|2 Mystical Space Typhoon|
      1 Book of Moon|2 Gemini Spark|2 Hero Blast|2 Call of the Haunted|2 Waboku|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"3 Elemental HERO Absolute Zero|2 Elemental HERO The Shining|2 Elemental HERO Gaia|1 Heroic Champion - Excalibur|1 Elemental HERO Escuridao|1 Armades, Keeper of Boundaries|1 Ally of Justice Catastor|1 Number 101: Silent Honor ARK"
  },
  {
    id:"la-second-vie",name:"La Seconde Vie",familyLabel:"Zombies · Psychiques",style:"Synchro · Cimetière",rank:"inter",mechanic:"synchro",archive:"zombies",
    ace:"Revived King Ha Des",tactic:"Tortue Pyramide recrute un Zombie. Défausse Mezuki sur Maître des Zombies et recycle tes corps. Zombie Épidémique sert de Syntoniseur. Roi Réanimé Ha Dès empêche de nombreux effets des monstres détruits par tes Zombies.",
    main:`
      3 Pyramid Turtle|3 Goblin Zombie|2 Mezuki|2 Plaguespreader Zombie|3 Zombie Master|2 Spirit Reaper|2 Krebons|
      2 Psychic Commander|1 Dark Armed Dragon|3 Book of Life|2 Mystical Space Typhoon|2 Emergency Teleport|
      1 Foolish Burial|1 Book of Moon|1 Allure of Darkness|2 Creature Swap|2 Call of the Haunted|2 Breakthrough Skill|
      2 Mirror Force|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Revived King Ha Des|1 Doomkaiser Dragon|1 Ally of Justice Catastor|1 Armades, Keeper of Boundaries|1 Black Rose Dragon|1 Stardust Dragon|1 Crimson Blader|1 Thought Ruler Archfiend|1 Lavalval Chain|1 Leviair the Sea Dragon|1 Number 101: Silent Honor ARK"
  },
  {
    id:"escadron-sous-terre",name:"Escadron sous terre",familyLabel:"Vayu · Aile Noire",style:"Synchro depuis le Cimetière",rank:"inter",mechanic:"synchro",archive:"vayu",
    ace:"Blackwing - Vayu the Emblem of Honor",tactic:"Chevalier Armageddon prépare Vayu ou Sirocco. Depuis le Cimetière, Vayu peut bannir deux Ailes Noires pour poser une Synchro aux effets annulés. Garde Attaque d’Icare pour un monstre que l’adversaire allait retirer.",
    main:`
      3 Blackwing - Vayu the Emblem of Honor|3 Blackwing - Sirocco the Dawn|2 Blackwing - Elphin the Raven|
      3 Blackwing - Shura the Blue Flame|3 Blackwing - Bora the Spear|1 Blackwing - Gale the Whirlwind|
      1 Blackwing - Zephyros the Elite|2 Armageddon Knight|1 Dark Grepher|1 Dark Armed Dragon|
      3 Black Whirlwind|2 Swallow's Nest|2 Mystical Space Typhoon|1 Foolish Burial|1 Allure of Darkness|
      1 Book of Moon|1 Dark Hole|1 Reinforcement of the Army|3 Icarus Attack|2 Call of the Haunted|
      1 Torrential Tribute|1 Compulsory Evacuation Device|1 Solemn Warning`,
    extra:"2 Blackwing Armed Wing|3 Blackwing Armor Master|1 Blackwing - Silverwind the Ascendant|1 Black Rose Dragon|1 Stardust Dragon|1 Armades, Keeper of Boundaries|1 Lavalval Chain|1 Ice Beast Zerofyne|1 Number 101: Silent Honor ARK"
  },
  {
    id:"la-colere-des-ecailles",name:"La Colère des écailles",familyLabel:"Disaster Dragon · Yeux Rouges",style:"Dragons · Cimetière",rank:"inter",mechanic:"tribute",archive:"disaster-dragon",
    ace:"Red-Eyes Darkness Metal Dragon",tactic:"Dragon Masqué remplace les pertes au combat. Sanctuaire prépare deux Dragons si tu envoies un Normal, puis Métallique des Ténèbres ramène un Dragon. Le Miroir convertit cinq Dragons en grosse Fusion.",
    main:`
      1 Red-Eyes Darkness Metal Dragon|3 Red-Eyes Wyvern|3 Masked Dragon|3 Exploder Dragon|
      2 Totem Dragon|2 Luster Dragon|2 Blue-Eyes White Dragon|2 Strong Wind Dragon|2 Delta Flyer|
      3 Dragon Shrine|2 Stamping Destruction|2 Mystical Space Typhoon|2 Silver's Cry|2 Dragon's Mirror|1 Book of Moon|
      2 Call of the Haunted|2 Dragon's Rage|2 Mirror Force|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Five-Headed Dragon|2 Black Rose Dragon|1 Stardust Dragon|1 Scrap Dragon|1 Exploder Dragonwing|1 Number 46: Dragluon|1 Hieratic Sun Dragon Overlord of Heliopolis|1 Queen Dragun Djinn"
  },
  {
    id:"l-atelier-des-gadgets",name:"L’Atelier des Gadgets",familyLabel:"Méchabot · Gadgets",style:"Recherche · Rang 4",rank:"early",mechanic:"xyz",archive:"machina",
    ace:"Machina Fortress",tactic:"Chaque Gadget prépare le prochain. Poisson Rouge en Fer Blanc permet de poser deux Niveaux 4. Forteresse peut se réinvoquer avec des Machines défaussées et punit les adversaires qui la ciblent.",
    main:`
      3 Green Gadget|3 Red Gadget|3 Yellow Gadget|3 Machina Gearframe|2 Machina Fortress|1 Machina Cannon|
      2 Tin Goldfish|2 Kagetokage|1 Machina Peacekeeper|2 Double Summon|2 Mystical Space Typhoon|2 Forbidden Lance|
      1 Limiter Removal|1 Book of Moon|2 Smashing Ground|1 Dark Hole|1 Mind Control|
      2 Mirror Force|2 Fiendish Chain|1 Torrential Tribute|1 Compulsory Evacuation Device|1 Bottomless Trap Hole|1 Solemn Warning`,
    extra:"3 Gear Gigant X|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy|1 Maestroke the Symphony Djinn|1 Diamond Dire Wolf|1 King of the Feral Imps|1 Number 39: Utopia|1 Number 11: Big Eye|1 Mecha Phantom Beast Dracossack"
  },
  {
    id:"les-braises-de-flamvell",name:"Les Braises de Flamvell",familyLabel:"Flamvell",style:"Réanimation de masse · Synchro",rank:"early",mechanic:"synchro",archive:"flamvell",
    ace:"Rekindling",tactic:"Firedog recrute après avoir gagné un combat. Remplis le Cimetière de petits FEU à 200 DEF, puis Ravivement les remet ensemble en jeu. Utilise-les pour des Synchros avant la End Phase.",
    main:`
      3 Flamvell Firedog|3 Flamvell Magician|2 Flamvell Guard|2 Flamvell Baby|3 Flamvell Poun|2 Neo Flamvell Sabre|
      2 Neo Flamvell Origin|1 Neo Flamvell Hedgehog|2 Flamvell Archer|1 Rekindling|2 Pot of Duality|
      2 Forbidden Lance|2 Mystical Space Typhoon|1 Book of Moon|1 Foolish Burial|1 Dark Hole|2 Creature Swap|
      2 Call of the Haunted|2 Flamvell Counter|2 Breakthrough Skill|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Flamvell Uruquizas|1 Ancient Flamvell Deity|1 Armades, Keeper of Boundaries|1 Ally of Justice Catastor|1 Black Rose Dragon|1 Stardust Dragon|1 Crimson Blader|1 Scrap Dragon|1 Lavalval Chain"
  },
  {
    id:"les-gardiens-de-la-vallee",name:"Les Gardiens de la vallée",familyLabel:"Protecteurs du Tombeau",style:"Terrain · Pièges",rank:"inter",mechanic:"control",archive:"gravekeeper",
    ace:"Necrovalley",tactic:"Commandant cherche le Terrain. Espion recrute Descendant, qui sacrifie un Protecteur pour détruire une carte. Stèle et Rite de l’Esprit sont tes relances dans la Vallée.",
    main:`3 Gravekeeper's Spy|3 Gravekeeper's Descendant|3 Gravekeeper's Recruiter|3 Gravekeeper's Commandant|
      2 Gravekeeper's Nobleman|2 Gravekeeper's Guard|1 Gravekeeper's Assailant|1 Gravekeeper's Chief|1 Gravekeeper's Oracle|1 Gravekeeper's Heretic|
      3 Necrovalley|2 Gravekeeper's Stele|2 Mystical Space Typhoon|1 Book of Moon|2 Forbidden Lance|2 Pot of Duality|
      2 Rite of Spirit|2 Imperial Tombs of Necrovalley|2 Mirror Force|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"1 Number 101: Silent Honor ARK|1 Gagaga Cowboy|1 Maestroke the Symphony Djinn|1 Number 39: Utopia|1 Diamond Dire Wolf|1 Number 50: Blackship of Corn|1 Wind-Up Zenmaines"
  },
  {
    id:"l-ecole-des-sabres",name:"L’École des sabres",familyLabel:"Sabre X",style:"Essaim · Synchro",rank:"inter",mechanic:"synchro",archive:"x-saber",
    ace:"XX-Saber Hyunlei",tactic:"Boggart déploie un Sabre de la main. Deux Sabres permettent d’invoquer Faultroll, qui peut ranimer un camarade. Hyunlei peut enlever jusqu’à trois Magies ou Pièges à son arrivée.",
    main:`3 XX-Saber Boggart Knight|3 XX-Saber Darksoul|3 XX-Saber Emmersblade|3 XX-Saber Fulhelmknight|
      2 XX-Saber Faultroll|2 X-Saber Pashuul|2 X-Saber Airbellum|1 XX-Saber Ragigura|1 XX-Saber Garsem|
      2 Mystical Space Typhoon|2 Enemy Controller|2 Forbidden Lance|1 Foolish Burial|1 Book of Moon|1 Dark Hole|2 Saber Slash|1 Mind Control|
      3 Gottoms' Emergency Call|2 Saber Hole|1 Torrential Tribute|1 Compulsory Evacuation Device|1 Solemn Warning`,
    extra:"2 XX-Saber Hyunlei|2 XX-Saber Gottoms|1 X-Saber Urbellum|1 X-Saber Souza|1 X-Saber Wayne|1 M-X-Saber Invoker|1 Armades, Keeper of Boundaries|1 Naturia Beast|1 Naturia Barkion|1 Gagaga Cowboy"
  },
  {
    id:"la-serre-en-folie",name:"La Serre en folie",familyLabel:"Gigaplante · Gémeaux",style:"Réinvocation · Synchro",rank:"inter",mechanic:"synchro",archive:"gigavise",
    ace:"Gigaplant",tactic:"Floraison de Feu peut sortir Gigaplante. Une deuxième Invocation Normale ou Supervision lui donne son effet de réanimation. Avec un Syntoniseur Plante, transforme-la ensuite en Synchro.",
    main:`3 Gigaplant|2 Lonefire Blossom|3 Blazewing Butterfly|2 Copy Plant|2 Nettles|2 Lord Poison|
      2 Botanical Lion|1 Dandylion|1 Spore|2 Tytannial, Princess of Camellias|3 Supervise|2 Swing of Memories|
      2 Mark of the Rose|1 Miracle Fertilizer|2 Mystical Space Typhoon|1 Foolish Burial|1 Book of Moon|
      2 Call of the Haunted|2 Birthright|2 Waboku|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Power Tool Dragon|1 Black Rose Dragon|2 Queen of Thorns|1 Stardust Dragon|1 Scrap Dragon|1 Armades, Keeper of Boundaries|1 Crimson Blader|1 Photon Strike Bounzer|1 Constellar Ptolemy M7"
  },
  {
    id:"au-bord-du-crepuscule",name:"Au Bord du crépuscule",familyLabel:"Chaos · Seigneur Lumière",style:"Meule · LUMIÈRE et TÉNÈBRES",rank:"inter",mechanic:"combat",archive:"twilight",
    ace:"Black Luster Soldier - Envoy of the Beginning",tactic:"Ryko et Recharge installent les deux Attributs au Cimetière. Sorcier du Chaos traite un monstre face recto. Le Soldat du Lustre Noir peut bannir un monstre ou attaquer une seconde fois après avoir gagné un combat.",
    main:`3 Ryko, Lightsworn Hunter|3 Raiden, Hand of the Lightsworn|2 Lumina, Lightsworn Summoner|2 Lyla, Lightsworn Sorceress|
      1 Ehren, Lightsworn Monk|2 Wulf, Lightsworn Beast|2 Chaos Sorcerer|1 Black Luster Soldier - Envoy of the Beginning|
      1 Dark Armed Dragon|2 Plaguespreader Zombie|1 Gorz the Emissary of Darkness|3 Solar Recharge|
      1 Charge of the Light Brigade|1 Foolish Burial|2 Mystical Space Typhoon|1 Allure of Darkness|1 Book of Moon|
      1 Dark Hole|2 Monster Reincarnation|2 Breakthrough Skill|2 Beckoning Light|2 Call of the Haunted|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Michael, the Arch-Lightsworn|1 Black Rose Dragon|1 Stardust Dragon|1 Scrap Dragon|1 Armades, Keeper of Boundaries|1 Ally of Justice Catastor|1 Crimson Blader|1 Leviair the Sea Dragon|1 Number 101: Silent Honor ARK"
  },
  {
    id:"le-masque-de-l-arene",name:"Le Masque de l’arène",familyLabel:"Prisma · Bête Gladiateur",style:"Fusion de contact · Rotation",rank:"inter",mechanic:"fusion",archive:"gladiator",
    ace:"Gladiator Beast Gyzarus",tactic:"Révèle Gyzarus avec Prisma et envoie Bestiari pour copier son nom. Mélange Prisma et un Gladiateur pour sortir Gyzarus et retirer jusqu’à deux cartes.",
    main:`3 Elemental HERO Prisma|3 Test Tiger|3 Gladiator Beast Laquari|2 Gladiator Beast Darius|2 Gladiator Beast Equeste|
      1 Gladiator Beast Bestiari|1 Gladiator Beast Murmillo|1 Gladiator Beast Retiari|2 Gladiator Beast Hoplomus|1 Gladiator Beast Augustus|
      1 Gladiator Beast Secutor|3 Gladiator Proving Ground|2 Mystical Space Typhoon|2 Forbidden Lance|1 Book of Moon|
      1 Reinforcement of the Army|1 Dark Hole|2 Shrink|3 Gladiator Beast War Chariot|2 Defensive Tactics|
      1 Torrential Tribute|1 Compulsory Evacuation Device|1 Bottomless Trap Hole`,
    extra:"3 Gladiator Beast Gyzarus|2 Gladiator Beast Essedarii|2 Gladiator Beast Heraklinos|1 Gladiator Beast Nerokius|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy|1 Diamond Dire Wolf"
  },
  {
    id:"le-choeur-du-sanctuaire",name:"Le Chœur du sanctuaire",familyLabel:"Fées · Valhalla",style:"Sacrifice · Invocations de la main",rank:"early",mechanic:"tribute",archive:"fairies",
    ace:"Athena",tactic:"Hécatrice cherche Valhalla, qui peut invoquer une grande Fée si ton terrain est vide. Athéna transforme une petite Fée en réanimation et use les LP à chaque invocation de Fées.",
    main:`3 Shining Angel|3 Nova Summoner|3 Hecatrice|2 Athena|2 Splendid Venus|2 Marshmallon|2 Gellenduo|
      1 Honest|2 Tethys, Goddess of Light|3 Valhalla, Hall of the Fallen|2 The Sanctuary in the Sky|2 Cards from the Sky|
      2 Mystical Space Typhoon|1 Book of Moon|2 Celestial Transformation|2 Call of the Haunted|2 Divine Punishment|
      2 Sakuretsu Armor|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"1 Number 39: Utopia|1 Gagaga Cowboy|1 Diamond Dire Wolf|1 Number 101: Silent Honor ARK|1 Tiras, Keeper of Genesis|1 Number 74: Master of Blades"
  },
  {
    id:"la-table-des-brasiers",name:"La Table des brasiers",familyLabel:"Poing de Feu · Niveaux 3 et 4",style:"Magies continues · Synchro et Xyz",rank:"inter",mechanic:"synchro",
    ace:"Brotherhood of the Fire Fist - Horse Prince",tactic:"Léopard prépare une Formation et Esprit ranime un Niveau 3 pour Prince Cheval. Le Prince appelle Coq. Les Niveaux 4 donnent Tigre Roi quand tu joues une autre ouverture.",
    main:`1 Brotherhood of the Fire Fist - Spirit|3 Brotherhood of the Fire Fist - Leopard|3 Brotherhood of the Fire Fist - Rooster|
      3 Brotherhood of the Fire Fist - Bear|2 Brotherhood of the Fire Fist - Gorilla|2 Brotherhood of the Fire Fist - Raven|
      2 Brotherhood of the Fire Fist - Boar|2 Brotherhood of the Fire Fist - Dragon|1 Coach Soldier Wolfbark|1 Brotherhood of the Fire Fist - Buffalo|
      3 Fire Formation - Tenki|3 Fire Formation - Tensu|2 Fire Formation - Gyokkou|2 Mystical Space Typhoon|1 Book of Moon|1 Dark Hole|
      2 Fire Formation - Tensen|2 Fiendish Chain|1 Ultimate Fire Formation - Seito|1 Breakthrough Skill|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Brotherhood of the Fire Fist - Horse Prince|1 Brotherhood of the Fire Fist - Lion Emperor|2 Brotherhood of the Fire Fist - Tiger King|2 Brotherhood of the Fire Fist - Cardinal|1 Brotherhood of the Fire Fist - Kirin|1 Vulcan the Divine|1 Diamond Dire Wolf|1 Number 101: Silent Honor ARK"
  },
  {
    id:"la-cour-des-dragons-solaires",name:"La Cour des Dragons solaires",familyLabel:"Hiératique",style:"Sacrifice · Rangs 6 et 8",rank:"inter",mechanic:"xyz",
    ace:"Hieratic Dragon King of Atum",tactic:"Pars de Tefnuit et sacrifie un Hiératique pour Su. Le Dragon sacrifié fournit un Normal de Niveau 6. Atum appelle Métallique des Ténèbres, qui remet une pièce en jeu.",
    main:`3 Hieratic Dragon of Tefnuit|3 Hieratic Dragon of Su|3 Hieratic Dragon of Eset|2 Hieratic Dragon of Nebthet|
      1 Red-Eyes Darkness Metal Dragon|2 Wattaildragon|2 Luster Dragon #2|2 Labradorite Dragon|1 Galaxy Serpent|
      1 Hieratic Seal of the Sun Dragon Overlord|2 Hieratic Seal of Convocation|3 Hieratic Seal of Supremacy|2 Mystical Space Typhoon|
      2 Forbidden Lance|1 Reasoning|1 Book of Moon|1 Dark Hole|2 Hieratic Seal of Banishment|2 Hieratic Seal of Reflection|
      2 Call of the Haunted|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"3 Hieratic Dragon King of Atum|2 Gaia Dragon, the Thunder Charger|2 Constellar Ptolemy M7|1 Number 25: Force Focus|1 Photon Strike Bounzer|1 Hieratic Sun Dragon Overlord of Heliopolis|1 Stardust Dragon|1 Scrap Dragon|1 Crimson Blader"
  },
  {
    id:"les-armoiries-vivantes",name:"Les Armoiries vivantes",familyLabel:"Bête Héraldique",style:"Xyz · Réutilisation du Cimetière",rank:"inter",mechanic:"xyz",
    ace:"Number 8: Heraldic King Genom-Heritage",tactic:"Lion cherche une Bête Héraldique quand il rejoint le Cimetière. Art Avancé en ramène deux pour un Xyz. Le Roi Héraldique peut copier les effets d’un Xyz adverse et annuler ceux de l’original.",
    main:`3 Heraldic Beast Leo|3 Heraldic Beast Aberconway|3 Heraldic Beast Unicorn|3 Heraldic Beast Twin-Headed Eagle|
      3 Heraldic Beast Berners Falcon|3 Heraldic Beast Basilisk|2 Heraldic Beast Eale|3 Advanced Heraldry Art|3 Heraldry Reborn|
      2 Mystical Space Typhoon|2 Forbidden Lance|1 Book of Moon|1 Dark Hole|2 Call of the Haunted|2 Breakthrough Skill|
      2 Xyz Reborn|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Number 8: Heraldic King Genom-Heritage|1 Number 69: Heraldry Crest|1 Cairngorgon, Antiluminescent Knight|1 Number 82: Heartlandraco|1 Number 101: Silent Honor ARK|1 Lavalval Chain|1 Diamond Dire Wolf|1 Gagaga Cowboy|1 Maestroke the Symphony Djinn"
  },
  {
    id:"la-quarantaine-du-voile",name:"La Quarantaine du Voile",familyLabel:"Colonie du Mal",style:"Xyz · Contrôle du Terrain",rank:"inter",mechanic:"xyz",
    ace:"Evilswarm Ophion",tactic:"Castor et Mandragora posent deux monstres rapidement. Ophion, tant qu’il a du matériel, empêche les Invocations Spéciales des Niveaux 5 ou plus. Prépare Bahamut si l’adversaire joue surtout des Xyz.",
    main:`3 Evilswarm Castor|3 Evilswarm Mandragora|3 Evilswarm Heliotrope|3 Evilswarm Kerykeion|2 Evilswarm Thunderbird|
      2 Evilswarm Salamandra|2 Evilswarm O'lantern|1 Rescue Rabbit|1 Evilswarm Ketos|3 Infestation Pandemic|
      2 Mystical Space Typhoon|2 Forbidden Lance|2 Pot of Duality|1 Book of Moon|1 Dark Hole|1 Allure of Darkness|
      2 Infestation Infection|2 Fiendish Chain|2 Mirror Force|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Evilswarm Ophion|2 Evilswarm Bahamut|1 Evilswarm Nightmare|1 Evilswarm Thanatos|1 Evilswarm Ouroboros|1 Evilswarm Exciton Knight|1 Number 101: Silent Honor ARK|1 Diamond Dire Wolf|1 Gagaga Cowboy"
  },
  {
    id:"quand-la-main-se-vide",name:"Quand la main se vide",familyLabel:"Enfernité",style:"Main vide · Enchaînements",rank:"inter",mechanic:"xyz",
    ace:"Infernity Archfiend",tactic:"Pose d’abord tes Magies et Pièges pour vider ta main. Nécromancien ranime Archdémon, qui peut alors chercher une interaction. Lanceur donne une deuxième vague après un premier Xyz.",
    main:`3 Infernity Archfiend|3 Infernity Necromancer|2 Infernity Mirage|2 Infernity Beetle|2 Infernity Avenger|
      2 Dark Grepher|2 Armageddon Knight|1 Stygian Street Patrol|1 Dark Armed Dragon|2 Summoner Monk|
      1 Infernity Launcher|2 Mystical Space Typhoon|1 Foolish Burial|1 Reinforcement of the Army|1 Book of Moon|
      1 Dark Hole|1 Allure of Darkness|2 Upstart Goblin|2 Instant Fusion|1 Infernity Barrier|3 Infernity Break|
      2 Infernity Inferno|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"1 Flame Ghost|1 Darkfire Dragon|1 Lavalval Chain|1 Leviair the Sea Dragon|1 Diamond Dire Wolf|1 Gagaga Cowboy|1 Number 101: Silent Honor ARK|1 Hundred Eyes Dragon|1 Infernity Doom Dragon|1 Armades, Keeper of Boundaries|1 Stardust Dragon|1 Black Rose Dragon"
  },
  {
    id:"les-cinq-tetes-de-la-brume",name:"Les Cinq Têtes de la brume",familyLabel:"Flamme Chimérique",style:"FEU · Xyz à plusieurs matériaux",rank:"odd",mechanic:"xyz",
    ace:"Hazy Flame Basiltrice",tactic:"Pilier allège les Sacrifices. Peryton se sacrifie et défausse un FEU pour appeler deux Flammes. Basilic bannit des monstres et gagne d’autres protections selon le nombre de matériaux.",
    main:`3 Hazy Flame Cerbereus|3 Hazy Flame Peryton|3 Hazy Flame Sphynx|3 Hazy Flame Griffin|2 Hazy Flame Hydra|
      2 Hazy Flame Mantikor|2 Flame Tiger|2 Flamvell Firedog|3 Hazy Pillar|2 Soul Exchange|2 Enemy Controller|
      2 Mystical Space Typhoon|1 Book of Moon|1 Dark Hole|1 Foolish Burial|3 Hazy Glory|2 Call of the Haunted|
      1 Torrential Tribute|1 Compulsory Evacuation Device|1 Breakthrough Skill`,
    extra:"3 Hazy Flame Basiltrice|1 Photon Strike Bounzer|1 Constellar Ptolemy M7|1 Number 25: Force Focus|1 Number 39: Utopia"
  },
  {
    id:"les-fouilles-impossibles",name:"Les Fouilles impossibles",familyLabel:"Chronomal",style:"Reliques · Niveaux variables",rank:"odd",mechanic:"xyz",
    ace:"Number 33: Chronomaly Machu Mech",tactic:"Crâne cherche la pièce manquante. Jet d’Or augmente les Niveaux pour les Xyz. Machu Mech transforme une différence d’ATK sur un monstre adverse en dégâts.",
    main:`3 Chronomaly Crystal Bones|3 Chronomaly Crystal Skull|3 Chronomaly Golden Jet|2 Chronomaly Gordian Knot|
      2 Chronomaly Moai|2 Chronomaly Aztec Mask Golem|2 Chronomaly Tula Guardian|2 Chronomaly Winged Sphinx|
      1 Chronomaly Colossal Head|3 Chronomaly Technology|2 Chronomaly City Babylon|2 Chronomaly Pyramid Eye Tablet|
      2 Mystical Space Typhoon|1 Book of Moon|1 Dark Hole|1 Rank-Up-Magic Barian's Force|2 Call of the Haunted|
      2 Xyz Reborn|2 Fiendish Chain|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Number 33: Chronomaly Machu Mech|2 Number 6: Chronomaly Atlandis|1 Number C6: Chronomaly Chaos Atlandis|2 Chronomaly Crystal Chrononaut|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy|1 Number 61: Volcasaurus|1 Constellar Ptolemy M7"
  },
  {
    id:"le-bal-des-marionnettes",name:"Le Bal des marionnettes",familyLabel:"Poupée Truquée",style:"Xyz · Rang 8",rank:"odd",mechanic:"xyz",
    ace:"Number C40: Gimmick Puppet of Dark Strings",tactic:"Défausse Poupée Lugubre avec Transaction. Elle revient du Cimetière pour un Xyz de la famille. Pose des Compteurs Fil avec Numéro 40 et fais-le évoluer pour les convertir en destruction.",
    main:`3 Gimmick Puppet Dreary Doll|3 Gimmick Puppet Magnet Doll|3 Gimmick Puppet Humpty Dumpty|3 Gimmick Puppet Gear Changer|
      2 Gimmick Puppet Scissor Arms|2 Gimmick Puppet Shadow Feeler|2 Gimmick Puppet Egg Head|2 Gimmick Puppet Twilight Joker|
      3 Trade-In|2 Junk Puppet|2 Rank-Up-Magic Argent Chaos Force|2 Mystical Space Typhoon|1 Foolish Burial|1 Book of Moon|1 Dark Hole|
      2 Call of the Haunted|2 Xyz Reborn|2 Waboku|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Number 40: Gimmick Puppet of Strings|2 Number C40: Gimmick Puppet of Dark Strings|2 Number 15: Gimmick Puppet Giant Grinder|1 Number C15: Gimmick Puppet Giant Hunter|1 Number 88: Gimmick Puppet of Leo|1 Number C88: Gimmick Puppet Disaster Leo|1 Divine Dragon Knight Felgrand|1 Gagaga Cowboy"
  },
  {
    id:"la-cloche-du-ring",name:"La Cloche du ring",familyLabel:"Boxeur Indomptable",style:"Combat · Xyz protecteur",rank:"early",mechanic:"combat",
    ace:"Battlin' Boxer Lead Yoke",tactic:"Envoie un Boxeur avec Casque puis ramène-le avec Switchitter. Porteur de Joug protège un Boxeur en détachant un matériau et grandit chaque fois qu’il en perd un.",
    main:`3 Battlin' Boxer Headgeared|3 Battlin' Boxer Switchitter|3 Battlin' Boxer Sparrer|3 Battlin' Boxer Glassjaw|
      2 Battlin' Boxer Counterpunch|2 Battlin' Boxer Veil|2 Battlin' Boxer Big Bandage|2 Battlin' Boxer Rabbit Puncher|
      3 Battlin' Boxing Spirits|2 The Warrior Returning Alive|2 Rank-Up-Magic Limited Barian's Force|
      2 Mystical Space Typhoon|1 Reinforcement of the Army|1 Book of Moon|1 Dark Hole|
      2 Call of the Haunted|2 Waboku|2 Fiendish Chain|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"3 Battlin' Boxer Lead Yoke|1 Battlin' Boxer Cheat Commissioner|2 Number 105: Battlin' Boxer Star Cestus|2 Number C105: Battlin' Boxer Comet Cestus|1 Heroic Champion - Excalibur|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy"
  },
  {
    id:"les-dinos-de-la-serre",name:"Les Dinos de la serre",familyLabel:"Évoltile · Évolsaure",style:"Recrutement · Xyz",rank:"inter",mechanic:"xyz",
    ace:"Evolzar Dolkka",tactic:"Sacrifie Najasho avec Évo-Force pour déployer deux Évolsaures. Dolkka répond aux effets de monstres. Évo-Singularité permet de reprendre le plan si tu as déjà une pièce de chaque famille au Cimetière.",
    main:`3 Evoltile Najasho|3 Evoltile Westlo|2 Evoltile Lagosucho|2 Evoltile Casinerio|3 Evolsaur Cerato|
      3 Evolsaur Vulcano|2 Evolsaur Diplo|2 Evolsaur Elias|3 Evo-Diversity|3 Evo-Force|2 Fossil Dig|
      2 Mystical Space Typhoon|1 Book of Moon|1 Dark Hole|3 Evo-Singularity|2 Call of the Haunted|
      1 Torrential Tribute|1 Compulsory Evacuation Device|1 Evolutionary Bridge`,
    extra:"3 Evolzar Dolkka|3 Evolzar Laggia|2 Evolzar Solda|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy|1 Diamond Dire Wolf|1 Photon Strike Bounzer"
  },
  {
    id:"le-coffre-aux-gemmes",name:"Le Coffre aux gemmes",familyLabel:"Chevalier-Gemmes",style:"Fusion · Normaux",rank:"early",mechanic:"fusion",
    ace:"Gem-Knight Master Diamond",tactic:"Fusion Chevalier-Gemmes peut remonter en main depuis le Cimetière. Obsidienne et Lazuli recyclent les Normaux. Maître Diamant copie l’effet d’une autre Fusion de la famille au Cimetière.",
    main:`3 Gem-Knight Garnet|3 Gem-Knight Tourmaline|3 Gem-Knight Lazuli|3 Gem-Knight Obsidian|2 Gem-Armadillo|
      2 Gem-Knight Alexandrite|2 Gem-Knight Sapphire|2 Gem-Knight Iolite|3 Gem-Knight Fusion|2 Polymerization|
      2 White Elephant's Gift|2 Mystical Space Typhoon|1 Book of Moon|1 Dark Hole|1 Foolish Burial|
      2 Call of the Haunted|2 Birthright|2 Waboku|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Gem-Knight Master Diamond|2 Gem-Knight Zirconia|2 Gem-Knight Citrine|1 Gem-Knight Ruby|1 Gem-Knight Aquamarine|1 Gem-Knight Prismaura|1 Gem-Knight Seraphinite|1 Gem-Knight Pearl"
  },
  {
    id:"la-flotte-de-papier",name:"La Flotte de papier",familyLabel:"Bête Fantôme Méca",style:"Jetons · Rangs et Synchros",rank:"inter",mechanic:"xyz",
    ace:"Mecha Phantom Beast Dracossack",tactic:"Tetherwolf et Hamstrat fournissent des Jetons. Un Jeton augmente le Niveau de plusieurs Bêtes du même montant, ce qui ouvre le Rang 7. Dracossack produit ses propres Jetons et peut en sacrifier un pour détruire une carte.",
    main:`3 Mecha Phantom Beast Tetherwolf|3 Mecha Phantom Beast Megaraptor|3 Mecha Phantom Beast O-Lion|3 Mecha Phantom Beast Hamstrat|
      2 Mecha Phantom Beast Coltwing|2 Mecha Phantom Beast Blue Impala|2 Mecha Phantom Beast Harrliard|2 Mecha Phantom Beast Blackfalcon|
      2 Scramble!! Scramble!!|2 Vertical Landing|1 Limiter Removal|1 Enemy Controller|2 Mystical Space Typhoon|
      2 Forbidden Lance|1 Book of Moon|1 Dark Hole|2 Aerial Recharge|2 Sonic Boom|2 Call of the Haunted|
      1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"3 Mecha Phantom Beast Dracossack|2 Mecha Phantom Beast Concoruda|1 Number 11: Big Eye|1 Number 74: Master of Blades|1 Number 101: Silent Honor ARK|1 Gear Gigant X|1 Stardust Dragon"
  },
  {
    id:"la-forge-des-lumieres",name:"La Forge des lumières",familyLabel:"Vylon · Équipements",style:"Synchro · Équipements",rank:"odd",mechanic:"synchro",
    ace:"Vylon Epsilon",tactic:"Cube cherche un Équipement quand il sert à une Synchro LUMIÈRE. Équipe Epsilon et échange une carte équipée contre un monstre adverse.",
    main:`3 Vylon Prism|3 Vylon Cube|3 Vylon Soldier|2 Vylon Sphere|2 Vylon Tetra|2 Vylon Stella|3 Vylon Hept|
      2 Vylon Ohm|3 Vylon Material|2 Vylon Component|2 Vylon Segment|2 Vylon Element|2 Mystical Space Typhoon|
      1 Book of Moon|2 Call of the Haunted|2 Waboku|2 Fiendish Chain|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Vylon Epsilon|2 Vylon Sigma|1 Vylon Delta|1 Vylon Alpha|1 Vylon Omega|1 Vylon Disigma|1 Armory Arm|1 Stardust Dragon|1 Scrap Dragon"
  },
  {
    id:"l-aube-du-heraut",name:"L’Aube du Héraut",familyLabel:"Héraut · Fées rituelles",style:"Rituel · Main comme ressource",rank:"inter",mechanic:"ritual",
    ace:"Herald of Perfection",tactic:"Manju assemble le Rituel. Pour Art Rituel Avancé, deux Fées Normales de Niveaux 4 et 2 ou trois Boules Mystiques totalisent 6. Garde des Fées en main pour payer les annulations du Héraut.",
    main:`3 Herald of Perfection|3 Manju of the Ten Thousand Hands|3 Senju of the Thousand Hands|2 Herald of Orange Light|
      1 Honest|3 Mystical Shine Ball|3 Dunames Dark Witch|2 The Agent of Creation - Venus|3 Dawn of the Herald|
      2 Advanced Ritual Art|1 Preparation of Rites|2 Mystical Space Typhoon|2 Monster Reincarnation|1 Book of Moon|
      1 Dark Hole|2 Birthright|2 Call of the Haunted|2 Waboku|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Herald of Pure Light|2 Daigusto Phoenix|2 Gachi Gachi Gantetsu|1 Armades, Keeper of Boundaries|1 Leviair the Sea Dragon|1 Gagaga Cowboy"
  },
  {
    id:"le-diner-des-foudres",name:"Le Dîner des foudres",familyLabel:"Hunder · Tonnerre LUMIÈRE",style:"Invocations normales · Rang 4",rank:"early",mechanic:"xyz",
    ace:"Mahunder",tactic:"Mahunder et Pahunder ajoutent chacun une invocation de Tonnerre LUMIÈRE de Niveau 4. Prism change la sortie Xyz en Synchro. Hippocampe cherche les paires pour le tour suivant.",
    main:`3 Mahunder|3 Pahunder|3 Sishunder|3 Thunder Sea Horse|2 Vylon Prism|1 Thunder King Rai-Oh|1 Wattgiraffe|
      2 Batteryman AAA|2 Thunder Nyan Nyan|2 Recycling Batteries|2 Double Summon|2 Mystical Space Typhoon|
      2 Forbidden Lance|2 Pot of Duality|1 Book of Moon|1 Dark Hole|2 Call of the Haunted|2 Fiendish Chain|
      2 Waboku|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Starliege Paladynamo|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy|1 Number 39: Utopia|1 Diamond Dire Wolf|1 Stardust Dragon|1 Scrap Dragon|1 Vylon Epsilon"
  },
  {
    id:"les-feux-follets-du-voile",name:"Les Feux follets du Voile",familyLabel:"Horreur de l’Ombre",style:"Xyz · Magie de Rang-Plus",rank:"odd",mechanic:"xyz",
    ace:"Number C104: Umbral Horror Masquerade",tactic:"Goule peut tomber à 0 ATK pour poser les petites Horreurs. Assemble trois Niveaux 4 pour Numéro 104. Puis la Magie de Rang-Plus amène son évolution en gardant le Numéro 104 comme matériau.",
    main:`3 Umbral Horror Ghoul|3 Umbral Horror Unform|3 Umbral Horror Ghost|3 Umbral Horror Will o' the Wisp|
      2 Kagetokage|2 Goblindbergh|2 Mystic Tomato|2 Masked Chameleon|2 Recurring Nightmare|2 Dark Eruption|
      2 Mystical Space Typhoon|2 Rank-Up-Magic Limited Barian's Force|1 Book of Moon|1 Dark Hole|2 Forbidden Lance|
      2 Call of the Haunted|2 Xyz Reborn|2 Fiendish Chain|1 Torrential Tribute|1 Compulsory Evacuation Device`,
    extra:"2 Number 104: Masquerade|2 Number C104: Umbral Horror Masquerade|2 Number 66: Master Key Beetle|1 Number 101: Silent Honor ARK|1 Gagaga Cowboy|1 Maestroke the Symphony Djinn|1 King of the Feral Imps|1 Stardust Dragon"
  },
];

const wave2 = require("./hat-bank-wave2.cjs");
module.exports = {decks:[...wave2.decks,...decks],archives:[...wave2.archives,...archives]};
