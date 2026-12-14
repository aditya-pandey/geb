import { GEBAct } from '../types/story';

export const ACTS_PART_2: GEBAct[] = [
  {
    id: 'act-5-godel-code',
    actNumber: 5,
    lectureLabel: 'MIT Lecture 5',
    duration: '1h 38m',
    videoUrl:
      'https://www.youtube.com/watch?v=PBDQL7hp7gk&list=PLdcw5wvaQEomvQjXjBo3L7cEqZ8xNECyA&index=5',
    strand: 'GÖDEL',
    color: 'cobalt',
    title: 'The Secret Spy Code: Turning Logic Into Pure Numbers',
    plainHook:
      'How Kurt Gödel smuggled a whole language of logic inside ordinary whole numbers—letting arithmetic secretly talk about ITSELF!',
    essenceTag: 'Typographical Number Theory (TNT) · Gödel Numbering · Two-Level Vision',
    toyId: 'godel-encoder',
    toyName: 'The Live Gödel Spy-Code Encoder & Two-Level Decoder',
    dialogueTitle: 'Smuggling Blueprints Past the Number Guard',
    dialogue: [
      {
        speaker: 'Achilles',
        text: 'Wait a second, Mr. Tortoise! Arithmetic only talks about boring numbers like 2 + 2 = 4 or "7 is prime." How on earth could a math equation ever talk about PROOFS and FORMULAS?!',
      },
      {
        speaker: 'Tortoise',
        text: 'Imagine a strict prison guard who refuses to let letters pass through the gate—ONLY numbers! So you and I agree on a secret spy code: A = 01, B = 02, C = 03…',
      },
      {
        speaker: 'Achilles',
        text: 'Oh!! Then the number 03-01-20 looks like an innocent integer to the guard, while to US it secretly spells "CAT"!',
      },
      {
        speaker: 'Tortoise',
        text: 'Magnificent! Kurt Gödel assigned a unique number to every symbol, every formula, and every PROOF in math. Suddenly, checking whether a proof is valid becomes a pure arithmetic calculation about numbers!',
      },
    ],
    beats: [
      {
        id: 'a5-b1',
        eyebrow: '01 · THE LANGUAGE OF ARITHMETIC',
        heading: 'Meet TNT: Saying Every Number Fact Using Just a Handful of Tiles',
        story: [
          'Before Gödel can encode math, he needs a neat, exact rulebook for all of arithmetic—Hofstadter calls it Typographical Number Theory (TNT). In TNT, there isn’t even a symbol for "1", "2", or "3"!',
          'Instead, you only have "0" and a button "S" meaning "the next number after" (Successor). So 1 is S0, 2 is SS0, and 3 is SSS0! Add "+", "·", "=", and "∀" ("for every number"), and you can express EVERY fact in number theory—from "2 + 2 = 4" to "there are infinitely many primes"!',
        ],
        tryThis: 'Click TNT formula presets in the 3D Control Dock to spin the brass Gödel Cipher cylinders!',
      },
      {
        id: 'a5-b2',
        eyebrow: '02 · THE SPY DICTIONARY',
        heading: 'Gödel Numbering: Every Sentence Becomes One Giant Secret Integer',
        story: [
          'Here comes the stroke of pure genius that stunned the world in 1931! Gödel gave every single TNT symbol its own unique ID number (in GEB, Hofstadter uses super-clean 3-digit codes: 0 → 666, S → 123, = → 111, + → 112).',
          'String the codes together (or stack them as prime exponents 2^a · 3^b · 5^c…), and ANY logical sentence—and EVEN an entire multi-line mathematical PROOF—turns into ONE unique gigantic whole number called its Gödel Number!',
        ],
        tryThis: 'Watch each symbol rise into a 3D crystal tower encoding its exact Hofstadter Gödel Number!',
        ahaTitle: 'The Unbreakable Bridge',
        ahaBody:
          'Just like a JPEG photo is secretly one gigantic number of 1s and 0s on your phone, EVERY mathematical statement and EVERY proof is secretly just a whole number!',
      },
      {
        id: 'a5-b3',
        eyebrow: '03 · TWO LEVELS OF VISION',
        heading: 'When Shuffling Symbols Turns Into Pure Arithmetic!',
        story: [
          'Hold onto your hat—this is where the magic locks in! Remember Rule II in our old MU-puzzle ("double everything after M")? If you turn M=3, I=1, U=0 into digits, turning MI (31) into MII (311) is just an ARITHMETIC operation on integers!',
          'That means EVERY rule of logic ("Does Proof #P validly prove Formula #F?") translates into a pure, ordinary arithmetic test—just multiplying, dividing, and checking remainders! So TNT—which ONLY understands arithmetic—can now secretly check whether ANY formula has a valid proof!',
        ],
        tryThis: 'Click "Flip 3D Two-Level View" to swing the 3D camera into the hidden proof-checking lattice!',
        deepDiveTitle: 'The Famous "TNT-Proof-Pair" Predicate',
        deepDiveBody:
          'Because checking each step of a formal proof is purely mechanical (primitive recursive!), there is a real arithmetic formula Proof(p, f) inside TNT that is TRUE if and only if integer p is the Gödel number of a valid proof of the formula whose Gödel number is f!',
      },
      {
        id: 'a5-b4',
        eyebrow: '04 · SETTING THE STAGE',
        heading: 'Math Can Now Look Into a Mirror',
        story: [
          'Pause and feel the chill running down your spine! At the start of this chapter, arithmetic could only talk about boring integers. Now, through Gödel’s spy code, integers can talk about FORMULAS and PROOFS.',
          'Only ONE riddle remains before we shatter the illusion of mathematical completeness: how can a sentence use a Gödel number to talk about ITSELF—without getting trapped in an infinite spiral of digits?! Meet the Quine in Act 6!',
        ],
      },
    ],
    riddle: {
      question: 'Why was Gödel Numbering the crucial breakthrough that allowed arithmetic to talk about proofs?',
      choices: [
        'It made numbers smaller and easier to multiply by hand',
        'By encoding every symbol, formula, and proof as a unique integer, checking whether a proof is valid becomes a pure arithmetic calculation inside the system itself',
        'It replaced addition with English sentences',
      ],
      correctIndex: 1,
      reveal:
        'YES!! Once proofs are numbers and proof-checking is arithmetic, TNT gains the power to reason about its OWN provability!',
    },
  },
  {
    id: 'act-6-incompleteness',
    actNumber: 6,
    lectureLabel: 'MIT Lecture 6',
    duration: '1h 47m',
    videoUrl:
      'https://www.youtube.com/watch?v=ko6kkJ7Li5Q&list=PLdcw5wvaQEomvQjXjBo3L7cEqZ8xNECyA&index=6',
    strand: 'GÖDEL',
    color: 'vermilion',
    title: 'The Mirror Trick: Quines, DNA & Gödel’s Great Proof',
    plainHook:
      'Discover how a sentence points at ITSELF (the exact same trick living DNA uses to copy itself!)—and experience Gödel’s Incompleteness Theorem firsthand!',
    essenceTag: 'Quining · Self-Replication (DNA) · Gödel’s Incompleteness Theorem',
    toyId: 'quine-incompleteness',
    toyName: 'The Self-Reference Mirror: Quine Lab, DNA & Incompleteness Trap',
    dialogueTitle: 'Air on G’s String: The Postcard That Copies Itself',
    dialogue: [
      {
        speaker: 'Achilles',
        text: 'Hold on! If a sentence tries to include its OWN Gödel number inside itself, wouldn’t the number have to be BIGGER than itself? Like a suitcase stuffed inside itself?!',
      },
      {
        speaker: 'Tortoise',
        text: 'Splendid catch! Never try to stuff the suitcase inside itself—instead, put a tiny RECIPE inside that says: "Print this recipe twice—once in quotes, once as instructions!"',
      },
      {
        speaker: 'Achilles',
        text: 'WAIT A SECOND! Read this aloud: "\'yields falsehood when preceded by its quotation\' yields falsehood when preceded by its quotation." IT POINTS DIRECTLY AT ITSELF!!',
      },
      {
        speaker: 'Tortoise',
        text: 'And THAT, dear Achilles, is both how living cells copy their own DNA AND how Kurt Gödel built the unbreakable sentence G: "I have no proof in TNT!"',
      },
    ],
    beats: [
      {
        id: 'a6-b1',
        eyebrow: '01 · THE CLEVEREST WORD TRICK IN HISTORY',
        heading: 'How to Point at Yourself Without Saying "I": Quining!',
        story: [
          'Suppose I ban the words "I", "me", and "this sentence." Can you STILL write an English sentence that talks about itself? Philosopher W.V.O. Quine found a hilarious, dazzling trick!',
          'Define a tiny action called QUINING a phrase: write the phrase in quotation marks, then write the exact same phrase again right after it! Now Quine the phrase: "is a weird phrase when quined." Boom: "\'is a weird phrase when quined\' is a weird phrase when quined." The sentence just became its own subject AND verb!',
        ],
        tryThis: 'Click "Quine Demo" in the Control Dock and toggle the 3D DNA Double Helix between Active CODE and Passive DATA!',
      },
      {
        id: 'a6-b2',
        eyebrow: '02 · NATURE DID IT FIRST',
        heading: 'Your Own Cells Are Living Quines (DNA ↔ Ribosome)!',
        story: [
          'Before you think Quining is just a nerdy math trick, look inside EVERY cell of your body! How does a single cell copy itself without containing an infinitely tiny Russian doll of blueprints inside blueprints?',
          'DNA plays DOUBLE DUTY—just like a Quine! First, DNA is read as ACTIVE INSTRUCTIONS ("Build proteins and copying enzymes!"). Second, the very same DNA is treated as PASSIVE QUOTED DATA ("Photocopy these exact chemical letters letter-by-letter into the daughter cell!"). Life itself is a biological Strange Loop!',
        ],
        tryThis: 'Toggle "Active CODE" vs "Passive DATA" on the 3D DNA Double Helix to watch proteins form vs. self-cloning!',
        ahaTitle: 'Code = Data (The Central Miracle)',
        ahaBody:
          'Whenever the same string can be used BOTH as passive data (quoted) AND as active instructions (executed), self-replication and self-reference become effortless!',
      },
      {
        id: 'a6-b3',
        eyebrow: '03 · THE SUMMIT OF THE MOUNTAIN',
        heading: 'Gödel’s Sentence G: "I Cannot Be Proven Inside TNT!"',
        story: [
          'Now apply Quining to Gödel numbers! Take the template: "When you Quine number x, the resulting formula has NO proof in TNT." Give that template its own Gödel number u, then plug u right into itself!',
          'Out pops a real, completely legal arithmetic equation called G! On the bottom level, G just asserts a wild fact about giant integers. On the top level (through our spy code), G announces loud and clear: "G HAS NO PROOF IN TNT!"',
        ],
        deepDiveTitle: 'Why G Is NOT the Liar Paradox ("This Sentence Is False")',
        deepDiveBody:
          'The Liar Paradox ("I am false") breaks logic because truth contradicts itself. Gödel brilliantly swapped "FALSE" for "UNPROVABLE"! That tiny swap avoids breaking truth—and instead forces a stunning gap between TRUTH and PROVABILITY!',
      },
      {
        id: 'a6-b4',
        eyebrow: '04 · PLAY THE SYSTEM DESIGNER',
        heading: 'Try to Trap Gödel — And Watch Incompleteness Win Every Time!',
        story: [
          'Test both possibilities yourself on the right! Possibility A: Suppose TNT DOES prove G. Then G’s claim ("I have no proof") is FALSE—so TNT just proved a LIE! (Your math system is broken/inconsistent!)',
          'Possibility B: Assuming TNT never proves lies, TNT CANNOT prove G. Wait a second—if TNT cannot prove G, then what G says ("I have no proof in TNT") is 100% TRUE!! Thus G is a TRUE statement of arithmetic that TNT can NEVER prove! Even if you try to patch TNT by adding G as a new rule, a brand-new G’ instantly pops up!',
        ],
        tryThis: 'Switch to "3D Incompleteness Trap" and click "Patch TNT (+Axiom G)" — watch new 3D spheres wrap TNT while G′ stays outside!',
      },
    ],
    riddle: {
      question: 'If we "fix" TNT by adding Gödel’s unprovable true sentence G as a brand-new Axiom, does the system finally become complete?',
      choices: [
        'Yes! Once G is an axiom, every true fact of arithmetic can be proven',
        'No! The upgraded system (TNT + G) immediately generates a brand-new unprovable true Gödel sentence G′ — incompleteness is permanent!',
        'Adding G turns arithmetic back into the MU-puzzle',
      ],
      correctIndex: 1,
      reveal:
        'YES!! Just like Mr. Crab buying a stronger phonograph only invites a new shattering record, patching math with G only creates a new system with its own G′! Mathematical truth forever outruns any finite rulebook.',
    },
  },
  {
    id: 'act-7-ant-colony',
    actNumber: 7,
    lectureLabel: 'MIT Lecture 7',
    duration: '1h 47m',
    videoUrl:
      'https://www.youtube.com/watch?v=EfeBmRR-S64&list=PLdcw5wvaQEomvQjXjBo3L7cEqZ8xNECyA&index=7',
    strand: 'ESCHER',
    color: 'sage',
    title: 'Aunt Hillary’s Talking Ant Colony & 3D Strange Loops',
    plainHook:
      'Meet an ant colony smart enough to chat about Bach—even though not a single ant inside her has a clue what words are! How minds emerge from mindless parts.',
    essenceTag: 'Holism vs. Reductionism · Emergence · Tangled Hierarchies · 3D Möbius Loop',
    toyId: 'ant-colony-loop',
    toyName: 'Aunt Hillary’s Living Ant Colony & Interactive 3D Strange Loop',
    dialogueTitle: 'Ant Fugue: Tea With a Colony',
    dialogue: [
      {
        speaker: 'Achilles',
        text: 'Dr. Anteater!! You’re telling me you are BEST FRIENDS with an ant colony named Aunt Hillary—and she talks to you about music?! Don’t you EAT ants?!',
      },
      {
        speaker: 'Anteater',
        text: 'Heavens, Achilles, I never hurt Aunt Hillary! I merely nibble a few stray worker ants—just like a mild haircut doesn’t hurt your thoughts! If you zoom in on ONE ant, it’s completely mindless. Only when thousands of ants swirl into moving trails ("signals") does Aunt Hillary’s personality wake up!',
      },
      {
        speaker: 'Crab',
        text: 'Wait… isn’t YOUR brain just like Aunt Hillary? Billions of dumb individual neurons firing tiny sparks—none of which knows who "Achilles" is—yet together they form YOU?!',
      },
      {
        speaker: 'Achilles',
        text: 'Gulp!! Does that mean I’m an ant colony wearing shoes?!',
      },
    ],
    beats: [
      {
        id: 'a7-b1',
        eyebrow: '01 · TWO WAYS OF SEEING',
        heading: 'Zoom In (Reductionism) vs. Zoom Out (Holism)',
        story: [
          'If you look at a newspaper photograph through a microscope, you don’t see a smiling face—you ONLY see scattered black and white ink dots! Both views are completely true at the same time: the dots ARE the face, yet the "smile" only becomes visible when you zoom out!',
          'That’s Dr. Anteater’s big secret about Aunt Hillary. Every single ant obeys dumb, local pheromone rules ("follow scent, turn left at traffic"). Not ONE ant understands English—yet zooming out reveals shimmering colony-wide traffic patterns ("Teams" and "Active Symbols") that actually think and converse!',
        ],
        tryThis: 'Slide "Micro Ants ↔ Macro Mind" in the Control Dock to swoop the 3D camera up as glowing Active Symbols emerge!',
      },
      {
        id: 'a7-b2',
        eyebrow: '02 · YOUR BRAIN IS AN ANT COLONY',
        heading: 'How Mindless Neurons Fire Together to Birth Active Symbols',
        story: [
          'A single neuron in your head has zero idea what a "dog" or "chocolate" or "democracy" is—it just adds up tiny electrical voltages and decides whether to fire. Yet when tens of thousands of neurons trigger each other in synchronized waves, they form an Active Symbol in your mind!',
          'Notice the stunning parallel: Ant → Team → Signal → Aunt Hillary’s Thought is the exact mirror of Neuron → Neural Assembly → Active Symbol → Your Conscious Mind!',
        ],
        ahaTitle: 'Emergence Without Magic Dust',
        ahaBody:
          'You don’t need tiny thinking souls inside neurons to build a thinking mind—just as you don’t need wet atoms to build wet water! Intelligence emerges from the organized dance of patterns across levels.',
      },
      {
        id: 'a7-b3',
        eyebrow: '03 · TANGLED HIERARCHIES',
        heading: 'When High-Level Thoughts Reach Down and Steer Low-Level Parts',
        story: [
          'Here is the twist that makes brains feel magical: Aunt Hillary’s high-level mood ("I’m curious about Achilles!") changes pheromone distributions, which steers individual ants—while individual ants simultaneously create Aunt Hillary’s mood!',
          'In Escher’s iconic lithograph Drawing Hands, the left hand draws the right hand while the right hand draws the left hand—a Tangled Hierarchy! Yet right underneath the paper sits an Inviolate Level: M.C. Escher’s own hand holding the pencil. In your brain, the inviolate level is the laws of physics firing your neurons!',
        ],
        deepDiveTitle: 'The Inviolate Level Underneath Every Strange Loop',
        deepDiveBody:
          'Even in the wildest Tangled Hierarchy (like a program rewriting its own code, or thoughts steering neural firing), the hardware substrate below (transistors / physics of chemistry) never breaks its own rules. Tangledness lives at the SYMBOLIC level!',
      },
      {
        id: 'a7-b4',
        eyebrow: '04 · ORBIT A REAL 3D STRANGE LOOP',
        heading: 'Walk Around One Side of a Möbius Loop and Return Upside-Down!',
        story: [
          'Switch to the 3D Strange Loop Sculpture tab and drag to rotate the gleaming golden Möbius ribbon! Watch the luminous traveler glide continuously along a single smooth track—never crossing an edge—yet visiting BOTH faces of the ribbon and returning right where it began!',
          'That one-sided loop captures the entire geometry of Gödel, Escher, and Bach: local simplicity twisting globally back upon itself.',
        ],
        tryThis: 'Switch to "3D Golden Möbius" and drag to orbit the one-sided golden Strange Loop!',
      },
    ],
    riddle: {
      question: 'In the Aunt Hillary story, why does zooming into ONE individual ant fail to explain her witty conversation?',
      choices: [
        'Because the queen ant hides all the vocabulary in a secret vault',
        'Because meaning and thought are emergent macro-level patterns ("Active Symbols") formed by thousands of ants interacting—invisible at the single-ant level',
        'Because ants only speak in prime numbers',
      ],
      correctIndex: 1,
      reveal:
        'Exactly right! Just like a single pixel can’t show a Mona Lisa smile and a single neuron can’t think a thought, Aunt Hillary’s mind exists in the emergent collective dance!',
    },
  },
  {
    id: 'act-8-bloop-mind',
    actNumber: 8,
    lectureLabel: 'MIT Lecture 8 (OCW)',
    duration: 'Final Act',
    videoUrl: 'https://ocw.mit.edu/courses/es-258-goedel-escher-bach-spring-2007/',
    strand: 'BRAID',
    color: 'gold',
    title: 'BlooP, FlooP, Halting & How a Strange Loop Becomes "I"',
    plainHook:
      'Discover the exact boundary of what ANY computer can compute, why "free-roaming" loops risk running forever, and Hofstadter’s dazzling theory of consciousness!',
    essenceTag: 'BlooP vs. FlooP · The Halting Problem · AI · Consciousness as "I"',
    toyId: 'bloop-consciousness',
    toyName: 'The BlooP/FlooP Machine & Mirror Consciousness Feedback Loop',
    dialogueTitle: 'Six-Part Ricercar: The Camera Pointed at Its Own Screen',
    dialogue: [
      {
        speaker: 'Achilles',
        text: 'Mr. Tortoise, we’ve climbed all the way to the final peak! Tell me: if brains run on physical rules just like computers… can a computer ever truly THINK, or feel like an "I"?',
      },
      {
        speaker: 'Tortoise',
        text: 'Watch what happens when I point this video camera straight at the very TV screen displaying its own live picture!',
      },
      {
        speaker: 'Achilles',
        text: 'WHOA!! Out of empty static, a shimmering, swirling tunnel of light just crystallized on the screen—a pattern staring back at ITSELF!',
      },
      {
        speaker: 'Tortoise',
        text: 'Hofstadter believes THAT is what "I" am! When a brain grows rich enough to build a living, self-updating symbol of ITSELF—watching itself watch the world—the Eternal Golden Braid closes into consciousness!',
      },
    ],
    beats: [
      {
        id: 'a8-b1',
        eyebrow: '01 · TWO KINDS OF LOOPS',
        heading: 'BlooP (Safe Cage) vs. FlooP (Wild Freedom)',
        story: [
          'Hofstadter invents two playful toy programming languages to explain what computers can and cannot do! In BlooP ("Bounded Loop"), EVERY loop must declare a strict upper limit in advance ("repeat at most 100 times"). Wonderful perk: every BlooP program is 100% GUARANTEED to finish—it can NEVER freeze!',
          'Wait—is there a catch? YES! Using a diagonal trick just like Gödel’s, we can invent totally valid math functions (like the Ackermann function!) that grow faster than ANY BlooP ceiling. To compute EVERYTHING computable, you MUST upgrade to FlooP ("Free Loop")—allowing open-ended "keep searching until found!" loops.',
        ],
        tryThis: 'Switch to "3D BlooP vs FlooP" and run both the brass-capped BlooP cage and the infinite FlooP vortex!',
      },
      {
        id: 'a8-b2',
        eyebrow: '02 · THE PRICE OF FREEDOM',
        heading: 'Alan Turing’s Halting Problem: Freedom Always Risks Looping Forever',
        story: [
          'The instant you unlock FlooP’s full universal computing power (equivalent to Python, C++, and a Turing Machine—the Church-Turing Thesis!), you pay an unavoidable cosmic tax: some FlooP programs might search FOREVER without halting!',
          'Even wilder: Alan Turing proved (using the EXACT same self-referential mirror trick as Gödel!) that NO master "Bug-Checker Program" can ever exist to inspect arbitrary programs and always predict in advance whether they will halt or loop forever!',
        ],
        ahaTitle: 'Gödel & Turing Are Twins!',
        ahaBody:
          'Gödel’s Incompleteness Theorem ("No finite math rulebook proves every truth") and Turing’s Halting Problem ("No master program predicts every loop") are two sides of the EXACT same Strange Loop coin!',
      },
      {
        id: 'a8-b3',
        eyebrow: '03 · CAN MACHINES THINK?',
        heading: 'Wait—Does Gödel’s Theorem Prove Humans Beat Computers?',
        story: [
          'People often exclaim: "Aha! Because computers are formal systems, Gödel proved humans can see truths computers never can!" Hofstadter grins and gently flips the table: "Wait—what if YOUR brain’s low-level physics is ALSO a formal system—just way too complex for you to ever write down your OWN Gödel sentence?!"',
          'True intelligence isn’t brittle rule-memorizing; it’s Fluid Analogy—sliding smoothly between concepts ("slipping" a joke, a metaphor, or a melody across contexts), recognizing patterns across levels, and jumping out of ruts when stuck!',
        ],
      },
      {
        id: 'a8-b4',
        eyebrow: '04 · THE FINAL REVELATION',
        heading: 'Consciousness: The Mirror Loop That Calls Itself "I"',
        story: [
          'We end right where we began—in a Strange Loop! A simple thermometer models room temperature. A dog models food, danger, and friends. A human brain grows flexible enough to build a rich, dynamic Active Symbol of ITSELF—tracking its own memories, doubts, hopes, and even watching itself read this very sentence!',
          'Switch to the "Consciousness Feedback Mirror" tab and turn up the Self-Model Feedback Loop—watch a simple signal fold into itself until a luminous self-sustaining vortex ("I") awakens!',
        ],
        tryThis: 'Slide Depth & Twist on the "3D Mirror I" tunnel to watch the glowing golden self-symbol awaken!',
      },
    ],
    riddle: {
      question: 'Why did Hofstadter compare human consciousness ("I") to a video camera pointed at its own monitor?',
      choices: [
        'Because human eyes literally contain glass camera lenses',
        'Because a stable, vivid high-level self-pattern ("I") emerges when a brain’s symbol system continuously loops back to perceive and model ITSELF',
        'Because brains can only run BlooP bounded loops',
      ],
      correctIndex: 1,
      reveal:
        'Bravo!! You’ve completed the entire MIT Gödel, Escher, Bach Odyssey—from four humble letters (MI) all the way to Strange Loops, Gödel’s Theorem, Aunt Hillary, and the shimmering mystery of "I"!',
    },
  },
];
