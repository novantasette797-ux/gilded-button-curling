// Each speaker has a bag of lines for each result.
window.ButtonVoices = (() => {
  const mabel = {
    start: [
      'A little curl and a little courage!',
      'Let’s put a golden pin in that centre.',
      'My scarf’s tied. Who has the hammer?',
      'Good morning, Professor!',
      'Brooms up, friends!'
    ],
    draw: [
      'Just where the setting goes!',
      'Gold in the middle. My favourite.',
      'Now that’s a snug fit.',
      'A little gem of a draw.',
      'Right on the mark!',
      'Smooth as polished brass.'
    ],
    guard: [
      'A tiny doorstop for a very big door.',
      'Try getting round that one!',
      'Our little sentry is on duty.',
      'Just shy of the paint. Lovely.',
      'That should keep the nest safe.'
    ],
    takeout: [
      'Out with the old, in with the gold!',
      'What a lovely clink!',
      'Did you hear that ring?',
      'Room for one more!',
      'A clean strike. Like my little hammer.',
      'Look at that teal one fly!'
    ],
    freeze: [
      'Cheek to cheek!',
      'Two little beads on a string.',
      'No daylight between those two.',
      'Snug as a stone in a setting.',
      'Now that’s a close neighbour.'
    ],
    hog: [
      'Oh crumbs. Short of the hog line.',
      'More weight next time, little paws.',
      'Too gentle. It has to clear the red line.',
      'Needed a few more brush strokes!'
    ],
    out: [
      'Whoops! Off the sheet.',
      'That one’s gone to fetch tea.',
      'A whisker too far.',
      'Easy on the weight next time.'
    ],
    miss: [
      'Hmm. That edge has some bite.',
      'I’ll file that one under practice.',
      'A little less curl next time?',
      'Keep a paw on the fast lane.',
      'Let’s see what Hoot makes of that.',
      'Ah well. Still a sunny day!'
    ]
  }

  const hoot = {
    start: [
      'Class is in session!',
      'A fine day for a field experiment.',
      'My notes predict a lively match.',
      'Mind the pebbles, Miss Mabel.',
      'Let us begin with a little geometry.'
    ],
    draw: [
      'Precisely as calculated.',
      'The shortest route was a curve!',
      'An elegant little arc.',
      'The button looks better in teal.',
      'A textbook landing.',
      'Do make a note of that.'
    ],
    guard: [
      'A modest obstacle.',
      'You may wish to take the long way.',
      'Now for a lesson in defence.',
      'A sturdy little bookend.',
      'Consider the path blocked.'
    ],
    takeout: [
      'Momentum! My favourite chapter.',
      'One golden variable eliminated.',
      'An excellent demonstration.',
      'A most satisfying collision.',
      'Newton would be delighted.',
      'Out goes the gold!'
    ],
    freeze: [
      'Practically inseparable.',
      'A very small gap indeed.',
      'Two volumes, side by side.',
      'No room even for a feather.',
      'A rather delicate arrangement.'
    ],
    hog: [
      'Short of the line? Oh dear.',
      'Insufficient weight. Minus one.',
      'A touch more speed next time.',
      'I forgot to carry the one!'
    ],
    out: [
      'Beyond the margin, alas.',
      'That one has left the classroom.',
      'Too much enthusiasm, perhaps.',
      'I blame the tailwind.'
    ],
    miss: [
      'Back to the chalkboard.',
      'Have I smudged my spectacles?',
      'An unexpected result.',
      'A fascinating deviation.',
      'I shall revise my estimate.',
      'What a curious patch of ice.'
    ]
  }

  // Short tactical notes fit the call panel.
  const calls = [
    {
      name: 'Draw',
      hint: 'Finish in the house',
      plan: [
        'Let’s tuck one inside the rings.',
        'A soft landing on the button?',
        'I see a gap by the middle.'
      ]
    },
    {
      name: 'Guard',
      hint: 'Stop before the house',
      plan: [
        'Just past the hog line, please!',
        'Let’s block the Professor’s path.',
        'A guard to hide behind.'
      ]
    },
    {
      name: 'Takeout',
      hint: 'Knock a rival out of play',
      plan: [
        'Line up a teal stone and hit hard.',
        'Let’s clear a little space.',
        'Time for a good firm strike.'
      ]
    },
    {
      name: 'Freeze',
      hint: 'Rest against another stone',
      plan: [
        'Just a kiss, no bumping!',
        'Finish right beside a stone.',
        'Soft paws for this one.'
      ]
    }
  ]

  const ends = {
    blank: [
      'A blank! The hammer stays put.',
      'No points. Same hammer next end.'
    ],
    gold: [
      'A golden end for the workshop!',
      'That’s how we do it at the forge.',
      'A point for every little treasure.',
      'Tea and biscuits for the sweepers!'
    ],
    teal: [
      'Top marks for the owl team.',
      'A pleasing sum for my ledger.',
      'The numbers favour teal.',
      'Excellent work, scholars.'
    ],
    extra: [
      'All square! One more end.',
      'A tie! Fetch the spare brooms.'
    ],
    win: [
      'A golden cup for our mantel!',
      'We did it, little brush brigade!',
      'I’ll engrave all our names on it.'
    ],
    lose: [
      'A trophy for the faculty!',
      'A fine match, Miss Mabel.',
      'Who knew? Hoo knew!'
    ]
  }

  // Avoid an immediate repeat when the same result comes up twice.
  const previous = new Map()
  function pick(pool) {
    const available = pool.filter(line => line !== previous.get(pool))
    const choice = available[Math.floor(Math.random() * available.length)]
    previous.set(pool, choice)
    return choice
  }

  function result(team, event) {
    const lines = team ? hoot : mabel
    return pick(lines[event])
  }

  function finish(event) {
    return pick(ends[event])
  }

  function plan(index) {
    return pick(calls[index].plan)
  }

  return { calls, result, finish, plan }
})()
