// Korte uitleg in eigen woorden. De tekst op de kaart zelf beslist.
const UITLEG = Object.fromEntries(`Kelder|+1 actie. Leg af wat je niet wilt en trek evenveel nieuwe kaarten.
Kapel|Vernietig tot 4 kaarten uit je hand. Ideaal om Kopers en Landgoederen kwijt te raken.
Slotgracht|Trek 2 kaarten. Laat hem zien als iemand aanvalt: dan raakt de aanval jou niet.
Dorp|+1 kaart en +2 acties, zodat je meer actiekaarten kunt spelen.
Werkplaats|Pak gratis een kaart van hoogstens 4.
Bureaucraat|Pak een Zilver en leg het op je trekstapel. Anderen leggen een overwinningskaart uit hun hand op hun trekstapel.
Tuinen|Aan het eind 1 punt per 10 kaarten in je hele deck. Een dik deck loont dus.
Militie|+2 geld. Alle anderen leggen af tot ze 3 kaarten over hebben.
Geldschieter|Vernietig een Koper uit je hand voor +3 geld.
Verbouwing|Vernietig een kaart uit je hand en pak er een die hoogstens 2 meer kost.
Smidse|Trek 3 kaarten.
Troonzaal|Kies een actiekaart uit je hand en speel die twee keer.
Raadszaal|Trek 4 kaarten en krijg een extra koop. Alle anderen trekken er 1.
Festival|+2 acties, +2 geld en een extra koop.
Laboratorium|Trek 2 kaarten en +1 actie.
Bibliotheek|Trek tot je 7 kaarten hebt. Actiekaarten die je trekt mag je overslaan.
Markt|+1 kaart, +1 actie, +1 geld en een extra koop.
Mijn|Vernietig een geldkaart uit je hand en neem er een die hoogstens 3 meer kost, direct in je hand.
Heks|Trek 2 kaarten. Alle anderen krijgen een Vloek (-1 punt).
Avonturier|Draai kaarten om tot je 2 geldkaarten vindt en neem die in je hand. De rest leg je af.
Raadsheer|+2 geld. Je mag je hele trekstapel meteen op je aflegstapel leggen.
Feest|Vernietig deze kaart en pak een kaart van hoogstens 5.
Spion|+1 kaart en +1 actie. Bekijk van iedereen, ook van jezelf, de bovenste kaart en kies: laten liggen of afleggen.
Dief|Anderen draaien hun bovenste 2 kaarten om. Van ieder vernietig je 1 omgedraaide geldkaart, en die mag je zelf houden.
Houthakker|+2 geld en een extra koop.
Ambachtsman|Pak een kaart van hoogstens 5 in je hand. Leg daarna een handkaart op je trekstapel.
Bandiet|Pak een Goud. Anderen draaien hun bovenste 2 kaarten om en verliezen daaruit een geldkaart die geen Koper is.
Voorbode|+1 kaart en +1 actie. Je mag een kaart uit je aflegstapel op je trekstapel leggen.
Koopman|+1 kaart en +1 actie. Je eerste Zilver deze beurt is 1 geld extra waard.
Wilddief|+1 kaart, +1 actie en +1 geld. Leg wel 1 kaart af per lege stapel in de voorraad.
Cipier|+1 kaart en +1 actie. Bekijk je bovenste 2 kaarten: vernietig ze, leg ze af of leg ze terug.
Vazal|+2 geld. Leg je bovenste kaart af. Is het een actiekaart, dan mag je die gratis spelen.
Baron|Een extra koop. Leg een Landgoed af voor +4 geld. Doe je dat niet, dan krijg je er een Landgoed bij.
Brug|+1 geld en een extra koop. Alles kost deze beurt 1 minder. Meer Bruggen tellen bij elkaar op.
Samenzweerder|+2 geld. Is dit minstens je derde actie deze beurt, dan ook +1 kaart en +1 actie.
Binnenplaats|Trek 3 kaarten en leg er daarna 1 uit je hand op je trekstapel.
Hertog|Punten: 1 voor elk Hertogdom dat je hebt.
Harem|Geldkaart en punten in één: 2 geld en 2 punten.
IJzergieterij|Pak een kaart van hoogstens 4. Actie: +1 actie. Geldkaart: +1 geld. Punten: +1 kaart.
Maskerade|Trek 2 kaarten. Iedereen geeft 1 kaart door naar links. Daarna mag jij er 1 vernietigen.
Mijndorp|+1 kaart en +2 acties. Je mag deze kaart vernietigen voor +2 geld.
Dienaar|+1 actie. Kies: +2 geld, of leg je hand af en trek 4 nieuwe kaarten. Bij die tweede keuze moeten anderen met 5 of meer kaarten dat ook.
Adel|Kies: 3 kaarten trekken of +2 acties. Is ook 2 punten waard.
Pion|Kies twee verschillende: +1 kaart, +1 actie, +1 geld of een extra koop.
Sloppenwijk|+2 acties. Laat je hand zien: zitten er geen actiekaarten in, trek er dan 2.
Lakei|Kies: 2 kaarten trekken, +2 geld, of 2 kaarten uit je hand vernietigen.
Oplichter|+2 geld. Ieder ander vernietigt zijn bovenste kaart en krijgt een kaart die evenveel kost. Jij kiest welke.
Folteraar|Trek 3 kaarten. Ieder ander kiest: 2 kaarten afleggen of een Vloek in de hand nemen.
Handelspost|Vernietig 2 kaarten uit je hand en neem een Zilver in je hand.
Opwaardering|+1 kaart en +1 actie. Vernietig een handkaart en pak er een die precies 1 meer kost.
Wensput|+1 kaart en +1 actie. Raad je bovenste kaart. Goed geraden? Dan mag je hem in je hand nemen.
Kopersmid|Elke Koper is deze beurt 1 geld extra waard.
Grote Zaal|+1 kaart en +1 actie, en 1 punt waard.
Saboteur|Anderen draaien kaarten om tot er een van 3 of duurder komt. Die wordt vernietigd. Ze mogen er een pakken die minstens 2 minder kost.
Verkenner|+1 actie. Draai je bovenste 4 kaarten om: punten gaan naar je hand, de rest leg je terug in jouw volgorde.
Geheime Kamer|Leg kaarten af voor 1 geld per stuk. Bij een aanval mag je hem tonen: trek 2 kaarten en leg er 2 terug op je trekstapel.
Tolheffing|Je linkerbuur legt zijn bovenste 2 kaarten open af. Per verschillende kaart krijg jij: actie +2 acties, geld +2 geld, punten +2 kaarten.
Makelaar|Toon een handkaart. Kies per soort op die kaart iets anders: +1 actie, extra koop, +3 geld of een Goud.
Diplomaat|Trek 2 kaarten. Heb je er daarna 5 of minder, dan +2 acties. Bij een aanval, met 5 of meer handkaarten: trek 2, leg er 3 af.
Voyeur|+1 actie. Vernietig een actiekaart uit de voorraad, of pak een actiekaart van de vernietigde kaarten.
Molen|+1 kaart en +1 actie. Je mag 2 kaarten afleggen voor +2 geld. Is ook 1 punt waard.
Patrouille|Trek 3 kaarten. Draai er daarna 4 om: punten en Vloeken naar je hand, de rest leg je terug in jouw volgorde.
Vervanging|Vernietig een handkaart en pak er een die hoogstens 2 meer kost. Actie of geld komt op je trekstapel. Bij een puntenkaart krijgen anderen een Vloek.
Geheime Doorgang|Trek 2 kaarten en +1 actie. Stop daarna een handkaart ergens in je trekstapel.
Altaar|Vernietig een handkaart en pak een kaart van hoogstens 5.
Wapenkamer|Pak een kaart van hoogstens 4 en leg die op je trekstapel, zodat je hem snel trekt.
Groep Mislukkelingen|Speel hem alsof het een goedkopere actiekaart uit de voorraad is. Jij kiest welke.
Bandietenkamp|+1 kaart en +2 acties. Pak ook een Buit: eenmalig 3 geld.
Bedelaar|Neem 3 Koper in je hand. Bij een aanval mag je hem afleggen: pak 2 Zilver, waarvan 1 op je trekstapel.
Gewelven|Bekijk je bovenste 3 kaarten: neem ze, of leg ze af en trek 3 nieuwe. Wordt hij vernietigd, pak dan een goedkopere kaart.
Graaf|Kies een nadeel: 2 kaarten afleggen, 1 terug op je trekstapel, of een Koper pakken. Kies dan: +3 geld, je hele hand vernietigen, of een Hertogdom.
Vals Geld|Geldkaart: 1 geld en een extra koop. Je mag een andere geldkaart twee keer spelen en die dan vernietigen.
Cultist|Trek 2 kaarten. Anderen krijgen een Ruïne. Je mag meteen nog een Cultist spelen. Wordt hij vernietigd: trek 3 kaarten.
Dodenkar|+5 geld, maar je moet een actiekaart uit je hand of deze kaart vernietigen. Je krijgt 2 Ruïnes zodra je hem pakt.
Feodum|Punten: 1 per 3 Zilver in je deck. Wordt hij vernietigd, pak dan 3 Zilver.
Jager-Verzamelaar|+1 actie en een extra koop. Vernietig een handkaart. +1 geld voor elke verschillende geldkaart die al vernietigd is.
Vesting|+1 kaart en +2 acties. Wordt hij vernietigd, dan komt hij gewoon terug in je hand.
Grafrover|Pak een vernietigde kaart van 3 tot 6 en leg hem op je trekstapel. Of vernietig een actiekaart uit je hand voor een kaart die hoogstens 3 meer kost.
Kluizenaar|Vernietig een kaart die geen geld is, uit je hand of aflegstapel. Pak een kaart van hoogstens 3. Koop je deze beurt niets, dan ruil je hem voor een Krankzinnige: eenmalig +2 acties en 1 kaart per handkaart.
Jachtvelden|Trek 4 kaarten. Wordt hij vernietigd, pak dan een Hertogdom of 3 Landgoederen.
Metaalhandelaar|+1 kaart en +1 actie. Draai je bovenste kaart om; afleggen mag. Actie: +1 actie. Geld: +1 geld. Punten: +1 kaart.
Opkoper|+1 kaart, +1 actie en +1 geld. Vernietig daarna een handkaart.
Ridders|Tien verschillende kaarten met elk een eigen extraatje. Anderen draaien 2 kaarten om en verliezen er een van 3 tot 6. Is dat ook een Ridder, dan sneuvelt die van jou ook.
Stroper|Pak een Buit (eenmalig 3 geld). Alle anderen krijgen een Ruïne.
Marktplein|+1 kaart, +1 actie en een extra koop. Wordt een kaart van jou vernietigd, dan mag je hem uit je hand afleggen voor een Goud.
Toverfeeks|+1 actie en +2 geld. Raad je bovenste kaart. Goed geraden? Neem hem in je hand.
Plundering|Vernietig deze kaart. Van ieder met 5 of meer kaarten zie je de hand en kies jij 1 kaart om af te leggen. Pak 2 Buit.
Armenhuis|+4 geld, maar 1 minder voor elke geldkaart in je hand.
Optocht|Speel een actiekaart uit je hand twee keer en vernietig hem. Pak dan een actiekaart die precies 1 meer kost.
Ratten|+1 kaart en +1 actie. Pak nog een Ratten en vernietig een andere handkaart. Wordt een Ratten vernietigd: trek 1 kaart.
Wederopbouw|+1 actie. Noem een kaart. Zoek in je trekstapel een andere puntenkaart, vernietig die en pak een puntenkaart die hoogstens 3 meer kost.
Schurk|+2 geld. Pak een vernietigde kaart van 3 tot 6. Ligt die er niet, dan draaien anderen 2 kaarten om en verliezen er een van 3 tot 6.
Wijsgeer|+1 actie. Draai kaarten om tot er een van 3 of duurder komt. Die gaat naar je hand, de rest leg je af.
Scharrelaar|+2 geld. Je mag je trekstapel op je aflegstapel leggen. Zoek daarna een kaart uit je aflegstapel en leg die op je trekstapel.
Schildknaap|+1 geld. Kies: +2 acties, 2 keer extra kopen of een Zilver. Wordt hij vernietigd, pak dan een aanvalskaart.
Berghok|Een extra koop. Leg kaarten af en trek evenveel nieuwe. Leg daarna nog eens kaarten af voor 1 geld per stuk.
Straatjongen|+1 kaart en +1 actie. Anderen leggen af tot 4 kaarten. Speel je daarna nog een aanval, dan mag je hem ruilen voor de sterkere Huurling.
Landloper|+1 kaart en +1 actie. Draai je bovenste kaart om. Is het een puntenkaart, Vloek, Ruïne of Onderdak, neem hem dan in je hand.
Reizende Minstreel|+1 kaart en +2 acties. Draai 3 kaarten om: acties leg je terug, de rest leg je af.
Bazaar|+1 kaart, +2 acties en +1 geld.
Karavaan|+1 kaart en +1 actie. Volgende beurt: nog 1 kaart.
Beurzensnijder|+2 geld. Ieder ander legt een Koper af, of laat zien dat hij er geen heeft.
Vissersdorp|+2 acties en +1 geld. Volgende beurt: +1 actie en +1 geld.
Haven|+1 kaart en +1 actie. Bewaar 1 handkaart voor je volgende beurt.
Eiland|Leg hem met een andere handkaart opzij tot het einde. Zo ben je puntenkaarten kwijt, maar tellen ze nog mee. Zelf 2 punten waard.
Vuurtoren|+1 actie en +1 geld. Volgende beurt: +1 geld. Tot dan raken aanvallen van anderen je niet.
Uitkijk|+1 actie. Bekijk je bovenste 3 kaarten: vernietig er 1, leg er 1 af en leg er 1 terug.
Handelsschip|+2 geld nu en +2 geld in je volgende beurt.
Inheems Dorp|+2 acties. Kies: leg je bovenste kaart op je dorpsbord, of neem alles van dat bord in je hand.
Voorpost|Na deze beurt krijg je meteen een extra beurt, met maar 3 kaarten. Nooit meer dan één extra beurt.
Afvalverwerker|Een extra koop. Vernietig een handkaart en krijg geld ter waarde van wat die kostte.
Smokkelaar|Pak dezelfde kaart als je rechterbuur in zijn laatste beurt kreeg, tot een prijs van 6.
Strateeg|Leg je hele hand af. Volgende beurt: 5 kaarten extra, +1 actie en een extra koop.
Schatkaart|Speel er een terwijl je er nog een in je hand hebt. Vernietig ze allebei en leg 4 Goud op je trekstapel.
Schatkamer|+1 kaart, +1 actie en +1 geld. Kocht je deze beurt geen puntenkaart, dan mag hij aan het eind terug op je trekstapel.
Pakhuis|Trek 3 kaarten en +1 actie. Leg daarna 3 kaarten af.
Scheepswerf|Trek 2 kaarten en een extra koop. Volgende beurt nog een keer hetzelfde.
Boodschapper|Toon een handkaart en leg er tot 2 van terug in de voorraad. Alle anderen krijgen zo'n kaart.
Embargo|+2 geld en vernietig deze kaart. Leg een embargofiche op een stapel: wie daar koopt, krijgt een Vloek.
Ontdekkingsreiziger|Neem een Zilver in je hand. Heb je een Provincie in je hand om te tonen, dan een Goud.
De Vliegende Hollander|Trek 2 kaarten. Anderen leggen kaarten terug op hun trekstapel tot ze er 3 over hebben.
Navigator|+2 geld. Bekijk je bovenste 5 kaarten: leg ze allemaal af, of allemaal terug in jouw volgorde.
Parelduiker|+1 kaart en +1 actie. Bekijk je onderste kaart. Die mag je bovenop leggen.
Piratenschip|Kies: vernietig van ieder ander een geldkaart uit zijn bovenste 2 en verdien samen 1 muntfiche, of krijg 1 geld per muntfiche die je al hebt.
Zeeheks|Ieder ander legt zijn bovenste kaart af en krijgt een Vloek op zijn trekstapel.
Sextant|Geldkaart: 1 geld en een extra koop, nu en in je volgende beurt.
Aap|Tot je volgende beurt trek je een kaart als je rechterbuur er een pakt. Volgende beurt: +1 kaart.
Zeekaart|+1 kaart en +1 actie. Draai je bovenste kaart om. Heb je dezelfde in het spel liggen, neem hem dan in je hand.
Blokkade|Pak een kaart van hoogstens 4. Volgende beurt komt hij in je hand. Wie intussen in zijn eigen beurt dezelfde pakt, krijgt een Vloek.
Matroos|+1 actie. Pak je deze beurt een duurzame kaart, dan mag je die één keer meteen spelen. Volgende beurt: +2 geld en je mag een handkaart vernietigen.
Getijdenpoelen|Trek 3 kaarten en +1 actie. Volgende beurt: leg 2 kaarten af.
Zeerover|+2 geld. Volgende beurt: +1 kaart. Tot dan verliest ieder ander het eerste Zilver of Goud dat hij in zijn beurt speelt.
Piraat|Volgende beurt: neem een geldkaart van hoogstens 6 in je hand. Je mag hem ook meteen spelen als iemand een geldkaart pakt.
Zeekol|Trek 2 kaarten. Alle anderen krijgen een Vloek. Volgende beurt: trek 2 kaarten en leg er 2 af.`.split('\n').map(l => l.split('|')));

