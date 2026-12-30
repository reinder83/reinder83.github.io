// Wat een kaart geeft, als label. K kaart, A actie, B aanschaf, G geld (+), W waarde van een geldkaart, P punten.
// C geldkist, D dorpsbewoner, F dienst, V puntenfiche, S zon van de Profetie, X schuld. * = hangt ervan af.
// Eerst wat je altijd krijgt, na ? wat je soms krijgt of kiest, na > wat je volgende beurt krijgt.
const BONUS = Object.fromEntries(`Kelder|A1 ? K*
Slotgracht|K2
Dorp|K1 A2
Tuinen|P*
Militie|G2
Geldschieter|? G3
Smidse|K3
Raadszaal|K4 B1
Festival|A2 B1 G2
Laboratorium|K2 A1
Bibliotheek|K*
Markt|K1 A1 B1 G1
Heks|K2
Raadsheer|G2
Spion|K1 A1
Houthakker|B1 G2
Voorbode|K1 A1
Koopman|K1 A1 ? G1
Wilddief|K1 A1 G1
Cipier|K1 A1
Vazal|G2
Baron|B1 ? G4
Brug|B1 G1
Samenzweerder|G2 ? K1 A1
Binnenplaats|K3
Hertog|P*
Harem|W2 P2
IJzergieterij|? K1 A1 G1
Maskerade|K2
Mijndorp|K1 A2 ? G2
Dienaar|A1 ? K4 G2
Adel|P2 ? K3 A2
Pion|? K1 A1 B1 G1
Sloppenwijk|A2 ? K2
Lakei|? K2 G2
Oplichter|G2
Folteraar|K3
Opwaardering|K1 A1
Wensput|K1 A1
Kopersmid|G*
Grote Zaal|K1 A1 P1
Verkenner|A1
Geheime Kamer|? K2 G*
Tolheffing|? K2 A2 G2
Makelaar|? A1 B1 G3
Diplomaat|K2 ? A2
Voyeur|A1
Molen|K1 A1 P1 ? G2
Patrouille|K3
Geheime Doorgang|K2 A1
Bandietenkamp|K1 A2
Gewelven|? K3
Graaf|? G3
Vals Geld|W1 B1
Cultist|K2 ? K3
Dodenkar|G5
Feodum|P*
Jager-Verzamelaar|A1 B1 ? G*
Vesting|K1 A2
Jachtvelden|K4
Metaalhandelaar|K1 A1 ? K1 A1 G1
Opkoper|K1 A1 G1
Marktplein|K1 A1 B1
Toverfeeks|A1 G2
Armenhuis|G*
Ratten|K1 A1 ? K1
Wederopbouw|A1
Schurk|G2
Wijsgeer|A1
Scharrelaar|G2
Schildknaap|G1 ? A2 B2
Berghok|B1 ? K* G*
Straatjongen|K1 A1
Landloper|K1 A1
Reizende Minstreel|K1 A2
Bazaar|K1 A2 G1
Karavaan|K1 A1 > K1
Beurzensnijder|G2
Vissersdorp|A2 G1 > A1 G1
Haven|K1 A1
Eiland|P2
Vuurtoren|A1 G1 > G1
Uitkijk|A1
Handelsschip|G2 > G2
Inheems Dorp|A2
Afvalverwerker|B1 G*
Strateeg|> K5 A1 B1
Schatkamer|K1 A1 G1
Pakhuis|K3 A1
Scheepswerf|K2 B1 > K2 B1
Embargo|G2
De Vliegende Hollander|K2
Navigator|G2
Parelduiker|K1 A1
Piratenschip|? G*
Sextant|W1 B1 > W1 B1
Aap|? K1 > K1
Zeekaart|K1 A1
Matroos|A1 > G2
Getijdenpoelen|K3 A1
Zeerover|G2 > K1
Zeekol|K2 > K2
Koper|W1
Zilver|W2
Goud|W3
Landgoed|P1
Hertogdom|P3
Provincie|P6
Vloek|P-1
Buit|W3
Krankzinnige|A2 ? K*
Huurling|? K2 G2
Necropolis|A2
Verwilderd Landgoed|? K1`.split('\n').map(l => l.split('|')));
const BONUSNAAM = {K:['kaart','kaarten','d'], A:['actie','acties','v'], B:['aanschaf','aanschaf','b'], G:['geld','geld','Geld'], W:['geld','geld','Geld'], P:['punt','punten','Overwinning'],
 C:['geldkist','geldkisten','b'], D:['dorpsbewoner','dorpsbewoners','v'], F:['dienst','diensten','F'], V:['puntenfiche','puntenfiches','Overwinning'], S:['zon','zonnen','S'], X:['schuld','schuld','X']};
const badge = (code, extra = '') => { const [one, more, icon] = BONUSNAAM[code[0]], n = code.slice(1);
  const text = n === '*' ? (code[0] === 'P' ? more : '+ ' + more) : ('WPX'.includes(code[0]) ? '' : code[0] === 'S' ? '-' : '+') + n + ' ' + (Math.abs(n) === 1 ? one : more);
  return `<i class="b${code[0]}${extra}"><svg viewBox="0 0 48 48" fill="currentColor" fill-rule="evenodd" aria-hidden="true">${EMBLEEM[icon]}</svg>${text}</i>`; };
const bonus = c => { const [rest, later = ''] = (BONUS[c.name] || '').split('>'), [now, maybe = ''] = rest.split('?');
  const row = (codes, label, cls) => { const l = codes.trim().split(' ').filter(Boolean); return l.length ? `<span class="bon">${label ? `<em>${label}</em>` : ''}${l.map(x => badge(x, cls)).join('')}</span>` : ''; };
  return row(now, '', '') + row(maybe, 'mogelijk', ' maybe') + row(later, 'volgende beurt', ''); };
if (typeof module !== 'undefined') module.exports = {BONUS};
