// Regels en bijzondere gevallen per kaart, in eigen woorden. Naam|punt|punt...
const DETAILS = Object.fromEntries(`Kelder|Je kiest zelf hoeveel kaarten je aflegt, ook nul.|Leg eerst alles af en trek daarna pas. Moet je dan schudden, dan gaan de afgelegde kaarten mee.
Kapel|Je mag ook minder dan 4 kaarten vernietigen, of geen.|De Kapel zelf ligt al op tafel en kun je dus niet met zichzelf vernietigen. Een tweede Kapel uit je hand wel.
Slotgracht|Tonen doe je voordat de aanval iets doet. Daarna gaat hij gewoon terug in je hand, en bij de volgende aanval mag het weer.|Hij beschermt alleen jou. De aanvaller krijgt nog wel zijn eigen voordeel, zoals de 2 kaarten van een Heks.|In je eigen beurt speel je hem als gewone actie om 2 kaarten te trekken.
Dorp|Tel hardop hoeveel acties je nog hebt als je er meer speelt.
Werkplaats|De kaart komt uit de voorraad en gaat naar je aflegstapel.|Je mag geen geld bijleggen voor een duurdere kaart.
Bureaucraat|Is je trekstapel leeg, dan wordt het Zilver de enige kaart daarin.|Een speler zonder overwinningskaart laat zijn hand zien.
Tuinen|Tel aan het eind al je kaarten: hand, trekstapel, aflegstapel en wat opzij ligt. Rond naar beneden af: 39 kaarten is 3 punten per Tuinen.
Militie|De anderen kiezen zelf wat ze afleggen.|Wie al 3 kaarten of minder heeft, legt niets af.
Geldschieter|Geen Koper vernietigd, dan ook geen extra geld.|Je vernietigt er maar 1 per keer.
Verbouwing|Je moet een kaart vernietigen als je er een hebt. Zonder vernietigde kaart pak je niets.|De nieuwe kaart mag ook goedkoper zijn, of dezelfde. Hij gaat naar je aflegstapel.
Smidse|Is je trekstapel leeg, schud dan je aflegstapel en trek verder.
Troonzaal|Voer de gekozen kaart eerst helemaal uit en dan nog een keer. Dat kost geen extra acties.|Kies je een andere Troonzaal, dan speel je daarna twee andere acties, elk twee keer.|Kies je een duurzame kaart, dan blijft de Troonzaal liggen tot die kaart wordt opgeruimd.
Raadszaal|De anderen moeten een kaart trekken, ook als ze dat niet willen.
Festival|Je trekt geen kaarten. Combineer hem dus met kaarten die je hand aanvullen.
Laboratorium|Kost in feite geen actie en geeft je hand 1 kaart extra.
Bibliotheek|Beslis per getrokken actiekaart meteen of je hem overslaat. Dat hoeft niet.|Overgeslagen kaarten leg je pas aan het eind af. Moet je schudden, dan gaan ze niet mee.|Heb je al 7 kaarten of meer, dan trek je niets.
Markt|Het geld en de extra koop gebruik je in je koopfase.
Mijn|Meestal maak je van Koper een Zilver, of van Zilver een Goud.|De nieuwe geldkaart kun je deze beurt al uitgeven.
Heks|Vloeken gaan naar de aflegstapel.|Zijn er te weinig Vloeken, deel ze dan uit in beurtvolgorde, te beginnen links van jou. Zijn ze op, dan trek je nog steeds 2 kaarten.
Avonturier|Moet je schudden, dan gaan de omgedraaide kaarten niet mee.|Vind je maar 1 geldkaart, dan krijg je alleen die.
Raadsheer|Beslis meteen, voordat je iets anders doet.|Je mag je trekstapel niet bekijken als je hem aflegt.
Feest|De kaart gaat naar je aflegstapel.|Met een Troonzaal pak je twee kaarten, ook al vernietig je het Feest maar een keer.
Spion|Je trekt eerst je eigen kaart. Daarna laat iedereen zijn bovenste kaart zien.|Jij beslist voor elke speler apart, ook voor jezelf.
Dief|Per speler vernietig je hoogstens 1 geldkaart. Ook Koper telt.|Welke van de zojuist vernietigde geldkaarten je pakt, bepaal je zelf. Geen mag ook. De rest van de omgedraaide kaarten wordt afgelegd.
Houthakker|Het geld en de extra koop gebruik je in je koopfase.
Ambachtsman|De gepakte kaart gaat meteen naar je hand. Je mag diezelfde kaart ook op je trekstapel leggen.
Bandiet|Eerst pak je het Goud, op je aflegstapel.|Koper telt niet mee. Heeft iemand twee geldkaarten die geen Koper zijn, dan kiest die zelf welke weggaat. De rest wordt afgelegd.
Voorbode|Trek eerst een kaart en bekijk dan pas je aflegstapel.
Koopman|Meer Koopmannen tellen op: elk geeft 1 geld extra bij je eerste Zilver.|Een tweede Zilver levert niets extra op.
Wilddief|Trek eerst en leg daarna af.|Alle stapels in de voorraad tellen, ook Vloeken en Koper.
Cipier|Je mag voor elke kaart apart kiezen: een vernietigen en een afleggen kan ook.
Vazal|De actiekaart spelen mag, maar hoeft niet. Het kost geen actie.
Baron|Een Landgoed afleggen hoeft nooit, ook niet als je er een hebt. Dan pak je er wel een bij.
Brug|De korting geldt overal: in je hand, in de voorraad en in ieders deck.|Een kaart kost nooit minder dan 0.
Samenzweerder|Tel alle actiekaarten die je deze beurt speelde, met deze erbij. Speel je een kaart twee keer met Troonzaal, dan telt die twee keer, en de Troonzaal zelf ook.
Binnenplaats|De kaart die je teruglegt hoeft geen net getrokken kaart te zijn.
Hertog|Alle Hertogdommen in je deck tellen mee, voor elke Hertog opnieuw. Met 4 Hertogdommen en 3 Hertogen krijg je dus 12 extra punten.
Harem|Speel hem in je koopfase, net als een Zilver.
IJzergieterij|Een kaart met twee soorten geeft beide extra's. Pak je bijvoorbeeld Adel, dan krijg je +1 actie en +1 kaart.
Maskerade|Iedereen kiest tegelijk en geeft de kaart gedekt door. Je bekijkt dus eerst niet wat je krijgt.|Dit is geen aanval. Een Slotgracht helpt niet.
Mijndorp|Beslis meteen of je hem vernietigt, voordat je iets anders speelt.
Dienaar|De keuze maak je na de +1 actie.|Bij de tweede keuze doen alleen spelers met 5 of meer kaarten mee. Zij trekken er ook 4.
Adel|Je kiest een van de twee, niet van elk een beetje.
Pion|Kies beide dingen voordat je begint. Dus niet eerst een kaart bekijken en dan kiezen.
Sloppenwijk|Kaarten die ook actie zijn, zoals Adel, tellen als actiekaart.|Speel eerst je andere acties, dan trek je de 2 kaarten.
Lakei|Kies je vernietigen, dan moeten het er 2 zijn als je er genoeg hebt.
Oplichter|Jij kiest de nieuwe kaart uit de voorraad, met precies dezelfde prijs. Dezelfde kaart teruggeven mag.|Verliest iemand een Koper, dan mag je die speler een Vloek geven, want die kost ook 0.|Is er niets met die prijs, dan krijgt die speler niets.
Folteraar|De Vloek gaat direct naar de hand.|Iemand mag een optie kiezen die niet kan. Met 1 kaart leg je er dan 1 af. Zijn de Vloeken op, dan gebeurt er niets.
Handelspost|Je moet er 2 vernietigen als je ze hebt. Met maar 1 kaart verlies je die, zonder Zilver.
Opwaardering|Trek eerst en vernietig daarna. Vernietigen moet.|Precies 1 duurder: is er niets met die prijs, dan pak je niets. Een Koper levert dus bijna nooit iets op.
Wensput|Noem een echte kaartnaam, dus "Koper" en niet "geld".|Fout geraden? De kaart gaat terug op je trekstapel.
Kopersmid|Meer Kopersmeden tellen op. Met twee is elke Koper 3 waard.
Grote Zaal|Kost in feite geen ruimte in je hand: je trekt meteen een nieuwe kaart.
Saboteur|De overige omgedraaide kaarten worden afgelegd.|De nieuwe kaart pakken mag, maar hoeft niet.
Verkenner|Alle puntenkaarten gaan naar je hand, je mag er geen laten liggen.|Vloeken zijn geen puntenkaarten.
Geheime Kamer|Bij een aanval doe je dit eerst. Daarna gaat de aanval gewoon door.|De teruggelegde kaarten hoeven niet de net getrokken te zijn.
Tolheffing|Twee keer dezelfde kaart telt maar een keer.|Een kaart met twee soorten geeft beide extra's. Een Vloek geeft niets.
Makelaar|De soorten staan onderaan de kaart. Een Molen heeft er twee, dus kies je twee verschillende dingen.
Diplomaat|Tel je hand nadat je hebt getrokken.|Als reactie doe je dit voordat de aanval iets doet. Heb je daarna nog 5 kaarten, dan mag je hem nog eens tonen.
Voyeur|Wat je pakt gaat naar je aflegstapel. Kies je pakken, dan moet er al een actiekaart vernietigd zijn.|Eerst een dure kaart uit de voorraad vernietigen en die later pakken is de truc.
Molen|Alleen als je echt 2 kaarten aflegt krijg je het geld.
Patrouille|Trek eerst de 3 kaarten. Alle omgedraaide punten en Vloeken gaan naar je hand.
Vervanging|Pak je een kaart die actie of geld en ook punten is, zoals Molen of Harem, dan gebeuren beide dingen.
Geheime Doorgang|Boven, onder of ergens ertussen: tel gerust af. Het mag ook een net getrokken kaart zijn.
Altaar|Heb je geen kaart om te vernietigen, dan pak je er toch een.
Wapenkamer|De kaart gaat op je trekstapel, niet op je aflegstapel.
Groep Mislukkelingen|De gekozen kaart moet in de voorraad liggen en minder kosten dan deze kaart. Is die stapel leeg, dan kun je hem niet kiezen.|De gekozen kaart blijft in de voorraad.|Kies je een duurzame kaart, dan blijft Groep Mislukkelingen liggen tot je volgende beurt.
Bandietenkamp|Trek eerst, pak dan de Buit. Die gaat naar je aflegstapel.
Bedelaar|De 3 Koper gaan naar je hand en kun je meteen uitgeven.|Bij een aanval gaat 1 Zilver op je trekstapel en 1 op je aflegstapel. De aanval gaat daarna gewoon door.
Gewelven|Alle 3 nemen of alle 3 afleggen, niet verdelen.|Bij vernietigen pak je een kaart die minder kost dan de Gewelven zelf.
Graaf|Je kiest twee keer: eerst het nadeel, dan het voordeel.|Je mag een keuze maken die je niet kunt uitvoeren. Met een lege hand kun je dus 2 kaarten afleggen kiezen.
Vals Geld|Speel hem in je koopfase.|Met Buit krijg je twee keer 3 geld. De Buit gaat terug naar zijn stapel en wordt dus niet vernietigd.|Handig om Kopers op te ruimen: 2 geld en de Koper is weg.
Cultist|Een tweede Cultist spelen kost geen actie. Het mag ook een net getrokken Cultist zijn.|De 3 kaarten bij vernietigen krijgt de eigenaar, wie hem ook vernietigt.
Dodenkar|Heb je geen actiekaart om te vernietigen, dan gaat de Dodenkar zelf weg. De 5 geld houd je.|Je krijgt de 2 Ruïnes als je de kaart koopt of pakt, niet als je hem speelt.
Feodum|Tel al je Zilver aan het eind en rond naar beneden af: met 11 Zilver is elk Feodum 3 punten.
Jager-Verzamelaar|Het geld krijg je ook als je niets kon vernietigen.|Alleen verschillende namen tellen. Liggen er 4 Koper en 1 Zilver bij de vernietigde kaarten, dan krijg je 2 geld.
Vesting|Het telt gewoon als vernietigen. Andere kaarten die daar iets voor geven, doen dat dus.|Terugnemen moet.
Grafrover|Alleen kaarten van 3 tot en met 6 kun je terughalen.|Kies je voor vernietigen, dan gaat de nieuwe kaart naar je aflegstapel.
Kluizenaar|Vernietigen mag, maar hoeft niet. De kaart van hoogstens 3 pakken moet.|De ruil gebeurt als je hem opruimt in een beurt waarin je niets kocht. Een kaart pakken zonder kopen telt niet als koop.|De Krankzinnige gaat naar je aflegstapel.
Jachtvelden|De keuze bij vernietigen is aan de eigenaar van de kaart.
Metaalhandelaar|Je krijgt het extra ook als je de kaart laat liggen.|Een kaart met twee soorten geeft beide extra's.
Opkoper|Trek eerst en vernietig daarna. Vernietigen moet.
Ridders|Alleen de bovenste, open Ridder is te koop. Is die weg, draai dan de volgende om.|Kan iemand uit twee kaarten kiezen, dan kiest die speler zelf welke van 3 tot en met 6 weggaat. De rest wordt afgelegd.|Voer een Ridder van boven naar beneden uit.
Stroper|Eerst de Buit, dan de Ruïnes. Die worden uitgedeeld in beurtvolgorde, te beginnen links van jou.
Marktplein|Alleen als een kaart van jou zelf wordt vernietigd.|Heb je er meer in je hand, dan mag je ze allemaal afleggen bij een vernietigde kaart. Elk geeft een Goud.
Toverfeeks|Noem een precieze kaartnaam. Fout geraden? De kaart gaat terug op je trekstapel.
Plundering|Eerst vernietig je deze kaart, daarna komen de anderen aan de beurt.|De 2 Buit gaan naar je aflegstapel.
Armenhuis|Je geld kan niet onder 0 komen.|Kaarten die ook geld zijn, zoals Harem, tellen mee.
Optocht|Precies 1 duurder. Is er geen actiekaart met die prijs, dan pak je niets.|Bij een Vesting komt de Vesting terug in je hand en krijg je toch een nieuwe kaart.|Het kost maar 1 actie.
Ratten|In deze volgorde: trekken, Ratten pakken, vernietigen.|Ratten mag je zo niet vernietigen. Heb je alleen nog Ratten, laat dan je hand zien.|Er zijn 20 Ratten, bij elk aantal spelers.
Wederopbouw|Noem meestal Provincie, zodat je die niet per ongeluk kwijtraakt.|Vind je niets, dan leg je alles af en gebeurt er verder niets.
Schurk|Ligt er een vernietigde kaart van 3 tot en met 6, dan moet je er een pakken. Dan is er geen aanval.|Anders kiest ieder zelf welke van zijn twee kaarten weggaat, als er een van 3 tot en met 6 bij zit. De rest wordt afgelegd.
Wijsgeer|Vind je geen kaart van 3 of meer, dan leg je alles af en krijg je niets.
Scharrelaar|Je trekstapel afleggen hoeft niet. Een kaart terugleggen moet, als je aflegstapel niet leeg is.
Schildknaap|Bij vernietigen kies je zelf een aanvalskaart uit de voorraad. Ligt er geen, dan krijg je niets.
Berghok|Het zijn twee losse rondes. In de tweede mag je ook net getrokken kaarten afleggen.
Straatjongen|Wie al 4 kaarten of minder heeft, legt niets af.|Ruilen mag alleen als je een andere aanvalskaart speelt terwijl hij op tafel ligt. Een tweede Straatjongen telt ook. De Huurling gaat naar je aflegstapel.
Landloper|Is het een andere kaart, dan gaat die terug op je trekstapel.
Reizende Minstreel|De acties mag je in elke volgorde terugleggen.|Kaarten die ook actie zijn, zoals Molen, tellen als actie.
Bazaar|Het geld gebruik je in je koopfase.
Karavaan|De extra kaart trek je pas aan het begin van je volgende beurt.
Beurzensnijder|Alleen 1 Koper, ook als iemand er meer heeft.
Vissersdorp|Volgende beurt begin je dus met 2 acties en 1 geld.
Haven|Je moet een kaart bewaren. Leg hem gedekt bij de Haven, de anderen hoeven hem niet te zien.
Eiland|Leg beide kaarten open op je eilandbord. Heb je geen andere kaart, dan alleen het Eiland.|Aan het eind doe je alles terug in je deck en telt het mee.
Vuurtoren|De bescherming geldt alleen tegen aanvallen van anderen en werkt vanzelf.|Je mag daarnaast nog steeds een reactiekaart gebruiken.
Uitkijk|Bekijk eerst alle 3 en beslis dan. Let op: je moet er een vernietigen.|Heb je er minder dan 3, dan gaat vernietigen voor, daarna afleggen.
Handelsschip|Ook het geld van volgende beurt krijg je vanzelf, ook als je hand slecht is.
Inheems Dorp|Je mag je eigen dorpsbord altijd bekijken. De kaart leg je er gedekt op.|Aan het eind gaan alle kaarten van je bord terug in je deck.
Voorpost|De extra beurt is verder gewoon: je mag spelen en kopen. Duurzame kaarten doen dan al hun werk.|In je extra beurt nog een Voorpost spelen geeft geen derde beurt.
Afvalverwerker|Vernietigen moet als je een kaart hebt. Een Goud levert 6 geld op, een Provincie 8.
Smokkelaar|Hoe je buur de kaart kreeg maakt niet uit. Heeft die er meer, dan kies jij.|Dit is geen aanval.
Strateeg|Je moet minstens 1 kaart afleggen, anders krijg je volgende beurt niets.|De 5 kaarten trek je pas aan het begin van je volgende beurt.
Schatkaart|Speel je hem zonder tweede, dan vernietig je alleen deze en krijg je niets.
Schatkamer|Alleen kopen telt. Pakte je een puntenkaart zonder die te kopen, dan mag het nog.|Dit doe je bij het opruimen, voordat je nieuwe kaarten trekt.
Pakhuis|Je moet 3 kaarten afleggen, ook als je er minder kon trekken.
Scheepswerf|De tweede 2 kaarten trek je pas als je volgende beurt begint.
Boodschapper|Nul, een of twee kaarten teruggeven mag. De anderen krijgen er een zolang er zijn.|Handig om Kopers en Vloeken door te geven.
Embargo|Per fiche op de stapel krijgt een koper 1 Vloek. Een kaart pakken zonder te kopen telt niet.
Ontdekkingsreiziger|De Provincie laat je alleen zien. Hij blijft in je hand.
De Vliegende Hollander|De anderen kiezen zelf welke kaarten en in welke volgorde.|Wie al 3 kaarten of minder heeft, doet niets.
Navigator|Alles of niets: je mag er niet een paar afleggen.
Parelduiker|Trek eerst en bekijk dan de onderste kaart. Laat je hem liggen, dan blijft hij onderop.
Piratenschip|Per keer verdien je hoogstens 1 muntfiche, hoeveel spelers je ook raakt.|De muntfiches raak je niet kwijt als je ze gebruikt.
Zeeheks|Eerst afleggen, dan komt de Vloek bovenop. Die trekt de speler dus in zijn volgende hand.
Sextant|Speel hem in je koopfase. Hij blijft liggen tot en met je volgende beurt.
Aap|Alles telt wat je rechterbuur pakt of koopt, ook een Vloek in de beurt van een ander.
Zeekaart|Duurzame kaarten van je vorige beurt liggen ook in het spel en tellen mee. De Zeekaart zelf ook.
Blokkade|Leg de gepakte kaart bij de Blokkade, dan weet iedereen welke het is.
Matroos|Werkt bij kopen en bij pakken. Het mag, maar hoeft niet.|Twee Matrozen: twee verschillende gepakte kaarten.
Getijdenpoelen|Heb je volgende beurt ook andere duurzame kaarten, dan kies jij de volgorde. Eerst afleggen en dan trekken is vaak beter.
Zeerover|Het verloren Zilver of Goud geeft die beurt nog wel zijn geld.|Een Koper blijft veilig.
Piraat|Reageren mag bij een geldkaart van jezelf en van een ander.|De geldkaart krijg je aan het begin van je eerstvolgende beurt.
Zeekol|Volgende beurt trek je eerst en leg je daarna af.
Koper|Waard: 1 geld. Je begint met 7 Koper.
Zilver|Waard: 2 geld.
Goud|Waard: 3 geld.
Landgoed|1 punt aan het eind. Je begint meestal met 3 Landgoederen.
Hertogdom|3 punten aan het eind.
Provincie|6 punten aan het eind. Is deze stapel leeg, dan is het spel afgelopen na die beurt.
Vloek|Min 1 punt aan het eind. Een Vloek is geen puntenkaart en geen actie.
Ruïnes|Vijf soorten, geschud op een stapel. De bovenste ligt open.|Verlaten Mijn: +1 geld. Ingestorte Bibliotheek: +1 kaart. Verwoeste Markt: extra koop. Vernield Dorp: +1 actie.|Overlevenden: bekijk je bovenste 2 kaarten. Leg ze allebei af, of allebei terug.|Ruïnes zijn actiekaarten. Je mag ze dus vernietigen met kaarten die een actiekaart vragen.
Buit|Waard: 3 geld. Na het spelen gaat hij terug naar de Buitstapel.|Ligt naast de voorraad en is niet te koop. Als de stapel leeg is, telt dat niet voor het einde van het spel.
Krankzinnige|+2 acties. Leg hem terug op zijn stapel en trek 1 kaart voor elke kaart in je hand.|Je krijgt hem alleen via de Kluizenaar.
Huurling|Je mag 2 handkaarten vernietigen. Doe je dat: +2 kaarten, +2 geld, en de anderen leggen af tot 3 kaarten.|Je krijgt hem alleen via de Straatjongen.
Hutje|Koop je een puntenkaart, dan mag je het Hutje uit je hand vernietigen.
Necropolis|+2 acties.
Verwilderd Landgoed|0 punten. Wordt het vernietigd, dan trek je 1 kaart.`.split('\n').map(l => { const [n, ...r] = l.split('|'); return [n, r]; }));

