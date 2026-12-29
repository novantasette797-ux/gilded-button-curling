(() => {
  "use strict";

  const calls = [
    { name: "Draw", hint: "Finish in the house" },
    { name: "Guard", hint: "Sit in front of the house" },
    { name: "Takeout", hint: "Knock a rival out of play" },
    { name: "Freeze", hint: "Stop touching a rival stone" }
  ];

  // Mabel measures distances in the small things on her bench.
  const mabel = {
    start: [
      "Apron off, tail brushed, gold ready!",
      "Come see what a fox can make with cold tools.",
      "I saved my brightest six for you, Professor.",
      "My paws still smell of polish. Lovely!",
      "Let's put a little shine on this pond.",
      "I've hung the shop bell on the broom today."
    ],

    draw: [
      "A little gold for the heart of the house.",
      "Look how the rings frame it, love!",
      "That's just where I'd set a pearl.",
      "In it goes, snug as a signet on a paw.",
      "A fine spot to catch the firelight.",
      "I'd put that one in the shop window."
    ],

    guard: [
      "A brass latch for our front door!",
      "There's a little insurance for the good silver.",
      "Stay there, sweetheart. Mind the till.",
      "A nice stout clasp across the approach.",
      "Now they'll need a jeweller's eye to get by.",
      "That should keep the draught off my treasures."
    ],

    takeout: [
      "One tap in the right place frees the setting.",
      "There's room for a new stone now!",
      "Out popped the turquoise. I'll fetch it later.",
      "My little hammer still knows its trade.",
      "Clean off the bench in one sweet stroke!",
      "Oh, that rang like a good gold coin."
    ],

    freeze: [
      "Two colours in one setting. How pretty!",
      "I couldn't slip gold leaf between those two.",
      "A perfect join without a speck of solder.",
      "Hold close, dear. The ice is chilly.",
      "I'd wear that pair on a brooch.",
      "Linked up like the ends of a bracelet."
    ],

    hog: [
      "Oh, short of the line by a pawful of patience.",
      "I spent too little gold on that push.",
      "That one needs another turn at the bellows.",
      "Poor thing ran out of shine before the line.",
      "A soft touch has its limits, I see.",
      "Back in the pouch with you, sleepy nugget."
    ],

    miss: [
      "A little crooked. Happens even with a loupe.",
      "My paw slipped a whisker's width.",
      "Well, I did draw a lovely curve.",
      "That'll teach me to measure with my tail.",
      "I had a different design in mind, dear.",
      "Let's melt that idea down and try again."
    ],

    out: [
      "There goes a week's wages over the edge.",
      "Too much swing in the hammer!",
      "That gold's off to see the countryside.",
      "Rolled right out of my display case.",
      "Fetch the velvet tray, we've got a runaway!",
      "Even a fox can't catch that one now."
    ]
  };

  // The professor treats the pond as a rather large blackboard.
  const hoot = {
    start: [
      "Class will convene on the ice.",
      "Six specimens of teal await examination.",
      "Attend closely. I shall demonstrate friction.",
      "My notes are dry. Let us keep them so.",
      "An evening lecture suits an owl admirably.",
      "Please reserve all hooting until the conclusion."
    ],

    draw: [
      "The house has acquired a resident scholar.",
      "I refer you to the teal dot in the diagram.",
      "The rings appear to agree with my estimate.",
      "An inside position. Quite civilised.",
      "That merits a small tick in the margin.",
      "A satisfactory application of elementary geometry."
    ],

    guard: [
      "Office hours are now by appointment only.",
      "A useful obstacle for the next candidate.",
      "Access to the house is somewhat academic.",
      "I leave the detour as an exercise.",
      "There sits the first line of my defence.",
      "A modest barrier to higher learning."
    ],

    takeout: [
      "The opposing thesis has left the pond.",
      "One fewer variable. Excellent.",
      "Gold is excused for the remainder of this end.",
      "Observe the transfer of momentum. Briefly.",
      "That disposes of the principal objection.",
      "A vacancy has arisen in the front row."
    ],

    freeze: [
      "We shall treat these as a single volume.",
      "Contact confirmed by both of my spectacles.",
      "A study in remarkably close collaboration.",
      "The separation rounds down to zero.",
      "Even my thinnest footnote would struggle there.",
      "Two stones sharing one very small desk."
    ],

    hog: [
      "An incomplete journey earns incomplete credit.",
      "The line remains regrettably distant.",
      "I seem to have overestimated inertia.",
      "A premature conclusion to a promising paper.",
      "That specimen failed the entrance requirement.",
      "Friction has submitted a persuasive rebuttal."
    ],

    miss: [
      "My diagram was considerably more convincing.",
      "A discrepancy worth sleeping on.",
      "I shall amend the second decimal place.",
      "Kindly disregard the preceding demonstration.",
      "The intended result remains theoretical.",
      "One of my assumptions has gone astray."
    ],

    out: [
      "Beyond the scope of this lecture.",
      "The specimen has departed for fieldwork.",
      "I neglected to specify an upper bound.",
      "Teal has taken an unscheduled sabbatical.",
      "The pond ends sooner than my calculations do.",
      "An impressive distance in the wrong discipline."
    ]
  };

  const endings = {
    gold: [
      "Mabel stamps this end with her maker's mark.",
      "The scorer dips a pen in gold.",
      "A bright addition to the fox's tally.",
      "Gold gets the nod from the measuring crew.",
      "The cottage rings its little bell for Mabel."
    ],

    teal: [
      "The professor adds a figure to the teal column.",
      "This end goes into the owl's notebook.",
      "A ripple of applause from the teal scarves.",
      "Hoot permits himself a small, precise bow.",
      "The scorer chalks one up for scholarship."
    ],

    blank: [
      "Fresh ice, same arithmetic.",
      "The chalk stays in the scorer's pocket.",
      "Two round zeros on a round pond.",
      "The hammer stays put after a quiet end.",
      "Both columns get a little goose egg."
    ],

    win: [
      "The Gilded Button is yours to wear!",
      "A place on the mantel awaits your prize.",
      "The whole bank stands to cheer your victory.",
      "Your name goes on the ribbon tonight.",
      "Take your bow before the kettle whistles!"
    ],

    lose: [
      "Your rival takes the Button home tonight.",
      "A fine contest ends in your opponent's favour.",
      "The other bench gets the victory biscuits.",
      "This year's ribbon bears your rival's name.",
      "Your opponent wins. There's tea for two inside."
    ],

    extra: [
      "Level after all that. Light another lantern!",
      "The ribbon must wait for an extra end.",
      "A tie sends both brooms back to work.",
      "Still even. The kettle can simmer a little longer.",
      "Another end will give the judges something to do."
    ]
  };

  const plans = [
    [
      "Ease a draw into the rings.",
      "Find a clear path to the button.",
      "Save just enough weight for the house.",
      "Pick a landing spot inside the paint."
    ],
    [
      "Park a guard on the approach.",
      "Close the lane before the rings.",
      "Leave cover out in front.",
      "Block the straight route home."
    ],
    [
      "Send their stone beyond the boundary.",
      "Choose a target and throw firmly.",
      "Drive the rival clear of play.",
      "Line up a decisive hit."
    ],
    [
      "Nestle against the rival.",
      "Take the speed off before contact.",
      "Aim for a featherlight kiss.",
      "Settle tight against their stone."
    ]
  ];

  // Each collection remembers its own place across intervening shots.
  const positions = new Map();

  function next(lines) {
    const index = positions.get(lines) ?? 0;
    positions.set(lines, (index + 1) % lines.length);
    return lines[index];
  }

  window.ButtonVoices = {
    calls,

    result(team, event) {
      const speaker = team === 0 ? mabel : hoot;
      return next(speaker[event]);
    },

    finish(key) {
      return next(endings[key]);
    },

    plan(i) {
      return next(plans[i]);
    }
  };
})();
