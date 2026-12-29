(() => {
  "use strict";

  const cottage = [
    {
      title: "The crooked sill",
      lines: [
        "The pond cottage once belonged to a tailor with one short leg.",
        "He built his cutting table level and let the floor do as it pleased.",
        "Every loose button in the place rolled to the same corner.",
        "That was where Mabel found the first prize."
      ]
    },
    {
      title: "A coat for the kettle",
      lines: [
        "The tailor made the kettle a coat from the scraps of six uniforms.",
        "Five of its buttons were bone. The sixth was a little brass sun.",
        "When the sun fell off, he fastened the coat with a safety pin.",
        "The pin has lasted thirty winters."
      ]
    },
    {
      title: "The repair",
      lines: [
        "Mabel recognised the sun by a dent in its cheek.",
        "Her grandmother had punched that face into a sheet of brass.",
        "Mabel covered it in gold and left the dent exactly as it was.",
        "In low light the sun appears to wink."
      ]
    },
    {
      title: "The professor's proposal",
      lines: [
        "Hoot wanted the sun for the college collection.",
        "Mabel wanted it back on the kettle.",
        "They took a pair of flat stones out to the pond to settle the matter.",
        "Neither remembers who won. Both remember asking for another game."
      ]
    }
  ];

  const spectators = [
    {
      name: "Nell",
      species: "Water vole",
      seat: "The lowest step",
      bio: [
        "Nell delivers post along the reed beds.",
        "She knows which bank will catch a wind before the flags move.",
        "Her predictions arrive on the backs of undelivered envelopes."
      ]
    },
    {
      name: "Mr Pike",
      species: "Heron",
      seat: "The old mooring post",
      bio: [
        "Mr Pike spent the summer practising his victory dance.",
        "It begins with a long pause on one leg.",
        "Nobody has caught the second part yet."
      ]
    },
    {
      name: "Clover",
      species: "Hare",
      seat: "Under the scoreboard",
      bio: [
        "Clover runs the village bakery and keeps score on a flour slate.",
        "She bakes a batch of round biscuits for every match.",
        "The closest calls get measured with a length of pastry string."
      ]
    },
    {
      name: "Kit",
      species: "Pine marten",
      seat: "The roof ridge",
      bio: [
        "Kit apprenticed with Mabel for three afternoons.",
        "He still carries a silver spoon he made on the last one.",
        "When gold scores he drums on the chimney with the handle."
      ]
    },
    {
      name: "Agnes",
      species: "Badger",
      seat: "The blue folding chair",
      bio: [
        "Agnes taught the professor his letters.",
        "She brings a red pencil to every one of his public appearances.",
        "One raised eyebrow usually saves her the trouble of writing."
      ]
    }
  ];

  const ends = [
    {
      end: 1,
      title: "Something missing",
      before: "Clover opens the prize box and finds a circle in the velvet.",
      after: "A gold thread trails from the empty box to the cottage door."
    },
    {
      end: 2,
      title: "A narrow trail",
      before: "Nell follows the thread across the crooked floor.",
      after: "At the far end she finds a knot tied neatly round a safety pin."
    },
    {
      end: 3,
      title: "Steam in the window",
      before: "Agnes draws a little sun on the misted cottage pane.",
      after: "From somewhere behind the glass a second sun winks back."
    },
    {
      end: 4,
      title: "Dressed for company",
      before: "Out comes the kettle in its best coat, all six buttons gleaming.",
      after: "Agnes snips a stitch and slips the warm prize onto its ribbon."
    },
    {
      end: "extra",
      title: "A longer evening",
      before: "The kettle goes round again while the players change ends.",
      after: "Clover shakes the biscuit tin. One last pair rattles inside."
    }
  ];

  const trophy = {
    gold: [
      "Mabel holds the sun up to the lantern to check the family mark.",
      "Kit plays a march on the chimney until the spoon bends.",
      "The fox pins the prize above her apron pocket."
    ],
    teal: [
      "Hoot accepts the sun with a speech of precisely two words.",
      "Agnes puts her pencil away and leads the applause.",
      "The professor's collar shines all the way back to college."
    ],
    farewell: [
      "By breakfast the safety pin is back on duty.",
      "A new line in the cottage ledger records the winter's champion.",
      "Someone has already pencilled in a date for next year."
    ]
  };

  window.ButtonStory = { cottage, spectators, ends, trophy };
})();
