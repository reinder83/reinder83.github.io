// Meer aanbevolen sets uit de spelregels, via github.com/blakevanlan/KingdomCreator, met hun Engelse titel.
// titel|10 kaarten|liggende kaarten|s = Onderdak, k = Kolonies|kaart=gekozen extra stapel
const AANBEVOLEN = `Gentle Intro|Amulet,Verre Landen,Kerker,Duplicaat,Reus,Huursoldaat,Zeehaven,Woudloper,Rattenvanger,Verborgen Schat|Verkennerseenheid
Expert Intro|Karavaanescorte,Koninklijke Munt,Spookbos,Verloren Stad,Ekster,Boer,Afbraak,Heks uit het Moeras,Metamorfose,Wijnhandelaar|Missie,Plan
Level Up|Kerker,Uitrusting,Gids,Verloren Stad,Vrek,Markt,Militie,Spion,Troonzaal,Werkplaats|Training
Son of Size Distortion|Amulet,Duplicaat,Reus,Koerier,Verborgen Schat,Bureaucraat,Tuinen,Geldschieter,Dief,Heks|Vreugdevuur,Overval
Royalty Factory|Brugtrol,Duplicaat,Wapenknecht,Afbraak,Koninklijke Koets,Samenzweerder,Harem,Adel,Geheime Kamer,Oplichter|Bedevaart
Masters of Finance|Kanonnengieter,Verre Landen,Uitrusting,Metamorfose,Wijnhandelaar,Brug,Pion,Sloppenwijk,Lakei,Opwaardering|Bal,Lenen
Prince of Orange|Amulet,Kerker,Spookbos,Wapenknecht,Heks uit het Moeras,Karavaan,Vissersdorp,Handelsschip,Strateeg,Schatkaart|Missie
Gifts and Mathoms|Brugtrol,Karavaanescorte,Huursoldaat,Verloren Stad,Koerier,Boodschapper,Embargo,Haven,Afvalverwerker,Smokkelaar|Expeditie,Queeste
Haste Potion|Ekster,Koerier,Zeehaven,Koninklijke Koets,Verborgen Schat,Leerling,Visioen,Transformatie,Universiteit,Wijnberg|Plan
Cursecatchers|Amulet,Brugtrol,Karavaanescorte,Boer,Rattenvanger,Apotheker,Oude Bekende,Golem,Kruidenexpert,Steen der Wijzen|Sparen,Handel
Last Will and Monument|Koninklijke Munt,Kerker,Koerier,Relikwie,Verborgen Schat,Bisschop,Boekhouding,Monument,Gespuis,Schatkelder|Erfenis|k
Think Big|Verre Landen,Reus,Huursoldaat,Vrek,Verteller,Smokkelwaar,Uitbreiden,Spaargeld,Koningshof,Venter|Bal,Veerboot|k
The Hero's Return|Kanonnengieter,Vrek,Wapenknecht,Woudloper,Relikwie,Kermisterrein,Boerendorp,Paardenhandelaars,Nar,Menagerie|Kermis
Seacraft and Witchcraft|Boer,Verteller,Heks uit het Moeras,Metamorfose,Wijnhandelaar,Waarzegster,Gehucht,Hoorn des Overvloeds,Toernooi,Jonge Heks|Veerboot,Zeeroute||Jonge Heks=Gids
Traders and Raiders|Spookbos,Verloren Stad,Wapenknecht,Zeehaven,Wijnhandelaar,Ontwikkelen,Landbouwgrond,Sjacheraar,Specerijenkoopman,Handelaar|Overval
Journeys|Brugtrol,Verre Landen,Reus,Gids,Woudloper,Cartograaf,Splitsing,Hoofdweg,Herberg,Zijderoute|Expeditie,Erfenis
Cemetery Polka|Amulet,Karavaanescorte,Huursoldaat,Boer,Relikwie,Grafrover,Stroper,Optocht,Schurk,Reizende Minstreel|Aalmoes|s
Groovy Decay|Kerker,Spookbos,Rattenvanger,Afbraak,Metamorfose,Cultist,Dodenkar,Vesting,Ridders,Ratten|Verloren Kunst,Woudlopen|s
Spendthrift|Kanonnengieter,Uitrusting,Ekster,Vrek,Verteller,Arts,Meesterwerk,Koopmansgilde,Helderziende,Steenhouwer|Verloren Kunst
Queen of Tan|Koninklijke Munt,Duplicaat,Gids,Rattenvanger,Koninklijke Koets,Adviseur,Slager,Kandelaarmaker,Heraut,Gezel|Woudlopen,Sparen
Forbidden Arts|Leerling,Oude Bekende,Bezeten,Universiteit,Kelder,Raadszaal,Tuinen,Laboratorium,Dief,Troonzaal
Potion Mixers|Alchemist,Apotheker,Golem,Kruidenexpert,Transformatie,Kelder,Raadsheer,Festival,Militie,Smidse
Chemistry Lesson|Alchemist,Golem,Steen der Wijzen,Universiteit,Bureaucraat,Markt,Slotgracht,Verbouwing,Heks,Houthakker
Servants|Golem,Bezeten,Visioen,Transformatie,Wijnberg,Samenzweerder,Grote Zaal,Dienaar,Pion,Lakei
Secret Research|Oude Bekende,Kruidenexpert,Steen der Wijzen,Universiteit,Brug,Maskerade,Dienaar,Adel,Sloppenwijk,Folteraar
Pools, Tools, and Fools|Apotheker,Leerling,Golem,Visioen,Baron,Kopersmid,IJzergieterij,Adel,Handelspost,Wensput
Decisions, Decisions|Stedelingen,Koninklijk Galeischip,Bijwerken,Handelaarskamp,Markies,Waard,Jager,Struikrover,Renbode,Kerstbal|Stadstaat
Foresight|Ondergeschikte,Nederzetting,Specialist,Tirailleur,Schildwacht,Kunstmuseum,Afgezant,Houtwerker,Barbaar,Voorspellers|Astrologenorde
Allies for Beginners|Vazal,Verbouwing,Markt,Voorbode,Tuinen,Hielenlikker,Zwerftochten,Kunstmuseum,Hoofdstad,Zaakwaarnemer|Ambachtsgilde
Warring Shopkeepers|Geldschieter,Slotgracht,Koopman,Laboratorium,Bandiet,Nederzetting,Koninklijk Galeischip,Gildenmeester,Afgezant,Conflicten|Winkeliersverbond
Dark Dealings|Lakei,Geheime Doorgang,Adel,Voyeur,Makelaar,Stedelingen,Jager,Renbode,Contract,Zaakwaarnemer|Heksencirkel
Pawns and Underlings|Vervanging,Pion,Patrouille,Samenzweerder,Baron,Tovenaars,Ondergeschikte,Ruilen,Handelaarskamp,Waard|Hooglandherders
Forward Thinking|Pakhuis,Strateeg,Smokkelaar,Inheems Dorp,Beurzensnijder,Schildwacht,Koninklijk Galeischip,Zwerftochten,Struikrover,Gildenmeester|Holbewoners
Treasure Hunt|Schatkamer,Schatkaart,Voorpost,Uitkijk,Haven,Nederzetting,Ruilen,Markies,Forten,Afgezant|Marktsteden
Recursion|Tovenaars,Bijwerken,Handelaarskamp,Importeur,Kunstmuseum,Barbaar,Visioen,Golem,Leerling,Alchemist|Kusthaven
Inventing Mania|Talisman,Gespuis,Steengroeve,Koningshof,Uitbreiden,Importeur,Houtwerker,Hoofdstad,Kerstbal,Voorspellers|Uitvindersgezin
Bank of Toadies|Schatkelder,Handelsroute,Aanmunten,Stad,Bank,Nederzetting,Hielenlikker,Zwerftochten,Markies,Zaakwaarnemer|Bankiersverbond
Huge Collections|Plaza,Adviseur,Menagerie,Jachtgezelschap,Kermisterrein,Schildwacht,Kunstmuseum,Forten,Contract,Conflicten|Timmermansgilde
Forest Scouts|Gezel,Kandelaarmaker,Bakker,Nar,Boerendorp,Schildwacht,Koninklijk Galeischip,Waard,Afgezant,Voorspellers|Bosbewoners
Longest Tunnel|Tunnel,Markgraaf,Manusje-Van-Alles,Sjacheraar,Landbouwgrond,Waard,Contract,Houtwerker,Hoofdstad,Kerstbal|Schrijversgenootschap
Expertise|Specerijenkoopman,Herberg,Hoofdweg,Splitsing,Grensdorp,Ondergeschikte,Stedelingen,Specialist,Struikrover,Barbaar|Metselaarsorde
Grave Matters|Armenhuis,Grafrover,Jager-Verzamelaar,Bedelaar,Bandietenkamp,Tovenaars,Struikrover,Contract,Zaakwaarnemer,Barbaar|Holbewoners
Rat Traders|Schildknaap,Ratten,Ridders,Dodenkar,Graaf,Stedelingen,Ruilen,Tirailleur,Importeur,Afgezant|Woestijngidsen
Adventures in Pickpocketing|Specialist,Bijwerken,Waard,Kerstbal,Voorspellers,Verborgen Schat,Vrek,Verloren Stad,Duplicaat,Kanonnengieter|Missie,Bende Zakkenrollers
Future Perfect|Hielenlikker,Tirailleur,Schildwacht,Markies,Forten,Metamorfose,Zeehaven,Spookbos,Uitrusting,Karavaanescorte|Zeeroute,Marktsteden
Island Empire|Wilde Jacht,Kolonisten / Levendig dorp,Boerenmarkt,Tovenares,Stadswijk,Hielenlikker,Ruilen,Specialist,Forten,Contract|Boomgaard,Eilandbewoners
Castle Wars|Patriciër / Emporium,Kroon,Geluksbrenger,Katapult / Rotsblokken,Kastelen,Importeur,Jager,Conflicten,Houtwerker,Hoofdstad|Triomf,Jagershut
Love and Death|Dodenbezweerder,Afgodsbeeld,Trouwe Hond,Huis der Zonden,Conclaaf,Hielenlikker,Jager,Houtwerker,Kerstbal,Voorspellers|Vreedzame Sekte
Play It Again, Sam|Spoorzoeker,Kwelgeest,Skulk,Leprechaun,Gezegend Dorp,Tovenaars,Ruilen,Koninklijk Galeischip,Jager,Renbode|Timmermansgilde
Production Line|Schatbewaarder,Specerijen,Beschermheer,Bergdorp,Experiment,Tovenaars,Stedelingen,Bijwerken,Importeur,Renbode|Ontdekkingsreis,Groep Nomaden
Age of Scribes|Slechterik,Onderzoek,Oude Heks,Uitvinder,Toneelgezelschap,Ondergeschikte,Specialist,Zwerftochten,Kunstmuseum,Hoofdstad|Duistere Samenzwering,Schrijversgenootschap
Wise Owls|Jachthuis,Pension,Premiejager,Zwarte Kat,Dierenmarkt,Tovenaars,Nederzetting,Handelaarskamp,Markies,Barbaar|Spoor van de Uil,Bouwmeestersgilde
Mountain Kings|Voorraden,Besneeuwd Dorp,Schroot,Heksenkring,Aak,Tirailleur,Gildenmeester,Forten,Renbode,Zaakwaarnemer|Gezwoeg,Bergbewoners
Forbidden Arts|Bandiet,Kelder,Raadszaal,Tuinen,Laboratorium,Troonzaal,Leerling,Oude Bekende,Bezeten,Universiteit
Potion Mixers|Kelder,Festival,Militie,Wilddief,Smidse,Alchemist,Apotheker,Golem,Kruidenexpert,Transformatie
Chemistry Lesson|Bureaucraat,Markt,Slotgracht,Verbouwing,Vazal,Heks,Alchemist,Golem,Steen der Wijzen,Universiteit
Biggest Money|Ambachtsman,Voorbode,Laboratorium,Mijn,Geldschieter,Bank,Grote Markt,Aanmunten,Koninklijk Zegel,Waagstuk
The King’s Army|Bureaucraat,Raadszaal,Koopman,Slotgracht,Dorp,Uitbreiden,Domkoppen,Koningshof,Gespuis,Schatkelder||k
The Good Life|Ambachtsman,Bureaucraat,Kelder,Tuinen,Dorp,Smokkelwaar,Boekhouding,Spaargeld,Monument,Charlatan||k
Bounty of the Hunt|Kelder,Festival,Militie,Geldschieter,Smidse,Oogst,Hoorn des Overvloeds,Jachtgezelschap,Menagerie,Toernooi
Bad Omens|Bureaucraat,Laboratorium,Koopman,Wilddief,Troonzaal,Waarzegster,Gehucht,Hoorn des Overvloeds,Nar,Nieuwe Versie
The Jester’s Workshop|Ambachtsman,Laboratorium,Markt,Verbouwing,Werkplaats,Kermisterrein,Boerendorp,Paardenhandelaars,Nar,Jonge Heks|||Jonge Heks=Koopman
Arts and Crafts|Laboratorium,Kelder,Werkplaats,Festival,Geldschieter,Steenhouwer,Adviseur,Bakker,Gezel,Koopmansgilde
Clean Living|Bandiet,Militie,Geldschieter,Tuinen,Dorp,Slager,Bakker,Kandelaarmaker,Arts,Helderziende
Gilding the Lily|Bibliotheek,Koopman,Verbouwing,Markt,Cipier,Plaza,Meesterwerk,Kandelaarmaker,Belastinginner,Heraut
Highway Robbery|Kelder,Bibliotheek,Geldschieter,Troonzaal,Werkplaats,Hoofdweg,Herberg,Markgraaf,Nobele Bandiet,Oase
Adventures Abroad|Festival,Laboratorium,Verbouwing,Cipier,Vazal,Splitsing,Landbouwgrond,Klatergoud,Orakel,Specerijenkoopman
Level Up|Markt,Koopman,Militie,Troonzaal,Werkplaats,Kerker,Uitrusting,Gids,Verloren Stad,Vrek|Training
Son of Size Distortion|Bandiet,Bureaucraat,Tuinen,Geldschieter,Heks,Amulet,Duplicaat,Reus,Koerier,Verborgen Schat|Vreugdevuur,Overval
Everything in Moderation|Kelder,Bibliotheek,Verbouwing,Dorp,Werkplaats,Tovenares,Forum,Legioensoldaat,Despoot,Tempel|Meevaller,Boomgaard
Silver Bullets|Bureaucraat,Tuinen,Laboratorium,Markt,Geldschieter,Katapult / Rotsblokken,Geluksbrenger,Boerenmarkt,Kasteelhovenier,Patriciër / Emporium|Verovering,Aquaduct
Bad Omens|Waarzegster,Gehucht,Hoorn des Overvloeds,Nar,Nieuwe Versie,Avonturier,Bureaucraat,Laboratorium,Spion,Troonzaal
The Jester's Workshop|Kermisterrein,Boerendorp,Paardenhandelaars,Nar,Jonge Heks,Feest,Laboratorium,Markt,Verbouwing,Werkplaats|||Jonge Heks=Raadsheer
Last Laughs|Boerendorp,Oogst,Paardenhandelaars,Jachtgezelschap,Nar,Dienaar,Adel,Pion,Lakei,Oplichter
The Spice of Life|Kermisterrein,Hoorn des Overvloeds,Nieuwe Versie,Toernooi,Jonge Heks,Kopersmid,Binnenplaats,Grote Zaal,Mijndorp,Tolheffing|||Jonge Heks=Wensput
Small Victories|Waarzegster,Gehucht,Jachtgezelschap,Nieuwe Versie,Toernooi,Samenzweerder,Hertog,Grote Zaal,Harem,Pion
Infestations|Wapenkamer,Cultist,Feodum,Marktplein,Ratten,Reizende Minstreel,Leerling,Visioen,Transformatie,Wijnberg||s
Lamentations|Bedelaar,Gewelven,Vals Geld,Jager-Verzamelaar,Metaalhandelaar,Plundering,Apotheker,Golem,Kruidenexpert,Universiteit||s
One Man's Trash|Vals Geld,Jager-Verzamelaar,Grafrover,Marktplein,Schurk,Stad,Grote Markt,Monument,Talisman,Waagstuk||sk
Honor Among Thieves|Bandietenkamp,Optocht,Wederopbouw,Schurk,Schildknaap,Vervalsen,Spaargeld,Venter,Steengroeve,Uitkijktoren||sk
Dark Carnival|Groep Mislukkelingen,Cultist,Vesting,Kluizenaar,Opkoper,Ridders,Kermisterrein,Gehucht,Hoorn des Overvloeds,Menagerie||s
To the Victor|Bandietenkamp,Vals Geld,Dodenkar,Stroper,Plundering,Wijsgeer,Oogst,Jachtgezelschap,Nieuwe Versie,Toernooi||s
Far From Home|Bedelaar,Graaf,Feodum,Stroper,Reizende Minstreel,Cartograaf,Ontwikkelen,Ambassade,Klatergoud,Sjacheraar||s
Expeditions|Altaar,Gewelven,Metaalhandelaar,Armenhuis,Berghok,Splitsing,Landbouwgrond,Hoofdweg,Specerijenkoopman,Tunnel||s
Basic Intro|Kastelen,Strijdwagenrace,Stadswijk,Ingenieur,Boerenmarkt,Forum,Legioensoldaat,Patriciër / Emporium,Offer,Villa|Bruiloft,Toren
Advanced Intro|Archief,Kapitaal,Katapult / Rotsblokken,Kroon,Tovenares,Gladiator / Fortuin,Kasteelhovenier,Koninklijke Smid,Kolonisten / Levendig dorp,Tempel|Arena,Triomfboog
Delicious Torture|Kastelen,Kroon,Tovenares,Offer,Kolonisten / Levendig dorp,Baron,Brug,Harem,IJzergieterij,Folteraar|Banket,Arena
Buddy System|Archief,Kapitaal,Katapult / Rotsblokken,Ingenieur,Forum,Maskerade,Mijndorp,Adel,Pion,Handelspost|Zout der Aarde,Wolvenhol
Boxed In|Kastelen,Strijdwagenrace,Kampement / Plunderen,Tovenares,Gladiator / Fortuin,Afvalverwerker,Smokkelaar,Strateeg,Pakhuis,Scheepswerf|Belasting,Muur
King of the Sea|Archief,Boerenmarkt,Despoot,Tempel,Wilde Jacht,Ontdekkingsreiziger,Haven,Inheems Dorp,Piratenschip,Zeeheks|Delven,Fontein
Collectors|Apotheker,Leerling,Kruidenexpert,Transformatie,Universiteit,Stadswijk,Kroon,Kampement / Plunderen,Tovenares,Boerenmarkt|Zuilengalerij,Museum
Big Time|Kapitaal,Gladiator / Fortuin,Patriciër / Emporium,Koninklijke Smid,Villa,Bank,Vervalsen,Grote Markt,Lening,Koninklijk Zegel|Overheersing,Obelisk|k|Obelisk=Patriciër / Emporium
Gilded Gates|Strijdwagenrace,Stadswijk,Kampement / Plunderen,Kasteelhovenier,Wilde Jacht,Bisschop,Aanmunten,Monument,Venter,Talisman|Basiliek,Paleis|k
Zookeepers|Kermisterrein,Paardenhandelaars,Nar,Menagerie,Toernooi,Despoot,Offer,Kolonisten / Levendig dorp,Villa,Wilde Jacht|Overname,Zuilengalerij
Cash Flow|Kastelen,Stadswijk,Ingenieur,Gladiator / Fortuin,Koninklijke Smid,Bakker,Slager,Arts,Heraut,Helderziende|Baden,Bergpas
Simple Plans|Katapult / Rotsblokken,Forum,Patriciër / Emporium,Tempel,Villa,Grensdorp,Ontwikkelen,Sjacheraar,Gestolen Goed,Stallen|Donatie,Labyrint
Expansion|Kastelen,Geluksbrenger,Kampement / Plunderen,Ingenieur,Legioensoldaat,Bewaarplaats,Landbouwgrond,Hoofdweg,Specerijenkoopman,Tunnel|Slagveld,Fontein
Tomb of the Rat King|Dodenkar,Vesting,Plundering,Ratten,Berghok,Kastelen,Strijdwagenrace,Stadswijk,Legioensoldaat,Offer|Promotie,Tombe|s
Triumph of the Bandit King|Bandietenkamp,Gewelven,Jachtvelden,Marktplein,Optocht,Kapitaal,Geluksbrenger,Ingenieur,Kasteelhovenier,Legioensoldaat|Triomf,Geschonden Altaar|s
The Squire's Ritual|Feodum,Kluizenaar,Metaalhandelaar,Schurk,Schildknaap,Archief,Katapult / Rotsblokken,Kroon,Patriciër / Emporium,Kolonisten / Levendig dorp|Ritueel,Museum|s
Area Control|Koninklijke Munt,Wapenknecht,Relikwie,Verborgen Schat,Wijnhandelaar,Kapitaal,Katapult / Rotsblokken,Geluksbrenger,Kroon,Boerenmarkt|Banket,Hoofdtoren
No Money No Problems|Kerker,Duplicaat,Huursoldaat,Boer,Metamorfose,Archief,Kampement / Plunderen,Koninklijke Smid,Tempel,Villa|Missie,Bandietenfort
Clean Living|Tuinen,Militie,Geldschieter,Dorp,Dief,Bakker,Slager,Kandelaarmaker,Arts,Helderziende
Gilding the Lily|Bibliotheek,Markt,Verbouwing,Avonturier,Raadsheer,Kandelaarmaker,Heraut,Meesterwerk,Plaza,Belastinginner
Name That Card|Adviseur,Bakker,Arts,Meesterwerk,Plaza,Binnenplaats,Harem,Adel,Wensput,Tolheffing
Tricks of the Trade|Slager,Heraut,Gezel,Helderziende,Steenhouwer,Samenzweerder,Maskerade,Adel,Kopersmid,Grote Zaal
Decisions, Decisions|Slager,Kandelaarmaker,Meesterwerk,Koopmansgilde,Belastinginner,Brug,Hertog,Mijndorp,Pion,Opwaardering
Misfortune|Kermisterrein,Boerendorp,Waarzegster,Paardenhandelaars,Nar,Adviseur,Kandelaarmaker,Arts,Helderziende,Belastinginner
Baking Contest|Boerendorp,Oogst,Menagerie,Nieuwe Versie,Toernooi,Bakker,Heraut,Gezel,Meesterwerk,Steenhouwer
The Spice of Life|Kermisterrein,Hoorn des Overvloeds,Nieuwe Versie,Toernooi,Jonge Heks,Makelaar,Binnenplaats,Diplomaat,Mijndorp,Vervanging|||Jonge Heks=Wensput
Small Victories|Waarzegster,Gehucht,Jachtgezelschap,Nieuwe Versie,Toernooi,Samenzweerder,Hertog,Harem,Pion,Geheime Doorgang
Name That Card|Adviseur,Bakker,Arts,Meesterwerk,Plaza,Binnenplaats,Harem,Adel,Vervanging,Wensput
Tricks of the Trade|Slager,Heraut,Gezel,Helderziende,Steenhouwer,Samenzweerder,Maskerade,Molen,Adel,Geheime Doorgang
Collector|Kermisterrein,Boerendorp,Waarzegster,Oogst,Jachtgezelschap,Embargo,Vissersdorp,Handelsschip,Navigator,Smokkelaar
Collider|Hoorn des Overvloeds,Paardenhandelaars,Nar,Menagerie,Toernooi,Vuurtoren,Afvalverwerker,Schatkaart,Schatkamer,Pakhuis
Ghosts & Taxes|Slager,Kandelaarmaker,Heraut,Helderziende,Belastinginner,Beurzensnijder,De Vliegende Hollander,Haven,Voorpost,Smokkelaar
Island Builder|Bakker,Arts,Koopmansgilde,Plaza,Steenhouwer,Eiland,Inheems Dorp,Afvalverwerker,Strateeg,Schatkamer
Clown College|Alchemist,Oude Bekende,Golem,Steen der Wijzen,Universiteit,Nar,Oogst,Paardenhandelaars,Menagerie,Nieuwe Versie
Wine & Dine|Apotheker,Leerling,Visioen,Transformatie,Wijnberg,Kermisterrein,Gehucht,Hoorn des Overvloeds,Jachtgezelschap,Jonge Heks|||Jonge Heks=Kruidenexpert
Illuminati|Leerling,Golem,Steen der Wijzen,Visioen,Universiteit,Slager,Heraut,Meesterwerk,Koopmansgilde,Steenhouwer
Tonics & Toxins|Alchemist,Oude Bekende,Kruidenexpert,Transformatie,Wijnberg,Bakker,Kandelaarmaker,Arts,Plaza,Helderziende
Detours|Boerendorp,Hoorn des Overvloeds,Nar,Nieuwe Versie,Toernooi,Spaargeld,Venter,Gespuis,Handelsroute,Waagstuk||k
Quarrymen|Bakker,Koopmansgilde,Helderziende,Steenhouwer,Belastinginner,Stad,Uitbreiden,Grote Markt,Charlatan,Steengroeve||k
Metal & Meat|Slager,Kandelaarmaker,Plaza,Steenhouwer,Belastinginner,Vervalsen,Koningshof,Monument,Waagstuk,Uitkijktoren||k
Penny Pinching|Adviseur,Arts,Heraut,Gezel,Koopmansgilde,Bank,Boekhouding,Domkoppen,Venter,Koninklijk Zegel||k
Blue Harvest|Gehucht,Hoorn des Overvloeds,Paardenhandelaars,Nar,Toernooi,Klatergoud,Mandarijn,Nobele Bandiet,Handelaar,Tunnel
Traveling Circus|Kermisterrein,Boerendorp,Jachtgezelschap,Nar,Menagerie,Grensdorp,Ambassade,Klatergoud,Nomadenkamp,Oase
Exchanges|Slager,Heraut,Meesterwerk,Helderziende,Steenhouwer,Grensdorp,Ontwikkelen,Gestolen Goed,Stallen,Handelaar
Road to Riches|Adviseur,Bakker,Kandelaarmaker,Gezel,Koopmansgilde,Splitsing,Landbouwgrond,Hoofdweg,Specerijenkoopman,Tunnel
Stoneground|Jachtvelden,Metaalhandelaar,Stroper,Optocht,Schurk,Adviseur,Bakker,Kandelaarmaker,Plaza,Steenhouwer||s
Class Struggle|Feodum,Vesting,Ridders,Marktplein,Armenhuis,Slager,Arts,Gezel,Koopmansgilde,Belastinginner||s
The Endless Fair|Kermisterrein,Boerendorp,Waarzegster,Bakker,Koopmansgilde,Atelier van de Duivel,Exorcist,Klooster,Elfje,Schaapsherder
Happy Chaos|Oogst,Nar,Arts,Heraut,Meesterwerk,Gezegend Dorp,Wisselkind,Dwaas,Trouwe Hond,Heilig Kreupelbos
Misfortune|Kermisterrein,Hoorn des Overvloeds,Nar,Adviseur,Kandelaarmaker,Koopmansgilde,Helderziende,Carnival,Farmhands,Infirmary
Baking Contest|Gehucht,Jachtgezelschap,Menagerie,Nieuwe Versie,Bakker,Heraut,Steenhouwer,Farrier,Joust,Shop
Bounty of the Hunt|Kelder,Festival,Militie,Geldschieter,Smidse,Hoorn des Overvloeds,Jachtgezelschap,Menagerie,Ferryman,Joust
Gilding the Lily|Bibliotheek,Markt,Verbouwing,Koopman,Cipier,Nieuwe Versie,Jonge Heks,Kandelaarmaker,Plaza,Footpad|||Jonge Heks=Vazal
The Spice of Life|Kermisterrein,Hoorn des Overvloeds,Nieuwe Versie,Jonge Heks,Joust,Binnenplaats,Mijndorp,Makelaar,Diplomaat,Vervanging|||Jonge Heks=Wensput
Collecting|Kermisterrein,Jachtgezelschap,Farmhands,Farrier,Footpad,Vissersdorp,Smokkelaar,Blokkade,Aap,Getijdenpoelen
Island Builder|Adviseur,Bakker,Koopmansgilde,Plaza,Steenhouwer,Eiland,Inheems Dorp,Afvalverwerker,Schatkamer,Zeekaart
Clown College|Apotheker,Oude Bekende,Golem,Universiteit,Nar,Menagerie,Kandelaarmaker,Heraut,Carnival,Infirmary
Detours|Hoorn des Overvloeds,Nar,Nieuwe Versie,Farmhands,Joust,Vervalsen,Spaargeld,Klerk,Kristallen Bol,Magnaat||k
Quarrymen|Bakker,Slager,Kandelaarmaker,Koopmansgilde,Helderziende,Stad,Uitbreiden,Grote Markt,Steengroeve,Kwakzalver||k
Blue Harvest|Gehucht,Hoorn des Overvloeds,Farrier,Ferryman,Joust,Klatergoud,Tunnel,Trail,Weaver,Witch's Hut|||Ferryman=Guard Dog
Exchanges|Jonge Heks,Slager,Heraut,Helderziende,Steenhouwer,Grensdorp,Ontwikkelen,Stallen,Handelaar,Cauldron|||Jonge Heks=Oase
Dark Carnival|Kermisterrein,Gehucht,Hoorn des Overvloeds,Menagerie,Cultist,Dodenkar,Kluizenaar,Opkoper,Ridders,Ferryman||s|Ferryman=Vesting
Stoneground|Jachtvelden,Metaalhandelaar,Stroper,Optocht,Schurk,Adviseur,Plaza,Steenhouwer,Farrier,Shop||s
The Hero's Return|Kanonnengieter,Vrek,Wapenknecht,Woudloper,Relikwie,Menagerie,Carnival,Farmhands,Footpad,Shop|Kermis
Queen of Tan|Duplicaat,Gids,Rattenvanger,Koninklijke Koets,Metamorfose,Jonge Heks,Adviseur,Heraut,Gezel,Koopmansgilde|Woudlopen,Sparen||Jonge Heks=Koninklijke Munt
Zookeepers|Nar,Menagerie,Nieuwe Versie,Kasteelhovenier,Despoot,Offer,Kolonisten / Levendig dorp,Wilde Jacht,Ferryman,Shop|Overname,Zuilengalerij||Ferryman=Villa
Cash Flow|Kastelen,Stadswijk,Ingenieur,Gladiator / Fortuin,Koninklijke Smid,Bakker,Heraut,Helderziende,Carnival,Infirmary|Baden,Bergpas
The Endless Fair|Kermisterrein,Bakker,Koopmansgilde,Carnival,Farmhands,Atelier van de Duivel,Exorcist,Klooster,Elfje,Schaapsherder
Happy Chaos|Nar,Jonge Heks,Carnival,Infirmary,Shop,Gezegend Dorp,Wisselkind,Trouwe Hond,Heilig Kreupelbos,Geheime Grot|||Jonge Heks=Leprechaun
Combo Corner|Hoorn des Overvloeds,Nar,Steenhouwer,Farrier,Ferryman,Dukaat,Experiment,Schuilplaats,Beeldhouwer,Ziener|Kanaal||Ferryman=Bergdorp
Filling the Coffers|Bakker,Slager,Koopmansgilde,Plaza,Farrier,Priester,Ronselaar,Specerijen,IJzervreter,Schatbewaarder|Stadspoort,Sterrenkaart
Living in Exile|Gehucht,Gezel,Farmhands,Footpad,Infirmary,Poortwachter,Pension,Stalhouderij,Schroot,Reserve|Enclave
Thrill of the Hunt|Gehucht,Jachtgezelschap,Slager,Carnival,Joust,Zwarte Kat,Premiejager,Kamelenkaravaan,Meesterbrein,Dorpsweide|Nastreven
Huge Collections|Conflicten,Contract,Forten,Kunstmuseum,Schildwacht,Kermisterrein,Jachtgezelschap,Adviseur,Plaza,Shop|Timmermansgilde
Forest Scouts|Voorspellers,Afgezant,Waard,Koninklijk Galeischip,Schildwacht,Slager,Kandelaarmaker,Gezel,Farmhands,Footpad|Bosbewoners
Of Heralds and Hunters|Kermisterrein,Heraut,Helderziende,Steenhouwer,Infirmary,Scheepjesjongen,Vlaggenschip,Fortuinzoeker,Pendant,Houweel|Inspiring||Inspiring=Fortuinzoeker
Through the Swamp|Gehucht,Hoorn des Overvloeds,Menagerie,Bakker,Koopmansgilde,Kooi,Pelgrim,Moerasthutten,Opziener,Gereedschappen|Journey,Patient||Patient=Pelgrim
Introduction|Cartograaf,Splitsing,Ontwikkelen,Manusje-Van-Alles,Markgraaf,Nomads,Oase,Specerijenkoopman,Stallen,Weaver
Bargains|Grensdorp,Cauldron,Klatergoud,Sjacheraar,Hoofdweg,Gekonkel,Souk,Handelaar,Trail,Wheelwright
Happy Trails|Kelder,Bibliotheek,Geldschieter,Troonzaal,Werkplaats,Berserker,Hoofdweg,Nomads,Oase,Trail
Adventures Abroad (3rd)|Festival,Laboratorium,Verbouwing,Cipier,Vazal,Splitsing,Klatergoud,Guard Dog,Souk,Witch's Hut
Money for Nothing (3rd)|Cartograaf,Manusje-Van-Alles,Tunnel,Weaver,Wheelwright,Patrouille,Pion,Vervanging,Sloppenwijk,Folteraar
The Duke's Ball (3rd)|Guard Dog,Herberg,Gekonkel,Trail,Wheelwright,Samenzweerder,Hertog,Harem,Maskerade,Opwaardering
Travelers|Cartograaf,Splitsing,Landbouwgrond,Souk,Stallen,Beurzensnijder,Eiland,Uitkijk,Handelsschip,Pakhuis
Runners|Berserker,Cauldron,Guard Dog,Nomads,Wheelwright,Bazaar,Blokkade,Karavaan,Matroos,Smokkelaar
Wine Country|Leerling,Oude Bekende,Golem,Universiteit,Wijnberg,Landbouwgrond,Guard Dog,Hoofdweg,Markgraaf,Nomads
Instant Gratification|Berserker,Cauldron,Sjacheraar,Oase,Trail,Bisschop,Uitbreiden,Spaargeld,Aanmunten,Uitkijktoren||k
Treasure Trove|Cauldron,Ontwikkelen,Klatergoud,Guard Dog,Herberg,Bank,Klerk,Kristallen Bol,Monument,Hoofdtooi||k
Blue Harvest|Gehucht,Hoorn des Overvloeds,Paardenhandelaars,Nar,Toernooi,Klatergoud,Trail,Tunnel,Weaver,Witch's Hut
Exchanges|Slager,Heraut,Meesterwerk,Helderziende,Steenhouwer,Grensdorp,Cauldron,Ontwikkelen,Stallen,Handelaar
Far From Home|Gewelven,Graaf,Feodum,Vesting,Reizende Minstreel,Cartograaf,Ontwikkelen,Klatergoud,Weaver,Witch's Hut||s
Expeditions|Altaar,Gewelven,Metaalhandelaar,Armenhuis,Berghok,Hoofdweg,Nomads,Oase,Gekonkel,Specerijenkoopman||s
Traders and Raiders|Spookbos,Verloren Stad,Wapenknecht,Zeehaven,Wijnhandelaar,Berserker,Guard Dog,Sjacheraar,Specerijenkoopman,Handelaar|Overval
Journeys|Brugtrol,Verre Landen,Reus,Gids,Woudloper,Cartograaf,Splitsing,Hoofdweg,Herberg,Trail|Expeditie,Erfenis
Simple Plans|Katapult / Rotsblokken,Tovenares,Forum,Patriciër / Emporium,Villa,Grensdorp,Cauldron,Sjacheraar,Stallen,Wheelwright|Donatie,Labyrint
Expansion|Kastelen,Geluksbrenger,Kampement / Plunderen,Ingenieur,Legioensoldaat,Landbouwgrond,Oase,Specerijenkoopman,Stallen,Tunnel|Slagveld,Fontein
Search Party|Cartograaf,Herberg,Oase,Gekonkel,Souk,Schoenmaker,Conclaaf,Druïde,Trouwe Hond,Weerwolf
Counting Sheep|Splitsing,Landbouwgrond,Oase,Tunnel,Weaver,Crypte,Leprechaun,Pooka,Geheime Grot,Schaapsherder
Sweetened Deals|Ontwikkelen,Guard Dog,Sjacheraar,Specerijenkoopman,Witch's Hut,Vaandeldrager,Kamerbedienden,Bergdorp,Zijdekoopman,Specerijen|Silo's
A Penny Saved|Berserker,Grensdorp,Oase,Souk,Handelaar,Dukaat,Beschermheer,Scepter,Ziener,IJzervreter|Kazerne,Gildehuis
Big Blue|Handelaar,Trail,Tunnel,Weaver,Witch's Hut,Zwarte Kat,Valkenier,Herdershond,Slede,Dorpsweide|Verbannen,Spoor van de Schildpad
Intersection|Ontwikkelen,Landbouwgrond,Nomads,Stallen,Wheelwright,Kardinaal,Pension,Stalhouderij,Meesterbrein,Voorraden|Gokken,Spoor van de Muis
Longest Tunnel|Kerstbal,Hoofdstad,Houtwerker,Contract,Waard,Sjacheraar,Manusje-Van-Alles,Markgraaf,Trail,Tunnel|Schrijversgenootschap
Introduction|Bewaarplaats,Splitsing,Ontwikkelen,Sjacheraar,Manusje-Van-Alles,Markgraaf,Nomadenkamp,Oase,Specerijenkoopman,Stallen
Fair Trades|Grensdorp,Cartograaf,Ontwikkelen,Hertogin,Landbouwgrond,Gestolen Goed,Nobele Bandiet,Zijderoute,Stallen,Handelaar
Bargains|Grensdorp,Bewaarplaats,Hertogin,Klatergoud,Sjacheraar,Hoofdweg,Nomadenkamp,Gekonkel,Specerijenkoopman,Handelaar
Gambits|Cartograaf,Splitsing,Ambassade,Herberg,Manusje-Van-Alles,Mandarijn,Nomadenkamp,Oase,Orakel,Tunnel
Adventures Abroad|Splitsing,Landbouwgrond,Klatergoud,Orakel,Specerijenkoopman,Avonturier,Raadsheer,Festival,Laboratorium,Verbouwing
Money for Nothing|Bewaarplaats,Cartograaf,Manusje-Van-Alles,Zijderoute,Tunnel,Kopersmid,Grote Zaal,Pion,Sloppenwijk,Folteraar
The Duke's Ball|Hertogin,Sjacheraar,Herberg,Nobele Bandiet,Gekonkel,Samenzweerder,Hertog,Harem,Maskerade,Opwaardering
Money for Nothing|Bewaarplaats,Cartograaf,Manusje-Van-Alles,Zijderoute,Tunnel,Vervanging,Patrouille,Pion,Sloppenwijk,Folteraar
Travelers|Cartograaf,Splitsing,Landbouwgrond,Zijderoute,Stallen,Beurzensnijder,Eiland,Uitkijk,Handelsschip,Pakhuis
Diplomacy|Ambassade,Landbouwgrond,Gestolen Goed,Nobele Bandiet,Handelaar,Boodschapper,Bazaar,Karavaan,Embargo,Smokkelaar
Schemes and Dreams|Hertogin,Klatergoud,Gestolen Goed,Manusje-Van-Alles,Gekonkel,Apotheker,Leerling,Kruidenexpert,Steen der Wijzen,Transformatie
Wine Country|Splitsing,Landbouwgrond,Sjacheraar,Hoofdweg,Nomadenkamp,Leerling,Oude Bekende,Golem,Universiteit,Wijnberg
Instant Gratification|Landbouwgrond,Sjacheraar,Gestolen Goed,Nobele Bandiet,Handelaar,Bisschop,Uitbreiden,Spaargeld,Aanmunten,Uitkijktoren||k
Treasure Trove|Bewaarplaats,Ontwikkelen,Klatergoud,Gestolen Goed,Mandarijn,Bank,Monument,Koninklijk Zegel,Handelsroute,Waagstuk||k
Servants|Samenzweerder,Molen,Dienaar,Pion,Lakei,Golem,Bezeten,Visioen,Transformatie,Wijnberg
Pools, Tools, and Fools|Baron,IJzergieterij,Voyeur,Adel,Handelspost,Wensput,Apotheker,Leerling,Golem,Visioen
Paths to Victory|Baron,Harem,Pion,Sloppenwijk,Opwaardering,Bisschop,Boekhouding,Domkoppen,Monument,Venter||k
All Along the Watchtower|Brug,Molen,Mijndorp,Pion,Folteraar,Spaargeld,Talisman,Handelsroute,Schatkelder,Uitkijktoren||k
Lucky Seven|Brug,Voyeur,Patrouille,Oplichter,Wensput,Bank,Uitbreiden,Vervalsen,Koningshof,Schatkelder||k
Royalty Factory|Samenzweerder,Makelaar,Harem,Adel,Oplichter,Brugtrol,Duplicaat,Wapenknecht,Afbraak,Koninklijke Koets|Bedevaart
Intro to Horses|Dierenmarkt,Aak,Krijgsros,Geitenhoeder,Pension,Stalhouderij,Omheind Veld,Schroot,Herdershond,Voorraden|Verhoging,Spoor van het Schaap
Intro to Exile|Zwarte Kat,Premiejager,Kamelenkaravaan,Kardinaal,Valkenier,Meesterbrein,Gewijde Plek,Besneeuwd Dorp,Reserve,Voetreiziger|Mars,Spoor van de Worm
Pony Express|Ambachtsman,Kelder,Markt,Mijn,Dorp,Aak,Krijgsros,Omheind Veld,Reserve,Voorraden|Stormloop,Spoor van de Zeehond
Garden of Cats|Bandiet,Tuinen,Voorbode,Koopman,Slotgracht,Zwarte Kat,Verplaatsing,Gewijde Plek,Schroot,Besneeuwd Dorp|Gezwoeg,Spoor van de Mol
Dog & Pony Show|Molen,Adel,Pion,Folteraar,Opwaardering,Kamelenkaravaan,Cavalerie,Geitenhoeder,Omheind Veld,Herdershond|Commercie,Spoor van het Paard
Explosions|Binnenplaats,Diplomaat,Voyeur,Vervanging,Wensput,Dierenmarkt,Premiejager,Heksenkring,Jachthuis,Schroot|Bevolken,Spoor van de Eekhoorn
Innsmouth|Dierenmarkt,Aak,Heksenkring,Visser,Herdershond,Karavaan,Ontdekkingsreiziger,Vissersdorp,Haven,Schatkaart|Investeren,Spoor van de Geit
Ruritania|Premiejager,Cavalerie,Valkenier,Slede,Dorpsweide,Uitkijk,Voorpost,Smokkelaar,Strateeg,Pakhuis|Bondgenootschap,Spoor van de Aap
Class of '20|Transformatie,Universiteit,Wijnberg,Cavalerie,Heksenkring,Jachthuis,Oven,Stalhouderij,Besneeuwd Dorp,Voetreiziger|Vertraging,Spoor van de Uil
Limited Time Offer|Krijgsros,Verplaatsing,Visser,Voorraden,Voetreiziger,Grote Markt,Aanmunten,Venter,Talisman,Arbeidersdorp|Wanhoop,Spoor van de Kikker|k
Birth of a Nation|Dierenmarkt,Kamelenkaravaan,Meesterbrein,Omheind Veld,Reserve,Stad,Monument,Steengroeve,Gespuis,Handelsroute|Maaien,Spoor van de Otter|k
Living in Exile|Kermisterrein,Gehucht,Nar,Gezel,Belastinginner,Poortwachter,Pension,Stalhouderij,Schroot,Reserve|Enclave,Spoor van de Ezel
Thrill of the Hunt|Paardenhandelaars,Jachtgezelschap,Menagerie,Toernooi,Slager,Zwarte Kat,Premiejager,Kamelenkaravaan,Meesterbrein,Dorpsweide|Nastreven,Spoor van de Rat
Big Blue|Cartograaf,Klatergoud,Markgraaf,Handelaar,Tunnel,Zwarte Kat,Valkenier,Herdershond,Slede,Dorpsweide|Verbannen,Spoor van de Schildpad
Intersection|Ontwikkelen,Landbouwgrond,Sjacheraar,Nomadenkamp,Stallen,Kardinaal,Pension,Stalhouderij,Meesterbrein,Voorraden|Gokken,Spoor van de Muis||Spoor van de Muis=Splitsing
Friendly Carnage|Altaar,Bedelaar,Gewelven,Vesting,Marktplein,Dierenmarkt,Kardinaal,Valkenier,Geitenhoeder,Jachthuis|Rit,Spoor van de Kameel|s
Gift Horses|Jachtvelden,Plundering,Ratten,Wijsgeer,Schildknaap,Kamelenkaravaan,Krijgsros,Verplaatsing,Omheind Veld,Schroot|Koopje,Spoor van de Vlinder|s
Horse Feathers|Ekster,Woudloper,Rattenvanger,Relikwie,Koninklijke Koets,Krijgsros,Verplaatsing,Valkenier,Slede,Reserve|Bedevaart,Spoor van de Os
Sooner or Later|Amulet,Karavaanescorte,Kerker,Reus,Afbraak,Aak,Poortwachter,Rijknecht,Meesterbrein,Dorpsweide|Missie,Gezwoeg
No Money Down|Katapult / Rotsblokken,Stadswijk,Kroon,Ingenieur,Villa,Dierenmarkt,Cavalerie,Slede,Reserve,Voetreiziger|Promotie,Spoor van het Varken
Detours and Shortcuts|Tovenares,Despoot,Offer,Kolonisten / Levendig dorp,Wilde Jacht,Kamelenkaravaan,Visser,Poortwachter,Gewijde Plek,Besneeuwd Dorp|Transport,Triomfboog
Seize the Night|Aak,Valkenier,Pension,Herdershond,Voorraden,Schoenmaker,Atelier van de Duivel,Exorcist,Klooster,Skulk|Pluk de Dag,Spoor van het Schaap
Animal Crackers|Zwarte Kat,Geitenhoeder,Rijknecht,Jachthuis,Oven,Trouwe Hond,Elfje,Pooka,Heilig Kreupelbos,Schaapsherder|Verhoging,Spoor van de Kameleon
Biding Time|Cavalerie,Heksenkring,Verplaatsing,Visser,Geitenhoeder,Dukaat,Priester,Ronselaar,Scepter,IJzervreter|Duistere Samenzwering,Spoor van de Schildpad
Villager Madness|Kardinaal,Rijknecht,Oven,Stalhouderij,Voetreiziger,Grenswacht,Vaandeldrager,Beschermheer,Zijdekoopman,Specerijen|Vraag,Academie
Dusk|Gezegend Dorp,Schoenmaker,Huis der Zonden,Trouwe Hond,Dwaas,Klooster,Nachtwaker,Schaapsherder,Kwelgeest,Tragische Held
Midnight|Conclaaf,Crypte,Vervloekt Dorp,Atelier van de Duivel,Druïde,Exorcist,Leprechaun,Pooka,Plunderaar,Geheime Grot
Night Shift|Bandiet,Tuinen,Mijn,Wilddief,Smidse,Druïde,Exorcist,Spookstad,Afgodsbeeld,Nachtwaker
Idle Hands|Kelder,Voorbode,Markt,Koopman,Geldschieter,Bard,Conclaaf,Vervloekt Dorp,Atelier van de Duivel,Tragische Held
Shadowy Figures|Brug,Samenzweerder,Molen,Adel,Geheime Doorgang,Schoenmaker,Conclaaf,Trouwe Hond,Schaapsherder,Tragische Held
Impending Doom|Makelaar,Voyeur,Mijndorp,Oplichter,Opwaardering,Leprechaun,Klooster,Dodenbezweerder,Kwelgeest,Weerwolf
The New Black|Schoenmaker,Huis der Zonden,Spookstad,Plunderaar,Geheime Grot,Karavaan,Haven,Handelsschip,Voorpost,Strateeg
Forbidden Isle|Gezegend Dorp,Kerkhof,Afgodsbeeld,Spoorzoeker,Tragische Held,Vissersdorp,De Vliegende Hollander,Uitkijk,Afvalverwerker,Schatkaart
Nightmare Fuel|Alchemist,Leerling,Transformatie,Wijnberg,Bard,Gezegend Dorp,Kerkhof,Heilig Kreupelbos,Skulk,Spoorzoeker
Treasures of the Night|Crypte,Beschermer,Nachtwaker,Plunderaar,Vampier,Bank,Smokkelwaar,Lening,Koninklijk Zegel,Waagstuk||k
Day at the Races|Gezegend Dorp,Kerkhof,Druïde,Kwelgeest,Tragische Held,Bisschop,Venter,Talisman,Handelsroute,Uitkijktoren||k
Search Party|Cartograaf,Hoofdweg,Herberg,Oase,Gekonkel,Schoenmaker,Conclaaf,Druïde,Trouwe Hond,Weerwolf
Counting Sheep|Splitsing,Landbouwgrond,Sjacheraar,Nobele Bandiet,Tunnel,Bard,Crypte,Leprechaun,Pooka,Schaapsherder
Grave Matters|Wapenkamer,Jager-Verzamelaar,Grafrover,Marktplein,Schildknaap,Kerkhof,Vervloekt Dorp,Dodenbezweerder,Skulk,Kwelgeest||s
Rats and Bats|Gewelven,Graaf,Vesting,Kluizenaar,Ratten,Wisselkind,Atelier van de Duivel,Heilig Kreupelbos,Spoorzoeker,Vampier||s
Monster Mash|Brugtrol,Reus,Koerier,Rattenvanger,Verteller,Conclaaf,Beschermer,Elfje,Vampier,Weerwolf|Queeste
Lost in the Woods|Karavaanescorte,Gids,Spookbos,Huursoldaat,Woudloper,Gezegend Dorp,Druïde,Dwaas,Heilig Kreupelbos,Spoorzoeker|Bedevaart
Luftschloss|Archief,Kastelen,Katapult / Rotsblokken,Ingenieur,Tempel,Kerkhof,Wisselkind,Exorcist,Dwaas,Schaapsherder|Tombe
Pooka Pranks|Strijdwagenrace,Forum,Kasteelhovenier,Offer,Kolonisten / Levendig dorp,Trouwe Hond,Spookstad,Elfje,Pooka,Skulk|Banket
Flotsam|Overvloed,Smeltkroes,Eerste Stuurman,Fortuinzoeker,Gedecoreerd Ei,Landingstroepen,Mijnweg,Verlaten Tempel,Zilvermijn,Welvarend Dorp|Hasty||Hasty=Eerste Stuurman
Jetsam|Bemanning,Moordenares,Gondel,Spelonk,Langschip,Houweel,Kwartiermeester,Zoektocht,Sirene,Bergruimte|Prepare,Pious||Pious=Sirene
Basic Looting|Kelder,Markt,Mijn,Slotgracht,Vazal,Fregat,Havendorp,Gestrand,Pelgrim,Zak met Buit|Tireless||Tireless=Havendorp
Voodoo|Ambachtsman,Bureaucraat,Festival,Geldschieter,Verbouwing,Begraven Schat,Eerste Stuurman,Vlaggenschip,Gondel,Sjamaan|Maelstrom,Cursed||Cursed=Festival
Breaking Eggs|Makelaar,Harem,Mijndorp,Adel,Vervanging,Begraven Schat,Gedecoreerd Ei,Kaartenmaker,Gestrand,Kwartiermeester|Reckless||Reckless=Gestrand
Landlubbers|Samenzweerder,Molen,Pion,Geheime Doorgang,Wensput,Moordenares,Fortuinzoeker,Pendant,Pelgrim,Welvarend Dorp|Avoid,Friendly||Friendly=Samenzweerder
Wine-dark Seas|Scheepjesjongen,Kooi,Vergroten,Fregat,Touw,Sextant,Karavaan,Vissersdorp,Matroos,Zeekol|Cheap||Cheap=Fregat
Treasure Island|Overvloed,Begraven Schat,Bemanning,Langschip,Bergruimte,Zeerover,Eiland,Uitkijk,Zeekaart,Schatkaart|Launch,Inherited||Inherited=Schatkaart
Special Delivery|Alchemist,Apotheker,Golem,Transformatie,Vlaggenschip,Gedecoreerd Ei,Mijnweg,Moerasthutten,Gereedschappen,Bedrieger|Deliver,Cursed||Cursed=Golem
Pretty Trinkets|Beeldje,Gedecoreerd Ei,Koninklijke Schatkamer,Touw,Zilvermijn,Bank,Kristallen Bol,Investering,Hoofdtooi,Krijgskas|Fated|k|Fated=Touw
Buying Happiness|Kooi,Mijnweg,Pendant,Bergruimte,Moerasthutten,Aambeeld,Bisschop,Klerk,Magnaat,Arbeidersdorp|Looting,Fawning|k|Fawning=Magnaat
Of Heralds and Hunters|Kermisterrein,Arts,Heraut,Helderziende,Steenhouwer,Scheepjesjongen,Vlaggenschip,Fortuinzoeker,Pendant,Houweel|Inspiring||Inspiring=Fortuinzoeker
Desert Dreams|Sjacheraar,Nomads,Oase,Souk,Weaver,Vergroten,Spelonk,Havendorp,Kaartenmaker,Pendant|Reckless||Reckless=Nomads
Viking Schemes|Berserker,Cauldron,Klatergoud,Gekonkel,Stallen,Scheepjesjongen,Bemanning,Smeltkroes,Fregat,Welvarend Dorp|Scrounge,Rich||Rich=Berserker
Dad's Rats|Dodenkar,Armenhuis,Ratten,Schildknaap,Landloper,Eerste Stuurman,Gestrand,Touw,Zoektocht,Sjamaan|Inherited|s|Inherited=Ratten
Ravagers|Vals Geld,Jager-Verzamelaar,Metaalhandelaar,Plundering,Berghok,Moordenares,Vergroten,Spelonk,Koninklijke Schatkamer,Bedrieger|Invasion,Tireless|s|Tireless=Jager-Verzamelaar
Set Sail|Kanonnengieter,Verre Landen,Zeehaven,Rattenvanger,Verborgen Schat,Beeldje,Eerste Stuurman,Fortuinzoeker,Kaartenmaker,Zoektocht|Veerboot,Patient||Patient=Kanonnengieter
Rush Job|Koninklijke Munt,Uitrusting,Spookbos,Huursoldaat,Wijnhandelaar,Kwartiermeester,Verlaten Tempel,Bergruimte,Moerasthutten,Gereedschappen|Rush,Shy||Shy=Wijnhandelaar
City Builders|Stadswijk,Boerenmarkt,Kasteelhovenier,Patriciër / Emporium,Wilde Jacht,Overvloed,Smeltkroes,Fregat,Opziener,Gereedschappen|Museum,Nearby||Nearby=Patriciër / Emporium
Plenty|Geluksbrenger,Kroon,Tovenares,Gladiator / Fortuin,Offer,Beeldje,Landingstroepen,Mijnweg,Touw,Welvarend Dorp|Prosper,Friendly||Friendly=Beeldje
Night of the Loot|Gezegend Dorp,Crypte,Trouwe Hond,Tragische Held,Weerwolf,Scheepjesjongen,Beeldje,Pendant,Zak met Buit,Opziener|Pious||Pious=Opziener
Skeleton Isle|Atelier van de Duivel,Spookstad,Afgodsbeeld,Skulk,Spoorzoeker,Moordenares,Koninklijke Schatkamer,Langschip,Pelgrim,Verlaten Tempel|Foray,Hasty||Hasty=Afgodsbeeld
Circle of Life|Fregat,Gedecoreerd Ei,Houweel,Zoektocht,Sjamaan,Toneelgezelschap,Experiment,Beschermheer,Geleerde,IJzervreter|Burcht,Inspiring||Inspiring=Geleerde
Mirror Masters|Smeltkroes,Gondel,Kwartiermeester,Opziener,Bedrieger,Grenswacht,Vrachtschip,Vaandeldrager,Ziener,Specerijen|Mirror,Fated||Fated=Specerijen
Going Home|Aak,Poortwachter,Oven,Besneeuwd Dorp,Voorraden,Gondel,Landingstroepen,Kaartenmaker,Verlaten Tempel,Zilvermijn|Spoor van de Eekhoorn,Cheap||Cheap=Poortwachter
Going Big|Dierenmarkt,Kamelenkaravaan,Meesterbrein,Gewijde Plek,Herdershond,Vergroten,Spelonk,Havendorp,Zak met Buit,Sirene|Peril,Nearby||Nearby=Dierenmarkt
Shipmates|Zaakwaarnemer,Forten,Waard,Bijwerken,Hielenlikker,Bemanning,Vlaggenschip,Havendorp,Zak met Buit,Sjamaan|Holbewoners,Fawning||Fawning=Hielenlikker
Buried and Sunk|Renbode,Struikrover,Handelaarskamp,Zwerftochten,Tirailleur,Overvloed,Begraven Schat,Koninklijke Schatkamer,Landingstroepen,Gestrand|Bury,Shy||Shy=Handelaarskamp
Mad scientist|Samenzweerder,Hertog,Grote Zaal,Markt,Jonge Heks,Toernooi,Alchemist,Transformatie,Universiteit,Wijnberg|||Jonge Heks=Handelsroute
Thief hidden in the fortress|Adel,Gespuis,Grote Markt,Spaargeld,Splitsing,Schurk,Vesting,Scharrelaar,Optocht,Landloper
silk or silver|Grote Zaal,Verkenner,Splitsing,Zijderoute,Markgraaf,Landbouwgrond,Manusje-Van-Alles,Handelaar,Tunnel,Feodum
Beginners|Bank,Klerk,Kristallen Bol,Uitbreiden,Magnaat,Monument,Gespuis,Hoofdtooi,Uitkijktoren,Arbeidersdorp||k
Friendly Interactive|Bisschop,Stad,Collectie,Vervalsen,Spaargeld,Venter,Hoofdtooi,Schatkelder,Krijgskas,Arbeidersdorp||k
Biggest Money|Ambachtsman,Voorbode,Laboratorium,Mijn,Geldschieter,Bank,Kristallen Bol,Grote Markt,Aanmunten,Hoofdtooi||k
The King's Army|Bureaucraat,Raadszaal,Koopman,Slotgracht,Dorp,Collectie,Uitbreiden,Koningshof,Gespuis,Schatkelder||k
Paths to Victory|Baron,Harem,Pion,Sloppenwijk,Opwaardering,Bisschop,Collectie,Magnaat,Monument,Venter||k
Lucky Seven|Baron,Mijndorp,Patrouille,Opwaardering,Wensput,Bank,Uitbreiden,Vervalsen,Koningshof,Hoofdtooi||k
Exploding Kingdom|Bisschop,Stad,Grote Markt,Koningshof,Steengroeve,Vissersdorp,Uitkijk,Voorpost,Strateeg,Scheepswerf||k
Pirate Bay|Kwakzalver,Spaargeld,Investering,Magnaat,Aanmunten,Sextant,Zeerover,Aap,Inheems Dorp,Schatkamer||k
Lower Learning|Leerling,Oude Bekende,Universiteit,Wijnberg,Aambeeld,Bisschop,Kwakzalver,Aanmunten,Venter,Arbeidersdorp||k
Detours|Boerendorp,Hoorn des Overvloeds,Nar,Nieuwe Versie,Toernooi,Klerk,Kristallen Bol,Vervalsen,Spaargeld,Magnaat||k
One Man's Trash|Vals Geld,Jager-Verzamelaar,Marktplein,Plundering,Schildknaap,Aambeeld,Stad,Kristallen Bol,Magnaat,Krijgskas||sk
Honor Among Thieves|Bandietenkamp,Stroper,Optocht,Schurk,Schildknaap,Collectie,Vervalsen,Spaargeld,Steengroeve,Uitkijktoren||sk
Last Will and Monument|Koninklijke Munt,Kerker,Koerier,Zeehaven,Relikwie,Bisschop,Collectie,Magnaat,Monument,Schatkelder|Erfenis|k
Think Big|Verre Landen,Reus,Huursoldaat,Vrek,Verteller,Uitbreiden,Spaargeld,Koningshof,Venter,Krijgskas|Bal,Veerboot|k
Big Time|Kapitaal,Gladiator / Fortuin,Patriciër / Emporium,Koninklijke Smid,Villa,Bank,Vervalsen,Grote Markt,Investering,Hoofdtooi|Overheersing,Obelisk|k
Gilded Gates|Strijdwagenrace,Stadswijk,Kampement / Plunderen,Kasteelhovenier,Wilde Jacht,Aambeeld,Collectie,Aanmunten,Venter,Krijgskas|Basiliek,Paleis|k
Treasures of the Night|Crypte,Beschermer,Nachtwaker,Plunderaar,Vampier,Kwakzalver,Kristallen Bol,Investering,Hoofdtooi,Krijgskas||k
Day at the Races|Gezegend Dorp,Kerkhof,Druïde,Kwelgeest,Tragische Held,Aambeeld,Bisschop,Klerk,Venter,Uitkijktoren||k
Dreamers of Dreams|Kwakzalver,Monument,Schatkelder,Uitkijktoren,Arbeidersdorp,Vrachtschip,Oude Heks,Priester,Scepter,Geleerde|Academie|k
Movers and Shakers|Bank,Stad,Grote Markt,Investering,Gespuis,Schuilplaats,Beschermheer,Onderzoek,Schatbewaarder,Slechterik|Kapitalisme,Burcht|k
Limited Time Offer|Krijgsros,Verplaatsing,Visser,Voorraden,Voetreiziger,Aambeeld,Grote Markt,Aanmunten,Venter,Arbeidersdorp|Wanhoop,Spoor van de Kikker|k
Otter Chaos|Dierenmarkt,Kamelenkaravaan,Jachthuis,Meesterbrein,Omheind Veld,Stad,Klerk,Monument,Steengroeve,Krijgskas|Maaien,Spoor van de Otter|k
Inventing Mania|Voorspellers,Kerstbal,Hoofdstad,Houtwerker,Importeur,Aambeeld,Uitbreiden,Koningshof,Steengroeve,Gespuis|Uitvindersgezin|k
Bank of Toadies|Zaakwaarnemer,Markies,Zwerftochten,Hielenlikker,Nederzetting,Bank,Stad,Klerk,Investering,Schatkelder|Bankiersverbond|k
Beginners|Bank,Boekhouding,Uitbreiden,Domkoppen,Monument,Gespuis,Koninklijk Zegel,Waagstuk,Uitkijktoren,Arbeidersdorp||k
Friendly Interactive|Bisschop,Stad,Smokkelwaar,Vervalsen,Spaargeld,Venter,Koninklijk Zegel,Handelsroute,Schatkelder,Arbeidersdorp||k
Big Actions|Stad,Uitbreiden,Grote Markt,Koningshof,Lening,Aanmunten,Steengroeve,Gespuis,Talisman,Schatkelder||k
Biggest Money|Laboratorium,Mijn,Geldschieter,Avonturier,Spion,Bank,Grote Markt,Aanmunten,Koninklijk Zegel,Waagstuk||k
The King's Army|Bureaucraat,Raadszaal,Slotgracht,Dorp,Spion,Uitbreiden,Domkoppen,Koningshof,Gespuis,Schatkelder||k
The Good Life|Bureaucraat,Kelder,Tuinen,Dorp,Raadsheer,Smokkelwaar,Boekhouding,Spaargeld,Monument,Charlatan||k
All Along the Watchtower|Brug,Mijndorp,Pion,Folteraar,Grote Zaal,Spaargeld,Talisman,Handelsroute,Schatkelder,Uitkijktoren||k
Lucky Seven|Brug,Oplichter,Wensput,Kopersmid,Tolheffing,Bank,Uitbreiden,Vervalsen,Koningshof,Schatkelder||k
Overture|Toneelgezelschap,Experiment,Vaandeldrager,Schuilplaats,Verbetering,Uitvinder,Kamerbedienden,Oude Heks,Ziener,Schatbewaarder|Braderie
Prelude|Grenswacht,Vrachtschip,Dukaat,Bergdorp,Priester,Ronselaar,Beeldhouwer,Zijdekoopman,IJzervreter,Slechterik|Burcht,Sterrenkaart
It Takes a Villager|Markt,Koopman,Mijn,Smidse,Vazal,Toneelgezelschap,Vrachtschip,Ronselaar,Ziener,Schatbewaarder|Wegennet
Capture the Flag|Kelder,Festival,Voorbode,Verbouwing,Werkplaats,Vaandeldrager,Kamerbedienden,Geleerde,IJzervreter,Slechterik|Kazerne,Spektakel
Memento Mori|IJzergieterij,Voyeur,Patrouille,Oplichter,Opwaardering,Experiment,Vaandeldrager,Beschermheer,Ronselaar,Zijdekoopman|Burcht
Clockwork Court|Makelaar,Mijndorp,Adel,Vervanging,Lakei,Toneelgezelschap,Uitvinder,Onderzoek,Scepter,Geleerde|Vloot,Duistere Samenzwering
Free Shipping|Toneelgezelschap,Vrachtschip,Kamerbedienden,Onderzoek,Specerijen,Embargo,Eiland,Voorpost,Smokkelaar,Scheepswerf|Vernieuwing
Digging for Treasure|Grenswacht,Vaandeldrager,Uitvinder,Beeldhouwer,IJzervreter,Karavaan,Inheems Dorp,Afvalverwerker,Strateeg,Schatkaart|Wisselbouw,Silo's
Peek-a-boo|Alchemist,Apotheker,Golem,Visioen,Vrachtschip,Verbetering,Kamerbedienden,Beschermheer,Beeldhouwer,Zijdekoopman|Kathedraal
Dreamers of Dreams|Uitbreiden,Monument,Schatkelder,Uitkijktoren,Arbeidersdorp,Vrachtschip,Oude Heks,Priester,Scepter,Geleerde|Academie|k
Movers and Shakers|Bank,Stad,Grote Markt,Lening,Gespuis,Schuilplaats,Beschermheer,Onderzoek,Schatbewaarder,Slechterik|Kapitalisme,Burcht|k
Sweetened Deals|Cartograaf,Ontwikkelen,Landbouwgrond,Sjacheraar,Specerijenkoopman,Vaandeldrager,Kamerbedienden,Bergdorp,Zijdekoopman,Specerijen|Silo's
A Penny Saved|Bewaarplaats,Splitsing,Nobele Bandiet,Oase,Handelaar,Dukaat,Beschermheer,Scepter,Ziener,IJzervreter|Kazerne,Gildehuis
Stargazing|Kluizenaar,Toverfeeks,Optocht,Wijsgeer,Reizende Minstreel,Grenswacht,Beschermheer,Ziener,Zijdekoopman,IJzervreter|Sterrenkaart|s
Sewer Rats|Graaf,Vals Geld,Cultist,Grafrover,Ratten,Vaandeldrager,Verbetering,Kamerbedienden,Bergdorp,Onderzoek|Wisselbouw,Riolen|s
Combo Corner|Hoorn des Overvloeds,Paardenhandelaars,Nar,Heraut,Steenhouwer,Dukaat,Experiment,Schuilplaats,Beeldhouwer,Ziener|Kanaal
Filling the Coffers|Menagerie,Bakker,Slager,Koopmansgilde,Plaza,Priester,Ronselaar,Specerijen,IJzervreter,Schatbewaarder|Stadspoort,Sterrenkaart
Progress|Huursoldaat,Woudloper,Afbraak,Heks uit het Moeras,Metamorfose,Experiment,Verbetering,Ronselaar,Ziener,Zijdekoopman|Training,Plein
Once Upon a Time|Verre Landen,Duplicaat,Spookbos,Koninklijke Koets,Verteller,Toneelgezelschap,Kamerbedienden,Priester,Beeldhouwer,Specerijen|Veerboot,Vernieuwing
Exploring the City|Stadswijk,Boerenmarkt,Kasteelhovenier,Offer,Wilde Jacht,Vrachtschip,Experiment,Bergdorp,Priester,Beeldhouwer|Slagveld,Ontdekkingsreis
Navigating the Sewers|Strijdwagenrace,Tovenares,Gladiator / Fortuin,Patriciër / Emporium,Villa,Toneelgezelschap,Vaandeldrager,Verbetering,Oude Heks,Scepter|Ritueel,Riolen
Becoming a Monster|Atelier van de Duivel,Klooster,Schaapsherder,Skulk,Tragische Held,Experiment,Bergdorp,Oude Heks,Onderzoek,Specerijen|Ontdekkingsreis
True Believers|Gezegend Dorp,Crypte,Trouwe Hond,Heilig Kreupelbos,Geheime Grot,Grenswacht,Vrachtschip,Geleerde,Beeldhouwer,Slechterik|Kathedraal,Plein
Heading East|Alley,Artist,Craftsman,Fishmonger,Litter,Rice,River Shrine,Rustic Village,Samurai,Tea House|Progress
Dawn of an Era|Aristocrat,Change,Daimyo,Gold Mine,Imperial Envoy,Kitsune,Mountain Shrine,Ninja,Rice Broker,Ronin|Practice,Kind Emperor
Spring Forward|Smidse,Troonzaal,Werkplaats,Ambachtsman,Voorbode,Gold Mine,Mountain Shrine,Riverboat,Root Cellar,Tanuki|Rapid Expansion||Riverboat=Markt
Money to Burn|Bureaucraat,Kelder,Festival,Koopman,Wilddief,Change,Craftsman,Poet,Ronin,Snake Witch|Gather,Panic
Solving the Puzzle|Samenzweerder,IJzergieterij,Wensput,Makelaar,Voyeur,Artist,Gold Mine,Mountain Shrine,Riverboat,Ronin|Enlightenment||Riverboat=Opwaardering
Cold Calculation|Baron,Hertog,Sloppenwijk,Diplomaat,Geheime Doorgang,Craftsman,Ninja,Snake Witch,Tanuki,Tea House|Amass,Harsh Winter
Invasion Fleet|Kitsune,Ninja,Rice Broker,Riverboat,Alley,Voorpost,Afvalverwerker,Schatkaart,Blokkade,Zeekaart|Approaching Army||Riverboat=Bazaar
Island People|Craftsman,Imperial Envoy,Rice,River Shrine,Snake Witch,Karavaan,Haven,Piraat,Zeekol,Getijdenpoelen|Kintsugi,Great Leader
Fast Track|Alchemist,Golem,Universiteit,Wijnberg,Fishmonger,Imperial Envoy,Riverboat,Root Cellar,Rustic Village,Samurai|Progress||Riverboat=Leerling
Lazy Mischief|Apotheker,Oude Bekende,Kruidenexpert,Transformatie,Alley,Aristocrat,Change,Kitsune,Litter,Ninja|Receive Tribute,Biding Time
River Trade|Grote Markt,Aambeeld,Collectie,Kristallen Bol,Krijgskas,Craftsman,Litter,Riverboat,River Shrine,Root Cellar|Flourishing Trade|k|Riverboat=Stad
Autumn Harvest|Bank,Steengroeve,Uitkijktoren,Investering,Magnaat,Aristocrat,Change,Imperial Envoy,Ninja,Rustic Village|Continue,Good Harvest|k
Winter Solstice|Jachtgezelschap,Nar,Adviseur,Bakker,Farrier,Change,Daimyo,Gold Mine,Snake Witch,Tea House|Harsh Winter
From the Shadows|Hoorn des Overvloeds,Carnival,Farmhands,Infirmary,Shop,Alley,Artist,Fishmonger,Poet,Tanuki|Gather,Rapid Expansion
Swift Hands|Sjacheraar,Oase,Gekonkel,Cauldron,Weaver,Alley,Ronin,Rustic Village,Samurai,Snake Witch|Progress
aperwork|Grensdorp,Splitsing,Specerijenkoopman,Tunnel,Wheelwright,Craftsman,Imperial Envoy,Riverboat,River Shrine,Tanuki|Foresight,Bureaucracy||Riverboat=Witch's Hut
Pandemic|Gewelven,Optocht,Schurk,Scharrelaar,Landloper,Aristocrat,Fishmonger,Litter,Mountain Shrine,Rice Broker|Sickness|s
Distant Hordes|Wapenkamer,Jager-Verzamelaar,Kluizenaar,Jachtvelden,Schildknaap,Poet,Rice,Ronin,Samurai,Snake Witch|Asceticism,Approaching Army|s
Wanderers|Amulet,Karavaanescorte,Gids,Huursoldaat,Vrek,Imperial Envoy,Litter,Poet,Ronin,Tanuki|Bal,Flourishing Trade
Hero's Journey|Kanonnengieter,Verre Landen,Kerker,Duplicaat,Wapenknecht,Aristocrat,Artist,Kitsune,Root Cellar,Samurai|Kintsugi,Biding Time
Summer Castles|Kapitaal,Kastelen,Stadswijk,Forum,Patriciër / Emporium,Aristocrat,Change,Rice,River Shrine,Snake Witch|Museum,Kind Emperor
Swept Clean|Strijdwagenrace,Geluksbrenger,Kroon,Despoot,Tempel,Artist,Kitsune,Mountain Shrine,Rice Broker,Root Cellar|Sea Trade,Divine Wind
Priceless Rice|Gezegend Dorp,Vervloekt Dorp,Atelier van de Duivel,Trouwe Hond,Schaapsherder,Alley,Daimyo,Rice,Samurai,Tea House|Growth
Dark Corners|Wisselkind,Conclaaf,Heilig Kreupelbos,Skulk,Weerwolf,Artist,Gold Mine,Litter,River Shrine,Tanuki|Amass,Sickness
Mountain of Money|Dukaat,Experiment,Schuilplaats,Geleerde,Schatbewaarder,Alley,Gold Mine,Kitsune,Rice Broker,Riverboat|Gildehuis,Bureaucracy||Riverboat=Ziener
Fresh Start|Grenswacht,Vrachtschip,Uitvinder,Beschermheer,Beeldhouwer,Change,Daimyo,Ninja,Poet,Tea House|Receive Tribute,Divine Wind
Become the Ox|Dierenmarkt,Kamelenkaravaan,Krijgsros,Stalhouderij,Voetreiziger,Aristocrat,Artist,Fishmonger,Poet,Samurai|Enlightenment
Alternatives|Premiejager,Heksenkring,Omheind Veld,Slede,Voorraden,Alley,Craftsman,Daimyo,Ronin,Rustic Village|Sea Trade,Panic
Expert Traders|Voorspellers,Contract,Renbode,Jager,Ruilen,Daimyo,Fishmonger,Rice Broker,Riverboat,Rustic Village|Ambachtsgilde,Enlightenment||Riverboat=Barbaar
Feverish Crafting|Hoofdstad,Conflicten,Waard,Markies,Tirailleur,Aristocrat,Craftsman,Fishmonger,Snake Witch,Tea House|Credit,Rapid Expansion
Buried in Booty|Eerste Stuurman,Vlaggenschip,Koninklijke Schatkamer,Pendant,Opziener,Gold Mine,Ninja,Poet,Rice Broker,Tanuki|Prosper,Growth
Shiny Things|Scheepjesjongen,Moordenares,Gedecoreerd Ei,Pelgrim,Gereedschappen,Daimyo,Litter,Rice,River Shrine,Root Cellar|Credit,Good Harvest
Gummed Up|Leerling,Oude Bekende,Kruidenexpert,Steen der Wijzen,Wijnberg,Haven,Matroos,Zeekol,Zeekaart,Pakhuis
Collector|Kermisterrein,Boerendorp,Waarzegster,Oogst,Jachtgezelschap,Blokkade,Vissersdorp,Handelsschip,Smokkelaar,Getijdenpoelen
Prince of Orange|Amulet,Kerker,Spookbos,Wapenknecht,Heks uit het Moeras,Sextant,Karavaan,Handelsschip,Vissersdorp,Matroos|Missie
Gifts and Mathoms|Brugtrol,Karavaanescorte,Huursoldaat,Verloren Stad,Koerier,Blokkade,Haven,Matroos,Afvalverwerker,Smokkelaar|Expeditie,Queeste
King of the Sea|Archief,Boerenmarkt,Despoot,Tempel,Wilde Jacht,Zeerover,Haven,Inheems Dorp,Piraat,Zeekol|Delven,Fontein
The New Black|Schoenmaker,Huis der Zonden,Spookstad,Plunderaar,Geheime Grot,Karavaan,Zeerover,Handelsschip,Matroos,Strateeg
Forbidden Isle|Gezegend Dorp,Kerkhof,Afgodsbeeld,Spoorzoeker,Tragische Held,Bazaar,Aap,Piraat,Afvalverwerker,Getijdenpoelen
Free Shipping|Toneelgezelschap,Vrachtschip,Kamerbedienden,Onderzoek,Specerijen,Blokkade,Eiland,Voorpost,Smokkelaar,Scheepswerf|Vernieuwing
Digging for Treasure|Grenswacht,Vaandeldrager,Uitvinder,Beeldhouwer,IJzervreter,Karavaan,Inheems Dorp,Afvalverwerker,Sextant,Schatkaart|Wisselbouw,Silo's
Innsmouth|Dierenmarkt,Aak,Heksenkring,Visser,Herdershond,Karavaan,Vuurtoren,Vissersdorp,Getijdenpoelen,Piraat|Investeren,Spoor van de Geit
Ruritania|Premiejager,Cavalerie,Valkenier,Slede,Dorpsweide,Sextant,Voorpost,Getijdenpoelen,Strateeg,Pakhuis|Bondgenootschap,Spoor van de Aap
Forward Thinking|Schildwacht,Gildenmeester,Struikrover,Zwerftochten,Koninklijk Galeischip,Beurzensnijder,Inheems Dorp,Zeekol,Strateeg,Pakhuis|Holbewoners`;
if (typeof module !== 'undefined') module.exports = {AANBEVOLEN};
