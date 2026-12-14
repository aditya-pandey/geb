import { GEBAct } from '../types/story';

export const ACTS_PART_1: GEBAct[] = [
  {
    id: 'act-1-mu-puzzle',
    actNumber: 1,
    lectureLabel: 'MIT Lecture 1',
    duration: '1h 02m',
    videoUrl:
      'https://www.youtube.com/watch?v=lWZ2Bz0tS-s&list=PLdcw5wvaQEomvQjXjBo3L7cEqZ8xNECyA&index=1',
    strand: 'BRAID',
    color: 'gold',
    title: 'The Impossible Word Game & The Endless Staircase',
    plainHook:
      'How a tiny 4-rule word puzzle reveals the single most important superpower of human thinking: stepping OUTSIDE the rules.',
    essenceTag: 'Strange Loops · Formal Systems · M-Mode vs. I-Mode',
    toyId: 'mu-puzzle',
    toyName: 'The Live MU-Puzzle Workshop & Bach Rising Canon',
    dialogueTitle: 'Three-Part Invention: A Bet Over Coffee',
    dialogue: [
      {
        speaker: 'Tortoise',
        text: 'Achilles, my friend! I have a delightful little parlor game. Start with the two letters MI. Using just four tiny shuffling rules, turn MI into MU. If you succeed, dinner is on me!',
      },
      {
        speaker: 'Achilles',
        text: 'Only four tiny rules? Easy! Watch me double MI into MII, then MIIII, swap three I’s for a U… wait—now I have MUI. Let me double again… why do I always end up with ONE pesky I left over?!',
      },
      {
        speaker: 'Tortoise',
        text: 'Keep shuffling inside the game as long as you wish! Or… you could pause, climb onto the balcony above the chessboard, and notice something the rules themselves can NEVER see.',
      },
      {
        speaker: 'Achilles',
        text: 'Wait a minute! Are you telling me the only way to beat this game is to stop playing it?',
      },
    ],
    beats: [
      {
        id: 'a1-b1',
        eyebrow: '01 · THE GOLDEN BRAID',
        heading: 'Three Geniuses, One Secret Pattern: The Strange Loop',
        story: [
          'Picture climbing a stone staircase in a castle. Every step goes unmistakably UP. You turn left, climb higher, turn left again—and suddenly find yourself standing at the EXACT step where you began!',
          'That impossible feeling is what Douglas Hofstadter calls a Strange Loop: moving step-by-step up or down a hierarchy, only to loop right back to where you started. M.C. Escher drew it in lithographs, Johann Sebastian Bach hid it in a musical canon that rises in key forever until it lands back on C, and Kurt Gödel discovered it lurking inside mathematics itself!',
        ],
        tryThis: 'Press "Bach Canon ♪" in the 3D Control Dock to HEAR a musical Strange Loop climb higher and higher!',
        ahaTitle: 'The Golden Braid Essence',
        ahaBody:
          'Music (Bach), Art (Escher), and Math (Gödel) are three shadows cast by the exact same phenomenon: self-reference—a system looping back to talk about itself.',
      },
      {
        id: 'a1-b2',
        eyebrow: '02 · INSIDE THE MACHINE (M-MODE)',
        heading: 'Welcome to a Formal System: Pure Rules, Zero Meaning',
        story: [
          'Before we talk about brains or Gödel, let’s play a tiny game with ONLY three letters: M, I, and U. You start with the seed string MI (your "Axiom") and you have 4 mechanical rules that transform strings into new strings (your "Theorems").',
          'Notice something freeing: you don’t need ANY math background! A formal system is just like a board game or a recipe—a robot that doesn’t understand a single word of English can follow the 4 rules blindly. Hofstadter calls obeying rules blindly "Mechanical Mode" (M-Mode).',
        ],
        tryThis:
          'Try clicking Rules I–IV in the MU-Puzzle Workshop! Can you shrink your string all the way down to just "MU"?',
        deepDiveTitle: 'The 4 Exact MIU Rules',
        deepDiveBody:
          'Rule I: If string ends in I, add U (xI → xIU). Rule II: Double everything after M (Mx → Mxx). Rule III: Replace any III with U. Rule IV: Delete any UU.',
      },
      {
        id: 'a1-b3',
        eyebrow: '03 · JUMPING OUT OF THE SYSTEM (I-MODE)',
        heading: 'Why You Could Play Until the Sun Burns Out and NEVER Get MU',
        story: [
          'After 5 minutes of clicking buttons, a nagging suspicion hits you: "Wait… is MU actually IMPOSSIBLE?" Notice that NO amount of clicking Rules I–IV can ever prove MU is impossible—the rules can only produce strings that ARE possible!',
          'To discover the truth, you must jump OUTSIDE the game into "Intelligent Mode" (I-Mode) and count the number of I’s in your string. You start with 1 I. Rule I doesn’t change the count. Rule IV doesn’t change it. Rule II DOUBLES the count (1 → 2 → 4 → 8…). Rule III subtracts 3.',
        ],
        tryThis: 'Flip the "I-Mode" switch in the Control Dock to light up the 3D Mod-3 Orbital Ring!',
        ahaTitle: 'The Invariant Trick',
        ahaBody:
          'Can doubling a number or subtracting 3 EVER turn a non-multiple of 3 into a multiple of 3 (like 0 I’s in MU)? NEVER! Because 1 is not divisible by 3, the count of I’s can NEVER reach 0. You just proved an infinite truth in 30 seconds by stepping outside the system!',
      },
      {
        id: 'a1-b4',
        eyebrow: '04 · WHY THIS OPENS THE WHOLE BOOK',
        heading: 'Truth Inside Rules vs. Truth Seen From Above',
        story: [
          'Think about what just happened! Inside the MIU game, "MI cannot become MU" is a TRUE fact about MIU—yet MIU itself has no way to announce or prove that fact.',
          'Hold onto that exact feeling. Six chapters from now, Kurt Gödel will do something ten times wilder: he will show that EVEN when a rulebook is powerful enough to talk about ALL of arithmetic, there are STILL true statements you can only see by stepping outside!',
        ],
      },
    ],
    riddle: {
      question: 'Why could a supercomputer running Rules I–IV for a billion years never prove that MU is unreachable?',
      choices: [
        'Because computers cannot read the letters M, I, and U',
        'Because following rules inside a system only generates valid strings—it never lets you reason ABOUT an invariant property of all possible strings',
        'Because Rule IV deletes the letter M',
      ],
      correctIndex: 1,
      reveal:
        'Exactly! Working inside M-Mode only enumerates reachable theorems. Seeing an invariant (like I-count mod 3 ≠ 0) requires stepping outside into I-Mode!',
    },
  },
  {
    id: 'act-2-pq-meaning',
    actNumber: 2,
    lectureLabel: 'MIT Lecture 2',
    duration: '1h 16m',
    videoUrl:
      'https://www.youtube.com/watch?v=HqmUuHnvJ98&list=PLdcw5wvaQEomvQjXjBo3L7cEqZ8xNECyA&index=2',
    strand: 'GÖDEL',
    color: 'cobalt',
    title: 'How Meaningless Scratches Magically Come Alive',
    plainHook:
      'Discover "Isomorphism"—the secret bridge that turns dead ink marks into math, music, and thoughts—and see how bending ONE rule invents curved universes.',
    essenceTag: 'The pq-System · Isomorphism · Consistency · Non-Euclidean Worlds',
    toyId: 'pq-isomorphism',
    toyName: 'The Alien Tablet Decoder (pq-Isomorphism & Curved Geometry)',
    dialogueTitle: 'Sonata for Unaccompanied Achilles',
    dialogue: [
      {
        speaker: 'Achilles',
        text: 'Mr. Tortoise, we found an ancient clay tablet carved with mysterious dashes: "-- p --- q -----". It looks like alien gibberish!',
      },
      {
        speaker: 'Tortoise',
        text: 'Don’t laugh too soon! What if I whisper a tiny secret dictionary into your ear: read each dash as ONE, read "p" as PLUS, and read "q" as EQUALS?',
      },
      {
        speaker: 'Achilles',
        text: 'Whoa!! "-- p --- q -----" instantly turns into "2 + 3 = 5"! Wait… did the clay tablet KNOW addition, or did WE invent the meaning when we built the dictionary?',
      },
      {
        speaker: 'Tortoise',
        text: 'Aha! You just stumbled upon the deepest secret of the mind: meaning isn’t glued inside symbols—it lives in the MIRROR-MATCH (Isomorphism) between two worlds!',
      },
    ],
    beats: [
      {
        id: 'a2-b1',
        eyebrow: '01 · THE ALIEN TABLET',
        heading: 'Playing With Pure Dashes: The pq-System',
        story: [
          'Imagine an explorer discovering a rulebook with ONLY three symbols: "-", "p", and "q". It has one starting pattern: any group of dashes, then p, then one dash, then q, then one MORE dash than you started with (like "--p-q---").',
          'And it has just ONE growth rule: whenever you have a valid string, you are allowed to slip one extra dash right after "p" and one extra dash at the very end. That’s it! Pure mindless symbol-shuffling.',
        ],
        tryThis: 'Keep the Isomorphism Beams OFF and click "+ Growth Rule" in the Control Dock below the 3D stage!',
      },
      {
        id: 'a2-b2',
        eyebrow: '02 · THE MAGIC DICTIONARY',
        heading: 'Flip the Isomorphism Lens: Meaning Appears Out of Thin Air!',
        story: [
          'Now flip the Isomorphism Lens ON! Suddenly "--p---q-----" lights up as "2 + 3 = 5". Every single string the mindless rule produces turns out to be a TRUE addition equation—and EVERY true addition equation can be produced by the rule!',
          'That two-way mirror-match is called an Isomorphism. Your brain does this constantly: tiny wiggles of air pressure hit your eardrum, and an isomorphism turns air vibrations into Beethoven’s Fifth Symphony or a friend’s joke!',
        ],
        tryThis: 'Click "Ignite Isomorphism Beams ✨" in the Control Dock to connect the two 3D worlds!',
        ahaTitle: 'Meaning Is an Isomorphism',
        ahaBody:
          'Symbols have no built-in magic. Meaning blossoms whenever the structure of one system (dashes on paper, neurons firing, bits in RAM) mirrors the structure of another world (numbers, melodies, reality).',
      },
      {
        id: 'a2-b3',
        eyebrow: '03 · BREAKING CONSISTENCY',
        heading: 'What Happens If You Add One Bad Rule?',
        story: [
          'Suppose a mischievous gremlin sneaks ONE extra starting rule into the pq-system: allowing "--p-q--" (which translates to 2 + 1 = 2!). Now the mindless symbols produce BOTH "2 + 1 = 3" AND "2 + 1 = 2".',
          'Under our dictionary, the system just became INCONSISTENT—it disagrees with reality! Consistency means every theorem you can produce maps to something TRUE. Completeness means EVERY true fact in that world can actually be produced by your rules.',
        ],
        deepDiveTitle: 'Passive vs. Active Meaning & Multiple Interpretations',
        deepDiveBody:
          'Weird twist: what if you swap the dictionary so "p" means EQUALS and "q" means MINUS? Then "--p---q-----" reads "2 = 3 − 5" (False!), wait—read backwards or reinterpret "p" as "equals" and "q" as "taken from": 2 equals 3 taken from 5! One formal system can have MULTIPLE valid interpretations!',
      },
      {
        id: 'a2-b4',
        eyebrow: '04 · BENDING REALITY',
        heading: 'When One Axiom Changes, Whole New Universes Appear',
        story: [
          'For 2,000 years, mathematicians obsessed over Euclid’s 5th geometry rule (the Parallel Postulate: "parallel lines never meet"). Everyone tried to prove it from the other 4 rules—and everyone failed!',
          'In the 1800s, bold thinkers asked: "What if we just FLIP that rule?" Instead of collapsing into nonsense, flipping it birthed TWO brand-new, 100% consistent worlds: Spherical Geometry (drawn on a globe, where triangle angles add up to MORE than 180°) and Hyperbolic Geometry (drawn on a saddle, where angles add up to LESS than 180°)!',
        ],
        tryThis: 'Switch to "3D Curved Space" and drag the Curvature slider to bend the 3D triangle across universes!',
      },
    ],
    riddle: {
      question: 'In a formal system like the pq-system, where does the "meaning" of "--p---q-----" actually live?',
      choices: [
        'Physically embedded inside the ink of the letter p',
        'In the structure-preserving correspondence (isomorphism) mapping the symbol rules onto real arithmetic',
        'Only inside the largest number on the right side',
      ],
      correctIndex: 1,
      reveal:
        'Spot on! Meaning emerges from the isomorphism—the exact structural bridge connecting symbol manipulations to the world of numbers.',
    },
  },
  {
    id: 'act-3-recursion',
    actNumber: 3,
    lectureLabel: 'MIT Lecture 3',
    duration: '1h 00m',
    videoUrl:
      'https://www.youtube.com/watch?v=86AHsIduncM&list=PLdcw5wvaQEomvQjXjBo3L7cEqZ8xNECyA&index=3',
    strand: 'ESCHER',
    color: 'sage',
    title: 'Worlds Inside Worlds: Genies, Stacks & Escher’s Secret',
    plainHook:
      'Jump inside a painting, inside a genie’s lamp, inside a story—and learn why Recursion and Figure/Ground are the engines of infinite beauty.',
    essenceTag: 'Recursion · PUSH / POP Stacks · Figure vs. Ground · Fractals',
    toyId: 'recursion-labyrinth',
    toyName: 'The Little Harmonic Labyrinth (PUSH/POP Stack & Escher Morph)',
    dialogueTitle: 'Little Harmonic Labyrinth: Three Wishes Gone Wild',
    dialogue: [
      {
        speaker: 'Achilles',
        text: 'Mr. Tortoise! We just stepped RIGHT INSIDE Escher’s drawing Convex and Concave, and I found a golden oil lamp! Watch me wish for a HUNDRED more wishes!',
      },
      {
        speaker: 'Genie',
        text: 'Whoa there, mortal! Meta-wishes require higher clearance! Hold on while I rub MY OWN lamp to summon a Meta-Genie… who will rub HIS lamp to summon a Meta-Meta-Genie!',
      },
      {
        speaker: 'Tortoise',
        text: 'Careful, Achilles! Every time we jump one level deeper, we must remember to PUSH a breadcrumb onto our stack—otherwise we’ll never remember how to POP back home for tea!',
      },
      {
        speaker: 'Achilles',
        text: 'Wait—we’re inside a story, inside a lamp, inside a painting… how do we even know which level is the REAL world?!',
      },
    ],
    beats: [
      {
        id: 'a3-b1',
        eyebrow: '01 · STORIES INSIDE STORIES',
        heading: 'What Is Recursion? Putting a Thing Inside Itself!',
        story: [
          'You already use recursion every day without realizing it! When you tell a friend: "My sister’s friend’s neighbor’s dog ate my homework," you nested a noun phrase inside a noun phrase inside a noun phrase.',
          'Or think of holding a phone on a video call pointing at a mirror, or Russian matryoshka dolls, or a movie about a film crew making a movie! Recursion simply means defining something in terms of a smaller version of ITSELF—plus a "Bottom Floor" (Base Case) so you don’t fall forever!',
        ],
        tryThis: 'Click "PUSH Fly Deeper" in the Control Dock to fly the 3D camera right through 4 nested portals — then "POP Fly Out"!',
      },
      {
        id: 'a3-b2',
        eyebrow: '02 · THE MAGIC BOOKMARK',
        heading: 'How Your Brain Tracks Nested Worlds: The PUSH / POP Stack',
        story: [
          'Imagine reading a thrilling novel when the doorbell rings. You slip a bookmark into the book (PUSH!), walk to the door, then your phone buzzes (PUSH again!). You finish the call (POP!), finish greeting the courier (POP!), and open your novel to the exact sentence where you paused!',
          'That stack of suspended contexts is literally how computers run recursive functions, how Bach modulates through keys in a fugue and resolves cleanly back to home key, and how your brain parses nested sentences!',
        ],
        ahaTitle: 'The Golden Rule of Recursion',
        ahaBody:
          'Every healthy recursive journey needs two ingredients: (1) a self-similar step inward (PUSH), and (2) a Base Case floor where you stop diving and unwind cleanly back to the surface (POP).',
      },
      {
        id: 'a3-b3',
        eyebrow: '03 · ESCHER’S OPTICAL MIRACLE',
        heading: 'Figure & Ground: When the Empty Space Becomes the Art',
        story: [
          'Look closely at M.C. Escher’s famous tiling prints—white birds flying left, dark fish swimming right. When your eyes focus on the birds, the dark space is just "background." Blink once, and suddenly the dark space IS the fish and the birds vanish into background!',
          'Hofstadter connects this directly to mathematics! Every formal system carves the universe of strings into two interlocking shapes: the Theorems (the Figure) and the Non-Theorems (the Ground). Shocking twist: in math, there exist "Recursively Enumerable" figures whose ground is so twisted that NO rulebook can ever list the empty space!',
        ],
        tryThis: 'Switch to the "Escher Figure-Ground" tab and drag the Perception Slider to watch Sky & Earth swap roles!',
        deepDiveTitle: 'The Mathematical Surprise Behind Figure & Ground',
        deepDiveBody:
          'In easy systems like pq, both the Figure (theorems) and Ground (non-theorems) can be generated by rules. In arithmetic (TNT), Gödel proved that the set of TRUE statements is so intricate that its Figure and Ground cannot be neatly separated by any finite rulebook!',
      },
      {
        id: 'a3-b4',
        eyebrow: '04 · INFINITE BEAUTY FROM TINY RULES',
        heading: 'Growing a Whole Forest From One Line of Recursion',
        story: [
          'Look at a fern leaf or a broccoli floret: snap off one tiny branch and it looks like a miniature version of the entire plant! Complex living trees don’t need a blueprint listing every single leaf—just ONE recursive rule: "Grow a stem, split into two smaller stems, repeat until tiny."',
          'Open the Fractal Tree tab and twist the branch angle and recursion depth—watch how a 3-line recursive rule blooms into organic nature right before your eyes!',
        ],
        tryThis: 'Switch to "3D Crystal Tree" and slide Depth & Angle to sculpt your own 3D recursive forest!',
      },
    ],
    riddle: {
      question: 'What happens to a recursive story (or computer program) if you forget to include a Base Case?',
      choices: [
        'It stops immediately on step 1',
        'It keeps PUSHing deeper and deeper forever (infinite recursion / stack overflow!) and never POPs back out',
        'It automatically turns into an Escher drawing',
      ],
      correctIndex: 1,
      reveal:
        'You nailed it! Without a Base Case floor to trigger the first POP, recursion falls down an endless rabbit hole forever!',
    },
  },
  {
    id: 'act-4-phonograph',
    actNumber: 4,
    lectureLabel: 'MIT Lecture 4',
    duration: '1h 46m',
    videoUrl:
      'https://www.youtube.com/watch?v=KbTrDBmXX1U&list=PLdcw5wvaQEomvQjXjBo3L7cEqZ8xNECyA&index=4',
    strand: 'BACH',
    color: 'vermilion',
    title: 'The Record Player That Shatters Itself (And Bach’s Mirror)',
    plainHook:
      'Meet the funniest, clearest visual metaphor for Gödel’s Incompleteness Theorem ever invented—plus hear Bach’s palindrome music played forwards AND backwards at once!',
    essenceTag: 'Contracrostipunctus · Crab Canon · Resonance · Where Meaning Lives',
    toyId: 'phonograph-crab',
    toyName: 'The Shattering Phonograph & Playable Bach Crab Canon',
    dialogueTitle: 'Contracrostipunctus: The Tortoise’s Deadly Gift',
    dialogue: [
      {
        speaker: 'Crab',
        text: 'Behold my prized Ultra-Fi Phonograph! It is so mathematically perfect that it can reproduce ANY sound wave in the entire universe without flaw!',
      },
      {
        speaker: 'Tortoise',
        text: 'How marvelous! Then surely it can play this special vinyl record I just pressed for you. I titled it: "I Cannot Be Played on Record Player X."',
      },
      {
        speaker: 'Crab',
        text: 'Nonsense! Hand it over—watch me drop the needle! *BZZZZT—CRACK—BOOM!!* MY PHONOGRAPH SHATTERED INTO A THOUSAND PIECES!!',
      },
      {
        speaker: 'Tortoise',
        text: 'You see, my dear Crab? Every physical machine has a resonant frequency that shakes it apart—and the better your machine reproduces sound, the MORE easily a tailored song can shatter it!',
      },
    ],
    beats: [
      {
        id: 'a4-b1',
        eyebrow: '01 · THE PARABLE OF THE CRAB’S PHONOGRAPH',
        heading: 'The Opera Singer and the Wine Glass',
        story: [
          'You’ve seen the classic trick: an opera singer hits one exact high pitch, and a crystal wine glass vibrates violently until it shatters! Every physical object—bridges, wine glasses, and Mr. Crab’s fancy record player—has its own secret "achilles-heel" vibration frequency.',
          'Now watch the Tortoise’s diabolical twist: he carefully measures Mr. Crab’s Record Player X, composes a song containing that EXACT shaking frequency, presses it onto vinyl, and calls it "I Cannot Be Played on Record Player X."',
        ],
        tryThis: 'Try "Play Bach Aria ♪" on the 3D phonograph — then drop Tortoise’s "Unplayable" Record to watch it shatter in 3D!',
      },
      {
        id: 'a4-b2',
        eyebrow: '02 · THE INESCAPABLE TRAP',
        heading: 'Upgrade the Machine? The Tortoise Just Presses a New Record!',
        story: [
          'Furious, Mr. Crab buys a titanium-armored Ultra-Fi Record Player Y! Does that solve the problem? NO! Because Player Y is STILL a real physical machine, so it has a brand-new resonant frequency—and the Tortoise simply presses "I Cannot Be Played on Player Y"!',
          'HOLD EVERYTHING!! You just understood the ENTIRE architecture of Kurt Gödel’s 1931 Incompleteness Theorem! Replace "Record Player" with "Mathematical Rulebook", replace "Play a Record" with "Prove a Statement", and replace "Shattering" with "Logical Contradiction"!',
        ],
        ahaTitle: 'The Greatest Analogy in GEB',
        ahaBody:
          'Any record player accurate enough to play complex music can be handed a custom record that shatters it. Any formal math system strong enough to do arithmetic can be handed a custom statement ("I cannot be proven in System X") that either shatters it (contradiction) or cannot be played (unprovable truth)!',
      },
      {
        id: 'a4-b3',
        eyebrow: '03 · BACH’S MUSICAL PALINDROME',
        heading: 'The Crab Canon: Two Voices Crossing in a Time Mirror',
        story: [
          'In 1747, King Frederick challenged J.S. Bach to improvise music on a thorny melody. Bach went home and composed the Musical Offering—including the mind-boggling Crab Canon: a single musical line that harmonizes BEAUTIFULLY with ITSELF played backwards!',
          'Like a crab walking backward, Voice 1 marches from left to right while Voice 2 marches from right to left—meeting right in the center mirror and forming a woven, self-reflecting duet!',
        ],
        tryThis: 'Switch to "3D Crab Canon ♪" and click "Play Both Mirror Voices ♪" to hear & watch forward and backward Bach weave in 3D!',
      },
      {
        id: 'a4-b4',
        eyebrow: '04 · WHERE DOES MEANING LIVE?',
        heading: 'If You Mail a Vinyl Record Into Deep Space, Is There Music Inside?',
        story: [
          'Imagine NASA launching a golden phonograph record on the Voyager spacecraft. Does the metal disc itself contain "music"? Or is the music ONLY born when an alien decoder has the right needle, speakers, and ears?',
          'Hofstadter divides any message into three layers: the Frame Message ("Hey, I’m a message, look at me!"), the Outer Message (instructions on how to build the decoder), and the Inner Message (the music itself!). Every book, DNA strand, and computer file relies on that exact 3-layer chain!',
        ],
        deepDiveTitle: 'Propositional Calculus: Pure Truth-Logic Blueprints',
        deepDiveBody:
          'Lecture 4 also introduces Propositional Calculus—a clean logic game using AND (∧), OR (∨), NOT (~), and IF-THEN (⊃) plus Fantasy Rule (assume X in a temporary daydream, derive Y, pop out and conclude X ⊃ Y!).',
      },
    ],
    riddle: {
      question: 'In Hofstadter’s Phonograph parable, what corresponds to Kurt Gödel’s famous unprovable sentence?',
      choices: [
        'A broken needle that skips every second note',
        'A custom record engineered specifically for Record Player X whose vibrations shatter Player X if played',
        'A blank record with no grooves at all',
      ],
      correctIndex: 1,
      reveal:
        'Bingo!! Just as the Tortoise crafts a custom record from Player X’s own blueprints, Gödel crafts a custom mathematical sentence from System X’s own axioms!',
    },
  },
];
