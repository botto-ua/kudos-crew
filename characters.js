// The crew. Each character is drawn from the same base (body, neck, head, face) plus its own layers:
// `back` sits behind the head (long hair), `front` sits on top (hats, mohawks, glasses), `outfit` on the torso.
// Every drawing uses viewBox 0 0 200 240; the picker crops it to the head.

const FACE = {
  eyes: (c) => `
    <g class="eyes" fill="${c.eye || "#2b1d16"}">
      <ellipse cx="82" cy="106" rx="5" ry="6.5"/><ellipse cx="118" cy="106" rx="5" ry="6.5"/>
      <circle cx="84" cy="103.5" r="1.6" fill="#fff"/><circle cx="120" cy="103.5" r="1.6" fill="#fff"/>
    </g>`,
  brows: (c, angle = 0) => `
    <g stroke="${c.browColor}" stroke-width="4" stroke-linecap="round" fill="none">
      <path d="M72 ${93 - angle} Q82 ${88 - angle} 91 ${92 + angle}"/>
      <path d="M109 ${92 + angle} Q118 ${88 - angle} 128 ${93 - angle}"/>
    </g>`,
  mouth: () => `
    <path class="mouth-closed" d="M88 129 Q100 139 112 129" stroke="#5a2a22" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <g class="mouth-open">
      <path d="M85 126 Q100 154 115 126 Z" fill="#4a1a1a"/>
      <path d="M92 140 Q100 136 108 140 Q100 148 92 140 Z" fill="#e0707a"/>
      <path d="M87 127 L113 127 L111 131 L89 131 Z" fill="#fff"/>
    </g>`,
  cheeks: (c) => `<g fill="${c.cheek}" opacity=".35"><ellipse cx="70" cy="122" rx="8" ry="5"/><ellipse cx="130" cy="122" rx="8" ry="5"/></g>`,
};

function base(c, { outfit = "", back = "", front = "", face = "", brow = 0, neck = "" } = {}) {
  return `
  <svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    ${back}
    <path d="M28 240 Q30 176 100 170 Q170 176 172 240 Z" fill="${c.shirt}"/>
    ${outfit}
    <rect x="87" y="138" width="26" height="38" rx="10" fill="${c.skin}"/>
    <path d="M87 150 Q100 162 113 150 L113 160 Q100 168 87 160 Z" fill="#000" opacity=".12"/>
    ${neck}
    <circle cx="54" cy="110" r="9" fill="${c.skin}"/><circle cx="146" cy="110" r="9" fill="${c.skin}"/>
    <ellipse cx="100" cy="104" rx="46" ry="50" fill="${c.skin}"/>
    ${FACE.cheeks(c)}
    ${FACE.eyes(c)}
    ${FACE.brows(c, brow)}
    <path d="M97 112 Q100 120 104 117" stroke="#000" stroke-opacity=".25" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    ${FACE.mouth()}
    ${face}
    ${front}
  </svg>`;
}