// Kaarten buiten de 10 stapels: [naam, prijs, soorten, set, korte uitleg]
const EXTRA = [
 ['Koper',0,'Geld','basis','De zwakste geldkaart.'],['Zilver',3,'Geld','basis','De middelste geldkaart.'],['Goud',6,'Geld','basis','De sterkste geldkaart.'],
 ['Landgoed',2,'Overwinning','basis','1 punt.'],['Hertogdom',5,'Overwinning','basis','3 punten.'],['Provincie',8,'Overwinning','basis','6 punten.'],
 ['Vloek',0,'Vloek','basis','Min 1 punt, en hij zit in de weg.'],
 ['Ruïnes',0,'Actie,Ruïne','donker','Bijna waardeloze actiekaarten die je deck vervuilen.'],
 ['Buit',0,'Geld','donker','3 geld, maar je gebruikt hem maar een keer.'],
 ['Krankzinnige',0,'Actie','donker','Verdubbelt je hand, een keer.'],
 ['Huurling',0,'Actie,Aanval','donker','Ruimt op, trekt, geeft geld en valt aan.'],
 ['Hutje',1,'Reactie,Onderdak','donker','Startkaart. Raak je kwijt als je een puntenkaart koopt.'],
 ['Necropolis',1,'Actie,Onderdak','donker','Startkaart die 2 acties geeft.'],
 ['Verwilderd Landgoed',1,'Overwinning,Onderdak','donker','Startkaart zonder punten.'],
].map(([name,cost,ty,set,text]) => ({name, cost, set, types:ty.split(','), text, extra:true}));

