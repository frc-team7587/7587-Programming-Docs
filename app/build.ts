import { readFileSync, writeFileSync } from 'node:fs';

type Guide = { title: string; note: string; href: string };
type Section = { id: string; vendor: string; title: string; model: string; intro: string; guides: Guide[] };
const repo = 'https://github.com/frc-team7587/7587-Programming-Docs';
const notes = repo + '/blob/main/Kraken/';
const sections: Section[] = [
  { id: 'kraken', vendor: 'CTRE / Phoenix 6', title: 'Kraken motors', model: 'KRAKEN X60', intro: 'Configure a Talon FX, understand current limits, and bring a Kraken into robot code.', guides: [
    { title: 'Configure a motor', note: 'Team notes on creating a configuration and applying it to the controller.', href: notes + 'configuring%20the%20motor/configuringTheMotorFunctions.md' },
    { title: 'Talon FX settings', note: 'Look up configuration groups for motor output, current limits, voltage, and feedback.', href: notes + 'talon%20fx%20configuration%20settings/talonFXConfigurationSettings.md' },
    { title: 'Phoenix 6 Java API', note: 'Browse TalonFX methods and their parameters in the CTRE reference.', href: 'https://api.ctr-electronics.com/phoenix6/stable/java/com/ctre/phoenix6/hardware/TalonFX.html' }
  ] },
  { id: 'rev', vendor: 'REV Robotics / REVLib', title: 'REV motors', model: 'NEO + SPARK MAX', intro: 'Get started with NEO brushless motors, SPARK MAX controllers, and REVLib for Java.', guides: [
    { title: 'NEO motor reference', note: 'Find motor specifications and encoder information for the NEO.', href: 'https://www.revrobotics.com/rev-21-1650/' },
    { title: 'SPARK MAX controller', note: 'Find controller specifications, connections, and setup resources.', href: 'https://www.revrobotics.com/rev-11-2158/' },
    { title: 'REVLib programming', note: 'Use the REV software guide when adding motor control to a robot project.', href: 'https://docs.revrobotics.com/revlib' }
  ] }
];

// Stylized hardware identifiers for the two library covers.
function motor(id: string): string {
  const rev = id === 'rev';
  const fins = Array.from({ length: 9 }, (_, i) => {
    const x = 124 + i * 8;
    return '<path d="M' + x + ' 43q21 0 30 17v54q-8 18-30 18" fill="none" stroke="#777d82" stroke-width="2"/>';
  }).join('');
  return `<svg viewBox="0 0 330 175" aria-hidden="true" class="motor">
    <defs><linearGradient id="body-${id}" x2="0" y2="1" gradientUnits="objectBoundingBox" gradientTransform="rotate(0)"><stop stop-color="#d1d5d8"/><stop offset=".26" stop-color="#777e85"/><stop offset=".52" stop-color="#42484f"/><stop offset="1" stop-color="#20272c"/></linearGradient></defs>
    <g transform="rotate(-18 166 90)"><path d="M206 66c30-12 45 9 73-3m-73 10c33-10 42 16 76 1" fill="none" stroke="#707578" stroke-width="4"/>
    <path d="M112 43h90c40 0 40 89 0 89h-90z" fill="url(#body-${id})" stroke="#242a30" stroke-width="3"/>
    ${rev ? '<path d="M144 45h21v84h-21z" fill="#e69a47"/><path d="M170 45h5v84h-5z" fill="#e69a47"/>' : fins}
    <ellipse cx="115" cy="87" rx="34" ry="45" fill="#939ba1" stroke="#32383e" stroke-width="4"/><ellipse cx="113" cy="87" rx="25" ry="34" fill="#474e55"/>
    <ellipse cx="111" cy="87" rx="13" ry="18" fill="#b9c0c5"/><path d="M74 81h37q8 5 0 13H74z" fill="#a2aab1" stroke="#555d63"/><ellipse cx="74" cy="87.5" rx="4" ry="7" fill="#d8dce0"/>
    <g fill="#333b42"><circle cx="114" cy="49" r="3"/><circle cx="115" cy="125" r="3"/><circle cx="89" cy="71" r="3"/><circle cx="139" cy="102" r="3"/></g></g></svg>`;
}

const css = readFileSync(new URL('style.css', import.meta.url), 'utf8');
const cards = sections.map(s => `<article id="${s.id}" class="card ${s.id}"><div class="cover"><span>${s.model}</span>${motor(s.id)}</div><div class="content"><small>${s.vendor}</small><h2>${s.title}</h2><p>${s.intro}</p><details><summary>Explore guides</summary><ul>${s.guides.map(g => `<li><a href="${g.href}">${g.title} ↗</a><p>${g.note}</p></li>`).join('')}</ul></details></div></article>`).join('');
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Programming handbook · Team 7587</title><style>${css}</style></head><body>
<header><div class="wrap bar"><a class="brand" href="#top"><b>7587</b> Programming</a><nav aria-label="Main navigation"><a href="#library">Motor library</a><a href="${repo}">GitHub ↗</a></nav></div></header>
<main id="top" class="wrap"><section class="hero"><div><small>FRC Team 7587</small><h1>Programming<br>handbook<span>.</span></h1><p>Motor setup, controller configuration, and Java references for the team.</p></div><div class="plate" aria-hidden="true"><i></i><strong>7587</strong><label>PROGRAMMING DIVISION</label></div></section>
<section id="library" aria-labelledby="library-title"><div class="section-title"><h2 id="library-title">Motor library</h2><span>02 platforms</span></div><div class="cards">${cards}</div></section></main>
<footer class="wrap">TEAM 7587 <span>/</span> PROGRAMMING HANDBOOK</footer></body></html>`;
writeFileSync(new URL('index.html', import.meta.url), html);
