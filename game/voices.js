(() => {
  'use strict';

  // The number keys follow this order, starting with 1.
  const calls = [
    {
      name: 'Draw',
      hint: 'Finish in the house'
    },
    {
      name: 'Guard',
      hint: 'Sit in front of the house'
    },
    {
      name: 'Takeout',
      hint: 'Knock a rival out of play'
    },
    {
      name: 'Freeze',
      hint: 'Stop touching a rival stone'
    }
  ];

  // Mabel keeps a little bench by the ice.
  const mabel = {
    start: [
      "Apron off, paws warm. Let's set some gold!",
      "I saved a lovely bit of gold for this sheet.",
      "Mind my tail, love. I'm lining up the first cut.",
      "Fresh ice! Like opening a brand new jewel box.",
      "Come closer, dear. Watch what a light touch can do.",
      "I've put down my loupe. Time to trust my eyes."
    ],

    draw: [
      "There we are, a little gold in the setting.",
      "Doesn't that warm up the house?",
      "Slipped in as sweetly as a pin through silk.",
      "Oh, that ring suits us beautifully.",
      "Just where I'd put a maker's mark.",
      "A spot in the house for my little nugget!"
    ],

    guard: [
      "A gold clasp out front to keep things safe.",
      "That'll make a snug little shelter, love.",
      "I've put a latch on the jewel box.",
      "A good setting protects what's inside.",
      "There's our watchfox at the door.",
      "A little gold leaf across the entrance."
    ],

    takeout: [
      "Out pops the turquoise! Lovely clean work.",
      "There, a little more room for gold.",
      "That teal bead's rolled right off the bench.",
      "One tap with the mallet did it, dear.",
      "Away it goes! I'll save that one for another piece.",
      "Teal came loose as easy as a milk tooth."
    ],

    freeze: [
      "Look, love, a matching pair!",
      "Snug as two links in a bracelet.",
      "I couldn't slip a gold thread between those two.",
      "Gold against teal. Now that's a pretty brooch.",
      "A perfect join and we didn't need solder.",
      "Cheek to cheek, the little darlings."
    ],

    hog: [
      "Oh, pet, you stopped a whisker too soon.",
      "That one needed a firmer tap on the bench.",
      "Short of the line! My paws went soft.",
      "I measured that chain a few links short.",
      "Too little push behind that little lump of gold.",
      "Didn't clear the hog line. Back in the pouch, love."
    ],

    miss: [
      "Ah, I marked the wrong spot with my awl.",
      "A pretty curve, just shy of the pattern.",
      "Even a fox can lose the scent, dear.",
      "That didn't quite fit the setting I had in mind.",
      "A slipped stitch in the beadwork. Never mind.",
      "I owe that one another look through the loupe."
    ],

    out: [
      "Oh my, straight out of the jewel box!",
      "Another bead under the floorboards.",
      "That bit of gold has gone exploring.",
      "Too much hammer, love. Off it went.",
      "Somebody catch my runaway trinket!",
      "There goes a good day's polishing."
    ]
  };

  // Professor Hoot treats each delivery as a classroom demonstration.
  const hoot = {
    start: [
      "Class is in session. Kindly face the button.",
      "I shall begin with a practical demonstration.",
      "Good evening. Today's subject is friction.",
      "Please keep all quills clear of the sheet.",
      "My notes are in order. The ice remains to be seen.",
      "Attendance taken. Two scholars and a great deal of ice."
    ],

    draw: [
      "Teal has secured a seat in the house.",
      "Observe the final position. It carries marks.",
      "Within the rings, as the diagram suggests.",
      "A draw. You may underline that.",
      "The house admits one visiting fellow.",
      "A tidy example of knowing when to stop."
    ],

    guard: [
      "Office hours are closed. Kindly go around.",
      "An obstacle for the next student to consider.",
      "Access to the house now requires some ingenuity.",
      "A useful preliminary to a longer argument.",
      "That should discourage the direct approach.",
      "The doorkeeper has taken up residence."
    ],

    takeout: [
      "Gold is excused for the remainder of the end.",
      "A brief lecture on the transfer of momentum.",
      "One fewer variable. How refreshing.",
      "I believe that settles the question of tenure.",
      "Strike that gold entry from the register.",
      "The visiting specimen has left the laboratory."
    ],

    freeze: [
      "Separation is now a rather delicate problem.",
      "Two bodies in contact. Sketch them, please.",
      "A joint appointment, effective immediately.",
      "Even my thinnest bookmark would struggle there.",
      "The distance between surfaces is zero.",
      "I see the two have formed a committee."
    ],

    hog: [
      "An incomplete submission. Short of the line.",
      "My estimate of friction was optimistic.",
      "A premature conclusion to a promising paper.",
      "The hog line remains regrettably distant.",
      "Insufficient speed. Spare me the footnotes.",
      "That stone has withdrawn before qualifying."
    ],

    miss: [
      "The evidence has declined to support my thesis.",
      "A small discrepancy. Visible from the back row.",
      "We shall omit that example from the second edition.",
      "An instructive error. I trust you took notes.",
      "My diagram appears to need revision.",
      "That was the control experiment, naturally."
    ],

    out: [
      "Beyond the scope of today's lecture.",
      "That stone is on sabbatical.",
      "The experiment has exceeded its allotted space.",
      "An excellent exit velocity. Unfortunately.",
      "Teal has left the field of study.",
      "Please extend the graph onto a second page."
    ]
  };

  const endings = {
    gold: [
      "Gold takes the end. Mabel adds a bead to her tally.",
      "The closest stone wears gold this end.",
      "Mabel scores. Her tail sweeps the ice in celebration.",
      "Chalk up the end for the goldsmith.",
      "Gold gets the nod from the measuring stick."
    ],

    teal: [
      "Teal takes the end. Hoot adjusts his spectacles.",
      "The professor earns the marks this end.",
      "Closest to the button, a flash of teal.",
      "Hoot records a score in very small handwriting.",
      "The count favors teal this end."
    ],

    blank: [
      "A blank end. The hammer stays put.",
      "No points. The same side throws last again.",
      "Two neat zeros go up on the board.",
      "The chalk gets a rest this end.",
      "Neither side scores. Carry the hammer forward."
    ],

    win: [
      "Mabel wins the match! A golden finish.",
      "The match goes to gold. Hoot tips his cap.",
      "Victory for Mabel! She's already engraving the date.",
      "Gold wins! The fox takes a bow at center ice.",
      "Mabel claims the match and a round of applause."
    ],

    lose: [
      "Professor Hoot takes the match for teal.",
      "Teal wins! Mabel offers a warm paw.",
      "The professor wins by the final count.",
      "Match to Hoot. His feathers are quite puffed up.",
      "Victory for teal. The professor permits himself a smile."
    ],

    extra: [
      "All square. Bring out the stones for another end.",
      "A tie! The professor extends the lesson.",
      "Still level. Mabel rolls up her sleeves again.",
      "An extra end will give them another shot at the button.",
      "The tally is even. Back to the hack!"
    ]
  };

  // Keep these in the same order as the call buttons.
  const plans = [
    [
      "Draw gently into the rings.",
      "Find a quiet spot in the house.",
      "Let it slow near the button.",
      "Curl past the traffic and settle inside."
    ],
    [
      "Leave a guard in front.",
      "Block the easy lane to the house.",
      "Ease up short of the rings.",
      "Give the next draw some cover."
    ],
    [
      "Drive a rival stone out.",
      "Pick a target and throw firmly.",
      "Clear a rival from the sheet.",
      "Line up a clean hit on teal."
    ],
    [
      "Come to rest against a rival.",
      "Ease up until the stones just touch.",
      "Nestle close without a bump.",
      "Leave no gap against the other stone."
    ]
  ];

  // Each list owns its place in the rotation, even across changes of turn.
  const positions = new Map();
  const speakers = [mabel, hoot];

  function nextLine(lines) {
    const index = positions.get(lines) ?? 0;
    const following = (index + 1) % lines.length;
    positions.set(lines, following);
    return lines[index];
  }

  function result(team, event) {
    const speaker = speakers[team];
    return nextLine(speaker[event]);
  }

  function finish(key) {
    return nextLine(endings[key]);
  }

  function plan(i) {
    return nextLine(plans[i]);
  }

  window.ButtonVoices = {
    calls,
    result,
    finish,
    plan
  };
})();
