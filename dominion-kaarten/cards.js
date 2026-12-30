// naam|kosten|editie (0 = beide, 1 = eerste, 2 = tweede)|rollen
// rollen: v = +2 acties, d = kaarten trekken, t = kaarten opruimen, b = extra koop, a = aanval, p = punten
const DATA = {
basis: `Kelder|2|0|
Kapel|2|0|t
Slotgracht|2|0|d
Dorp|3|0|v
Werkplaats|3|0|
Bureaucraat|4|0|a
Tuinen|4|0|p
Militie|4|0|a
Geldschieter|4|0|t
Verbouwing|4|0|t
Smidse|4|0|d
Troonzaal|4|0|
Raadszaal|5|0|db
Festival|5|0|vb
Laboratorium|5|0|d
Bibliotheek|5|0|d
Markt|5|0|b
Mijn|5|0|
Heks|5|0|da
Avonturier|6|1|
Raadsheer|3|1|
Feest|4|1|
Spion|4|1|a
Dief|4|1|a
Houthakker|3|1|b
Ambachtsman|6|2|
Bandiet|5|2|a
Voorbode|3|2|
Koopman|3|2|
Wilddief|4|2|
Cipier|5|2|t
Vazal|3|2|`,
intrige: `Baron|4|0|b
Brug|4|0|b
Samenzweerder|4|0|
Binnenplaats|2|0|d
Hertog|5|0|p
Harem|6|0|p
IJzergieterij|4|0|
Maskerade|3|0|dt
Mijndorp|4|0|v
Dienaar|5|0|da
Adel|6|0|vdp
Pion|2|0|b
Sloppenwijk|3|0|vd
Lakei|3|0|dt
Oplichter|3|0|a
Folteraar|5|0|da
Handelspost|5|0|t
Opwaardering|5|0|t
Wensput|3|0|
Kopersmid|4|1|
Grote Zaal|3|1|p
Saboteur|5|1|a
Verkenner|4|1|
Geheime Kamer|2|1|
Tolheffing|5|1|
Makelaar|5|2|b
Diplomaat|4|2|vd
Voyeur|2|2|
Molen|4|2|p
Patrouille|5|2|d
Vervanging|5|2|ta
Geheime Doorgang|4|2|`,
donker: `Altaar|6|0|t
Wapenkamer|4|0|
Groep Mislukkelingen|5|0|
Bandietenkamp|5|0|v
Bedelaar|2|0|
Gewelven|5|0|d
Graaf|5|0|t
Vals Geld|5|0|tb
Cultist|5|0|da
Dodenkar|4|0|
Feodum|4|0|p
Jager-Verzamelaar|3|0|tb
Vesting|4|0|v
Grafrover|5|0|t
Kluizenaar|3|0|t
Jachtvelden|6|0|d
Metaalhandelaar|4|0|
Opkoper|5|0|t
Ridders|5|0|a
Stroper|4|0|a
Marktplein|3|0|b
Toverfeeks|5|0|
Plundering|5|0|a
Armenhuis|1|0|
Optocht|4|0|
Ratten|4|0|t
Wederopbouw|5|0|
Schurk|5|0|a
Wijsgeer|3|0|
Scharrelaar|4|0|
Schildknaap|2|0|vb
Berghok|3|0|b
Straatjongen|3|0|a
Landloper|2|0|
Reizende Minstreel|4|0|v`,
zeilen: `Bazaar|5|0|v
Karavaan|4|0|d
Beurzensnijder|4|0|a
Vissersdorp|3|0|v
Haven|2|0|
Eiland|4|0|tp
Vuurtoren|2|0|
Uitkijk|3|0|t
Handelsschip|5|0|
Inheems Dorp|2|0|v
Voorpost|5|0|
Afvalverwerker|4|0|tb
Smokkelaar|3|0|
Strateeg|5|0|db
Schatkaart|4|0|
Schatkamer|5|0|
Pakhuis|3|0|
Scheepswerf|5|0|db
Boodschapper|3|1|ta
Embargo|2|1|
Ontdekkingsreiziger|5|1|
De Vliegende Hollander|5|1|da
Navigator|4|1|
Parelduiker|2|1|
Piratenschip|4|1|a
Zeeheks|4|1|a
Sextant|3|2|b
Aap|3|2|
Zeekaart|3|2|
Blokkade|4|2|a
Matroos|4|2|t
Getijdenpoelen|4|2|
Zeerover|5|2|a
Piraat|5|2|
Zeekol|5|2|da`};

