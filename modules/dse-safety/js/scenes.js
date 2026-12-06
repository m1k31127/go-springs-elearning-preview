/* G&O Springs — DSE: simple SVG illustrations (hand-built, no photos) */
window.GOScenes = (function () {
  var RED = "#C60231", CH = "#1D1D1B", SKIN = "#E3B393", HAIR = "#2b2623", TROUS = "#34343a";

  function person(m) {
    var s = "";
    var lean = m === "messy";
    var hip = [170, 330], sh = lean ? [232, 204] : [178, 195], head = lean ? [262, 154] : [196, 140];
    var elbow = lean ? [300, 262] : [205, 285], hand = lean ? [410, 290] : [346, 290];
    var knee = [300, 326], ankle = [305, 448];
    // legs
    s += '<line x1="' + hip[0] + '" y1="327" x2="' + knee[0] + '" y2="326" stroke="' + TROUS + '" stroke-width="26" stroke-linecap="round"/>';
    s += '<line x1="' + knee[0] + '" y1="' + knee[1] + '" x2="' + ankle[0] + '" y2="' + ankle[1] + '" stroke="' + TROUS + '" stroke-width="20" stroke-linecap="round"/>';
    s += '<path d="M290 450 h44 a8 8 0 0 1 8 8 v4 h-52z" fill="' + CH + '"/>';
    // torso
    s += '<line x1="' + hip[0] + '" y1="' + hip[1] + '" x2="' + sh[0] + '" y2="' + sh[1] + '" stroke="' + RED + '" stroke-width="52" stroke-linecap="round"/>';
    // neck + head
    s += '<line x1="' + sh[0] + '" y1="' + sh[1] + '" x2="' + (head[0] - 2) + '" y2="' + (head[1] + 20) + '" stroke="' + SKIN + '" stroke-width="16" stroke-linecap="round"/>';
    s += '<circle cx="' + head[0] + '" cy="' + head[1] + '" r="30" fill="' + SKIN + '"/>';
    s += '<path d="M' + (head[0] - 31) + ' ' + (head[1] + 2) + ' a31 31 0 0 1 56 -20 q-20 -2 -34 12 q-8 6 -22 8z" fill="' + HAIR + '"/>';
    s += '<circle cx="' + (head[0] + 17) + '" cy="' + (head[1] - 4) + '" r="3.4" fill="' + CH + '"/>';
    s += '<path d="M' + (head[0] + 22) + ' ' + (head[1] + 14) + ' q6 3 10 0" stroke="' + CH + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    // arm
    s += '<line x1="' + sh[0] + '" y1="' + (sh[1] + 4) + '" x2="' + elbow[0] + '" y2="' + elbow[1] + '" stroke="' + RED + '" stroke-width="20" stroke-linecap="round"/>';
    s += '<line x1="' + elbow[0] + '" y1="' + elbow[1] + '" x2="' + hand[0] + '" y2="' + hand[1] + '" stroke="' + SKIN + '" stroke-width="14" stroke-linecap="round"/>';
    s += '<circle cx="' + hand[0] + '" cy="' + hand[1] + '" r="8" fill="' + SKIN + '"/>';
    return s;
  }

  function chair(m) {
    var seatEnd = m === "messy" ? 318 : 285;
    var s = "";
    s += '<rect x="186" y="352" width="10" height="90" fill="#555"/>';
    s += '<path d="M118 448 H274" stroke="#444" stroke-width="8" stroke-linecap="round"/>';
    s += '<circle cx="124" cy="458" r="8" fill="' + CH + '"/><circle cx="268" cy="458" r="8" fill="' + CH + '"/><circle cx="196" cy="460" r="7" fill="' + CH + '"/>';
    s += '<rect x="94" y="204" width="18" height="136" rx="9" fill="#3b3b3b"/>';
    s += '<rect x="108" y="300" width="14" height="40" fill="#3b3b3b"/>';
    return { base: s, seat: '<rect x="108" y="336" width="' + (seatEnd - 108) + '" height="18" rx="9" fill="#2a2a2a"/>' };
  }

  function desk() {
    return '<rect x="296" y="300" width="494" height="14" rx="2" fill="#B79A74"/><rect x="744" y="314" width="14" height="148" fill="#9d8160"/><rect x="296" y="314" width="460" height="6" fill="#8b7352"/>';
  }

  function bg() {
    return '<rect width="800" height="500" fill="#F3F3F2"/><rect y="462" width="800" height="38" fill="#DAD9D5"/><rect y="460" width="800" height="3" fill="#C9C8C3"/>' +
      '<path d="M0 0H800" stroke="#e5e5e2"/><g opacity=".6"><rect x="30" y="30" width="2" height="1" fill="#fff"/></g>';
  }

  function good(guides) {
    var s = '<svg class="scene-svg" viewBox="0 0 800 500" role="img" aria-label="Side view of a person at a desk with a monitor, keyboard and mouse">';
    s += bg();
    // ceiling light
    s += '<polygon points="400,34 500,34 560,200 340,200" fill="#FFF6D6" opacity=".5"/><rect x="380" y="24" width="140" height="12" rx="4" fill="#cfcfca"/><rect x="392" y="30" width="116" height="6" rx="3" fill="#fff7d9"/>';
    var c = chair("good");
    s += c.base + person("good") + c.seat + desk();
    // keyboard + mouse
    s += '<rect x="322" y="292" width="92" height="8" rx="3" fill="#4a4a48"/>';
    s += '<ellipse cx="438" cy="296" rx="13" ry="5" fill="#2e2e2c"/>';
    // monitor
    s += '<ellipse cx="506" cy="298" rx="36" ry="4" fill="#3a3a38"/><rect x="501" y="244" width="10" height="54" fill="#4b4b49"/>';
    s += '<rect x="498" y="134" width="14" height="116" rx="4" fill="' + CH + '"/><rect x="494" y="138" width="6" height="108" rx="2" fill="#8fc2ee" opacity=".9"/>';
    if (guides) {
      s += '<g class="guides">';
      s += '<line x1="230" y1="134" x2="496" y2="134" stroke="' + RED + '" stroke-width="2" stroke-dasharray="6 5"/><text x="300" y="124" class="gl">Eyes level with top of screen</text>';
      s += '<line x1="230" y1="102" x2="496" y2="102" stroke="' + CH + '" stroke-width="2"/><path d="M230 102l9-5v10zM496 102l-9-5v10z" fill="' + CH + '"/><text x="300" y="92" class="gl">About an arm\'s length</text>';
      s += '<line x1="205" y1="285" x2="350" y2="285" stroke="#1B6B45" stroke-width="2" stroke-dasharray="4 4"/><text x="258" y="272" class="gl g">Forearms ~ horizontal</text>';
      s += '<rect x="286" y="332" width="12" height="10" fill="none" stroke="' + RED + '" stroke-width="2" rx="2"/><text x="190" y="392" class="gl" text-anchor="end"></text>';
      s += '</g>';
    }
    s += '</svg>';
    return s;
  }

  function messy() {
    var s = '<svg class="scene-svg" viewBox="0 0 800 500" role="img" aria-label="An untidy workstation with several hazards">';
    s += bg();
    // window right
    s += '<rect x="656" y="116" width="134" height="170" fill="#CFE5F5"/><rect x="656" y="116" width="134" height="170" fill="none" stroke="' + CH + '" stroke-width="6"/><line x1="723" y1="116" x2="723" y2="286" stroke="' + CH + '" stroke-width="4"/><line x1="656" y1="200" x2="790" y2="200" stroke="' + CH + '" stroke-width="4"/>';
    s += '<circle cx="740" cy="150" r="22" fill="#FFF3B0"/><circle cx="740" cy="150" r="40" fill="#FFF3B0" opacity=".35"/>';
    s += '<polygon points="656,140 568,100 568,222 656,268" fill="#FFF3B0" opacity=".45"/>';
    // inset closeup
    s += '<g><rect x="12" y="12" width="140" height="102" rx="8" fill="#efeeec" stroke="' + CH + '" stroke-width="3"/>';
    s += '<rect x="20" y="20" width="124" height="80" fill="#1d3f9a"/>';
    s += '<g fill="#e5242f"><rect x="28" y="30" width="80" height="6"/><rect x="28" y="44" width="96" height="6"/><rect x="28" y="58" width="64" height="6"/><rect x="28" y="72" width="88" height="6"/></g>';
    s += '<g fill="#fff" opacity=".28"><ellipse cx="60" cy="46" rx="14" ry="8"/><ellipse cx="108" cy="70" rx="12" ry="6"/><ellipse cx="82" cy="86" rx="16" ry="5"/></g>';
    s += '<g stroke="#fff" opacity=".4"><line class="flick" x1="20" y1="38" x2="144" y2="38"/><line class="flick f2" x1="20" y1="62" x2="144" y2="62"/></g>';
    s += '<text x="82" y="130" font-size="11" font-weight="700" text-anchor="middle" fill="#636363" font-family="Raleway,sans-serif">SCREEN CLOSE-UP</text></g>';
    var c = chair("messy");
    s += c.base + person("messy") + desk();
    // keyboard far, mouse, papers
    s += '<rect x="372" y="292" width="86" height="8" rx="3" fill="#4a4a48"/><ellipse cx="478" cy="296" rx="13" ry="5" fill="#2e2e2c"/>';
    s += '<g><rect x="498" y="295" width="46" height="5" fill="#fff" stroke="#bbb"/><rect x="502" y="291" width="42" height="4" fill="#fafafa" stroke="#ccc"/></g>';
    // books + monitor high
    s += '<rect x="548" y="276" width="82" height="12" fill="#2F5D8A"/><rect x="552" y="264" width="76" height="12" fill="#7a2230"/><rect x="546" y="288" width="86" height="12" fill="#3a6b4a"/>';
    s += '<rect x="585" y="215" width="10" height="50" fill="#4b4b49"/><ellipse cx="590" cy="262" rx="30" ry="4" fill="#3a3a38"/>';
    s += '<rect x="584" y="84" width="14" height="132" rx="4" fill="' + CH + '"/><rect x="580" y="88" width="6" height="124" rx="2" fill="#8fc2ee" opacity=".95"/>';
    s += '<ellipse cx="583" cy="140" rx="9" ry="40" fill="#fff" opacity=".7"/>';
    // seat on top of legs
    s += c.seat;
    // boxes
    s += '<rect x="330" y="400" width="96" height="62" fill="#B7926A" stroke="#8a6b46" stroke-width="2"/><rect x="420" y="418" width="70" height="44" fill="#C7A27A" stroke="#8a6b46" stroke-width="2"/><line x1="330" y1="418" x2="426" y2="418" stroke="#8a6b46"/>';
    s += '</svg>';
    return s;
  }
  return { good: good, messy: messy };
})();