const RIDDERS = [['Dame Anna','vernietig tot 2 handkaarten'],['Dame Josephine','2 punten'],['Dame Molly','+2 acties'],['Dame Natalie','pak een kaart van hoogstens 3'],['Dame Sylvia','+2 geld'],['Sir Bailey','+1 kaart en +1 actie'],['Sir Destry','+2 kaarten'],['Sir Martin','2 keer extra kopen, kost 4 in plaats van 5'],['Sir Michael','anderen leggen eerst af tot 3 kaarten'],['Sir Vander','pak een Goud als hij wordt vernietigd']];
DETAILS.Ridders.push('De extraatjes: ' + RIDDERS.map(([n, t]) => n + ': ' + t).join('. ') + '.');

// Extra stapels die alleen nodig zijn als een van deze kaarten meedoet.
const NEEDS = {
 'Vloek':['Heks','Folteraar','Oplichter','Vervanging','Zeeheks','Zeekol','Blokkade','Embargo'],
 'Ruïnes':['Cultist','Dodenkar','Stroper'],
 'Buit':['Bandietenkamp','Stroper','Plundering'],
 'Krankzinnige':['Kluizenaar'],
 'Huurling':['Straatjongen'],
};

const BASIS = [
 ['Je beurt', 'Eerst de actiefase: speel 1 actiekaart, en meer als je +acties krijgt. Dan de koopfase: speel je geldkaarten en koop 1 kaart, en 1 meer voor elke +1 aanschaf (een extra koop). Leg daarna alles af wat je speelde en nog in je hand hebt, en trek 5 nieuwe kaarten.'],
 ['Kopen en pakken', 'Kopen doe je met geld in je koopfase. Pakken is gratis, omdat een kaart dat zegt. Allebei gaan naar je aflegstapel, tenzij er iets anders staat.'],
 ['Afleggen en vernietigen', 'Afgelegde kaarten komen terug als je schudt. Vernietigde kaarten zijn voorgoed uit je deck en liggen op een eigen stapel.'],
 ['Trekstapel leeg', 'Schud je aflegstapel en ga verder met trekken.'],
 ['Einde van het spel', 'Aan het eind van een beurt als de Provincies op zijn, of als 3 stapels uit de voorraad leeg zijn (4 stapels bij 5 of 6 spelers). De meeste punten wint. Bij gelijke stand wint wie minder beurten had.'],
];
if (typeof module !== 'undefined') module.exports = {DETAILS, EXTRA, NEEDS, BASIS};