const SETS = {basis:'Basisspel', intrige:'Intrige', zeilen:'Hijs de Zeilen', alchemisten:'De Alchemisten', welvaart:'Welvaart', overvloed:'Overvloed', gilden:'De Gilden', achterland:'Het Achterland', donker:'Donkere Middeleeuwen', avonturen:'Avonturen', keizerrijken:'Keizerrijken', nocturne:'Nocturne', renaissance:'Renaissance', menagerie:'Menagerie', bondgenoten:'Bondgenoten', plunderen:'Plunderen', risingsun:'Rising Sun', promo:'Promokaarten'};
const CARDS = Object.entries(DATA).flatMap(([set, t]) => t.split('\n').map(l => {
  const [name, cost, ed, roles] = l.split('|');
  return {name, cost:+cost, ed:+ed, roles, set};
}));

const COMBOS = [
 ['Dorpsmotor', 'Dorp,Smidse,Militie', 'Dorp geeft acties, Smidse geeft kaarten. Zo speel je lange beurten, terwijl Militie de hand van de anderen klein houdt.'],
 ['Schone lei', 'Kapel,Laboratorium,Markt,Festival', 'Gooi met Kapel snel je Kopers en Landgoederen weg. Met een klein deck trek je bijna alles, elke beurt.'],
 ['Tuinenrace', 'Tuinen,Werkplaats,Bureaucraat', 'Werkplaats en Bureaucraat maken je deck snel dik, en dat maakt elke Tuinen meer waard.'],
 ['Hertogenstrijd', 'Hertog,Baron,Handelsschip', 'Sla de Provincies over: koop Hertogdommen en daarna Hertogen. Handelsschip helpt je elke keer aan 5 geld.'],
 ['Bruggenbouwer', 'Brug,Troonzaal,Mijndorp,Binnenplaats', 'Elke Brug maakt alles 1 goedkoper. Speel er een paar, met Troonzaal dubbel, en koop een stapel in één beurt.'],
 ['Het complot', 'Samenzweerder,Pion,Markt,Kelder', 'Speel eerst twee goedkope acties. Vanaf de derde actie geeft Samenzweerder ook een kaart en een actie.'],
 ['Folterkelder', 'Folteraar,Dorp,Mijndorp', 'Met genoeg dorpen speel je meerdere Folteraars per beurt. Gemeen, en erg sterk.'],
 ['Strateeg zonder schatten', 'Strateeg,Festival,Bazaar,Kelder', 'Haal je geld uit acties, speel dan pas Strateeg. Je legt een bijna lege hand af en begint de volgende beurt met 5 extra kaarten.'],
 ['Schatzoekers', 'Schatkaart,Pakhuis,Haven,Kelder', 'Twee Schatkaarten tegelijk leveren 4 Goud op. Pakhuis, Haven en Kelder brengen ze samen in je hand.'],
 ['Drukke haven', 'Scheepswerf,Vissersdorp,Vuurtoren', 'Vissersdorp en Scheepswerf werken ook in je volgende beurt, zodat je grote handen blijft houden.'],
 ['Onverwoestbaar', 'Vesting,Optocht,Verbouwing,Dodenkar', 'Vesting komt terug in je hand als hij wordt weggegooid. Voer hem dus steeds aan Optocht, Verbouwing of Dodenkar.'],
 ['Rattenplaag', 'Ratten,Altaar,Verbouwing', 'Ratten vermenigvuldigen zich en geven een kaart als je ze weggooit. Maak er met Altaar en Verbouwing betere kaarten van.'],
 ['Goud uit afval', 'Marktplein,Kapel,Jager-Verzamelaar,Opkoper', 'Gooi een kaart weg, leg Marktplein af en je krijgt Goud. Alle andere kaarten hier gooien graag weg.'],
 ['Valsemunters', 'Vals Geld,Bandietenkamp,Plundering', 'Vals Geld speelt een Buit twee keer: 6 geld. Bandietenkamp en Plundering leveren de Buit.'],
 ['Zilvervloot', 'Feodum,Handelspost,Bureaucraat', 'Feodum is meer punten waard met elke 3 Zilver. Handelspost en Bureaucraat zorgen voor het Zilver.'],
 ['Arm maar gelukkig', 'Armenhuis,Kapel,Festival,Reizende Minstreel', 'Armenhuis geeft 4 geld, min 1 per schatkaart in je hand. Gooi je Kopers dus weg.'],
 ['Tussen de ruïnes', 'Cultist,Jager-Verzamelaar,Reizende Minstreel', 'Cultisten delen Ruïnes uit en spelen elkaar door. Ruim je eigen rommel op met Jager-Verzamelaar.'],
 ['Piratenbaai', 'Piraat,Zeerover,Matroos,Blokkade', 'Een spel vol zeeschuimers: val schatten en bevoorrading aan, en speel met Matroos een nieuwe duurzame kaart meteen.'],
 ['Spookschip', 'Piratenschip,Beurzensnijder,De Vliegende Hollander,Vuurtoren', 'Aanvallen van alle kanten. Vuurtoren is je enige veilige haven.'],
].map(([name, cards, why]) => ({name, cards:cards.split(','), why}));
if (typeof module !== 'undefined') module.exports = {CARDS, COMBOS, SETS};