const CHARACTERS = [
  {
    id: "punk",
    name: "Spike",
    vibe: "Punk rocker",
    accent: "#9be34a",
    sparks: ["!", "★", "✚"],
    colors: { skin: "#f1c6a6", shirt: "#1b1b1f", browColor: "#3a5f12", cheek: "#e0607a" },
    draw(c) {
      return base(c, {
        outfit: `
          <path d="M84 172 L100 214 L116 172 Z" fill="#f4f1ea"/>
          <path d="M84 172 L72 240 L58 240 Q60 190 84 172 Z M116 172 L128 240 L142 240 Q140 190 116 172 Z" fill="#2c2c33"/>
          <g fill="#c9ccd4"><circle cx="66" cy="200" r="3"/><circle cx="62" cy="214" r="3"/><circle cx="134" cy="200" r="3"/><circle cx="138" cy="214" r="3"/></g>
          <text x="100" y="206" font-size="13" font-weight="900" text-anchor="middle" fill="#d4325a" font-family="Impact, sans-serif">A</text>`,
        front: `
          <path d="M80 70 L84 18 L92 62 L98 6 L104 60 L112 14 L116 62 L124 26 L122 72 Q100 60 80 70 Z" fill="${this.accent}"/>
          <path d="M64 88 Q66 66 82 64 L80 80 Z M136 88 Q134 66 118 64 L120 80 Z" fill="#3a5f12" opacity=".55"/>`,
        face: `
          <circle cx="146" cy="121" r="4" fill="none" stroke="#c9ccd4" stroke-width="2.5"/>
          <path d="M51 116 l3 10 M49 117 l8 6" stroke="#c9ccd4" stroke-width="2"/>
          <path d="M102 118 a3.5 3.5 0 1 1 -1 0" fill="none" stroke="#c9ccd4" stroke-width="2"/>`,
        brow: 3,
      });
    },
    lines: [
      "THAT TAKE RIPPED. Don't fix it. Never fix it.",
      "Three chords and the truth, mate. You've got both.",
      "Loud, fast and yours. That's the whole rulebook.",
      "Mistakes are just attitude you didn't plan for.",
      "If the meters aren't red, are you even trying?",
      "Stick it to the click track. Respectfully.",
      "{time} of pure noise. I'm so proud.",
      "Print it raw. Polish is for shoes.",
    ],
  },
  {
    id: "metal",
    name: "Thrash",
    vibe: "Metal hesher",
    move: "bang",
    accent: "#ff5a36",
    sparks: ["⚡", "✦", "†"],
    colors: { skin: "#e9b894", shirt: "#121214", browColor: "#1a1210", cheek: "#c4505a" },
    draw(c) {
      return base(c, {
        back: `<path d="M52 92 Q44 40 100 40 Q156 40 148 92 Q160 160 170 228 L138 236 Q134 180 124 160 L76 160 Q66 180 62 236 L30 228 Q40 160 52 92 Z" fill="#3b2a20"/>`,
        outfit: `
          <path d="M100 186 L92 204 L101 204 L95 222 L112 198 L102 198 L108 186 Z" fill="${this.accent}"/>
          <path d="M70 182 Q100 228 130 182" fill="none" stroke="#2a2a2f" stroke-width="3"/>`,
        front: `<path d="M56 96 Q54 52 100 50 Q146 52 144 96 Q132 70 116 66 Q108 80 100 72 Q90 80 82 66 Q66 72 56 96 Z" fill="#3b2a20"/>`,
        face: `
          <path d="M78 126 Q86 166 100 168 Q114 166 122 126 Q114 140 100 140 Q86 140 78 126 Z" fill="#2a1d18"/>
          <path d="M88 130 Q100 138 112 130" stroke="#2a1d18" stroke-width="5" fill="none"/>`,
        brow: -4,
      });
    },
    lines: [
      "That riff just summoned something. In a good way.",
      "BRUTAL. Absolutely brutal. Ten skulls out of ten.",
      "Your low end could crack a mountain.",
      "Headbanging over here. Neck's gone. Worth it.",
      "{time} in the forge. The steel is getting sharp.",
      "Double-kick of approval: BADUM-BADUM-BADUM.",
      "Raise the horns. This session rules.",
      "More gain? No. You nailed it. (Okay, a little more gain.)",
    ],
  },
  {
    id: "country",
    name: "Dusty",
    vibe: "Country singer",
    accent: "#e2a84b",
    sparks: ["★", "✶", "♪"],
    colors: { skin: "#d9a07a", shirt: "url(#plaid)", browColor: "#5a3a1c", cheek: "#d0505a" },
    draw(c) {
      return base(c, {
        back: `
          <defs><pattern id="plaid" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="#b3312f"/><rect width="20" height="6" fill="#7e1f1e"/>
            <rect width="6" height="20" fill="#7e1f1e" opacity=".8"/><rect y="13" width="20" height="2" fill="#f0d9b0" opacity=".5"/>
          </pattern></defs>`,
        outfit: `
          <path d="M100 172 L92 240 M100 172 L108 240" stroke="#5c1716" stroke-width="2"/>
          <g fill="#f0d9b0"><circle cx="100" cy="196" r="2.5"/><circle cx="100" cy="214" r="2.5"/><circle cx="100" cy="232" r="2.5"/></g>`,
        neck: `<path d="M80 166 Q100 186 120 166 L114 184 Q100 194 86 184 Z" fill="#2f5a8c"/><path d="M100 184 L94 200 L106 200 Z" fill="#2f5a8c"/>`,
        front: `
          <ellipse cx="100" cy="70" rx="80" ry="15" fill="#8b5a2b"/>
          <path d="M60 70 Q56 32 76 26 Q90 34 100 26 Q110 34 124 26 Q144 32 140 70 Z" fill="#a06a35"/>
          <path d="M61 62 L139 62 L140 70 L60 70 Z" fill="#4a2f17"/>
          <path d="M24 66 Q40 82 100 82 Q160 82 176 66" fill="none" stroke="#6e4520" stroke-width="3"/>`,
        face: `<path d="M84 124 Q92 118 100 123 Q108 118 116 124 Q110 130 100 127 Q90 130 84 124 Z" fill="#5a3a1c"/>`,
      });
    },
    lines: [
      "Well butter my biscuit, that take was honest.",
      "That melody's got more hooks than a tackle box.",
      "Three chords and a whole lotta heart. Yessir.",
      "{time} in the barn and you're still singing true.",
      "Mama's gonna cry at this one. Good tears.",
      "Tighter than a new pair of boots. Keep it rollin'.",
      "That harmony could make a pickup truck weep.",
      "Tip of the hat, partner. You earned it.",
    ],
  },
  {
    id: "indie",
    name: "Juniper",
    vibe: "Indie rocker",
    accent: "#e8c547",
    sparks: ["♥", "✿", "~"],
    colors: { skin: "#f5d3bd", shirt: "url(#stripes)", browColor: "#6b4a2e", cheek: "#e86a7a" },
    draw(c) {
      return base(c, {
        back: `
          <defs><pattern id="stripes" width="12" height="12" patternUnits="userSpaceOnUse">
            <rect width="12" height="12" fill="#f2ede1"/><rect width="12" height="5" fill="#2e4a6b"/>
          </pattern></defs>
          <path d="M56 90 Q50 140 60 160 L76 150 Z M144 90 Q150 140 140 160 L124 150 Z" fill="#8a5a36"/>`,
        outfit: `<path d="M28 240 Q30 182 76 172 L84 240 Z M172 240 Q170 182 124 172 L116 240 Z" fill="#7a8b5c"/>
          <g fill="#4a5a36"><circle cx="76" cy="200" r="2.5"/><circle cx="78" cy="220" r="2.5"/></g>`,
        front: `
          <path d="M56 84 Q52 30 100 28 Q148 30 144 84 Z" fill="${this.accent}"/>
          <path d="M54 76 L146 76 L146 92 L54 92 Z" fill="#c9a52e"/>
          <g stroke="#c9a52e" stroke-width="2"><path d="M70 40 L70 76 M85 32 L85 76 M100 29 L100 76 M115 32 L115 76 M130 40 L130 76"/></g>
          <circle cx="100" cy="24" r="9" fill="#c9a52e"/>`,
        face: `
          <g fill="none" stroke="#3a2a20" stroke-width="3">
            <circle cx="82" cy="106" r="13"/><circle cx="118" cy="106" r="13"/><path d="M95 105 Q100 101 105 105"/>
            <path d="M69 104 L56 100 M131 104 L144 100"/>
          </g>`,
      });
    },
    lines: [
      "Okay this is genuinely my new favorite song.",
      "Lo-fi? Hi-fi? It's YOUR-fi. Love it.",
      "That chorus is going on a playlist nobody's heard of yet.",
      "{time} of vibes. Saving this for the tote bag.",
      "The tape hiss is doing so much emotional work.",
      "I heard it before it was cool. Like, just now.",
      "That reverb tail made me look out a rainy window.",
      "Weird chord. Perfect chord. Keep it.",
    ],
  },
  {
    id: "hiphop",
    name: "Kicks",
    vibe: "Beatmaker",
    accent: "#7c6cf0",
    sparks: ["♪", "◆", "✦"],
    colors: { skin: "#8d5a3b", shirt: "#7c6cf0", browColor: "#1a100b", cheek: "#b04050", eye: "#1a100b" },
    draw(c) {
      return base(c, {
        outfit: `
          <path d="M70 174 Q100 196 130 174 Q122 186 100 190 Q78 186 70 174 Z" fill="#5a4bd0"/>
          <path d="M88 192 L86 230 M112 192 L114 230" stroke="#f2ede1" stroke-width="3" stroke-linecap="round"/>
          <path d="M60 240 L64 214 L136 214 L140 240 Z" fill="#6a5ae0"/>`,
        neck: `<path d="M84 168 Q100 186 116 168" fill="none" stroke="#e8c547" stroke-width="4"/><circle cx="100" cy="182" r="6" fill="#e8c547"/>`,
        front: `
          <path d="M56 92 Q54 54 100 52 Q146 54 144 92 Q130 66 100 66 Q70 66 56 92 Z" fill="#1a100b"/>
          <path d="M48 104 Q46 36 100 34 Q154 36 152 104" fill="none" stroke="#2a2a33" stroke-width="8" stroke-linecap="round"/>
          <rect x="38" y="94" width="20" height="34" rx="8" fill="#2a2a33"/><rect x="142" y="94" width="20" height="34" rx="8" fill="#2a2a33"/>
          <rect x="42" y="100" width="12" height="22" rx="5" fill="${this.accent}"/><rect x="146" y="100" width="12" height="22" rx="5" fill="${this.accent}"/>`,
      });
    },
    lines: [
      "That kick is SITTING. Like, in the pocket, rent paid.",
      "Swing on that hat? Chef's kiss.",
      "{time} on the grid and the groove is undeniable.",
      "Head nod certified. My neck agrees.",
      "Chop was so clean it should come with a warning.",
      "That bassline just walked in like it owns the place.",
      "Bounce detected. Bounce confirmed.",
      "Run it back. And again. And again.",
    ],
  },
  {
    id: "jazz",
    name: "Smokey",
    vibe: "Jazz cat",
    accent: "#4fc3c9",
    sparks: ["♫", "♭", "✧"],
    colors: { skin: "#b07a52", shirt: "#2b2b33", browColor: "#1a120c", cheek: "#a04a4a" },
    draw(c) {
      return base(c, {
        outfit: `<path d="M74 172 Q100 160 126 172 L124 186 Q100 176 76 186 Z" fill="#26262c"/>`,
        front: `
          <path d="M50 76 Q56 40 104 42 Q152 46 150 72 Q136 80 100 80 Q66 80 50 76 Z" fill="#7a1f2b"/>
          <path d="M100 42 L102 34" stroke="#7a1f2b" stroke-width="5" stroke-linecap="round"/>`,
        face: `
          <path d="M66 98 L96 98 Q96 116 82 116 Q66 116 66 98 Z M104 98 L134 98 Q134 116 118 116 Q104 116 104 98 Z" fill="#141418"/>
          <path d="M96 101 L104 101" stroke="#141418" stroke-width="3"/>
          <path d="M70 101 L78 101" stroke="${this.accent}" stroke-width="2" opacity=".7"/>
          <path d="M108 101 L116 101" stroke="${this.accent}" stroke-width="2" opacity=".7"/>
          <path d="M94 142 Q100 156 106 142 Z" fill="#1a120c"/>`,
      });
    },
    lines: [
      "Ooh, that was a wrong note played on purpose. Hip.",
      "Dig it. Deeply, profoundly, dig it.",
      "{time} in and you're finally loose. Now we're cookin'.",
      "That voicing? Smoky backroom, 2 a.m. Beautiful.",
      "There are no mistakes, only reharmonizations.",
      "You left space. The space is swinging.",
      "Take another chorus, cat. You've earned it.",
      "Cool. Like, actually cool. Ice-cube-in-a-highball cool.",
    ],
  },
  {
    id: "pop",
    name: "Nova",
    vibe: "Pop star",
    accent: "#ff4fb8",
    sparks: ["✦", "★", "♡"],
    move: "twirl",
    colors: { skin: "#ecb994", shirt: "url(#sequins)", browColor: "#8a2c64", cheek: "#ff5a8a" },
    draw(c) {
      return base(c, {
        back: `
          <defs><pattern id="sequins" width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#a74ee0"/>
            <circle cx="2.5" cy="2.5" r="2" fill="#d9a6ff"/><circle cx="7.5" cy="7.5" r="2" fill="#c27cff"/>
            <circle cx="2" cy="2" r=".7" fill="#fff"/>
          </pattern></defs>
          <path d="M42 112 Q26 40 100 32 Q174 40 158 112 Q172 150 156 176 Q140 160 128 160 L72 160 Q60 160 44 176 Q28 150 42 112 Z" fill="#e0489f"/>
          <path d="M44 120 Q40 80 60 58" stroke="#ff8ccf" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`,
        outfit: `
          <path d="M70 176 Q100 196 130 176" fill="none" stroke="#e8d0ff" stroke-width="3"/>
          <path d="M46 196 l4 -9 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 Z" fill="#fff" opacity=".9"/>`,
        front: `
          <path d="M56 98 Q50 50 100 46 Q150 50 146 94 Q134 66 108 68 Q96 82 74 74 Q62 82 56 98 Z" fill="#e0489f"/>
          <path d="M98 52 Q118 50 132 64" stroke="#ff8ccf" stroke-width="4" fill="none" stroke-linecap="round"/>
          <circle cx="54" cy="111" r="8" fill="#2a2a33"/>
          <path d="M52 117 Q58 136 80 134" stroke="#2a2a33" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse cx="83" cy="133.5" rx="4.5" ry="3.5" fill="#2a2a33"/>`,
        face: `
          <g stroke="#2b1d16" stroke-width="2.2" stroke-linecap="round">
            <path d="M77 101 l-5 -3 M79 99 l-3 -5 M123 101 l5 -3 M121 99 l3 -5"/>
          </g>
          <text x="133" y="128" font-size="13" text-anchor="middle" fill="#ffd34d">★</text>`,
      });
    },
    lines: [
      "That hook? Stuck in my head for the next decade.",
      "Key change incoming! Everybody on your feet!",
      "{time} in and you're giving main character energy.",
      "That chorus just went platinum in my heart.",
      "Stan-worthy. I'm starting the fan account right now.",
      "Wind machine ON. You deserve the drama.",
      "That's the single. Don't argue with me. That's the single.",
      "Harmonies stacked higher than my hair. Iconic.",
    ],
  },
  {
    id: "classical",
    name: "Vivo",
    vibe: "Conductor",
    accent: "#e6c35c",
    sparks: ["♩", "𝄞", "✧"],
    move: "sway",
    colors: { skin: "#f0c9a8", shirt: "#23232b", browColor: "#ecebe6", cheek: "#e0607a" },
    draw(c) {
      return base(c, {
        back: `
          <path d="M60 122 Q28 116 34 94 Q18 78 38 66 Q32 44 58 50 Q64 34 82 46 L74 104 Z" fill="#ecebe6"/>
          <path d="M140 122 Q172 116 166 94 Q182 78 162 66 Q168 44 142 50 Q136 34 118 46 L126 104 Z" fill="#ecebe6"/>
          <path d="M44 88 Q38 76 48 70 M156 88 Q162 76 152 70" stroke="#c9c7c0" stroke-width="3" fill="none" stroke-linecap="round"/>`,
        outfit: `
          <path d="M82 172 L100 232 L118 172 Z" fill="#f4f1ea"/>
          <path d="M82 172 L100 232 L90 240 L58 240 Q60 188 82 172 Z M118 172 L100 232 L110 240 L142 240 Q140 188 118 172 Z" fill="#2e2e38"/>
          <path d="M82 172 L96 220 M118 172 L104 220" stroke="#4a4a58" stroke-width="2"/>
          <g fill="#23232b"><circle cx="100" cy="200" r="2.5"/><circle cx="100" cy="214" r="2.5"/></g>
          <path d="M150 238 L190 168" stroke="#f4f1ea" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="150" cy="238" r="5" fill="#8b5a2b"/>`,
        neck: `<path d="M84 170 L100 178 L116 170 L116 186 L100 178 L84 186 Z" fill="#23232b"/><circle cx="100" cy="178" r="3.5" fill="#3a3a46"/>`,
        front: `<path d="M92 58 Q95 46 100 56 Q104 44 109 58" stroke="#ecebe6" stroke-width="3" fill="none" stroke-linecap="round"/>`,
        face: `
          <path d="M84 72 Q100 67 116 72 M88 79 Q100 75 112 79" stroke="#000" stroke-opacity=".12" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M78 124 Q90 115 100 122 Q110 115 122 124 Q124 133 112 129 Q100 133 88 129 Q76 133 78 124 Z" fill="#ecebe6"/>`,
        brow: 1,
      });
    },
    lines: [
      "Bravissimo! Take a bow. Then take another.",
      "That crescendo gave my goosebumps goosebumps.",
      "Fortissimo approval from the podium.",
      "{time} of rehearsal and the orchestra is finally listening.",
      "Even the second violins are impressed. That never happens.",
      "Encore! Encore! (It's just me here, but still.)",
      "Tempo: perfect. Phrasing: sublime. Me: weeping.",
      "Molto bene. Put that one in the program.",
    ],
  },
];

for (const c of CHARACTERS) c.svg = c.draw(c.colors);