// [wanneer relevant, titel, uitleg]
const REGELS = [
 [['Karavaan','Vissersdorp','Haven','Vuurtoren','Handelsschip','Voorpost','Strateeg','Scheepswerf','Sextant','Aap','Blokkade','Matroos','Getijdenpoelen','Zeerover','Piraat','Zeekol'], 'Duurzame kaarten', 'Deze kaarten werken ook in je volgende beurt. Laat ze op tafel liggen en leg ze pas af aan het eind van de beurt waarin ze voor het laatst iets doen. In dit spel: '],
 [['Slotgracht','Geheime Kamer','Diplomaat','Bedelaar','Marktplein','Piraat'], 'Reactiekaarten', 'Je mag ze ook gebruiken op het moment dat op de kaart staat, vaak in de beurt van een ander. In dit spel: '],
 [['Adel','Harem','Molen','Grote Zaal','Eiland'], 'Dubbele kaarten', 'Je speelt ze als actie of geld, en aan het eind zijn ze ook punten waard. In dit spel: '],
 [['Gewelven','Cultist','Feodum','Vesting','Jachtvelden','Ratten','Schildknaap'], 'Iets krijgen bij vernietigen', 'Deze kaarten doen iets als ze worden vernietigd, ook als een ander dat veroorzaakt. In dit spel: '],
 [['Cultist','Dodenkar','Stroper'], 'Ruïnes', 'Zwakke actiekaarten die je deck vervuilen. Ze geven bijna niets, maar tellen wel als actiekaart. Komt door: '],
 [['Bandietenkamp','Stroper','Plundering'], 'Buit', 'Een geldkaart van 3 die je maar één keer gebruikt: daarna gaat hij terug op de stapel. Je kunt hem niet kopen. Komt door: '],
 [['Straatjongen'], 'Huurling', 'Vernietig 2 handkaarten voor 2 nieuwe kaarten en +2 geld. Anderen leggen dan af tot 3 kaarten. Je kunt hem niet kopen, alleen krijgen met: '],
];
if (typeof module !== 'undefined') module.exports = {UITLEG, REGELS};
