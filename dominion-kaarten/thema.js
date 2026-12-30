// Kleur van de kaartrand en een eigen embleem, allebei op basis van de soort.
const KLEUR={Geld:'#dba92b',Overwinning:'#5b9440',Reactie:'#4a80c0',Duurzaam:'#dd7b2a',Vloek:'#7b4896',Ruïne:'#80603f',Onderdak:'#b04a30',Nacht:'#3d3d5c',Reserve:'#b3854a',Gebeurtenis:'#8a909c',Bezienswaardigheid:'#3f8068',Project:'#b35c45',Spoor:'#6d9fb8',Bondgenoot:'#b8994f',Eigenschap:'#8f6399',Profetie:'#3c7a92',Gunst:'#d0a640',Spreuk:'#5c3a75',Status:'#7a6a80',Artefact:'#a8793a',Actie:'#a39a88'};
function frame(types){let k=Object.keys(KLEUR).filter(t=>types.includes(t));
  if(k.length>1&&!k.includes('Overwinning'))k=k.filter(t=>t!=='Actie');
  k=k.slice(0,2);
  return `--f:${KLEUR[k[0]]||KLEUR.Actie};--g:${KLEUR[k[1]||k[0]]||KLEUR.Actie}`}
const EMBLEEM={
 Vloek:'<path d="M24 5C13 5 7 12 7 21c0 6 3 10 7 12v8h5v-4h3v4h4v-4h3v4h5v-8c4-2 7-6 7-12 0-9-6-16-17-16zM17 18a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm14 0a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/>',
 Ruïne:'<path d="M8 42V12l5 4 3-6 5 9 4-3 2 10 6 2 1 6 6 3v5z"/>',
 Onderdak:'<path d="M24 7L4 24h6v18h10V30h8v12h10V24h6z"/>',
 Aanval:'<path d="M5 4l5 1 24 24-4 4L6 9zM43 4l-5 1-24 24 4 4L42 9z"/><path d="M26 35l10-10 3 3-3 4 7 7-4 4-7-7-3 3zM22 35L12 25l-3 3 3 4-7 7 4 4 7-7 3 3z"/>',
 Duurzaam:'<path d="M12 4h24v5h-3c0 8-4 11-6 15 2 4 6 7 6 15h3v5H12v-5h3c0-8 4-11 6-15-2-4-6-7-6-15h-3z"/>',
 Reactie:'<path d="M24 4l17 5v13c0 11-7 18-17 22C14 40 7 33 7 22V9zM22 12v9h-8v4h8v11h4V25h8v-4h-8v-9z"/>',
 Geld:'<path d="M31 6a12 12 0 1 1-3 23.600A15 15 0 0 0 19.500 15 12 12 0 0 1 31 6z"/><path d="M16 18a12 12 0 1 1 0 24 12 12 0 0 1 0-24zM16 23l-5 7 5 7 5-7z"/>',
 Overwinning:'<path d="M6 42V12h6v5h5v-5h5v5h4v-5h5v5h5v-5h6v30H29v-9a5 5 0 0 0-10 0v9z"/>',
 Nacht:'<path d="M30 5a20 20 0 1 0 13 28A17 17 0 0 1 30 5z"/>',
 L:'<path d="M9 6h27c4 0 6 3 6 7h-7v23c0 4-2 6-6 6H12c-4 0-6-3-6-7h6V12c0-3-1-5-3-6zM18 14v3h12v-3zm0 7v3h12v-3zm0 7v3h8v-3z"/>',
 F:'<path d="M24 42L8 26c-9-11 7-24 16-12 9-12 25 1 16 12z"/>',
 S:'<path d="M24 13a11 11 0 1 1 0 22 11 11 0 0 1 0-22zM22 2h4v8h-4zm0 36h4v8h-4zM2 22h8v4H2zm36 0h8v4h-8zM7 10l3-3 6 6-3 3zm25 25l3-3 6 6-3 3zM38 7l3 3-6 6-3-3zM13 32l3 3-6 6-3-3z"/>',
 X:'<path d="M14 5h20l11 19-11 19H14L3 24zm1 16v6h18v-6z"/>',
 v:'<path d="M16 12L2 25h4v17h20V25h4zM13 31h6v11h-6z"/><path d="M34 17l-7 6 6 5v14h11V27h3z"/>',
 d:'<path d="M5 14l15-5 1 2-6 27-2 1z"/><path d="M23 7l19 4-6 31-19-4zM30 17l-5 7 3 8 5-7z"/>',
 t:'<path d="M25 4c2 9 13 13 13 25 0 8-6 15-14 15S10 37 10 30c0-6 4-9 6-14 2 2 3 4 3 7 5-5 7-11 6-19z"/>',
 b:'<path d="M16 5h16l-4 7H20zM19 14h10c8 4 12 11 12 18 0 8-6 11-17 11S7 40 7 32c0-7 4-14 12-18z"/>',
 Actie:'<path d="M6 12l9 9 9-14 9 14 9-9-4 23H10zM10 38h28v4H10z"/>'};
