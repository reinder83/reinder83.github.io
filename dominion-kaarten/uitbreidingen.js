// Kaarten van de andere uitbreidingen. Alle uitleg is in eigen woorden; de tekst op de kaart zelf beslist.
// Per regel: naam|Engelse naam (leeg = hetzelfde)|K koninkrijk, X extra kaart of L liggende kaart|prijs, +schuld, P = toverdrank|editie|soorten|nodig|labels (zie bonus.js)|uitleg|bijzonderheden
// Nodig: t = ruimt op. De andere codes staan in GROEPEN en FICHES in spelregels.js. H: erfstuk, A: artefacten, S: kaarten in een gemengde stapel.
// Voor uitbreidingen zonder Nederlandse uitgave staat de Engelse naam er.
const UITBREIDING = {
alchemisten: `Alchemist||K|3P||Action||K2 A1|Trek 2 kaarten en +1 actie. Ligt er bij het opruimen een Toverdrank voor je, dan mag hij terug op je trekstapel.|Zo kun je dezelfde Alchemist elke beurt opnieuw spelen, zolang je ook een Toverdrank speelt.
Apotheker|Apothecary|K|2P||Action||K1 A1 ? K*|+1 kaart en +1 actie. Draai je bovenste 4 kaarten om: Kopers en Toverdranken gaan naar je hand, de rest leg je terug in jouw volgorde.
Leerling|Apprentice|K|5||Action|t|A1 ? K*|+1 actie. Vernietig een handkaart en trek 1 kaart voor elk geld dat die kostte. Zit er een toverdrank in de prijs, dan nog 2 extra.|Een Koper of Vloek kost 0, dus daar krijg je geen kaarten voor.
Oude Bekende|Familiar|K|3P||Action,Attack|VL|K1 A1|+1 kaart en +1 actie. Alle anderen krijgen een Vloek.
Golem||K|4P||Action||?|Draai kaarten om tot je 2 actiekaarten hebt die geen Golem zijn. Speel ze allebei, in jouw volgorde. De andere omgedraaide kaarten leg je af.|De twee kaarten kosten je geen acties.|Vind je er maar een, dan speel je alleen die.
Kruidenexpert|Herbalist|K|2||Action||B1 G1|+1 geld en een extra koop. Bij het opruimen mag een van je gespeelde geldkaarten terug op je trekstapel.|Handig voor een Toverdrank of een Goud: die heb je dan volgende beurt weer.
Steen der Wijzen|Philosopher's Stone|K|3P||Treasure||G*|Geldkaart: 1 geld voor elke 5 kaarten in je trekstapel en aflegstapel samen.|Tel op het moment dat je hem speelt. Je hand en de kaarten op tafel tellen niet mee.
Bezeten|Possession|K|6P||Action|||Je linkerbuur krijgt een extra beurt die jij bestuurt: jij ziet de kaarten en neemt alle beslissingen. Wat de buur zou pakken, krijg jij.|Kaarten van je buur die in die beurt worden vernietigd, krijgt je buur aan het eind terug.
Visioen|Scrying Pool|K|2P||Action,Attack||A1 ? K*|+1 actie. Bekijk van iedereen, ook van jezelf, de bovenste kaart en kies: laten liggen of afleggen. Draai daarna kaarten om tot er een geen actie is, en neem ze allemaal in je hand.
Transformatie|Transmute|K|0P||Action|t||Vernietig een handkaart. Was het een actie, pak dan een Hertogdom. Geld: pak een Transformatie. Punten: pak een Goud.|Heeft de kaart twee soorten, dan krijg je allebei de beloningen.
Universiteit|University|K|2P||Action||A2|+2 acties. Je mag een actiekaart van hoogstens 5 pakken.|Een kaart met een toverdrank in de prijs mag je zo niet pakken.
Wijnberg|Vineyard|K|0P||Victory||P*|Punten: 1 per 3 actiekaarten in je deck.|Kaarten met twee soorten, zoals een actie die ook punten waard is, tellen mee.
Toverdrank|Potion|X|4||Treasure|||Geldkaart die 1 toverdrank geeft. Daarmee koop je kaarten met een toverdrank in de prijs.|Je hebt per kaart 1 toverdrank nodig, naast het gewone geld.`,
welvaart: `Bank||K|7||Treasure||G*|Geldkaart: 1 geld voor elke geldkaart die je hebt liggen, deze meegeteld.|Speel hem dus als laatste.
Bisschop|Bishop|K|4||Action|t,V|G1 V1 ? V*|+1 geld en 1 puntenfiche. Vernietig een handkaart en krijg de helft van de prijs in puntenfiches. Alle anderen mogen ook een handkaart vernietigen.|Rond naar beneden af: een kaart van 5 geeft 2 fiches.
Stad|City|K|5||Action||K1 A2 ? K1 B1 G1|+1 kaart en +2 acties. Is er 1 stapel in de voorraad leeg, dan nog 1 kaart. Zijn er 2 leeg, dan ook +1 geld en een extra koop.
Smokkelwaar|Contraband|K|5|1|Treasure||W3 B1|Geldkaart: 3 geld en een extra koop. Je linkerbuur noemt een kaart die jij deze beurt niet mag kopen.
Boekhouding|Counting House|K|5|1|Action||? K*|Zoek alle Kopers die je wilt uit je aflegstapel en neem ze in je hand.
Uitbreiden|Expand|K|7||Action|t||Vernietig een handkaart en pak een kaart die hoogstens 3 meer kost.
Vervalsen|Forge|K|7||Action|t||Vernietig zo veel handkaarten als je wilt. Tel de prijzen op en pak een kaart die precies dat bedrag kost.|Vernietig je niets, dan is het bedrag 0 en moet je een kaart van 0 pakken, zoals een Koper.
Domkoppen|Goons|K|6|1|Action,Attack|V|B1 G2 ? V*|+2 geld en een extra koop. Alle anderen leggen af tot 3 kaarten. Elke kaart die je deze beurt koopt geeft 1 puntenfiche.|Speel je er twee, dan krijg je 2 fiches per gekochte kaart.
Grote Markt|Grand Market|K|6||Action||K1 A1 B1 G2|+1 kaart, +1 actie, +2 geld en een extra koop. Je kunt hem niet kopen als er een Koper van jou op tafel ligt.|Kopers in je hand zijn geen probleem, zolang je ze niet speelt.
Spaargeld|Hoard|K|6||Treasure||W2|Geldkaart: 2 geld. Elke overwinningskaart die je deze beurt koopt, levert ook een Goud op.
Koningshof|King's Court|K|7||Action|||Kies een actiekaart uit je hand en speel die drie keer.|Je voert hem elke keer helemaal uit voordat je opnieuw begint. De drie keren kosten geen acties.
Lening|Loan|K|3|1|Treasure|t|W1|Geldkaart: 1 geld. Draai kaarten om tot je een geldkaart vindt. Leg die af of vernietig hem. De rest leg je af.|Een makkelijke manier om van je Kopers af te komen.
Aanmunten|Mint|K|5||Action|t||Toon een geldkaart uit je hand en pak er nog zo een. Koop je Aanmunten, dan vernietig je al het geld dat je hebt liggen.|Dat vernietigen kan juist handig zijn: koop hem met een tafel vol Kopers.
Monument||K|4||Action|V|G2 V1|+2 geld en 1 puntenfiche.
Charlatan|Mountebank|K|5|1|Action,Attack|VL|G2|+2 geld. Ieder ander mag een Vloek afleggen. Wie dat niet doet, krijgt een Vloek en een Koper.
Venter|Peddler|K|8||Action||K1 A1 G1|+1 kaart, +1 actie en +1 geld. In je koopfase kost hij 2 minder voor elke actiekaart die je hebt liggen.
Steengroeve|Quarry|K|4||Treasure||W1|Geldkaart: 1 geld. Zolang hij ligt, kosten actiekaarten 2 minder.
Gespuis|Rabble|K|5||Action,Attack||K3|Trek 3 kaarten. Alle anderen draaien hun bovenste 3 kaarten om: acties en geld leggen ze af, de rest gaat terug.
Koninklijk Zegel|Royal Seal|K|5|1|Treasure||W2|Geldkaart: 2 geld. Wat je deze beurt pakt, mag je meteen op je trekstapel leggen.
Talisman||K|4|1|Treasure||W1|Geldkaart: 1 geld. Koop je een kaart van hoogstens 4 die geen punten is, dan krijg je er gratis nog een.
Handelsroute|Trade Route|K|3|1|Action|t|B1 ? G*|Een extra koop. Vernietig een handkaart. Krijg 1 geld per fiche op het handelsroutetableau.|Bij het begin ligt op elke stapel overwinningskaarten een fiche. Zodra iemand er een kaart van pakt, gaat dat fiche naar het tableau.
Schatkelder|Vault|K|5||Action||K2 ? G*|Trek 2 kaarten. Leg zo veel kaarten af als je wilt voor 1 geld per stuk. Ieder ander mag 2 kaarten afleggen en er 1 trekken.
Waagstuk|Venture|K|5|1|Treasure||W1|Geldkaart: 1 geld. Draai kaarten om tot je een geldkaart vindt en speel die. De rest leg je af.|Kom je nog een Waagstuk tegen, dan gaat het vanzelf verder.
Aambeeld|Anvil|K|3|2|Treasure||W1|Geldkaart: 1 geld. Je mag een geldkaart afleggen om een kaart van hoogstens 4 te pakken.
Klerk|Clerk|K|4|2|Action,Reaction,Attack||G2|+2 geld. Ieder ander met 5 of meer kaarten legt er een terug op zijn trekstapel. Aan het begin van je beurt mag je hem gratis uit je hand spelen.
Investering|Investment|K|4|2|Treasure|t,V|? G1 V*|Geldkaart. Vernietig een handkaart. Kies dan: +1 geld, of vernietig deze kaart en krijg 1 puntenfiche per verschillende geldkaart in je hand.
Hoofdtooi|Tiara|K|4|2|Treasure||B1|Geldkaart: een extra koop. Wat je deze beurt pakt, mag op je trekstapel. Je mag een geldkaart uit je hand twee keer spelen.
Kwakzalver|Charlatan|K|5|2|Action,Attack|VL|G3|+3 geld. Alle anderen krijgen een Vloek. In dit spel is een Vloek ook een geldkaart van 1.|Je kunt een Vloek dus spelen voor 1 geld, maar aan het eind kost hij nog steeds een punt.
Collectie|Collection|K|5|2|Treasure|V|W2 B1 ? V*|Geldkaart: 2 geld en een extra koop. Elke actiekaart die je deze beurt pakt, geeft 1 puntenfiche.
Kristallen Bol|Crystal Ball|K|5|2|Treasure|t|W1|Geldkaart: 1 geld. Bekijk je bovenste kaart: vernietig hem, leg hem af, of speel hem als het een actie of geldkaart is.
Magnaat|Magnate|K|5|2|Action||? K*|Toon je hand en trek 1 kaart voor elke geldkaart daarin.
Krijgskas|War Chest|K|5|2|Treasure|||Geldkaart. Je linkerbuur noemt een kaart. Pak een kaart van hoogstens 5 die deze beurt nog niet genoemd is voor Krijgskas.
Uitkijktoren|Watchtower|K|3||Action,Reaction|t|K*|Trek tot je 6 kaarten hebt. Pak je een kaart, dan mag je deze tonen: vernietig de nieuwe kaart of leg hem op je trekstapel.|Een Vloek die je krijgt, kun je er dus meteen mee weggooien.
Arbeidersdorp|Worker's Village|K|4||Action||K1 A2 B1|+1 kaart, +2 acties en een extra koop.
Kolonie|Colony|X|11||Victory||P10|Puntenkaart van 10 punten, nog duurder dan een Provincie.|Speel je met Kolonies, dan stopt het spel ook als die stapel leeg is.
Platina|Platinum|X|9||Treasure||W5|Geldkaart van 5.`,
overvloed: `Kermisterrein|Fairgrounds|K|6||Victory||P*|Punten: 2 voor elke 5 verschillende kaarten in je deck.
Boerendorp|Farming Village|K|4|1|Action||A2 K1|+2 acties. Draai kaarten om tot je een actie of geldkaart vindt en neem die in je hand. De rest leg je af.
Waarzegster|Fortune Teller|K|3|1|Action,Attack||G2|+2 geld. Alle anderen draaien kaarten om tot ze een puntenkaart of Vloek vinden. Die leggen ze op hun trekstapel, de rest leggen ze af.
Gehucht|Hamlet|K|2||Action||K1 A1 ? A1 B1|+1 kaart en +1 actie. Je mag een kaart afleggen voor nog een actie, en een kaart afleggen voor een extra koop.
Oogst|Harvest|K|5|1|Action||G*|Draai je bovenste 4 kaarten om en leg ze af. Krijg 1 geld voor elke verschillende kaart.
Hoorn des Overvloeds|Horn of Plenty|K|5||Treasure|||Geldkaart zonder waarde. Pak een kaart die hoogstens zo veel kost als het aantal verschillende kaarten dat je hebt liggen. Is het een puntenkaart, vernietig dan deze Hoorn.|Deze kaart telt zelf mee.
Paardenhandelaars|Horse Traders|K|4|1|Action,Reaction||B1 G3|+3 geld en een extra koop. Leg 2 kaarten af. Bij een aanval mag je hem opzij leggen: je volgende beurt begin je met deze kaart en 1 extra.
Jachtgezelschap|Hunting Party|K|5||Action||K1 A1 ? K1|+1 kaart en +1 actie. Toon je hand en draai kaarten om tot je er een vindt die je nog niet in je hand hebt. Neem die, de rest leg je af.
Nar|Jester|K|5||Action,Attack|VL|G2|+2 geld. Ieder ander legt zijn bovenste kaart af. Punten: die speler krijgt een Vloek. Iets anders: jij kiest wie er zo'n kaart pakt, jij of die speler.
Menagerie||K|3||Action||A1 ? K3|+1 actie. Toon je hand. Zijn alle kaarten verschillend, trek er dan 3. Anders trek je er 1.
Nieuwe Versie|Remake|K|4||Action|t||Doe dit twee keer: vernietig een handkaart en pak een kaart die precies 1 meer kost.|Is er geen kaart van die prijs, dan krijg je niets.
Toernooi|Tournament|K|4|1|Action|PZ|A1 ? K1 G1|+1 actie. Iedereen mag een Provincie tonen. Toon jij er een, leg hem dan af en pak een Prijs of Hertogdom op je trekstapel. Toont geen ander er een, dan +1 kaart en +1 geld.
Jonge Heks|Young Witch|K|4||Action,Attack|VL|K2|Trek 2 kaarten en leg er 2 af. Alle anderen krijgen een Vloek, behalve wie een kaart van de Banstapel toont.|De Banstapel is een extra, elfde stapel van 2 of 3 geld. Iedereen kan die kaarten kopen, en ze werken verder gewoon.
Carnival||K|5|2|Action||? K4|Draai je bovenste 4 kaarten om. Neem van elke verschillende kaart er een in je hand en leg de rest af.
Farmhands||K|4|2|Action||K1 A2|+1 kaart en +2 acties. Pak je hem, dan mag je een actie of geldkaart uit je hand opzij leggen en die aan het begin van je volgende beurt spelen.
Ferryman||K|5|2|Action||K2 A1|Trek 2 kaarten en +1 actie. Leg daarna een kaart af. Pak je een Ferryman, dan krijg je er een kaart van de extra stapel bij.|De extra stapel kost 3 of 4 en hoort niet bij de tien stapels. Je kunt die kaarten niet kopen.
Footpad||K|5|2|Action,Attack|C|C2|+2 geldkisten. Alle anderen leggen af tot 3 kaarten. In dit spel trekt iedereen een kaart als hij in zijn actiefase iets pakt.
Joust||K|5|2|Action|RW|K1 A1 G1|+1 kaart, +1 actie en +1 geld. Leg een Provincie uit je hand opzij om een Beloning in je hand te nemen. De Provincie leg je aan het eind van je beurt af.
Farrier||K|2|2|Action||K1 A1 B1|+1 kaart, +1 actie en een extra koop. Betaal je bij het kopen meer, dan trek je aan het eind van je beurt 1 extra kaart per geld dat je te veel betaalde.
Shop||K|3|2|Action||K1 G1|+1 kaart en +1 geld. Je mag een actiekaart uit je hand spelen waarvan je er nog geen hebt liggen.
Infirmary||K|3|2|Action|t|K1|+1 kaart. Je mag een handkaart vernietigen. Betaal je bij het kopen meer, dan speel je hem meteen 1 keer per geld dat je te veel betaalde.
Zak met Goud|Bag of Gold|X|0|1|Action,Prize||A1|Prijs. +1 actie. Pak een Goud en leg het op je trekstapel.
Tiara|Diadem|X|0|1|Treasure,Prize||W2 ? G*|Prijs. Geldkaart: 2 geld, plus 1 voor elke actie die je over hebt.
Volgelingen|Followers|X|0|1|Action,Attack,Prize|VL|K2|Prijs. Trek 2 kaarten en pak een Landgoed. Alle anderen krijgen een Vloek en leggen af tot 3 kaarten.
Prinses|Princess|X|0|1|Action,Prize||B1|Prijs. Een extra koop. Zolang ze ligt, kosten alle kaarten 2 minder.
Trouwe Ros|Trusty Steed|X|0|1|Action,Prize||? K2 A2 G2|Prijs. Kies er twee: 2 kaarten trekken, +2 acties, +2 geld, of 4 Zilver pakken en je trekstapel afleggen.
Coronet||X|0|2|Action,Treasure,Reward|||Beloning. Speel een actiekaart uit je hand twee keer, en ook een geldkaart. Het mag geen Beloning zijn.
Courser||X|0|2|Action,Reward||? K2 A2 G2|Beloning. Kies er twee: 2 kaarten trekken, +2 acties, +2 geld, of 4 Zilver pakken.
Demesne||X|0|2|Action,Victory,Reward||A2 B2 P*|Beloning. +2 acties en 2 keer extra kopen. Pak een Goud. Aan het eind 1 punt per Goud in je deck.
Housecarl||X|0|2|Action,Reward||? K*|Beloning. Trek 1 kaart voor elke verschillende actiekaart die je hebt liggen.
Huge Turnip||X|0|2|Treasure,Reward|C|C2 G*|Beloning. Geldkaart: +2 geldkisten, en daarna 1 geld per geldkist die je hebt.
Renown||X|0|2|Action,Reward||B1|Beloning. Een extra koop. Deze beurt kosten alle kaarten 2 minder.`,
gilden: `Adviseur|Advisor|K|4||Action||A1 K2|+1 actie. Draai je bovenste 3 kaarten om. Je linkerbuur kiest er een die je aflegt, de andere twee krijg je in je hand.
Bakker|Baker|K|5||Action|C|K1 A1 C1|+1 kaart, +1 actie en 1 geldkist. In dit spel begint iedereen met 1 geldkist.
Slager|Butcher|K|5||Action|C,t|C2|+2 geldkisten. Je mag een handkaart vernietigen en geldkisten uitgeven: pak een kaart die hoogstens zo veel meer kost als je uitgaf.
Kandelaarmaker|Candlestick Maker|K|2||Action|C|A1 B1 C1|+1 actie, een extra koop en 1 geldkist.
Heraut|Herald|K|4||Action||K1 A1|+1 kaart en +1 actie. Draai je bovenste kaart om. Is het een actie, speel hem dan. Betaal je bij het kopen meer, dan mag er per geld een kaart uit je aflegstapel op je trekstapel.
Gezel|Journeyman|K|5||Action||K3|Noem een kaart. Draai kaarten om tot je er 3 hebt die iets anders zijn. Neem die in je hand en leg de rest af.|Noem bijvoorbeeld Koper of Landgoed om die over te slaan.
Koopmansgilde|Merchant Guild|K|5||Action|C|G1 ? C*|+1 geld. Zolang hij ligt, krijg je 1 geldkist voor elke kaart die je koopt.
Plaza||K|4||Action|C|K1 A2 ? C1|+1 kaart en +2 acties. Je mag een geldkaart afleggen voor 1 geldkist.
Helderziende|Soothsayer|K|5||Action,Attack|VL||Pak een Goud. Alle anderen krijgen een Vloek, en wie er een krijgt trekt ook een kaart.
Steenhouwer|Stonemason|K|2||Action|t||Vernietig een handkaart en pak 2 kaarten die allebei minder kosten. Betaal je bij het kopen meer, dan pak je ook 2 actiekaarten die precies dat extra bedrag kosten.
Arts|Doctor|K|3|1|Action|t||Noem een kaart. Draai je bovenste 3 kaarten om en vernietig wat klopt. De rest leg je terug. Betaal je bij het kopen meer, dan mag je per geld je bovenste kaart vernietigen, afleggen of laten liggen.
Meesterwerk|Masterpiece|K|3|1|Treasure||W1|Geldkaart: 1 geld. Betaal je bij het kopen meer, dan pak je 1 Zilver per geld dat je te veel betaalde.
Belastinginner|Taxman|K|4|1|Action,Attack|t||Vernietig een geldkaart uit je hand. Ieder ander met 5 of meer kaarten legt er ook zo een af. Pak een geldkaart die hoogstens 3 meer kost en leg die op je trekstapel.`,
achterland: `Grensdorp|Border Village|K|6||Action||K1 A2|+1 kaart en +2 acties. Pak je hem, dan krijg je er een goedkopere kaart bij.
Bewaarplaats|Cache|K|5|1|Treasure||W3|Geldkaart van 3. Pak je hem, dan krijg je er 2 Koper bij.
Cartograaf|Cartographer|K|5||Action||K1 A1|+1 kaart en +1 actie. Bekijk je bovenste 4 kaarten: leg af wat je niet wilt en leg de rest terug in jouw volgorde.
Splitsing|Crossroads|K|2||Action||? A3 K*|Toon je hand en trek 1 kaart per puntenkaart daarin. Is het je eerste Splitsing deze beurt, dan ook +3 acties.
Ontwikkelen|Develop|K|3||Action|t||Vernietig een handkaart. Pak een kaart die precies 1 meer kost en een die precies 1 minder kost, allebei op je trekstapel.
Hertogin|Duchess|K|2|1|Action||G2|+2 geld. Iedereen bekijkt zijn eigen bovenste kaart en legt die af of terug. Pak je een Hertogdom, dan mag je er een Hertogin bij pakken.
Ambassade|Embassy|K|5|1|Action||K5|Trek 5 kaarten en leg er 3 af. Pak je hem, dan krijgen alle anderen een Zilver.
Landbouwgrond|Farmland|K|6||Victory|t|P2|2 punten. Koop je hem, dan vernietig je een handkaart en pak je een kaart die precies 2 meer kost.
Klatergoud|Fool's Gold|K|2||Treasure,Reaction||G*|Geldkaart: de eerste in je beurt is 1 geld waard, elke volgende 4. Pakt een ander een Provincie, dan mag je hem vernietigen voor een Goud op je trekstapel.
Sjacheraar|Haggler|K|5||Action||G2|+2 geld. Elke kaart die je deze beurt koopt, levert ook een goedkopere kaart op die geen punten is.
Hoofdweg|Highway|K|5||Action||K1 A1|+1 kaart en +1 actie. Zolang hij ligt, kosten alle kaarten 1 minder.
Gestolen Goed|Ill-Gotten Gains|K|5|1|Treasure|VL|W1|Geldkaart: 1 geld. Je mag een Koper in je hand nemen. Pak je hem, dan krijgen alle anderen een Vloek.
Herberg|Inn|K|5||Action||K2 A2|Trek 2 kaarten en +2 acties. Leg daarna 2 kaarten af. Pak je hem, dan mag je acties uit je aflegstapel door je trekstapel schudden.|Ook deze Herberg zelf mag meteen mee.
Manusje-Van-Alles|Jack of All Trades|K|4||Action|t|K*|Pak een Zilver. Bekijk je bovenste kaart en leg die af of terug. Trek tot je 5 kaarten hebt. Je mag een handkaart vernietigen die geen geld is.
Mandarijn|Mandarin|K|5|1|Action||G3|+3 geld. Leg een handkaart op je trekstapel. Pak je hem, dan gaat al je gespeelde geld terug op je trekstapel.
Markgraaf|Margrave|K|5||Action,Attack||K3 B1|Trek 3 kaarten en een extra koop. Alle anderen trekken 1 kaart en leggen dan af tot 3.
Nobele Bandiet|Noble Brigand|K|4|1|Action,Attack||G1|+1 geld. Alle anderen draaien 2 kaarten om. Jij krijgt daaruit een Zilver of Goud naar keuze. Wie geen geld omdraait, krijgt een Koper. Dit gebeurt ook als je hem koopt.
Nomadenkamp|Nomad Camp|K|4|1|Action||B1 G2|+2 geld en een extra koop. Pak je hem, dan komt hij op je trekstapel.
Oase|Oasis|K|3||Action||K1 A1 G1|+1 kaart, +1 actie en +1 geld. Leg daarna een kaart af.
Orakel|Oracle|K|3|1|Action,Attack||K2|Bekijk van iedereen, ook van jezelf, de bovenste 2 kaarten en kies: afleggen of terugleggen. Trek daarna 2 kaarten.
Gekonkel|Scheme|K|3||Action||K1 A1|+1 kaart en +1 actie. Bij het opruimen mag een van je gespeelde acties terug op je trekstapel.|Je kunt ook deze kaart zelf kiezen.
Zijderoute|Silk Road|K|4|1|Victory||P*|Punten: 1 voor elke 4 puntenkaarten in je deck. Deze telt zelf mee.
Specerijenkoopman|Spice Merchant|K|4||Action|t|? K2 A1 B1 G2|Je mag een geldkaart uit je hand vernietigen. Doe je dat, kies dan: 2 kaarten en +1 actie, of +2 geld en een extra koop.
Stallen|Stables|K|5||Action||? K3 A1|Je mag een geldkaart afleggen om 3 kaarten te trekken en +1 actie te krijgen.
Handelaar|Trader|K|4||Action,Reaction|t||Vernietig een handkaart en pak 1 Zilver voor elk geld dat die kostte. Pak je een kaart, dan mag je deze tonen en in plaats daarvan een Zilver nemen.|Zo ruil je een Vloek die je krijgt voor een Zilver.
Tunnel||K|3||Victory,Reaction||P2|2 punten. Leg je hem af buiten het opruimen, dan mag je hem tonen en een Goud pakken.
Guard Dog||K|3|2|Action,Reaction||K2 ? K2|Trek 2 kaarten. Heb je er dan 5 of minder, trek er nog 2. Speelt een ander een aanval, dan mag je hem eerst uit je hand spelen.
Nomads||K|4|2|Action||B1 G2|+2 geld en een extra koop. Ook als je hem pakt of vernietigt, krijg je +2 geld.
Trail||K|4|2|Action,Reaction||K1 A1|+1 kaart en +1 actie. Pak, vernietig of leg je hem af buiten het opruimen, dan mag je hem meteen spelen.
Weaver||K|4|2|Action,Reaction|||Pak 2 Zilver, of een kaart van hoogstens 4. Leg je hem af buiten het opruimen, dan mag je hem spelen.
Berserker||K|5|2|Action,Attack|||Pak een kaart die minder kost dan deze. Alle anderen leggen af tot 3 kaarten. Pak je hem terwijl er een actie van jou ligt, speel hem dan meteen.
Cauldron||K|5|2|Treasure,Attack|VL|W2 B1|Geldkaart: 2 geld en een extra koop. Pak je deze beurt je derde actiekaart, dan krijgen alle anderen een Vloek.
Souk||K|5|2|Action|t|B1 G*|Een extra koop en 7 geld, min 1 voor elke kaart in je hand. Pak je hem, dan mag je 2 handkaarten vernietigen.
Wheelwright||K|5|2|Action||K1 A1|+1 kaart en +1 actie. Je mag een kaart afleggen om een actiekaart te pakken die evenveel of minder kost.
Witch's Hut||K|5|2|Action,Attack|VL|K4|Trek 4 kaarten en leg er 2 open af. Zijn dat allebei acties, dan krijgen alle anderen een Vloek.`,
avonturen: `Amulet||K|3||Action,Duration|t|? G1 > G1|Kies: +1 geld, een handkaart vernietigen, of een Zilver pakken. Volgende beurt mag je opnieuw kiezen.
Kanonnengieter|Artificer|K|5||Action||K1 A1 G1|+1 kaart, +1 actie en +1 geld. Leg kaarten af en pak een kaart die precies zo veel kost als het aantal afgelegde kaarten, op je trekstapel.
Brugtrol|Bridge Troll|K|5||Action,Attack,Duration|T|B1 > B1|Alle anderen nemen hun fiche -1 geld. Nu en volgende beurt een extra koop. Zolang hij ligt, kosten kaarten in jouw beurt 1 minder.
Karavaanescorte|Caravan Guard|K|3||Action,Duration,Reaction||K1 A1 > G1|+1 kaart en +1 actie. Volgende beurt +1 geld. Speelt een ander een aanval, dan mag je hem uit je hand spelen.|Het houdt de aanval niet tegen.
Koninklijke Munt|Coin of the Realm|K|2||Treasure,Reserve|R|W1 ? A2|Geldkaart: 1 geld. Leg hem op je herbergtableau. Na een actiekaart mag je hem oproepen voor +2 acties.
Verre Landen|Distant Lands|K|5||Action,Reserve,Victory|R|P*|Leg hem op je herbergtableau. Ligt hij daar aan het eind, dan is hij 4 punten waard, anders niets.
Kerker|Dungeon|K|3||Action,Duration||A1 K2 > K2|+1 actie. Nu en volgende beurt: trek 2 kaarten en leg er 2 af.
Duplicaat|Duplicate|K|4||Action,Reserve|R||Leg hem op je herbergtableau. Pak je een kaart van hoogstens 6, dan mag je hem oproepen om er nog zo een te pakken.
Uitrusting|Gear|K|3||Action,Duration||K2 > K*|Trek 2 kaarten. Leg tot 2 handkaarten opzij. Die komen volgende beurt terug in je hand.
Reus|Giant|K|5||Action,Attack|J,VL|? G1 G5|Draai je reisfiche om. Ligt het dicht: +1 geld. Ligt het open: +5 geld, en ieder ander verliest zijn bovenste kaart als die 3 tot 6 kost. Anders legt hij die af en krijgt hij een Vloek.
Gids|Guide|K|3||Action,Reserve|R|K1 A1 ? K5|+1 kaart en +1 actie. Leg hem op je herbergtableau. Aan het begin van je beurt mag je hem oproepen: leg je hand af en trek 5 nieuwe kaarten.
Spookbos|Haunted Woods|K|5||Action,Attack,Duration||> K3|Volgende beurt: trek 3 kaarten. Tot dan moet ieder ander die iets koopt zijn hand op zijn trekstapel leggen.
Huursoldaat|Hireling|K|6||Action,Duration||> K1|Vanaf je volgende beurt trek je de rest van het spel elke beurt 1 kaart extra. Hij blijft liggen.
Verloren Stad|Lost City|K|5||Action||K2 A2|Trek 2 kaarten en +2 acties. Pak je hem, dan trekken alle anderen een kaart.
Ekster|Magpie|K|4||Action||K1 A1 ? K1|+1 kaart en +1 actie. Draai je bovenste kaart om. Geld: neem hem in je hand. Actie of punten: pak nog een Ekster.
Koerier|Messenger|K|4||Action||B1 G2|+2 geld en een extra koop. Je mag je trekstapel afleggen. Is dit je eerste koop van de beurt, dan pak je een kaart van hoogstens 4, en alle anderen krijgen er ook zo een.
Vrek|Miser|K|4||Action|t,R|? G*|Kies: leg een Koper uit je hand op je herbergtableau, of krijg 1 geld per Koper dat daar ligt.
Wapenknecht|Page|K|2||Action,Traveller|PAG|K1 A1|+1 kaart en +1 actie. Leg je hem aan het eind van je beurt af, dan mag je hem ruilen voor een Roofridder.|De reeks is: Wapenknecht, Roofridder, Krijger, Held, Kampioen.
Boer|Peasant|K|2||Action,Traveller|PEA,T|B1 G1|+1 geld en een extra koop. Leg je hem aan het eind van je beurt af, dan mag je hem ruilen voor een Landknecht.|De reeks is: Boer, Landknecht, Vluchteling, Leerknecht, Leermeester.
Zeehaven|Port|K|4||Action||K1 A2|+1 kaart en +2 acties. Koop je hem, dan krijg je er nog een bij.
Woudloper|Ranger|K|4||Action|J|B1 ? K5|Een extra koop. Draai je reisfiche om. Ligt het open, dan trek je 5 kaarten.
Rattenvanger|Ratcatcher|K|2||Action,Reserve|R,t|K1 A1|+1 kaart en +1 actie. Leg hem op je herbergtableau. Aan het begin van je beurt mag je hem oproepen om een handkaart te vernietigen.
Afbraak|Raze|K|2||Action|t|A1 ? K1|+1 actie. Vernietig deze kaart of een handkaart. Bekijk zo veel kaarten van je trekstapel als die kostte. Neem er 1 en leg de rest af.
Relikwie|Relic|K|5||Treasure,Attack|T|W2|Geldkaart: 2 geld. Alle anderen leggen hun fiche -1 kaart op hun trekstapel.|Wie dat fiche heeft, trekt de eerstvolgende keer 1 kaart minder.
Koninklijke Koets|Royal Carriage|K|5||Action,Reserve|R|A1|+1 actie. Leg hem op je herbergtableau. Na een actiekaart die nog ligt, mag je hem oproepen om die nog een keer te spelen.
Verteller|Storyteller|K|5||Action||A1 G1 ? K*|+1 actie en +1 geld. Speel tot 3 geldkaarten uit je hand. Betaal daarna al je geld en trek 1 kaart per geld.
Heks uit het Moeras|Swamp Hag|K|5||Action,Attack,Duration|VL|> G3|Volgende beurt +3 geld. Tot dan krijgt ieder ander een Vloek bij elke kaart die hij koopt.
Metamorfose|Transmogrify|K|4||Action,Reserve|R,t|A1|+1 actie. Leg hem op je herbergtableau. Aan het begin van je beurt mag je hem oproepen: vernietig een handkaart en neem een kaart die hoogstens 1 meer kost in je hand.
Verborgen Schat|Treasure Trove|K|5||Treasure||W2|Geldkaart: 2 geld. Je krijgt ook een Goud en een Koper.
Wijnhandelaar|Wine Merchant|K|5||Action,Reserve|R|B1 G4|+4 geld en een extra koop. Leg hem op je herbergtableau. Houd je aan het eind van je koopfase 2 geld over, dan mag je hem daar weer afleggen.
Roofridder|Treasure Hunter|X|3||Action,Traveller||A1 G1|+1 actie en +1 geld. Pak 1 Zilver voor elke kaart die je rechterbuur in zijn laatste beurt pakte. Ruilbaar voor een Krijger.
Krijger|Warrior|X|4||Action,Attack,Traveller||K2|Trek 2 kaarten. Voor elke Reiziger die je hebt liggen legt ieder ander zijn bovenste kaart af. Kost die 3 of 4, dan wordt hij vernietigd. Ruilbaar voor een Held.
Held|Hero|X|5||Action,Traveller||G2|+2 geld. Pak een geldkaart naar keuze. Ruilbaar voor een Kampioen.
Kampioen|Champion|X|6||Action,Duration||A1|Blijft de rest van het spel liggen. Aanvallen raken je niet meer, en elke actiekaart die je speelt geeft +1 actie.
Landknecht|Soldier|X|3||Action,Attack,Traveller||G2 ? G*|+2 geld, plus 1 voor elke andere aanval die je hebt liggen. Ieder ander met 4 of meer kaarten legt er een af. Ruilbaar voor een Vluchteling.
Vluchteling|Fugitive|X|4||Action,Traveller||K2 A1|Trek 2 kaarten en +1 actie. Leg daarna een kaart af. Ruilbaar voor een Leerknecht.
Leerknecht|Disciple|X|5||Action,Traveller|||Speel een actiekaart uit je hand twee keer en pak er nog zo een. Ruilbaar voor een Leermeester.
Leermeester|Teacher|X|6||Action,Reserve|T,R||Leg hem op je herbergtableau. Aan het begin van je beurt mag je hem oproepen om je fiche +1 kaart, +1 actie, +1 aanschaf of +1 geld op een actiestapel te leggen waar jij nog geen fiche hebt.|Elke keer dat je een kaart van die stapel speelt, krijg jij eerst die bonus.
Aalmoes|Alms|L|0||Event|||Hooguit 1 keer per beurt. Heb je geen geldkaarten liggen, pak dan een kaart van hoogstens 4.
Bal|Ball|L|5||Event|T||Neem je fiche -1 geld. Pak 2 kaarten van hoogstens 4.
Vreugdevuur|Bonfire|L|3||Event|t||Vernietig tot 2 kaarten die je hebt liggen.
Lenen|Borrow|L|0||Event|T|B1 ? G1|Een extra koop. Hooguit 1 keer per beurt: ligt je fiche -1 kaart niet op je trekstapel, leg het daar dan neer voor +1 geld.
Expeditie|Expedition|L|3||Event||? K2|Je trekt voor je volgende hand 2 kaarten extra.
Veerboot|Ferry|L|3||Event|T||Leg je fiche -2 kosten op een actiestapel. Die kaarten kosten jou in je beurt 2 minder.
Erfenis|Inheritance|L|7||Event|T||Hooguit 1 keer per spel. Leg een actiekaart van hoogstens 4 opzij. In jouw beurten mag je je Landgoederen spelen alsof ze die kaart zijn.
Verloren Kunst|Lost Arts|L|6||Event|T||Leg je fiche +1 actie op een actiestapel. Speel je zo'n kaart, dan krijg je eerst +1 actie.
Missie|Mission|L|4||Event|||Hooguit 1 keer per beurt. Je krijgt na deze beurt een extra beurt, waarin je geen kaarten mag kopen. Kan niet als je vorige beurt ook al van jou was.
Woudlopen|Pathfinding|L|8||Event|T||Leg je fiche +1 kaart op een actiestapel. Speel je zo'n kaart, dan trek je eerst een kaart.
Bedevaart|Pilgrimage|L|4||Event|J||Hooguit 1 keer per beurt. Draai je reisfiche om. Ligt het open, pak dan van tot 3 verschillende kaarten die je hebt liggen er nog een.
Plan||L|3||Event|T,t||Leg je vernietigingsfiche op een actiestapel. Koop je zo'n kaart, dan mag je een handkaart vernietigen.
Queeste|Quest|L|0||Event|||Leg een aanval, 2 Vloeken of 6 kaarten af en pak een Goud.
Overval|Raid|L|5||Event|T||Pak 1 Zilver voor elk Zilver dat je hebt liggen. Alle anderen leggen hun fiche -1 kaart op hun trekstapel.
Sparen|Save|L|1||Event||B1|Een extra koop. Hooguit 1 keer per beurt: leg een handkaart opzij en neem hem terug nadat je je nieuwe hand hebt getrokken.
Verkennerseenheid|Scouting Party|L|2||Event||B1|Een extra koop. Bekijk je bovenste 5 kaarten, leg er 3 af en de rest terug in jouw volgorde.
Zeeroute|Seaway|L|5||Event|T||Pak een actiekaart van hoogstens 4 en leg je fiche +1 aanschaf op die stapel. Speel je zo'n kaart, dan krijg je een extra koop.
Handel|Trade|L|5||Event|t||Vernietig tot 2 handkaarten en pak per kaart een Zilver.
Training||L|6||Event|T||Leg je fiche +1 geld op een actiestapel. Speel je zo'n kaart, dan krijg je eerst +1 geld.
Kermis|Travelling Fair|L|2||Event||B2|2 keer extra kopen. Wat je deze beurt pakt, mag op je trekstapel.`,
keizerrijken: `Archief|Archive|K|5||Action,Duration||A1 K1 > K1|+1 actie. Leg je bovenste 3 kaarten gedekt opzij. Neem er nu 1 in je hand, en in je volgende twee beurten telkens nog 1.
Kapitaal|Capital|K|5||Treasure|D|W6 B1|Geldkaart: 6 geld en een extra koop. Leg je hem af, dan krijg je 6 schuld. Die mag je meteen aflossen met geld dat je over hebt.
Kastelen|Castles|K|3||Victory,Castle|V|P*|Een stapel met 8 verschillende Kastelen, van goedkoop naar duur. Alleen het bovenste is te koop.|Elk Kasteel is punten waard en veel ervan doen nog iets extra. Wie er meer verzamelt, krijgt er vaak meer punten voor.|Met 2 spelers gebruik je van elk Kasteel er 1, met meer spelers alle 12.
Katapult / Rotsblokken|Catapult / Rocks|K|3||Action,Attack|S:Catapult;Rocks,VL,t||Gemengde stapel: 5 Katapulten boven, 5 Rotsblokken onder. Alleen de bovenste is te koop.
Strijdwagenrace|Chariot Race|K|3||Action|V|A1 K1 ? G1 V1|+1 actie. Neem je bovenste kaart open in je hand. Je linkerbuur toont ook zijn bovenste kaart. Kost die van jou meer, dan +1 geld en 1 puntenfiche.
Geluksbrenger|Charm|K|5||Treasure||? B1 G2|Geldkaart. Kies: +2 geld en een extra koop, of pak bij je volgende kaart deze beurt ook een andere kaart met precies dezelfde prijs.
Stadswijk|City Quarter|K|0+8||Action|D|A2 ? K*|+2 acties. Toon je hand en trek 1 kaart voor elke actiekaart daarin.
Kroon|Crown|K|5||Action,Treasure|||In je actiefase: speel een actiekaart uit je hand twee keer. In je koopfase: speel een geldkaart twee keer.
Kampement / Plunderen|Encampment / Plunder|K|2||Action|S:Encampment;Plunder,V||Gemengde stapel: 5 Kampementen boven, 5 Plunderen onder. Alleen de bovenste is te koop.
Tovenares|Enchantress|K|3||Action,Attack,Duration||> K2|Volgende beurt: trek 2 kaarten. Tot dan geeft de eerste actiekaart van ieder ander in zijn beurt alleen +1 kaart en +1 actie, in plaats van wat er op staat.
Ingenieur|Engineer|K|0+4||Action|D||Pak een kaart van hoogstens 4. Je mag de Ingenieur vernietigen om er nog een te pakken.
Boerenmarkt|Farmers' Market|K|3||Action,Gathering|V|B1 ? G*|Een extra koop. Liggen er 4 of meer puntenfiches op de stapel, neem ze dan en vernietig deze kaart. Leg er anders 1 bij en krijg 1 geld per fiche dat er ligt.
Forum||K|5||Action||K3 A1|Trek 3 kaarten en +1 actie. Leg daarna 2 kaarten af. Koop je hem, dan krijg je een extra koop.
Gladiator / Fortuin|Gladiator / Fortune|K|3||Action|S:Gladiator;Fortune,D||Gemengde stapel: 5 Gladiatoren boven, 5 Fortuinen onder. Alleen de bovenste is te koop.
Kasteelhovenier|Groundskeeper|K|5||Action|V|K1 A1|+1 kaart en +1 actie. Elke puntenkaart die je deze beurt pakt, geeft ook 1 puntenfiche.
Legioensoldaat|Legionary|K|5||Action,Attack||G3|+3 geld. Toon je een Goud uit je hand, dan leggen alle anderen af tot 2 kaarten en trekken ze er daarna 1.
Despoot|Overlord|K|0+8||Action,Command|D||Speel een actiekaart van hoogstens 5 uit de voorraad, alsof je hem in je hand had. De kaart zelf blijft op zijn stapel liggen.
Patriciër / Emporium|Patrician / Emporium|K|2||Action|S:Patrician;Emporium,V||Gemengde stapel: 5 Patriciërs boven, 5 Emporiums onder. Alleen de bovenste is te koop.
Koninklijke Smid|Royal Blacksmith|K|0+8||Action|D|K5|Trek 5 kaarten. Toon je hand en leg alle Kopers af.
Offer|Sacrifice|K|4||Action|t,V|? K2 A2 G2 V2|Vernietig een handkaart. Actie: 2 kaarten en +2 acties. Geld: +2 geld. Punten: 2 puntenfiches.
Kolonisten / Levendig dorp|Settlers / Bustling Village|K|2||Action|S:Settlers;Bustling Village||Gemengde stapel: 5 Kolonisten boven, 5 Levendige Dorpen onder. Alleen de bovenste is te koop.
Tempel|Temple|K|4||Action,Gathering|t,V|V1|1 puntenfiche. Vernietig 1 tot 3 verschillende handkaarten en leg 1 fiche op de Tempelstapel. Pak je een Tempel, dan krijg je alle fiches van die stapel.
Villa||K|4||Action||A2 B1 G1|+2 acties, +1 geld en een extra koop. Pak je hem, dan komt hij in je hand met +1 actie. In je koopfase ga je dan terug naar je actiefase.
Wilde Jacht|Wild Hunt|K|5||Action,Gathering|V|? K3 V*|Kies: trek 3 kaarten en leg 1 puntenfiche op deze stapel, of pak een Landgoed en neem alle fiches van de stapel.
Katapult|Catapult|X|3||Action,Attack|VL,t|G1|+1 geld. Vernietig een handkaart. Kostte die 3 of meer, dan krijgen alle anderen een Vloek. Was het geld, dan leggen ze af tot 3 kaarten.
Rotsblokken|Rocks|X|4||Treasure||W1|Geldkaart: 1 geld. Pak of vernietig je hem, dan pak je een Zilver: in je koopfase op je trekstapel, anders in je hand.
Kampement|Encampment|X|2||Action||K2 A2|Trek 2 kaarten en +2 acties. Toon een Goud of Plunderen uit je hand, anders gaat deze kaart aan het eind van je beurt terug naar de voorraad.
Plunderen|Plunder|X|5||Treasure|V|W2 V1|Geldkaart: 2 geld en 1 puntenfiche.
Gladiator||X|3||Action||G2 ? G1|+2 geld. Toon een handkaart. Kan je linkerbuur niet dezelfde tonen, dan krijg je nog 1 geld en vernietig je een Gladiator uit de voorraad.
Fortuin|Fortune|X|8+8||Treasure|D|B1|Geldkaart: een extra koop. Je geld wordt verdubbeld, 1 keer per beurt. Pak je hem, dan pak je ook 1 Goud per Gladiator die je hebt liggen.
Patriciër|Patrician|X|2||Action||K1 A1 ? K1|+1 kaart en +1 actie. Draai je bovenste kaart om. Kost die 5 of meer, neem hem dan in je hand.
Emporium||X|5||Action|V|K1 A1 G1|+1 kaart, +1 actie en +1 geld. Pak je hem terwijl er 5 of meer acties van jou liggen, dan krijg je 2 puntenfiches.
Kolonisten|Settlers|X|2||Action||K1 A1 ? K1|+1 kaart en +1 actie. Je mag een Koper uit je aflegstapel in je hand nemen.
Levendig Dorp|Bustling Village|X|5||Action||K1 A3 ? K1|+1 kaart en +3 acties. Je mag een Kolonisten uit je aflegstapel in je hand nemen.
Promotie|Advance|L|0||Event|t||Vernietig een actiekaart uit je hand en pak een actiekaart van hoogstens 6.
Overname|Annex|L|0+8||Event|D||Schud je aflegstapel door je trekstapel, op hoogstens 5 kaarten na. Pak een Hertogdom.
Banket|Banquet|L|3||Event|||Pak 2 Koper en een kaart van hoogstens 5 die geen punten is.
Verovering|Conquest|L|6||Event|V|? V*|Pak 2 Zilver. Krijg 1 puntenfiche voor elk Zilver dat je deze beurt pakte.
Delven|Delve|L|2||Event||B1|Een extra koop. Pak een Zilver.
Overheersing|Dominate|L|14||Event|V|V9|Pak een Provincie en 9 puntenfiches.
Donatie|Donate|L|0+8||Event|D,t||Na deze beurt neem je al je kaarten in je hand. Vernietig er zo veel als je wilt, schud de rest en trek 5 kaarten.
Ritueel|Ritual|L|4||Event|VL,V,t|? V*|Pak een Vloek. Vernietig dan een handkaart en krijg 1 puntenfiche voor elk geld dat die kostte.
Zout der Aarde|Salt the Earth|L|4||Event|V|V1|1 puntenfiche. Vernietig een puntenkaart uit de voorraad.|Zo raakt een stapel sneller leeg en kan het spel eerder eindigen.
Belasting|Tax|L|2||Event|D||Leg 2 schuld op een stapel in de voorraad. Aan het begin ligt er op elke stapel 1. Wie een kaart van zo'n stapel koopt, krijgt de schuld erbij.
Triomf|Triumph|L|0+5||Event|D,V|? V*|Pak een Landgoed. Krijg 1 puntenfiche voor elke kaart die je deze beurt pakte.
Bruiloft|Wedding|L|4+3||Event|D,V|V1|1 puntenfiche. Pak een Goud.
Meevaller|Windfall|L|5||Event|||Zijn je trekstapel en aflegstapel allebei leeg, pak dan 3 Goud.
Aquaduct|Aqueduct|L|0||Landmark|V||Bij het begin liggen 8 puntenfiches op Zilver en 8 op Goud. Pak je een geldkaart, schuif dan 1 fiche van die stapel hierheen. Pak je een puntenkaart, dan krijg jij alles wat hier ligt.
Arena||L|0||Landmark|V|? V2|Aan het begin van je koopfase mag je een actiekaart afleggen voor 2 puntenfiches van hier. Er liggen er 6 per speler.
Bandietenfort|Bandit Fort|L|0||Landmark|||Aan het eind: -2 punten voor elk Zilver en elk Goud in je deck.
Basiliek|Basilica|L|0||Landmark|V|? V2|Koop je een kaart en heb je nog 2 geld of meer over, neem dan 2 puntenfiches van hier. Er liggen er 6 per speler.
Baden|Baths|L|0||Landmark|V|? V2|Pak je in je beurt geen enkele kaart, neem dan 2 puntenfiches van hier. Er liggen er 6 per speler.
Slagveld|Battlefield|L|0||Landmark|V|? V2|Pak je een puntenkaart, neem dan 2 puntenfiches van hier. Er liggen er 6 per speler.
Zuilengalerij|Colonnade|L|0||Landmark|V|? V2|Koop je een actiekaart waarvan je er al een hebt liggen, neem dan 2 puntenfiches van hier. Er liggen er 6 per speler.
Geschonden Altaar|Defiled Shrine|L|0||Landmark|V,VL||Bij het begin liggen 2 puntenfiches op elke actiestapel die niet Verzamel is. Pak je een actie, schuif dan 1 fiche van die stapel hierheen. Koop je een Vloek, dan krijg jij alles wat hier ligt.
Fontein|Fountain|L|0||Landmark|||Aan het eind: 15 punten als je minstens 10 Kopers hebt.
Hoofdtoren|Keep|L|0||Landmark|||Aan het eind: 5 punten voor elke geldkaart waarvan jij er de meeste hebt. Bij gelijke stand krijgen jullie ze allebei.
Labyrint|Labyrinth|L|0||Landmark|V|? V2|Pak je in je beurt een tweede kaart, neem dan 2 puntenfiches van hier. Er liggen er 6 per speler.
Bergpas|Mountain Pass|L|0||Landmark|V,D|? V8|Pakt iemand de eerste Provincie, dan biedt iedereen na die beurt 1 keer, tot 40 schuld. Wie het meest biedt, krijgt 8 puntenfiches en de geboden schuld.
Museum||L|0||Landmark|||Aan het eind: 2 punten voor elke verschillende kaart in je deck.
Obelisk||L|0||Landmark|||Aan het eind: 2 punten voor elke kaart die je hebt van de gekozen actiestapel.
Boomgaard|Orchard|L|0||Landmark|||Aan het eind: 4 punten voor elke actiekaart waarvan je er 3 of meer hebt.
Paleis|Palace|L|0||Landmark|||Aan het eind: 3 punten voor elke set van Koper, Zilver en Goud.
Tombe|Tomb|L|0||Landmark|V|? V1|Vernietig je een kaart, dan krijg je 1 puntenfiche.
Toren|Tower|L|0||Landmark|||Aan het eind: 1 punt voor elke kaart van een lege stapel, behalve puntenkaarten.
Triomfboog|Triumphal Arch|L|0||Landmark|||Aan het eind: 3 punten per exemplaar van de actiekaart waarvan je op een na de meeste hebt.
Muur|Wall|L|0||Landmark|||Aan het eind: -1 punt voor elke kaart boven de 15 in je deck.
Wolvenhol|Wolf Den|L|0||Landmark|||Aan het eind: -3 punten voor elke kaart waarvan je er precies 1 hebt.`,
nocturne: `Bard||K|4||Action,Fate|BOON|G2|+2 geld. Ontvang een Gunst.
Gezegend Dorp|Blessed Village|K|4||Action,Fate|BOON|K1 A2|+1 kaart en +2 acties. Pak je hem, dan krijg je een Gunst, nu of aan het begin van je volgende beurt.
Kerkhof|Cemetery|K|4||Victory|H:Haunted Mirror,GHO,t|P2|2 punten. Pak je hem, dan mag je tot 4 handkaarten vernietigen.
Wisselkind|Changeling|K|3||Night|t||Nachtkaart. Vernietig deze kaart en pak nog zo'n kaart als een die je hebt liggen. In dit spel mag je een gepakte kaart van 3 of meer omruilen voor een Wisselkind.
Schoenmaker|Cobbler|K|5||Night,Duration|||Nachtkaart. Volgende beurt neem je een kaart van hoogstens 4 in je hand.
Conclaaf|Conclave|K|4||Action||G2 ? A1|+2 geld. Je mag een actiekaart uit je hand spelen waarvan je er nog geen hebt liggen. Doe je dat, dan +1 actie.
Crypte|Crypt|K|5||Night,Duration|||Nachtkaart. Leg gespeelde geldkaarten hieronder. Aan het begin van elke volgende beurt neem je er een terug in je hand, tot ze op zijn.
Vervloekt Dorp|Cursed Village|K|5||Action,Doom|HEX|A2 K*|+2 acties. Trek tot je 6 kaarten hebt. Pak je hem, dan krijg je een Spreuk.
Huis der Zonden|Den of Sin|K|5||Night,Duration||> K2|Nachtkaart. Volgende beurt: trek 2 kaarten. Pak je hem, dan komt hij meteen in je hand.
Atelier van de Duivel|Devil's Workshop|K|4||Night|IMP||Nachtkaart. Pakte je deze beurt niets, pak dan een Goud. Bij 1 kaart: pak een kaart van hoogstens 4. Bij 2 of meer: pak een Duiveltje.
Druïde|Druid|K|2||Action,Fate|BOON|B1|Een extra koop. Kies een van de 3 Gunsten die bij het begin open zijn neergelegd.
Exorcist||K|4||Night|t,WISP,IMP,GHO||Nachtkaart. Vernietig een handkaart en pak een goedkopere Ziel: Dwaallicht, Duiveltje of Geest.
Trouwe Hond|Faithful Hound|K|2||Action,Reaction||K2|Trek 2 kaarten. Leg je hem af buiten het opruimen, dan mag je hem opzij leggen en aan het eind van de beurt terugnemen in je hand.
Dwaas|Fool|K|3||Action,Fate|H:Lucky Coin,BOON,LIT||Heb jij Verdwaald in het Bos niet, neem die dan en ontvang 3 Gunsten in jouw volgorde.
Spookstad|Ghost Town|K|3||Night,Duration||> K1 A1|Nachtkaart. Volgende beurt: +1 kaart en +1 actie. Pak je hem, dan komt hij meteen in je hand.
Beschermer|Guardian|K|2||Night,Duration||> G1|Nachtkaart. Volgende beurt +1 geld. Tot dan raken aanvallen je niet. Pak je hem, dan komt hij meteen in je hand.
Afgodsbeeld|Idol|K|5||Treasure,Attack,Fate|VL,BOON|W2|Geldkaart: 2 geld. Heb je een oneven aantal Afgodsbeelden liggen, dan krijg je een Gunst. Bij een even aantal krijgen alle anderen een Vloek.
Leprechaun||K|3||Action,Doom|HEX,WISH||Pak een Goud. Heb je precies 7 kaarten liggen, pak dan een Wens. Zo niet, dan krijg je een Spreuk.
Klooster|Monastery|K|2||Night|t||Nachtkaart. Voor elke kaart die je deze beurt pakte, mag je een handkaart of een gespeelde Koper vernietigen.
Dodenbezweerder|Necromancer|K|4||Action|ZOM||Speel een open actiekaart uit de vernietigde kaarten, maar geen duurzame. Laat hem daar liggen en draai hem deze beurt om.|De drie Zombies liggen er vanaf het begin, dus er is altijd iets te kiezen.
Nachtwaker|Night Watchman|K|3||Night|||Nachtkaart. Bekijk je bovenste 5 kaarten, leg af wat je niet wilt en de rest terug. Pak je hem, dan komt hij meteen in je hand.
Elfje|Pixie|K|2||Action,Fate|H:Goat,BOON,t|K1 A1|+1 kaart en +1 actie. Leg de bovenste Gunst open af. Je mag het Elfje vernietigen om die Gunst twee keer te krijgen.
Pooka||K|5||Action|H:Cursed Gold,VL,t|? K4|Je mag een geldkaart uit je hand vernietigen, behalve Vervloekt Goud, om 4 kaarten te trekken.
Plunderaar|Raider|K|6||Night,Duration,Attack||> G3|Nachtkaart. Ieder ander met 5 of meer kaarten legt er een af die jij ook hebt liggen. Volgende beurt +3 geld.
Heilig Kreupelbos|Sacred Grove|K|5||Action,Fate|BOON|B1 G3|+3 geld en een extra koop. Ontvang een Gunst. Geeft die geen +1 geld, dan mogen alle anderen hem ook krijgen.
Geheime Grot|Secret Cave|K|3||Action,Duration|H:Magic Lamp,WISH|K1 A1 > G3|+1 kaart en +1 actie. Je mag 3 kaarten afleggen. Doe je dat, dan krijg je volgende beurt +3 geld.|Dat geld krijg je dus alleen als je echt 3 kaarten aflegt.
Schaapsherder|Shepherd|K|4||Action|H:Pasture|A1 ? K*|+1 actie. Leg puntenkaarten open af en trek er 2 kaarten per stuk voor terug.
Skulk||K|4||Action,Attack,Doom|HEX|B1|Een extra koop. Alle anderen krijgen de volgende Spreuk. Pak je hem, dan pak je ook een Goud.
Kwelgeest|Tormentor|K|5||Action,Attack,Doom|HEX,IMP|G2|+2 geld. Heb je verder niets liggen, pak dan een Duiveltje. Anders krijgen alle anderen de volgende Spreuk.
Spoorzoeker|Tracker|K|2||Action,Fate|H:Pouch,BOON|G1|+1 geld. Ontvang een Gunst. Wat je deze beurt pakt, mag op je trekstapel.
Tragische Held|Tragic Hero|K|5||Action||K3 B1|Trek 3 kaarten en een extra koop. Heb je dan 8 of meer kaarten in je hand, vernietig hem dan en pak een geldkaart.
Vampier|Vampire|K|5||Night,Attack,Doom|HEX,BAT||Nachtkaart. Alle anderen krijgen de volgende Spreuk. Pak een kaart van hoogstens 5, geen Vampier. Ruil deze kaart daarna voor een Vleermuis.
Weerwolf|Werewolf|K|5||Action,Attack,Night,Doom|HEX|? K3|Overdag: trek 3 kaarten. 's Nachts: alle anderen krijgen de volgende Spreuk.
Vleermuis|Bat|X|2||Night|t||Nachtkaart. Vernietig tot 2 handkaarten. Doe je dat, dan ruil je hem weer voor een Vampier.
Dwaallicht|Will-o'-Wisp|X|0||Action,Spirit||K1 A1 ? K1|Ziel. +1 kaart en +1 actie. Draai je bovenste kaart om. Kost die 2 of minder, neem hem dan in je hand.
Duiveltje|Imp|X|2||Action,Spirit||K2|Ziel. Trek 2 kaarten. Je mag een actiekaart uit je hand spelen waarvan je er nog geen hebt liggen.
Geest|Ghost|X|4||Night,Duration,Spirit|||Ziel en nachtkaart. Draai kaarten om tot je een actie vindt. Volgende beurt speel je die twee keer.
Wens|Wish|X|0||Action||A1|+1 actie. Leg hem terug op zijn stapel en neem een kaart van hoogstens 6 in je hand.
Spookspiegel|Haunted Mirror|X|0||Treasure,Heirloom||W1|Erfstuk van 1 geld. Vernietig je hem, dan mag je een actiekaart afleggen om een Geest te pakken.
Geluksmunt|Lucky Coin|X|4||Treasure,Heirloom||W1|Erfstuk van 1 geld. Je pakt er ook een Zilver bij.
Geit|Goat|X|2||Treasure,Heirloom|t|W1|Erfstuk van 1 geld. Je mag een handkaart vernietigen.
Vervloekt Goud|Cursed Gold|X|4||Treasure,Heirloom||W3|Erfstuk van 3 geld, maar je pakt elke keer een Vloek.
Magische Lamp|Magic Lamp|X|0||Treasure,Heirloom||W1|Erfstuk van 1 geld. Heb je 6 of meer kaarten liggen waarvan er precies 1 ligt, vernietig hem dan en pak 3 Wensen.
Weide|Pasture|X|2||Treasure,Victory,Heirloom||W1 P*|Erfstuk van 1 geld. Aan het eind 1 punt per Landgoed in je deck.
Buidel|Pouch|X|2||Treasure,Heirloom||W1 B1|Erfstuk van 1 geld met een extra koop.
Studerende Zombie|Zombie Apprentice|X|3||Action,Zombie|t|? K3 A1|Vernietig een actiekaart uit je hand voor 3 kaarten en +1 actie.
Metselende Zombie|Zombie Mason|X|3||Action,Zombie|t||Vernietig je bovenste kaart en pak een kaart die hoogstens 1 meer kost.
Spionerende Zombie|Zombie Spy|X|3||Action,Zombie||K1 A1|+1 kaart en +1 actie. Bekijk je bovenste kaart en leg die af of terug.
Gift van de Aarde|The Earth's Gift|X|0||Boon|||Gunst. Leg een geldkaart af om een kaart van hoogstens 4 te pakken.
Gift van de Akker|The Field's Gift|X|0||Boon||A1 G1|Gunst. +1 actie en +1 geld.
Gift van het Vuur|The Flame's Gift|X|0||Boon|t||Gunst. Je mag een handkaart vernietigen.
Gift van het Bos|The Forest's Gift|X|0||Boon||B1 G1|Gunst. +1 geld en een extra koop.
Gift van de Maan|The Moon's Gift|X|0||Boon|||Gunst. Leg een kaart uit je aflegstapel op je trekstapel.
Gift van de Bergen|The Mountain's Gift|X|0||Boon|||Gunst. Pak een Zilver.
Gift van de Rivier|The River's Gift|X|0||Boon||? K1|Gunst. Trek aan het eind van je beurt 1 kaart extra.
Gift van de Zee|The Sea's Gift|X|0||Boon||K1|Gunst. Trek een kaart.
Gift van de Hemel|The Sky's Gift|X|0||Boon|||Gunst. Leg 3 kaarten af om een Goud te pakken.
Gift van de Zon|The Sun's Gift|X|0||Boon|||Gunst. Bekijk je bovenste 4 kaarten, leg af wat je niet wilt en de rest terug.
Gift van het Moeras|The Swamp's Gift|X|0||Boon|||Gunst. Pak een Dwaallicht.
Gift van de Wind|The Wind's Gift|X|0||Boon||K2|Gunst. Trek 2 kaarten en leg er 2 af.
Slechte Voortekenen|Bad Omens|X|0||Hex|||Spreuk. Leg je trekstapel af en leg 2 Koper uit je aflegstapel bovenop.
Illusie|Delusion|X|0||Hex|||Spreuk. Heb je Misleid of Jaloers nog niet, neem dan Misleid.
Jaloezie|Envy|X|0||Hex|||Spreuk. Heb je Misleid of Jaloers nog niet, neem dan Jaloers.
Hongersnood|Famine|X|0||Hex|||Spreuk. Draai je bovenste 3 kaarten om. Leg de acties af en schud de rest terug.
Angst|Fear|X|0||Hex|||Spreuk. Heb je 5 of meer kaarten, leg dan een actie of geldkaart af.
Hebzucht|Greed|X|0||Hex|||Spreuk. Pak een Koper op je trekstapel.
Spoken|Haunting|X|0||Hex|||Spreuk. Heb je 4 of meer kaarten, leg er dan een op je trekstapel.
Sprinkhanen|Locusts|X|0||Hex|||Spreuk. Vernietig je bovenste kaart. Was dat een Koper of Landgoed, pak dan een Vloek. Pak anders een goedkopere kaart van dezelfde soort.
Ellende|Misery|X|0||Hex|||Spreuk. De eerste keer neem je Ellendig, daarna draai je die om naar Dubbel Ellendig.
Plaag|Plague|X|0||Hex|||Spreuk. Pak een Vloek in je hand.
Armoede|Poverty|X|0||Hex|||Spreuk. Leg af tot 3 kaarten.
Oorlog|War|X|0||Hex|||Spreuk. Draai kaarten om tot er een van 3 of 4 komt. Vernietig die en leg de rest af.
Jaloers / Misleid|Envious / Deluded|X|0||State|||Tweezijdige kaart die 1 koopfase werkt. Jaloers: Zilver en Goud zijn maar 1 geld waard. Misleid: je mag geen acties kopen.
Ellendig / Dubbel Ellendig|Miserable / Twice Miserable|X|0||State|||Tweezijdige kaart. Ellendig kost je aan het eind 2 punten, Dubbel Ellendig 4.
Verdwaald in het Bos|Lost in the Woods|X|0||State|||Aan het begin van je beurt mag je een kaart afleggen om een Gunst te krijgen.`,
renaissance: `Toneelgezelschap|Acting Troupe|K|3||Action|C|D4|+4 dorpsbewoners. Vernietig deze kaart.
Grenswacht|Border Guard|K|2||Action|A:Lantern;Horn|A1 K1|+1 actie. Draai je bovenste 2 kaarten om. Neem er 1 en leg de andere af. Zijn het allebei acties, neem dan de Lantaarn of de Hoorn.
Vrachtschip|Cargo Ship|K|3||Action,Duration||G2|+2 geld. Een kaart die je deze beurt pakt, mag je hierop opzij leggen. Volgende beurt komt die in je hand.
Dukaat|Ducat|K|2||Treasure|C,t|C1 B1|Geldkaart: 1 geldkist en een extra koop. Pak je hem, dan mag je een Koper uit je hand vernietigen.
Experiment||K|3||Action||K2 A1|Trek 2 kaarten en +1 actie. Leg hem terug in de voorraad. Pak je er een, dan krijg je er nog een bij.
Vaandeldrager|Flag Bearer|K|4||Action|A:Flag|G2|+2 geld. Pak of vernietig je hem, dan krijg jij het Vaandel.
Schuilplaats|Hideout|K|4||Action|VL,t|K1 A2|+1 kaart en +2 acties. Vernietig een handkaart. Was het een puntenkaart, dan krijg je een Vloek.
Verbetering|Improve|K|3||Action|t|G2|+2 geld. Bij het opruimen mag je een gespeelde actie vernietigen om een kaart te pakken die precies 1 meer kost.
Uitvinder|Inventor|K|4||Action|||Pak een kaart van hoogstens 4. Daarna kosten alle kaarten deze beurt 1 minder.
Kamerbedienden|Lackeys|K|2||Action|C|K2|Trek 2 kaarten. Pak je hem, dan krijg je 2 dorpsbewoners.
Bergdorp|Mountain Village|K|4||Action||A2 K1|+2 acties. Neem een kaart uit je aflegstapel in je hand. Is die leeg, trek dan een kaart.
Oude Heks|Old Witch|K|5||Action,Attack|VL|K3|Trek 3 kaarten. Alle anderen krijgen een Vloek, en mogen daarna een Vloek uit hun hand vernietigen.
Beschermheer|Patron|K|4||Action,Reaction|C|D1 G2 ? C1|+2 geld en 1 dorpsbewoner. Moet je deze kaart door iets tonen of omdraaien, dan krijg je 1 geldkist.
Priester|Priest|K|4||Action|t|G2 ? G2|+2 geld. Vernietig een handkaart. Elke kaart die je deze beurt daarna nog vernietigt, geeft +2 geld.
Ronselaar|Recruiter|K|5||Action|C,t|K2 ? D*|Trek 2 kaarten. Vernietig een handkaart en krijg 1 dorpsbewoner per geld dat die kostte.
Onderzoek|Research|K|4||Action,Duration|t|A1 > K*|+1 actie. Vernietig een handkaart. Leg per geld dat die kostte een kaart van je trekstapel opzij. Die krijg je volgende beurt in je hand.
Scepter||K|5||Treasure,Command||? G2|Geldkaart. Kies: +2 geld, of speel een actiekaart die je deze beurt al speelde en die nog ligt, nog een keer.
Geleerde|Scholar|K|5||Action||K7|Leg je hand af en trek 7 kaarten.
Beeldhouwer|Sculptor|K|5||Action|C|? D1|Neem een kaart van hoogstens 4 in je hand. Is het een geldkaart, dan ook 1 dorpsbewoner.
Ziener|Seer|K|5||Action||K1 A1 ? K*|+1 kaart en +1 actie. Draai je bovenste 3 kaarten om. Wat 2 tot 4 kost neem je in je hand, de rest leg je terug.
Zijdekoopman|Silk Merchant|K|4||Action|C|K2 B1|Trek 2 kaarten en een extra koop. Pak of vernietig je hem, dan krijg je 1 geldkist en 1 dorpsbewoner.
Specerijen|Spices|K|5||Treasure|C|W2 B1|Geldkaart: 2 geld en een extra koop. Pak je hem, dan krijg je 2 geldkisten.
IJzervreter|Swashbuckler|K|5||Action|C,A:Treasure Chest|K3 ? C1|Trek 3 kaarten. Ligt er iets in je aflegstapel, dan krijg je 1 geldkist. Heb je er dan 4 of meer, neem dan de Schatkist.
Schatbewaarder|Treasurer|K|5||Action|A:Key,t|G3|+3 geld. Kies: vernietig een geldkaart uit je hand, neem een vernietigde geldkaart in je hand, of neem de Sleutel.
Slechterik|Villain|K|5||Action,Attack|C|C2|+2 geldkisten. Ieder ander met 5 of meer kaarten legt er een af die 2 of meer kost.
Vaandel|Flag|X|0||Artifact||? K1|Artefact. Je trekt 1 kaart extra als je je nieuwe hand trekt. Een ander kan het van je overnemen.
Hoorn|Horn|X|0||Artifact|||Artefact. Leg je een Grenswacht af, dan mag die 1 keer per beurt op je trekstapel.
Sleutel|Key|X|0||Artifact||G1|Artefact. Aan het begin van je beurt +1 geld.
Lantaarn|Lantern|X|0||Artifact|||Artefact. Je Grenswachten draaien 3 kaarten om in plaats van 2. Je neemt er nog steeds 1.
Schatkist|Treasure Chest|X|0||Artifact|||Artefact. Aan het begin van je koopfase pak je een Goud.
Academie|Academy|L|5||Project|C|? D1|Pak je een actiekaart, dan krijg je 1 dorpsbewoner.
Kazerne|Barracks|L|6||Project||A1|Aan het begin van je beurt +1 actie.
Kanaal|Canal|L|7||Project|||In jouw beurten kosten alle kaarten 1 minder.
Kapitalisme|Capitalism|L|5||Project|||In jouw beurten zijn acties met +geld in de tekst ook geldkaarten. Je mag ze dus in je koopfase spelen.
Kathedraal|Cathedral|L|3||Project|t||Aan het begin van je beurt vernietig je een handkaart. Dat is verplicht.
Burcht|Citadel|L|8||Project|||De eerste actiekaart die je in je beurt speelt, speel je daarna nog een keer.
Stadspoort|City Gate|L|3||Project||K1|Aan het begin van je beurt trek je een kaart. Daarna leg je een handkaart op je trekstapel.
Wisselbouw|Crop Rotation|L|6||Project||? K2|Aan het begin van je beurt mag je een puntenkaart afleggen om 2 kaarten te trekken.
Ontdekkingsreis|Exploration|L|4||Project|C|? C1 D1|Kocht je in je koopfase geen kaarten, dan krijg je 1 geldkist en 1 dorpsbewoner.
Braderie|Fair|L|4||Project||B1|Aan het begin van je beurt een extra koop.
Vloot|Fleet|L|5||Project|||Na het einde van het spel is er nog een extra ronde voor iedereen met dit project.
Gildehuis|Guildhall|L|5||Project|C|? C1|Pak je een geldkaart, dan krijg je 1 geldkist.
Vernieuwing|Innovation|L|6||Project|||De eerste actiekaart die je in je beurt pakt, mag je meteen spelen.
Spektakel|Pageant|L|3||Project|C|? C1|Aan het eind van je koopfase mag je 1 geld betalen voor 1 geldkist.
Plein|Piazza|L|5||Project|||Aan het begin van je beurt draai je je bovenste kaart om. Is het een actie, speel hem dan.
Wegennet|Road Network|L|5||Project||? K1|Pakt een ander een puntenkaart, dan trek jij een kaart.
Riolen|Sewers|L|3||Project|t||Vernietig je een kaart, dan mag je er nog een uit je hand vernietigen.
Silo's|Silos|L|4||Project||? K*|Aan het begin van je beurt mag je Kopers afleggen en evenveel kaarten trekken.
Duistere Samenzwering|Sinister Plot|L|4||Project||? K*|Aan het begin van je beurt: leg hier een fiche neer, of haal al je fiches weg en trek per fiche een kaart.
Sterrenkaart|Star Chart|L|3||Project|||Schud je, dan mag je een van die kaarten bovenop leggen.`,
menagerie: `Dierenmarkt|Animal Fair|K|7||Action|t|G4 ? B*|+4 geld, en een extra koop per lege stapel in de voorraad. Je mag hem ook betalen door een actiekaart uit je hand te vernietigen.
Aak|Barge|K|5||Action,Duration||? K3 B1|Kies: nu of volgende beurt 3 kaarten trekken en een extra koop.
Zwarte Kat|Black Cat|K|2||Action,Attack,Reaction|VL|K2|Trek 2 kaarten. Pakt een ander een puntenkaart, dan mag je hem uit je hand spelen. Buiten je eigen beurt krijgen alle anderen er ook een Vloek van.
Premiejager|Bounty Hunter|K|4||Action|E|A1 ? G3|+1 actie. Verban een handkaart. Had je zo'n kaart nog niet verbannen, dan +3 geld.
Kamelenkaravaan|Camel Train|K|3||Action|E||Verban een kaart uit de voorraad die geen punten is. Pak je de Kamelenkaravaan, dan verban je een Goud uit de voorraad.
Kardinaal|Cardinal|K|4||Action,Attack|E|G2|+2 geld. Alle anderen draaien 2 kaarten om, verbannen er een van 3 tot 6 en leggen de rest af.
Cavalerie|Cavalry|K|4||Action|HOR||Pak 2 Paarden. Pak je de Cavalerie, dan trek je 2 kaarten en krijg je een extra koop. In je koopfase ga je dan terug naar je actiefase.
Heksenkring|Coven|K|5||Action,Attack|E,VL|A1 G2|+1 actie en +2 geld. Ieder ander verbant een Vloek uit de voorraad. Zijn die op, dan komen hun verbannen Vloeken in hun aflegstapel.
Krijgsros|Destrier|K|6||Action||K2 A1|Trek 2 kaarten en +1 actie. In je beurt kost hij 1 minder voor elke kaart die je die beurt al pakte.
Verplaatsing|Displace|K|5||Action|E||Verban een handkaart en pak een andere kaart die hoogstens 2 meer kost.
Valkenier|Falconer|K|5||Action,Reaction|||Neem een kaart in je hand die minder kost dan deze. Pakt iemand een kaart met 2 of meer soorten, dan mag je hem uit je hand spelen.
Visser|Fisherman|K|5||Action||K1 A1 G1|+1 kaart, +1 actie en +1 geld. Is je aflegstapel leeg, dan kost hij in je beurt 3 minder.
Poortwachter|Gatekeeper|K|5||Action,Duration,Attack|E|> G3|Volgende beurt +3 geld. Tot dan verbannen anderen elke actie of geldkaart die ze pakken, tenzij ze er al zo een verbannen hebben.
Geitenhoeder|Goatherd|K|3||Action|t|A1 ? K*|+1 actie. Je mag een handkaart vernietigen. Trek 1 kaart voor elke kaart die je rechterbuur in zijn laatste beurt vernietigde.
Rijknecht|Groom|K|4||Action|HOR|? K1 A1|Pak een kaart van hoogstens 4. Actie: pak ook een Paard. Geld: pak een Zilver. Punten: +1 kaart en +1 actie.
Pension|Hostelry|K|4||Action|HOR|K1 A2|+1 kaart en +2 acties. Pak je hem, dan mag je geldkaarten afleggen en evenveel Paarden pakken.
Jachthuis|Hunting Lodge|K|5||Action||K1 A2 ? K5|+1 kaart en +2 acties. Je mag je hand afleggen en 5 kaarten trekken.
Oven|Kiln|K|5||Action||G2|+2 geld. Van de volgende kaart die je deze beurt speelt, mag je er eerst nog een pakken.
Stalhouderij|Livery|K|5||Action|HOR|G3|+3 geld. Elke kaart van 4 of meer die je deze beurt pakt, levert ook een Paard op.
Meesterbrein|Mastermind|K|5||Action,Duration|||Aan het begin van je volgende beurt mag je een actiekaart uit je hand drie keer spelen.
Omheind Veld|Paddock|K|5||Action|HOR|G2 ? A*|+2 geld. Pak 2 Paarden. +1 actie per lege stapel in de voorraad.
Gewijde Plek|Sanctuary|K|5||Action|E|K1 A1 B1|+1 kaart, +1 actie en een extra koop. Je mag een handkaart verbannen.
Schroot|Scrap|K|3||Action|HOR,t|? K1 A1 B1 G1|Vernietig een handkaart. Kies per geld dat die kostte iets anders: +1 kaart, +1 actie, een extra koop, +1 geld, een Zilver of een Paard.
Herdershond|Sheepdog|K|3||Action,Reaction||K2|Trek 2 kaarten. Pak je een kaart, dan mag je hem meteen uit je hand spelen.
Slede|Sleigh|K|2||Action,Reaction|HOR||Pak 2 Paarden. Pak je een andere kaart, dan mag je de Slede afleggen om die kaart in je hand of op je trekstapel te krijgen.
Besneeuwd Dorp|Snowy Village|K|3||Action||K1 A4 B1|+1 kaart, +4 acties en een extra koop. Alle extra acties die je daarna deze beurt nog krijgt, tellen niet.
Reserve|Stockpile|K|3||Treasure|E|W3 B1|Geldkaart: 3 geld en een extra koop. Na het spelen verban je hem.|Pak je er later weer een, dan mag je de verbannen exemplaren terug in je aflegstapel leggen.
Voorraden|Supplies|K|2||Treasure|HOR|W1|Geldkaart: 1 geld. Pak ook een Paard op je trekstapel.
Dorpsweide|Village Green|K|4||Action,Duration,Reaction||? K1 A2|Kies: nu of volgende beurt +1 kaart en +2 acties. Leg je hem af buiten het opruimen, dan mag je hem spelen.
Voetreiziger|Wayfarer|K|6||Action||K3|Trek 3 kaarten. Je mag een Zilver pakken. Hij kost evenveel als de laatste andere kaart die deze beurt is gepakt.
Paard|Horse|X|3||Action||K2 A1|Trek 2 kaarten en +1 actie. Leg het Paard daarna terug op zijn stapel.
Bondgenootschap|Alliance|L|10||Event|||Pak een Provincie, een Hertogdom, een Landgoed, een Goud, een Zilver en een Koper.
Verbannen|Banish|L|4||Event|E||Verban zo veel gelijke handkaarten als je wilt.
Koopje|Bargain|L|4||Event|HOR||Pak een kaart van hoogstens 5 die geen punten is. Alle anderen pakken een Paard.
Commercie|Commerce|L|5||Event|||Pak een Goud voor elke verschillende kaart die je deze beurt pakte.
Vertraging|Delay|L|0||Event|||Leg een actiekaart uit je hand opzij en speel die aan het begin van je volgende beurt.
Vraag|Demand|L|5||Event|HOR||Pak een Paard en een kaart van hoogstens 4, allebei op je trekstapel.
Wanhoop|Desperation|L|0||Event|VL|? B1 G2|Hooguit 1 keer per beurt. Je mag een Vloek pakken voor +2 geld en een extra koop.
Enclave||L|8||Event|E||Pak een Goud en verban een Hertogdom uit de voorraad.
Verhoging|Enhance|L|3||Event|t||Je mag een handkaart die geen punten is vernietigen en een kaart pakken die hoogstens 2 meer kost.
Gokken|Gamble|L|2||Event||B1|Een extra koop. Draai je bovenste kaart om. Een geldkaart of actie mag je spelen, iets anders leg je af.
Investeren|Invest|L|4||Event|E||Verban een actiekaart uit de voorraad. Pakt een ander daarna zo'n kaart, dan trek jij 2 kaarten.
Mars|March|L|3||Event|||Speel een actiekaart uit je aflegstapel.
Bevolken|Populate|L|10||Event|||Pak van elke actiestapel in de voorraad een kaart.
Nastreven|Pursue|L|2||Event||B1|Een extra koop. Noem een kaart en draai je bovenste 4 om. Wat klopt gaat terug, de rest leg je af.
Maaien|Reap|L|7||Event|||Pak een Goud en speel dat aan het begin van je volgende beurt.
Rit|Ride|L|2||Event|HOR||Pak een Paard.
Pluk de Dag|Seize the Day|L|4||Event|||Hooguit 1 keer per spel. Je krijgt na deze beurt een extra beurt.
Stormloop|Stampede|L|5||Event|HOR||Heb je 5 of minder kaarten liggen, pak dan 5 Paarden op je trekstapel.
Gezwoeg|Toil|L|2||Event||B1|Een extra koop. Je mag een actiekaart uit je hand spelen.
Transport||L|3||Event|E||Kies: verban een actiekaart uit de voorraad, of leg een verbannen actiekaart op je trekstapel.
Spoor van de Vlinder|Way of the Butterfly|L|0||Way|||Leg de kaart terug op zijn stapel en pak een kaart die precies 1 meer kost.
Spoor van de Kameel|Way of the Camel|L|0||Way|E||Verban een Goud uit de voorraad.
Spoor van de Kameleon|Way of the Chameleon|L|0||Way|||Doe wat op de kaart staat, maar +kaarten worden +geld en andersom.
Spoor van de Kikker|Way of the Frog|L|0||Way||A1|+1 actie. Leg je de kaart aan het eind van je beurt af, dan komt hij op je trekstapel.
Spoor van de Geit|Way of the Goat|L|0||Way|t||Vernietig een handkaart.
Spoor van het Paard|Way of the Horse|L|0||Way||K2 A1|Trek 2 kaarten en +1 actie. Leg de kaart terug op zijn stapel.
Spoor van de Mol|Way of the Mole|L|0||Way||A1 K3|+1 actie. Leg je hand af en trek 3 kaarten.
Spoor van de Aap|Way of the Monkey|L|0||Way||B1 G1|+1 geld en een extra koop.
Spoor van de Muis|Way of the Mouse|L|0||Way|||Speel de kaart die bij het begin opzij is gelegd. Die blijft daar liggen.
Spoor van de Ezel|Way of the Mule|L|0||Way||A1 G1|+1 actie en +1 geld.
Spoor van de Otter|Way of the Otter|L|0||Way||K2|Trek 2 kaarten.
Spoor van de Uil|Way of the Owl|L|0||Way||K*|Trek tot je 6 kaarten hebt.
Spoor van de Os|Way of the Ox|L|0||Way||A2|+2 acties.
Spoor van het Varken|Way of the Pig|L|0||Way||K1 A1|+1 kaart en +1 actie.
Spoor van de Rat|Way of the Rat|L|0||Way|||Leg een geldkaart af en pak nog zo'n kaart als de kaart die je speelt.
Spoor van de Zeehond|Way of the Seal|L|0||Way||G1|+1 geld. Wat je deze beurt pakt, mag op je trekstapel.
Spoor van het Schaap|Way of the Sheep|L|0||Way||G2|+2 geld.
Spoor van de Eekhoorn|Way of the Squirrel|L|0||Way||? K2|Trek aan het eind van je beurt 2 kaarten extra.
Spoor van de Schildpad|Way of the Turtle|L|0||Way|||Leg de kaart opzij en speel hem aan het begin van je volgende beurt.
Spoor van de Worm|Way of the Worm|L|0||Way|E||Verban een Landgoed uit de voorraad.`,
bondgenoten: `Voorspellers|Augurs|K|3||Action,Augur|S:Herb Gatherer;Acolyte;Sorceress;Sibyl,VL,t||Gemengde stapel van 16: Kruidenverzamelaar, Misdienaar, Toverheks en Sibille, 4 van elk in die volgorde.
Barbaar|Barbarian|K|5||Action|VL|G2|+2 geld. Ieder ander vernietigt zijn bovenste kaart. Kostte die 3 of meer, dan pakt hij een goedkopere van dezelfde soort. Anders krijgt hij een Vloek.
Kerstbal|Bauble|K|2||Treasure,Liaison|F|? B1 G1 F1|Geldkaart. Kies er twee: een extra koop, +1 geld, 1 dienst, of wat je deze beurt pakt mag op je trekstapel.
Zaakwaarnemer|Broker|K|4||Action,Liaison|F,t|? K* A* G* F*|Vernietig een handkaart. Kies wat je per geld dat die kostte krijgt: een kaart, een actie, 1 geld of 1 dienst.
Hoofdstad|Capital City|K|5||Action||K1 A2 ? K2 G2|+1 kaart en +2 acties. Je mag 2 kaarten afleggen voor +2 geld. Je mag 2 geld betalen om 2 kaarten te trekken.
Houtwerker|Carpenter|K|4||Action|t|? A1|Is er geen enkele stapel leeg, dan +1 actie en pak je een kaart van hoogstens 4. Anders vernietig je een handkaart en pak je er een die hoogstens 2 meer kost.
Conflicten|Clashes|K|3||Action,Clash|S:Battle Plan;Archer;Warlord;Territory||Gemengde stapel van 16: Strijdplan, Boogschutter, Krijgsheer en Gebied, 4 van elk in die volgorde.
Contract||K|5||Treasure,Duration,Liaison|F|W2 F1|Geldkaart: 2 geld en 1 dienst. Je mag een actiekaart uit je hand opzij leggen en die volgende beurt spelen.
Renbode|Courier|K|4||Action||G1|+1 geld. Leg je bovenste kaart af. Speel daarna een actie of geldkaart uit je aflegstapel.
Afgezant|Emissary|K|5||Action,Liaison|F|K3 ? A1 F2|Trek 3 kaarten. Moest je daarvoor schudden, dan ook +1 actie en 2 diensten.
Forten|Forts|K|3||Action,Fort|S:Tent;Garrison;Hill Fort;Stronghold||Gemengde stapel van 16: Tent, Garnizoen, Heuvelfort en Ridderkasteel, 4 van elk in die volgorde.
Kunstmuseum|Galleria|K|5||Action||G3 ? B1|+3 geld. Elke kaart van 3 of 4 die je deze beurt pakt, geeft een extra koop.
Gildenmeester|Guildmaster|K|5||Action,Liaison|F|G3 ? F1|+3 geld. Elke kaart die je deze beurt pakt, geeft 1 dienst.
Struikrover|Highwayman|K|5||Action,Duration,Attack||> K3|Volgende beurt: leg hem af en trek 3 kaarten. Tot dan doet de eerste geldkaart van ieder ander in zijn beurt niets.
Jager|Hunter|K|5||Action||A1 ? K3|+1 actie. Draai je bovenste 3 kaarten om. Neem daaruit een actie, een geldkaart en een puntenkaart. De rest leg je af.
Importeur|Importer|K|3||Action,Duration,Liaison|F||Volgende beurt pak je een kaart van hoogstens 5. In dit spel begint iedereen met 4 diensten extra.
Waard|Innkeeper|K|4||Action||A1 ? K1 K3 K5|+1 actie. Kies: trek 1 kaart, trek er 3 en leg er 3 af, of trek er 5 en leg er 6 af.
Markies|Marquis|K|6||Action||B1 K*|Een extra koop. Trek 1 kaart voor elke kaart in je hand en leg dan af tot je er 10 hebt.
Handelaarskamp|Merchant Camp|K|3||Action||A2 G1|+2 acties en +1 geld. Leg je hem aan het eind van je beurt af, dan mag hij op je trekstapel.
Bijwerken|Modify|K|5||Action|t|? K1 A1|Vernietig een handkaart. Kies: +1 kaart en +1 actie, of pak een kaart die hoogstens 2 meer kost.
Zwerftochten|Odysseys|K|3||Action,Odyssey|S:Old Map;Voyage;Sunken Treasure;Distant Shore||Gemengde stapel van 16: Oude Landkaart, Reis, Verzonken Schat en Verre Kust, 4 van elk in die volgorde.
Koninklijk Galeischip|Royal Galley|K|4||Action,Duration||K1|+1 kaart. Je mag een actiekaart uit je hand spelen die niet duurzaam is. Die speel je volgende beurt nog een keer.
Schildwacht|Sentinel|K|3||Action|t||Bekijk je bovenste 5 kaarten en vernietig er tot 2. Leg de rest terug in jouw volgorde.
Tirailleur|Skirmisher|K|5||Action,Attack||K1 A1 G1|+1 kaart, +1 actie en +1 geld. Pak je deze beurt een aanval, dan leggen alle anderen af tot 3 kaarten.
Specialist||K|5||Action|||Speel een actie of geldkaart uit je hand. Kies dan: speel hem nog een keer, of pak er nog zo een.
Ruilen|Swap|K|5||Action||K1 A1|+1 kaart en +1 actie. Je mag een actiekaart uit je hand terugleggen op zijn stapel en een andere van hoogstens 5 in je hand nemen.
Hielenlikker|Sycophant|K|2||Action,Liaison|F|A1 ? G3|+1 actie. Leg 3 kaarten af. Lukt dat met minstens 1 kaart, dan +3 geld. Pak of vernietig je hem, dan krijg je 2 diensten.
Nederzetting|Town|K|4||Action||? K1 A2 B1 G2|Kies: +1 kaart en +2 acties, of +2 geld en een extra koop.
Stedelingen|Townsfolk|K|2||Action,Townsfolk|S:Town Crier;Blacksmith;Miller;Elder||Gemengde stapel van 16: Omroeper, Kachelsmid, Molenaar en Ouderling, 4 van elk in die volgorde.
Ondergeschikte|Underling|K|3||Action,Liaison|F|K1 A1 F1|+1 kaart, +1 actie en 1 dienst.
Tovenaars|Wizards|K|3||Action,Wizard|S:Student;Conjurer;Sorcerer;Lich,F,VL,t||Gemengde stapel van 16: Student, Illusionist, Heksenmeester en Zielenzuiger, 4 van elk in die volgorde.
Misdienaar|Acolyte|X|4||Action,Augur|t||Je mag een actie of puntenkaart uit je hand vernietigen voor een Goud. Je mag deze kaart vernietigen om de bovenste Voorspeller te pakken.
Boogschutter|Archer|X|4||Action,Attack,Clash||G2|+2 geld. Ieder ander met 5 of meer kaarten toont ze op 1 na. Jij kiest er een die wordt afgelegd.
Strijdplan|Battle Plan|X|3||Action,Clash||K1 A1 ? K1|+1 kaart en +1 actie. Toon een aanval uit je hand voor nog een kaart. Je mag een stapel uit de voorraad draaien.
Kachelsmid|Blacksmith|X|3||Action,Townsfolk||? K2 K1 A1|Kies: trek tot je 6 kaarten hebt, trek 2 kaarten, of +1 kaart en +1 actie.
Illusionist|Conjurer|X|4||Action,Duration,Wizard|||Pak een kaart van hoogstens 4. Volgende beurt komt de Illusionist terug in je hand.
Verre Kust|Distant Shore|X|6||Action,Victory,Odyssey||K2 A1 P2|Trek 2 kaarten en +1 actie. Pak een Landgoed. Is ook 2 punten waard.
Ouderling|Elder|X|5||Action,Townsfolk||G2|+2 geld. Je mag een actiekaart uit je hand spelen. Heeft die een keuze, dan mag je er een extra kiezen.
Garnizoen|Garrison|X|4||Action,Duration,Fort||G2 > K*|+2 geld. Leg hierop een fiche voor elke kaart die je deze beurt pakt. Volgende beurt trek je 1 kaart per fiche.
Kruidenverzamelaar|Herb Gatherer|X|3||Action,Augur||B1|Een extra koop. Leg je trekstapel af. Je mag een geldkaart uit je aflegstapel spelen. Je mag de Voorspellers draaien.
Heuvelfort|Hill Fort|X|5||Action,Fort||? K1 A1|Pak een kaart van hoogstens 4. Kies: neem hem in je hand, of +1 kaart en +1 actie.
Zielenzuiger|Lich|X|6||Action,Wizard||K6 A2|Trek 6 kaarten en +2 acties, maar je slaat een beurt over. Vernietig je hem, leg hem dan af en pak een goedkopere vernietigde kaart.
Molenaar|Miller|X|4||Action,Townsfolk||A1 K1|+1 actie. Bekijk je bovenste 4 kaarten, neem er 1 in je hand en leg de rest af.
Oude Landkaart|Old Map|X|3||Action,Odyssey||K2 A1|+1 kaart en +1 actie. Leg een kaart af en trek er weer een. Je mag de Zwerftochten draaien.
Sibille|Sibyl|X|6||Action,Augur||K4 A1|Trek 4 kaarten en +1 actie. Leg een handkaart bovenop je trekstapel en een onderop.
Heksenmeester|Sorcerer|X|5||Action,Attack,Wizard|VL|K1 A1|+1 kaart en +1 actie. Ieder ander noemt een kaart en draait zijn bovenste kaart om. Fout geraden? Dan krijgt hij een Vloek.
Toverheks|Sorceress|X|5||Action,Attack,Augur|VL|A1 K1|+1 actie. Noem een kaart en neem je bovenste kaart open in je hand. Klopt het, dan krijgen alle anderen een Vloek.
Ridderkasteel|Stronghold|X|6||Action,Victory,Duration,Fort||P2 ? G3 K3|Kies: +3 geld, of volgende beurt 3 kaarten trekken. Is ook 2 punten waard.
Student||X|3||Action,Wizard|F,t|A1 ? F1|+1 actie. Je mag de Tovenaars draaien. Vernietig een handkaart. Was het geld, dan 1 dienst en komt de Student op je trekstapel.
Verzonken Schat|Sunken Treasure|X|5||Treasure,Odyssey|||Geldkaart. Pak een actiekaart waarvan je er nog geen hebt liggen.
Tent||X|3||Action,Fort||G2|+2 geld. Je mag de Forten draaien. Leg je hem aan het eind van je beurt af, dan mag hij op je trekstapel.
Gebied|Territory|X|6||Victory,Clash||P*|Punten: 1 per verschillende puntenkaart die je hebt. Pak je hem, dan pak je 1 Goud per lege stapel.
Omroeper|Town Crier|X|2||Action,Townsfolk||? G2 K1 A1|Kies: +2 geld, een Zilver pakken, of +1 kaart en +1 actie. Je mag de Stedelingen draaien.
Reis|Voyage|X|4||Action,Duration,Odyssey||A1|+1 actie. Was je vorige beurt niet ook al van jou, dan krijg je een extra beurt waarin je maar 3 kaarten uit je hand mag spelen.
Krijgsheer|Warlord|X|5||Action,Duration,Attack,Clash||A1 > K2|+1 actie. Volgende beurt: trek 2 kaarten. Tot dan mag niemand anders een actie spelen waarvan hij er al 2 heeft liggen.
Bouwmeestersgilde|Architects' Guild|L|0||Ally|||Pak je een kaart, dan mag je 2 diensten uitgeven voor een goedkopere kaart die geen punten is.
Groep Nomaden|Band of Nomads|L|0||Ally||? K1 A1 B1|Pak je een kaart van 3 of meer, dan mag je 1 dienst uitgeven voor een kaart, een actie of een extra koop.
Holbewoners|Cave Dwellers|L|0||Ally|||Aan het begin van je beurt: geef 1 dienst uit om een kaart af te leggen en een nieuwe te trekken. Zo vaak je wilt.
Heksencirkel|Circle of Witches|L|0||Ally|VL||Speel je een Liaison, dan mag je 3 diensten uitgeven om alle anderen een Vloek te geven.
Stadstaat|City-state|L|0||Ally|||Pak je in je beurt een actiekaart, dan mag je 2 diensten uitgeven om die meteen te spelen.
Kusthaven|Coastal Haven|L|0||Ally|||Bij het opruimen mag je per dienst 1 handkaart bewaren voor je volgende beurt. Je trekt er nog steeds 5 bij.
Ambachtsgilde|Crafters' Guild|L|0||Ally|||Aan het begin van je beurt mag je 2 diensten uitgeven om een kaart van hoogstens 4 op je trekstapel te pakken.
Woestijngidsen|Desert Guides|L|0||Ally|||Aan het begin van je beurt: geef 1 dienst uit om je hand af te leggen en 5 kaarten te trekken. Zo vaak je wilt.
Uitvindersgezin|Family of Inventors|L|0||Ally|||Aan het begin van je koopfase mag je 1 dienst op een stapel leggen die geen punten is. Die kaarten kosten voor iedereen 1 minder per dienst.
Schrijversgenootschap|Fellowship of Scribes|L|0||Ally||? K1|Speel je een actie en heb je daarna 4 of minder kaarten, dan mag je 1 dienst uitgeven om een kaart te trekken.
Bosbewoners|Forest Dwellers|L|0||Ally|||Aan het begin van je beurt mag je 1 dienst uitgeven: bekijk je bovenste 3 kaarten, leg af wat je niet wilt en de rest terug.
Bende Zakkenrollers|Gang of Pickpockets|L|0||Ally|||Aan het begin van je beurt leg je af tot 4 kaarten, tenzij je 1 dienst uitgeeft.
Eilandbewoners|Island Folk|L|0||Ally|||Aan het eind van je beurt mag je 5 diensten uitgeven voor een extra beurt, als je vorige beurt niet ook al van jou was.
Bankiersverbond|League of Bankers|L|0||Ally||? G*|Aan het begin van je koopfase krijg je 1 geld per 4 diensten die je hebt. Je geeft ze niet uit.
Winkeliersverbond|League of Shopkeepers|L|0||Ally||? G1 A1 B1|Speel je een Liaison en heb je 5 of meer diensten, dan +1 geld. Bij 10 of meer ook +1 actie en een extra koop.
Marktsteden|Market Towns|L|0||Ally|||Aan het begin van je koopfase: geef 1 dienst uit om een actiekaart uit je hand te spelen. Zo vaak je wilt.
Bergbewoners|Mountain Folk|L|0||Ally||? K3|Aan het begin van je beurt mag je 5 diensten uitgeven om 3 kaarten te trekken.
Astrologenorde|Order of Astrologers|L|0||Ally|||Schud je, dan mag je per dienst 1 kaart uitkiezen die bovenop komt.
Metselaarsorde|Order of Masons|L|0||Ally|||Schud je, dan mag je per dienst tot 2 kaarten uitkiezen die in je aflegstapel gaan.
Vreedzame Sekte|Peaceful Cult|L|0||Ally|t||Aan het begin van je koopfase mag je per dienst 1 handkaart vernietigen.
Hooglandherders|Plateau Shepherds|L|0||Ally|||Aan het eind: maak paren van 1 dienst en 1 kaart die 2 kost. Elk paar is 2 punten.
Jagershut|Trappers' Lodge|L|0||Ally|||Pak je een kaart, dan mag je 1 dienst uitgeven om hem op je trekstapel te leggen.
Timmermansgilde|Woodworkers' Guild|L|0||Ally|t||Aan het begin van je koopfase mag je 1 dienst uitgeven om een actiekaart uit je hand te vernietigen en een andere actiekaart te pakken.`,
plunderen: `Overvloed|Abundance|K|4||Treasure,Duration||? B1 G3|Geldkaart die blijft liggen. De volgende keer dat je een actiekaart pakt, krijg je +3 geld en een extra koop.
Begraven Schat|Buried Treasure|K|5||Treasure,Duration||> B1 G3|Geldkaart. Volgende beurt +3 geld en een extra koop. Pak je hem, dan speel je hem meteen.
Scheepjesjongen|Cabin Boy|K|4||Action,Duration||K1 A1 > G2|+1 kaart en +1 actie. Volgende beurt kies je: +2 geld, of vernietig hem om een duurzame kaart te pakken.
Kooi|Cage|K|2||Treasure,Duration|t||Geldkaart. Leg tot 4 handkaarten opzij. Pak je later een puntenkaart, dan vernietig je de Kooi en krijg je die kaarten aan het eind van de beurt in je hand.
Bemanning|Crew|K|5||Action,Duration||K3|Trek 3 kaarten. Aan het begin van je volgende beurt gaat hij terug op je trekstapel.
Smeltkroes|Crucible|K|4||Treasure|t|G*|Geldkaart. Vernietig een handkaart en krijg zo veel geld als die kostte.
Moordenares|Cutthroat|K|5||Action,Duration,Attack|LOOT||Alle anderen leggen af tot 3 kaarten. De volgende keer dat iemand een geldkaart van 5 of meer pakt, pak jij een Buit.
Vergroten|Enlarge|K|5||Action,Duration|t||Nu en volgende beurt: vernietig een handkaart en pak een kaart die hoogstens 2 meer kost.
Beeldje|Figurine|K|5||Treasure||K2 ? B1 G1|Geldkaart: trek 2 kaarten. Je mag een actiekaart afleggen voor +1 geld en een extra koop.
Eerste Stuurman|First Mate|K|5||Action||K*|Speel zo veel gelijke actiekaarten uit je hand als je wilt. Trek daarna tot je 6 kaarten hebt.
Vlaggenschip|Flagship|K|4||Action,Duration,Command||G2|+2 geld. De volgende actiekaart die je speelt, speel je twee keer. Dat mag ook pas in een latere beurt zijn.
Fortuinzoeker|Fortune Hunter|K|4||Action||G2|+2 geld. Bekijk je bovenste 3 kaarten. Je mag er een geldkaart uit spelen. De rest leg je terug.
Fregat|Frigate|K|5||Action,Duration,Attack||G3|+3 geld. Tot je volgende beurt legt ieder ander na elke actiekaart die hij speelt af tot 4 kaarten.
Gondel|Gondola|K|4||Treasure,Duration||? G2|Geldkaart. Kies: nu of volgende beurt +2 geld. Pak je hem, dan mag je een actiekaart uit je hand spelen.
Spelonk|Grotto|K|2||Action,Duration||A1 > K*|+1 actie. Leg tot 4 handkaarten opzij. Volgende beurt leg je die af en trek je er evenveel.
Havendorp|Harbor Village|K|4||Action||K1 A2 ? G1|+1 kaart en +2 acties. Geeft de volgende actie die je speelt geld, dan krijg je er 1 geld bij.
Gedecoreerd Ei|Jewelled Egg|K|2||Treasure|LOOT|W1 B1|Geldkaart: 1 geld en een extra koop. Vernietig je hem, dan pak je een Buit.
Koninklijke Schatkamer|King's Cache|K|7||Treasure|||Geldkaart. Je mag een andere geldkaart uit je hand drie keer spelen.
Landingstroepen|Landing Party|K|4||Action,Duration||K2 A2|Trek 2 kaarten en +2 acties. Begin je later een beurt met een geldkaart als eerste kaart, dan gaat hij terug op je trekstapel.
Langschip|Longship|K|5||Action,Duration||A2 > K2|+2 acties. Volgende beurt: trek 2 kaarten.
Kaartenmaker|Mapmaker|K|4||Action,Reaction||K2|Bekijk je bovenste 4 kaarten, neem er 2 en leg de rest af. Pakt iemand een puntenkaart, dan mag je hem uit je hand spelen.
Gestrand|Maroon|K|4||Action|t|? K*|Vernietig een handkaart en trek 2 kaarten voor elke soort die erop stond.
Mijnweg|Mining Road|K|5||Action||A1 B1 G2|+1 actie, +2 geld en een extra koop. Een geldkaart die je deze beurt pakt, mag je 1 keer meteen spelen.
Pendant||K|5||Treasure||G*|Geldkaart: 1 geld voor elke verschillende geldkaart die je hebt liggen.
Houweel|Pickaxe|K|5||Treasure|LOOT,t|W1|Geldkaart: 1 geld. Vernietig een handkaart. Kostte die 3 of meer, neem dan een Buit in je hand.
Pelgrim|Pilgrim|K|5||Action||K4|Trek 4 kaarten. Leg daarna een handkaart op je trekstapel.
Kwartiermeester|Quartermaster|K|5||Action,Duration|||Blijft liggen. Aan het begin van elke beurt kies je: leg een kaart van hoogstens 4 uit de voorraad hierop, of neem er een van in je hand.
Touw|Rope|K|4||Treasure,Duration|t|W1 B1 > K1|Geldkaart: 1 geld en een extra koop. Volgende beurt: trek een kaart en je mag een handkaart vernietigen.
Zak met Buit|Sack of Loot|K|6||Treasure|LOOT|W1 B1|Geldkaart: 1 geld en een extra koop. Pak een Buit.
Zoektocht|Search|K|2||Action,Duration|LOOT|G2|+2 geld. Raakt er een stapel in de voorraad leeg, dan vernietig je de Zoektocht en pak je een Buit.
Verlaten Tempel|Secluded Shrine|K|3||Action,Duration|t|G1|+1 geld. De volgende keer dat je een geldkaart pakt, mag je tot 2 handkaarten vernietigen.
Sjamaan|Shaman|K|2||Action|t|A1 G1|+1 actie en +1 geld. Je mag een handkaart vernietigen. In dit spel pakt iedereen aan het begin van zijn beurt een vernietigde kaart van hoogstens 6.
Zilvermijn|Silver Mine|K|5||Treasure|||Geldkaart. Neem een geldkaart in je hand die minder kost dan deze.
Sirene|Siren|K|3||Action,Duration,Attack|VL|> K*|Alle anderen krijgen een Vloek. Volgende beurt trek je tot 8 kaarten. Pak je hem, dan moet je een actie uit je hand vernietigen, anders vernietig je de Sirene.
Bergruimte|Stowaway|K|3||Action,Duration,Reaction||> K2|Volgende beurt: trek 2 kaarten. Pakt iemand een duurzame kaart, dan mag je hem uit je hand spelen.
Moerasthutten|Swamp Shacks|K|4||Action||A2 K*|+2 acties. Trek 1 kaart per 3 kaarten die je hebt liggen.
Opziener|Taskmaster|K|3||Action,Duration||A1 G1 ? A1 G1|+1 actie en +1 geld. Pak je deze beurt een kaart van precies 5, dan krijg je dit volgende beurt nog een keer.
Gereedschappen|Tools|K|4||Treasure|||Geldkaart. Pak een kaart die iemand heeft liggen, uit de voorraad.
Bedrieger|Trickster|K|5||Action,Attack|VL||Alle anderen krijgen een Vloek. Leg je deze beurt een geldkaart af, dan mag je er 1 terugnemen in je volgende hand.
Welvarend Dorp|Wealthy Village|K|5||Action|LOOT|K1 A2|+1 kaart en +2 acties. Pak je hem terwijl er 3 verschillende geldkaarten van jou liggen, dan pak je een Buit.
Buit (Plunderen)|Loot|X|7||Treasure,Loot||? W3|Een gemengde stapel van 15 verschillende geldkaarten. Je pakt de bovenste, zonder te kiezen. De meeste geven 3 geld en nog iets.|Je kunt ze niet kopen. Ze komen alleen van kaarten die zeggen dat je er een pakt.
Avoid||L|2||Event||B1|Een extra koop. Schud je deze beurt, dan mag je tot 3 van die kaarten in je aflegstapel leggen.
Bury||L|1||Event||B1|Een extra koop. Leg een kaart uit je aflegstapel onderop je trekstapel.
Deliver||L|2||Event||B1|Een extra koop. Wat je deze beurt pakt, krijg je aan het eind van de beurt in je hand.
Foray||L|3||Event|LOOT||Leg 3 kaarten open af. Zijn ze alle drie verschillend, pak dan een Buit.
Invasion||L|10||Event|LOOT||Speel een aanval uit je hand. Pak een Hertogdom, een actiekaart op je trekstapel, en een Buit die je meteen speelt.
Journey||L|4||Event|||Hooguit 1 keer per beurt. Je gespeelde kaarten blijven liggen en je krijgt een extra beurt. Kan niet als je vorige beurt ook al van jou was.
Launch||L|3||Event||K1 A1 B1|Hooguit 1 keer per beurt. Ga terug naar je actiefase met +1 kaart, +1 actie en een extra koop.
Looting||L|6||Event|LOOT||Pak een Buit.
Maelstrom||L|4||Event|t||Vernietig 3 handkaarten. Ieder ander met 5 of meer kaarten vernietigt er 1.
Mirror||L|3||Event||B1|Een extra koop. Van de volgende actiekaart die je deze beurt pakt, pak je er nog een.
Peril||L|2||Event|LOOT,t||Vernietig een actiekaart uit je hand om een Buit te pakken.
Prepare||L|3||Event|||Leg je hand open opzij. Volgende beurt speel je die acties en geldkaarten in jouw volgorde en leg je de rest af.
Prosper||L|10||Event|LOOT||Pak een Buit en zo veel verschillende geldkaarten als je wilt.
Rush||L|2||Event||B1|Een extra koop. De volgende actiekaart die je deze beurt pakt, speel je meteen.
Scrounge||L|3||Event|t||Kies: vernietig een handkaart, of haal een Landgoed uit de vernietigde kaarten en pak dan een kaart van hoogstens 5.
Cheap||L|0||Trait|||Kaarten van deze stapel kosten 1 minder.
Cursed||L|0||Trait|LOOT,VL||Pak je een kaart van deze stapel, dan pak je ook een Buit en een Vloek.
Fated||L|0||Trait|||Schud je, dan mag je kaarten van deze stapel bovenop of onderop leggen.
Fawning||L|0||Trait|||Pak je een Provincie, dan krijg je een kaart van deze stapel erbij.
Friendly||L|0||Trait|||Bij het opruimen mag je een kaart van deze stapel afleggen om er nog een te pakken.
Hasty||L|0||Trait|||Pak je een kaart van deze stapel, leg hem dan opzij en speel hem aan het begin van je volgende beurt.
Inherited||L|0||Trait|||Iedereen begint met een kaart van deze stapel in plaats van een van zijn startkaarten.
Inspiring||L|0||Trait|||Speel je een kaart van deze stapel, dan mag je daarna een actiekaart spelen waarvan je er nog geen hebt liggen.
Nearby||L|0||Trait||? B1|Pak je een kaart van deze stapel, dan krijg je een extra koop.
Patient||L|0||Trait|||Bij het opruimen mag je kaarten van deze stapel uit je hand opzij leggen. Die speel je aan het begin van je volgende beurt.
Pious||L|0||Trait|t||Pak je een kaart van deze stapel, dan mag je een handkaart vernietigen.
Reckless||L|0||Trait|||Kaarten van deze stapel doe je twee keer. Bij het afleggen gaan ze terug op hun stapel.
Rich||L|0||Trait|||Pak je een kaart van deze stapel, dan pak je ook een Zilver.
Shy||L|0||Trait||? K2|Aan het begin van je beurt mag je 1 kaart van deze stapel afleggen om 2 kaarten te trekken.
Tireless||L|0||Trait|||Leg je een kaart van deze stapel af na het spelen, dan komt hij aan het eind van je beurt op je trekstapel.`,
risingsun: `Alley||K|4||Action,Shadow||K1 A1|+1 kaart en +1 actie. Leg daarna een kaart af.
Aristocrat||K|3||Action||? A3 K3 G3 B3|Tel hoeveel Aristocrats je hebt liggen. Bij 1 of 5: +3 acties. Bij 2 of 6: 3 kaarten. Bij 3 of 7: +3 geld. Bij 4 of 8: 3 keer extra kopen.
Artist||K|0+8||Action|D|A1 K*|+1 actie. Trek 1 kaart voor elke kaart waarvan je er precies 1 hebt liggen.
Change||K|4||Action|D,t|? G3|Heb je schuld, dan +3 geld. Zo niet, vernietig dan een handkaart en pak een duurdere kaart. Het verschil in prijs krijg je als schuld.
Craftsman||K|3||Action|D|X2|Je krijgt 2 schuld. Pak een kaart van hoogstens 5.
Daimyo||K|0+6||Action,Command|D|K1 A1|+1 kaart en +1 actie. De volgende actiekaart die je deze beurt speelt, speel je nog een keer.
Fishmonger||K|2||Action,Shadow||B1 G1|+1 geld en een extra koop.
Gold Mine||K|5||Action|D|K1 A1 B1 ? X4|+1 kaart, +1 actie en een extra koop. Je mag een Goud pakken en krijgt dan 4 schuld.
Imperial Envoy||K|5||Action|D|K5 B1 X2|Trek 5 kaarten en een extra koop. Je krijgt 2 schuld.
Kitsune||K|5||Action,Attack,Omen|VL|S1 ? A2 G2|Haal 1 zon weg. Kies er twee: +2 acties, +2 geld, alle anderen een Vloek, of pak een Zilver.
Litter||K|5||Action|D|K2 A2 X1|Trek 2 kaarten en +2 acties. Je krijgt 1 schuld.
Mountain Shrine||K|0+5||Action,Omen|D,t|S1 G2 ? K2|Haal 1 zon weg. +2 geld. Je mag een handkaart vernietigen. Ligt er een actie bij de vernietigde kaarten, trek dan 2 kaarten.
Ninja||K|4||Action,Attack,Shadow||K1|+1 kaart. Alle anderen leggen af tot 3 kaarten.
Poet||K|4||Action,Omen||S1 K1 A1 ? K1|Haal 1 zon weg. +1 kaart en +1 actie. Draai je bovenste kaart om. Kost die 3 of minder, neem hem dan in je hand.
Rice||K|7||Treasure||B1 G*|Geldkaart: een extra koop, en 1 geld voor elke verschillende soort op je gespeelde kaarten.
Rice Broker||K|5||Action|t|A1 ? K2 K5|+1 actie. Vernietig een handkaart. Was het geld, trek dan 2 kaarten. Was het een actie, trek er dan 5.
River Shrine||K|4||Action,Omen|t|S1|Haal 1 zon weg. Vernietig tot 2 handkaarten. Pak je in je koopfase niets, dan pak je bij het opruimen een kaart van hoogstens 4.
Riverboat||K|3||Action,Duration|||Volgende beurt speel je de actiekaart die bij het begin opzij is gelegd. Die blijft daar liggen.
Ronin||K|5||Action,Shadow||K*|Trek tot je 7 kaarten hebt.
Root Cellar||K|3||Action|D|K3 A1 X3|Trek 3 kaarten en +1 actie. Je krijgt 3 schuld.
Rustic Village||K|4||Action,Omen||S1 K1 A2 ? K1|Haal 1 zon weg. +1 kaart en +2 acties. Je mag 2 kaarten afleggen om er 1 te trekken.
Samurai||K|6||Action,Duration,Attack||> G1|Alle anderen leggen 1 keer af tot 3 kaarten. Vanaf je volgende beurt krijg je de rest van het spel elke beurt +1 geld.
Snake Witch||K|2||Action,Attack|VL|K1 A1|+1 kaart en +1 actie. Heb je geen dubbele kaarten, dan mag je je hand tonen en hem terugleggen op zijn stapel. Alle anderen krijgen dan een Vloek.
Tanuki||K|5||Action,Shadow|t||Vernietig een handkaart en pak een kaart die hoogstens 2 meer kost.
Tea House||K|5||Action,Omen||S1 K1 A1 G2|Haal 1 zon weg. +1 kaart, +1 actie en +2 geld.
Amass||L|2||Event|||Heb je geen acties liggen, pak dan een actiekaart van hoogstens 5.
Asceticism||L|2||Event|t||Betaal zo veel geld als je wilt en vernietig evenveel handkaarten.
Continue||L|0+8||Event|D|A1 B1|Hooguit 1 keer per beurt. Pak een actie van hoogstens 4 die geen aanval is. Ga terug naar je actiefase en speel hem, met +1 actie en een extra koop.
Credit||L|2||Event|D||Pak een actie of geldkaart van hoogstens 8. Je krijgt evenveel schuld als die kost.
Foresight||L|2||Event|||Draai kaarten om tot je een actie vindt. Die krijg je aan het eind van je beurt in je hand. De rest leg je af.
Gather||L|7||Event|||Pak een kaart van precies 3, een van precies 4 en een van precies 5.
Kintsugi||L|3||Event|t||Vernietig een handkaart. Heb je dit spel al eens een Goud gepakt, pak dan een kaart die hoogstens 2 meer kost.
Practice||L|3||Event|||Speel een actiekaart uit je hand twee keer.
Receive Tribute||L|5||Event|||Pakte je deze beurt al 3 kaarten, pak dan tot 3 verschillende acties waarvan je er geen hebt liggen.
Sea Trade||L|4||Event|t|? K*|Trek 1 kaart per actiekaart die je hebt liggen. Vernietig daarna tot zo veel handkaarten.
Approaching Army||L|0||Prophecy||? G1|Speel je een aanval, dan krijg je +1 geld. Bij het begin komt er een extra stapel met een aanval in de voorraad.
Biding Time||L|0||Prophecy|||Bij het opruimen leg je je hand opzij. Die kaarten krijg je aan het begin van je volgende beurt terug.
Bureaucracy||L|0||Prophecy|||Pak je een kaart die meer dan 0 kost, dan krijg je er een Koper bij.
Divine Wind||L|0||Prophecy|||Zodra deze profetie begint, verdwijnen alle tien stapels en komen er 10 nieuwe.
Enlightenment||L|0||Prophecy|||Geldkaarten zijn ook acties. Speel je er een in je actiefase, dan geeft die +1 kaart en +1 actie in plaats van geld.
Flourishing Trade||L|0||Prophecy|||Alle kaarten kosten 1 minder. Acties die je over hebt, mag je gebruiken als extra koop.
Good Harvest||L|0||Prophecy||? B1 G1|De eerste keer per beurt dat je een bepaalde geldkaart speelt, krijg je +1 geld en een extra koop.
Great Leader||L|0||Prophecy||? A1|Na elke actiekaart die je speelt, krijg je +1 actie.
Growth||L|0||Prophecy|||Pak je een geldkaart, dan pak je ook een goedkopere kaart.
Harsh Winter||L|0||Prophecy|D||Pak je in je beurt een kaart en ligt er schuld op die stapel, dan krijg jij die. Ligt er niets, leg er dan 2 schuld op.
Kind Emperor||L|0||Prophecy|||Aan het begin van je beurt neem je een actiekaart uit de voorraad in je hand. Ook als jij de laatste zon weghaalt.
Panic||L|0||Prophecy||? B2|Speel je een geldkaart, dan krijg je 2 keer extra kopen. Bij het afleggen gaat die geldkaart terug op zijn stapel.
Progress||L|0||Prophecy|||Alle kaarten die je pakt, komen op je trekstapel.
Rapid Expansion||L|0||Prophecy|||Pak je een actie of geldkaart, leg hem dan opzij en speel hem aan het begin van je volgende beurt.
Sickness||L|0||Prophecy|VL||Aan het begin van je beurt kies je: een Vloek op je trekstapel pakken, of 3 kaarten afleggen.`,
promo: `Black Market||K|3||Action|BM|G2|+2 geld. Draai 3 kaarten om van de Black Market-stapel. Je mag er meteen een kopen. De rest gaat onderop.
Captain||K|6||Action,Duration,Command|||Nu en volgende beurt: speel een actiekaart van hoogstens 4 uit de voorraad die niet duurzaam is. De kaart zelf blijft liggen.
Church||K|3||Action,Duration|t|A1|+1 actie. Leg tot 3 handkaarten opzij. Volgende beurt krijg je ze terug en mag je een handkaart vernietigen.
Ontmantelen|Dismantle|K|4||Action|t||Vernietig een handkaart. Kostte die 1 of meer, pak dan een goedkopere kaart en een Goud.
Gezant|Envoy|K|4||Action||K4|Draai je bovenste 5 kaarten om. Je linkerbuur kiest er een die je aflegt, de rest neem je in je hand.
Governor||K|5||Action|t|A1 ? K3|+1 actie. Kies: jij trekt 3 kaarten en de anderen 1. Of jij pakt een Goud en de anderen een Zilver. Of iedereen mag een handkaart ruilen voor een die precies 1 meer kost, en jij 2 meer.
Marchland||K|5||Victory||P*|Punten: 1 per 3 puntenkaarten in je deck. Pak je hem, dan krijg je een extra koop en mag je kaarten afleggen voor 1 geld per stuk.
Prins|Prince|K|8||Action,Duration,Command|||Leg hem opzij met een actiekaart van hoogstens 4 uit je hand. Die actie speel je voortaan aan het begin van elke beurt gratis.
Sauna / Avanto||K|4||Action|S:Sauna;Avanto,t||Gemengde stapel: 5 Sauna's boven, 5 Avanto's onder. Alleen de bovenste is te koop.
Geldbuidel|Stash|K|5||Treasure||W2|Geldkaart: 2 geld. Schud je, dan mag je hem leggen waar je wilt in je trekstapel.
Walled Village||K|4||Action||K1 A2|+1 kaart en +2 acties. Heb je aan het eind van je beurt hooguit 1 andere actie liggen, dan mag hij op je trekstapel.
Sauna||X|4||Action|t|K1 A1|+1 kaart en +1 actie. Je mag een Avanto uit je hand spelen. Speel je een Zilver, dan mag je een handkaart vernietigen.
Avanto||X|5||Action||K3|Trek 3 kaarten. Je mag een Sauna uit je hand spelen.
Summon||L|5||Event|||Pak een actiekaart van hoogstens 4 en leg die opzij. Aan het begin van je volgende beurt speel je hem.`};
const SOORTNAAM = {"Action":"Actie","Attack":"Aanval","Treasure":"Geld","Victory":"Overwinning","Reaction":"Reactie","Prize":"Prijs","Reward":"Beloning","Duration":"Duurzaam","Reserve":"Reserve","Traveller":"Reiziger","Event":"Gebeurtenis","Castle":"Kasteel","Gathering":"Verzamel","Command":"Bevel","Landmark":"Bezienswaardigheid","Fate":"Lot","Night":"Nacht","Doom":"Doem","Spirit":"Ziel","Heirloom":"Erfstuk","Zombie":"Zombie","Boon":"Gunst","Hex":"Spreuk","State":"Status","Artifact":"Artefact","Project":"Project","Way":"Spoor","Augur":"Voorspellers","Liaison":"Liaison","Clash":"Conflict","Fort":"Fort","Odyssey":"Zwerftocht","Townsfolk":"Stedeling","Wizard":"Tovenaar","Ally":"Bondgenoot","Loot":"Buit","Trait":"Eigenschap","Shadow":"Schaduw","Omen":"Voorteken","Prophecy":"Profetie"};
if (typeof module !== 'undefined') module.exports = {UITBREIDING, SOORTNAAM};