const LIGT=['Gebeurtenis','Bezienswaardigheid','Project','Spoor','Bondgenoot','Eigenschap','Profetie','Gunst','Spreuk','Status','Artefact'];
const emblem=(types,roles='')=>{const k=types.some(t=>LIGT.includes(t))?'L':['Vloek','Ruïne','Onderdak','Aanval','Nacht','Duurzaam','Reactie','Geld','Overwinning'].find(t=>types.includes(t))||[...'vtdb'].find(r=>roles.includes(r))||'Actie';
  return `<svg viewBox="0 0 48 48" fill="currentColor" fill-rule="evenodd" aria-hidden="true">${EMBLEEM[k]}</svg>`};
// Elke doos een eigen kleur (style.css, .set) en symbool.
const DOOS={
 basis:'<path d="M6 42V12h6v5h5v-5h5v5h4v-5h5v5h5v-5h6v30H29v-9a5 5 0 0 0-10 0v9z"/>',
 intrige:'<path d="M4 13c13-5 27-5 40 0 1 14-6 24-20 24S3 27 4 13zM11 21c2 6 8 6 10 2-3-3-7-4-10-2zm26 0c-3-2-7-1-10 2 2 4 8 4 10-2z"/>',
 donker:'<path d="M25 2c2 6 10 9 10 17 0 6-5 9-11 9s-11-3-11-9c0-4 3-6 4-10 2 1 3 3 3 5 3-3 5-7 5-12z"/><path d="M16 30h16l-5 16h-6z"/>',
 zeilen:'<path d="M23 4v26H7C12 23 17 14 23 4zM27 8c7 5 12 13 13 22H27zM4 34h40c-2 6-6 9-11 9H14c-5 0-8-3-10-9z"/>',
 alchemisten:'<path d="M18 4h12v4h-2v11l12 19c2 4 0 6-4 6H12c-4 0-6-2-4-6l12-19V8h-2zM19 27l-5 9h20l-5-9z"/>',
 welvaart:'<path d="M4 12l10 9 10-15 10 15 10-9-5 24H9zM9 39h30v5H9z"/>',
 overvloed:'<path d="M24 14c4-6 18-5 18 8 0 11-8 22-13 22-2 0-3-1-5-1s-3 1-5 1C14 44 6 33 6 22 6 9 20 8 24 14zM24 12c0-5 3-9 8-9 0 5-3 9-8 9z"/>',
 gilden:'<path d="M8 6h24l8 6v6H30v4h-8v-4H8zM22 24h8v21h-8z"/>',
 achterland:'<path d="M2 42l14-26 8 14 7-10 15 22zM36 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"/>',
 avonturen:'<path d="M24 3a21 21 0 1 1 0 42 21 21 0 0 1 0-42zM35 13l-15 7-7 15 15-7zM24 21a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/>',
 keizerrijken:'<path d="M24 3l20 10v4H4v-4zM8 20h6v17H8zm13 0h6v17h-6zm13 0h6v17h-6zM4 40h40v5H4z"/>',
 nocturne:'<path d="M30 5a20 20 0 1 0 13 28A17 17 0 0 1 30 5z"/>',
 renaissance:'<path d="M24 5c12 0 20 7 20 17 0 7-5 10-11 10h-4c-3 0-3 3-2 5 1 3 0 6-4 6C12 43 4 35 4 24S12 5 24 5zM15 17a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm9-6a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm10 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>',
 menagerie:'<path d="M24 23c7 0 14 9 14 15 0 7-8 6-14 4-6 2-14 3-14-4 0-6 7-15 14-15zM8 16a4 6 0 1 1 0 12 4 6 0 0 1 0-12zm32 0a4 6 0 1 1 0 12 4 6 0 0 1 0-12zM17 6a5 7 0 1 1 0 14 5 7 0 0 1 0-14zm14 0a5 7 0 1 1 0 14 5 7 0 0 1 0-14z"/>',
 bondgenoten:'<path d="M24 42L8 26c-9-11 7-24 16-12 9-12 25 1 16 12z"/>',
 plunderen:'<path d="M12 8h24c5 0 8 4 8 9v4H28v-3h-8v3H4v-4c0-5 3-9 8-9zM4 24h16v5h8v-5h16v17H4z"/>',
 risingsun:'<path d="M12 32a12 12 0 0 1 24 0zM3 35h42v4H3zM22 6h4v9h-4zM6 14l3-3 7 7-3 3zm33-3l3 3-7 7-3-3z"/>',
 promo:'<path d="M24 3l6 14 15 1-12 10 4 15-13-8-13 8 4-15L3 18l15-1z"/>'};
const doos=(set,extra='')=>`<span class="set s-${set}"><svg viewBox="0 0 48 48" fill="currentColor" fill-rule="evenodd" aria-hidden="true">${DOOS[set]}</svg>${SETS[set]}${extra}</span>`;
