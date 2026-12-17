// Recipe dataset, part I: Japan. Same format as parts E to H.
// Ingredient format: [quantity, unit, name, category]
// Categories: m meat, s seafood, p produce, d eggs and dairy, k pantry, o other
// Tags: easy, lazy, budget, onepot, veggie   Meals: breakfast, main, merienda, dessert

export const recipesI = [
  {
    id: 'tamagoyaki', name: 'Tamagoyaki', origin: 'Japan', desc: 'Sweet and savory rolled omelette cut into slices',
    meal: ['breakfast'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [4, 'pcs', 'eggs', 'd'], [1, 'tbsp', 'sugar', 'k'], [1, 'tsp', 'soy sauce', 'k'],
      [1, 'tbsp', 'mirin or 1 tsp more sugar', 'k'], [2, 'tbsp', 'water', 'o'], [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Beat the eggs with the sugar, soy sauce, mirin and water until no streaks of white remain.',
      'Heat a lightly oiled pan over low to medium heat and pour in a thin layer of egg, tilting to cover the pan.',
      'When the bottom is set but the top is still a little wet, roll the egg up from the far side toward you.',
      'Push the roll back to the far side, oil the pan lightly, and pour in another thin layer, lifting the roll so egg runs underneath.',
      'Roll again once set and repeat until all the egg is used. Rest for 2 minutes, then slice.'
    ]
  },
  {
    id: 'miso-soup', name: 'Tofu and wakame miso soup', origin: 'Japan', desc: 'Light miso broth with soft tofu and green onion',
    meal: ['breakfast', 'main'], tags: ['easy', 'lazy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 8, serves: 3,
    ingredients: [
      [3, 'cups', 'water', 'o'], [1, 'tsp', 'dashi powder (hondashi) or vegetable broth cube', 'k'], [3, 'tbsp', 'miso paste', 'k'],
      [150, 'g', 'soft tofu, cubed', 'p'], [1, 'tbsp', 'dried wakame seaweed (optional)', 'k'], [2, 'stalks', 'green onions, sliced', 'p']
    ],
    steps: [
      'Bring the water and dashi powder to a gentle simmer in a pot.',
      'Add the tofu and wakame and simmer for 2 minutes until the seaweed softens.',
      'Turn the heat to low. Put the miso in a ladle, dip it into the broth and stir until dissolved, then mix it in.',
      'Do not let the soup boil after adding the miso. Top with green onions and serve hot.'
    ]
  },
  {
    id: 'ochazuke', name: 'Salmon ochazuke', origin: 'Japan', desc: 'Rice in hot green tea with flaked salmon and nori',
    meal: ['breakfast', 'main'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 5, serves: 1,
    ingredients: [
      [1, 'cup', 'cooked rice', 'k'], [50, 'g', 'cooked salmon or canned salmon, flaked', 's'], [1, 'cup', 'hot green tea or dashi', 'o'],
      [1, 'tsp', 'soy sauce', 'k'], [null, '', 'nori strips', 'k'], [null, '', 'toasted sesame seeds and green onions', 'k']
    ],
    steps: [
      'Put the rice in a deep bowl and arrange the salmon on top.',
      'Sprinkle with the soy sauce, nori, sesame seeds and green onions.',
      'Pour the hot tea around the edge of the bowl until the rice is half covered.',
      'Eat right away with a spoon while it is hot. Leftover rice works best here.'
    ]
  },
  {
    id: 'salmon-shioyaki', name: 'Salmon shioyaki', origin: 'Japan', desc: 'Simple salt-grilled salmon with rice and miso soup',
    meal: ['breakfast', 'main'], tags: ['easy', 'lazy'], prep: 15, cook: 10, serves: 2,
    ingredients: [
      [2, 'pcs', 'salmon fillets or salmon belly (about 300 g)', 's'], [1, 'tsp', 'salt', 'k'], [1, 'tsp', 'cooking oil', 'k'],
      [null, '', 'lemon or calamansi wedges', 'p'], [2, 'cups', 'cooked rice', 'k']
    ],
    steps: [
      'Sprinkle the salmon all over with the salt and leave it for 15 minutes.',
      'Pat the fish dry with paper towels to remove the moisture that comes out.',
      'Heat the oil in a nonstick pan over medium heat and cook the salmon skin side down for 4 to 5 minutes until crisp.',
      'Flip and cook 3 to 4 minutes more until just cooked through. Serve with rice and calamansi.'
    ]
  },
  {
    id: 'tamago-sando', name: 'Tamago sando', origin: 'Japan', desc: 'Soft milk-bread egg salad sandwich',
    meal: ['breakfast', 'merienda'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 10, serves: 2,
    ingredients: [
      [4, 'pcs', 'eggs', 'd'], [3, 'tbsp', 'Japanese or regular mayonnaise', 'k'], [1, 'tsp', 'sugar', 'k'],
      [4, 'slices', 'soft white bread (Tasty bread)', 'k'], [1, 'tbsp', 'butter, softened', 'd'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Boil the eggs for 10 minutes, cool them in cold water and peel.',
      'Mash the eggs with a fork, then mix in the mayonnaise, sugar, salt and pepper.',
      'Spread a thin layer of butter on each slice of bread.',
      'Pile the egg filling thickly on two slices and close the sandwiches.',
      'Trim off the crusts if you like and cut each sandwich in half.'
    ]
  },
  {
    id: 'spam-onigirazu', name: 'Spam and egg onigirazu', origin: 'Japan', desc: 'Folded rice sandwich with fried Spam and egg in nori',
    meal: ['breakfast', 'merienda'], tags: ['easy'], prep: 10, cook: 8, serves: 2,
    ingredients: [
      [4, 'slices', 'Spam or luncheon meat', 'm'], [2, 'pcs', 'eggs', 'd'], [2, 'cups', 'cooked rice, slightly cooled', 'k'],
      [2, 'sheets', 'nori', 'k'], [1, 'tsp', 'cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Fry the Spam slices in a dry pan until browned on both sides. Set aside.',
      'Beat the eggs with a pinch of salt and cook in the oiled pan as a thin flat omelette. Cut it into two squares.',
      'Lay a nori sheet on plastic wrap, diamond side toward you. Spread a thin square of rice in the middle.',
      'Stack two Spam slices and one egg square on the rice, then cover with another thin layer of rice.',
      'Fold the four corners of the nori over the top, wrap tightly in the plastic, and rest 2 minutes before cutting in half.'
    ]
  },
  {
    id: 'katsudon', name: 'Katsudon', origin: 'Japan', desc: 'Crispy pork cutlet simmered with egg over rice',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 20, serves: 2,
    ingredients: [
      [2, 'pcs', 'pork chops, boneless (about 250 g)', 'm'], [0.5, 'cup', 'flour', 'k'], [3, 'pcs', 'eggs', 'd'],
      [1, 'cup', 'panko breadcrumbs', 'k'], [1, 'cup', 'cooking oil for frying', 'k'], [1, 'pc', 'onion, sliced', 'p'],
      [0.5, 'cup', 'water with 0.5 tsp dashi powder', 'o'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'sugar', 'k'],
      [1, 'tbsp', 'mirin (optional)', 'k'], [2, 'cups', 'cooked rice', 'k']
    ],
    steps: [
      'Pound the pork thin and season with salt. Coat in flour, dip in one beaten egg, then press into the panko.',
      'Fry in hot oil for 3 to 4 minutes per side until golden and cooked through. Drain and slice into strips.',
      'In a small pan, simmer the onion in the dashi water, soy sauce, sugar and mirin for 3 minutes.',
      'Lay the sliced pork on the onions, pour the remaining two beaten eggs around it, cover and cook 1 minute until the egg is just set.',
      'Slide everything over bowls of hot rice and serve.'
    ]
  },
  {
    id: 'chicken-katsu-curry', name: 'Chicken katsu curry', origin: 'Japan', desc: 'Crispy chicken cutlet with thick Japanese curry sauce',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 30, serves: 4,
    ingredients: [
      [2, 'pcs', 'chicken breasts, butterflied', 'm'], [0.5, 'cup', 'flour', 'k'], [1, 'pc', 'egg, beaten', 'd'],
      [1, 'cup', 'panko breadcrumbs', 'k'], [1, 'cup', 'cooking oil for frying', 'k'], [1, 'pc', 'onion, sliced', 'p'],
      [1, 'pc', 'carrot, cubed', 'p'], [1, 'pc', 'potato, cubed', 'p'], [3, 'cups', 'water', 'o'],
      [0.5, 'box', 'Japanese curry roux (about 100 g)', 'k'], [4, 'cups', 'cooked rice', 'k']
    ],
    steps: [
      'Saute the onion in a little oil until soft, then add the carrot, potato and water. Simmer for 15 minutes until tender.',
      'Turn off the heat, add the curry roux, and stir until melted. Simmer 5 minutes more on low until thick.',
      'Meanwhile season the chicken with salt, coat in flour, dip in egg and press into the panko.',
      'Fry the chicken for 4 to 5 minutes per side until golden and cooked through. Drain and slice.',
      'Serve the sliced katsu on rice with curry sauce poured alongside.'
    ]
  },
  {
    id: 'japanese-curry-rice', name: 'Japanese pork curry rice', origin: 'Japan', desc: 'Mild, thick curry with pork, potato and carrot',
    meal: ['main'], tags: ['easy', 'lazy', 'onepot'], prep: 15, cook: 30, serves: 4,
    ingredients: [
      [400, 'g', 'pork kasim or chicken, cubed', 'm'], [1, 'pc', 'large onion, sliced', 'p'], [2, 'pcs', 'potatoes, cubed', 'p'],
      [1, 'pc', 'carrot, cubed', 'p'], [1, 'tbsp', 'cooking oil', 'k'], [3.5, 'cups', 'water', 'o'],
      [0.5, 'box', 'Japanese curry roux (about 100 g)', 'k'], [1, 'tbsp', 'ketchup or honey (optional)', 'k'], [4, 'cups', 'cooked rice', 'k']
    ],
    steps: [
      'Heat the oil in a pot and brown the pork for 3 to 4 minutes. Add the onion and cook until soft.',
      'Add the potatoes, carrot and water. Bring to a boil, skim off any foam, and simmer covered for 20 minutes.',
      'Turn off the heat, break in the curry roux and stir until fully melted.',
      'Add the ketchup or honey and simmer on low for 5 minutes, stirring, until the sauce is thick.',
      'Serve beside hot rice. It tastes even better the next day.'
    ]
  },
  {
    id: 'karaage', name: 'Chicken karaage', origin: 'Japan', desc: 'Juicy ginger-soy fried chicken bites',
    meal: ['main', 'merienda'], tags: ['easy'], prep: 15, cook: 15, serves: 3,
    ingredients: [
      [500, 'g', 'boneless chicken thighs, cut into bite-size pieces', 'm'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'grated ginger', 'p'],
      [2, 'cloves', 'garlic, grated', 'p'], [1, 'tsp', 'sugar', 'k'], [0.5, 'cup', 'cornstarch or potato starch', 'k'],
      [2, 'cups', 'cooking oil for frying', 'k'], [null, '', 'lemon or calamansi and mayonnaise', 'p']
    ],
    steps: [
      'Mix the chicken with the soy sauce, ginger, garlic and sugar and leave for 15 minutes.',
      'Toss the pieces in cornstarch until well coated, shaking off the excess.',
      'Heat the oil to medium-hot and fry the chicken in batches for 4 minutes. Lift out and rest 2 minutes.',
      'Fry again for 1 to 2 minutes until deep golden and very crisp.',
      'Drain on paper towels and serve with calamansi and mayonnaise.'
    ]
  },
  {
    id: 'pork-shogayaki', name: 'Pork shogayaki', origin: 'Japan', desc: 'Thin pork slices pan-fried in ginger soy glaze',
    meal: ['main'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [300, 'g', 'thinly sliced pork (shabu-shabu cut or liempo)', 'm'], [1, 'pc', 'onion, sliced', 'p'], [1, 'tbsp', 'grated ginger', 'p'],
      [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'mirin or 1 tsp sugar', 'k'], [1, 'tsp', 'sugar', 'k'],
      [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'shredded cabbage and cooked rice', 'p']
    ],
    steps: [
      'Mix the ginger, soy sauce, mirin and sugar in a small bowl.',
      'Heat the oil in a pan over high heat and fry the pork in a single layer until browned.',
      'Add the onion and stir-fry for 2 minutes until it softens.',
      'Pour in the sauce and toss until the pork is glossy and the sauce has thickened.',
      'Serve with a pile of shredded cabbage and hot rice.'
    ]
  },
  {
    id: 'nikujaga', name: 'Nikujaga', origin: 'Japan', desc: 'Homey beef and potato stew in sweet soy broth',
    meal: ['main'], tags: ['easy', 'lazy', 'onepot'], prep: 10, cook: 25, serves: 4,
    ingredients: [
      [250, 'g', 'thinly sliced beef or pork', 'm'], [3, 'pcs', 'potatoes, cut into chunks', 'p'], [1, 'pc', 'onion, cut into wedges', 'p'],
      [1, 'pc', 'carrot, cut into chunks', 'p'], [1.5, 'cups', 'water with 1 tsp dashi powder', 'o'], [3, 'tbsp', 'soy sauce', 'k'],
      [2, 'tbsp', 'sugar', 'k'], [2, 'tbsp', 'mirin (optional)', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'snap peas or Baguio beans', 'p']
    ],
    steps: [
      'Heat the oil in a pot and stir-fry the beef until it just changes color. Add the onion, potatoes and carrot and toss.',
      'Pour in the dashi water and bring to a boil. Skim off the foam.',
      'Add the sugar, soy sauce and mirin. Lay a piece of foil directly on top and simmer on medium-low for 20 minutes.',
      'Add the peas or beans for the last 3 minutes. The potatoes should be tender and the liquid reduced by half.',
      'Serve in bowls with some of the broth and rice on the side.'
    ]
  },
  {
    id: 'yaki-udon', name: 'Yaki udon', origin: 'Japan', desc: 'Thick udon stir-fried with pork, cabbage and soy',
    meal: ['main'], tags: ['easy', 'lazy', 'onepot'], prep: 10, cook: 10, serves: 2,
    ingredients: [
      [2, 'packs', 'frozen or instant udon noodles', 'k'], [150, 'g', 'thinly sliced pork', 'm'], [2, 'cups', 'cabbage, chopped', 'p'],
      [0.5, 'pc', 'carrot, cut into strips', 'p'], [0.5, 'pc', 'onion, sliced', 'p'], [2, 'tbsp', 'soy sauce', 'k'],
      [1, 'tbsp', 'oyster sauce', 'k'], [1, 'tsp', 'sugar', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'bonito flakes or toasted sesame seeds', 'k']
    ],
    steps: [
      'Loosen the udon in hot water for 1 minute and drain.',
      'Heat the oil in a wok over high heat and stir-fry the pork until browned.',
      'Add the onion, carrot and cabbage and cook for 2 minutes until just wilted.',
      'Add the noodles, soy sauce, oyster sauce and sugar and toss for 2 minutes until coated and hot.',
      'Top with bonito flakes or sesame seeds and serve.'
    ]
  },
  {
    id: 'kitsune-udon', name: 'Kitsune udon', origin: 'Japan', desc: 'Udon in hot broth topped with sweet fried tofu',
    meal: ['main'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 15, serves: 2,
    ingredients: [
      [2, 'packs', 'frozen or instant udon noodles', 'k'], [2, 'pcs', 'fried tofu pouches (aburaage) or tokwa, sliced', 'p'],
      [3, 'cups', 'water with 1 tsp dashi powder', 'o'], [3, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'mirin or 2 tsp sugar', 'k'],
      [1, 'tbsp', 'sugar', 'k'], [2, 'stalks', 'green onions, sliced', 'p']
    ],
    steps: [
      'If using tokwa, fry the slices in a little oil until golden first.',
      'Simmer the tofu in 0.5 cup of the dashi water with 1 tbsp soy sauce and the sugar for 5 minutes until the liquid is mostly absorbed.',
      'Bring the rest of the dashi water to a boil with the remaining soy sauce and the mirin.',
      'Cook the udon in the broth for 2 to 3 minutes and pour into bowls.',
      'Top with the sweet tofu and green onions.'
    ]
  },
  {
    id: 'zaru-soba', name: 'Zaru soba', origin: 'Japan', desc: 'Chilled buckwheat noodles with cold dipping sauce',
    meal: ['main'], tags: ['easy', 'lazy', 'veggie'], prep: 5, cook: 8, serves: 2,
    ingredients: [
      [200, 'g', 'dried soba noodles', 'k'], [0.5, 'cup', 'store-bought tsuyu (noodle soup base)', 'k'], [1, 'cup', 'cold water', 'o'],
      [2, 'stalks', 'green onions, finely sliced', 'p'], [null, '', 'nori strips', 'k'], [null, '', 'wasabi (optional)', 'k'], [null, '', 'ice cubes', 'o']
    ],
    steps: [
      'Boil the soba according to the pack, usually 4 to 5 minutes.',
      'Drain and rinse well under cold running water, rubbing the noodles to remove the starch.',
      'Drop the noodles into a bowl of ice water for 1 minute, then drain well.',
      'Mix the tsuyu with the cold water in small cups to make the dipping sauce.',
      'Pile the noodles on plates, scatter with nori, and dip each bite into the sauce with green onions and a little wasabi.'
    ]
  },
  {
    id: 'hiyashi-chuka', name: 'Hiyashi chuka', origin: 'Japan', desc: 'Cold ramen with ham, egg and cucumber in tangy dressing',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 10, serves: 2,
    ingredients: [
      [2, 'packs', 'ramen or fresh egg noodles (miki or pancit canton noodles)', 'k'], [4, 'slices', 'ham, cut into strips', 'm'],
      [2, 'pcs', 'eggs', 'd'], [1, 'pc', 'cucumber, cut into strips', 'p'], [1, 'pc', 'tomato, sliced', 'p'],
      [3, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'rice vinegar or cane vinegar', 'k'], [1, 'tbsp', 'sugar', 'k'],
      [1, 'tbsp', 'sesame oil', 'k'], [2, 'tbsp', 'water', 'o']
    ],
    steps: [
      'Stir the soy sauce, vinegar, sugar, sesame oil and water together until the sugar dissolves. Chill.',
      'Beat the eggs with a pinch of salt, cook as thin omelettes, and slice into fine strips.',
      'Cook the noodles, rinse under cold water until fully cooled, and drain well.',
      'Pile the noodles on plates and arrange the ham, egg, cucumber and tomato on top in rows.',
      'Pour the dressing over just before eating.'
    ]
  },
  {
    id: 'omurice', name: 'Omurice', origin: 'Japan', desc: 'Ketchup chicken fried rice wrapped in soft omelette',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 15, serves: 2,
    ingredients: [
      [150, 'g', 'chicken thigh, diced small', 'm'], [0.5, 'pc', 'onion, diced', 'p'], [0.5, 'cup', 'frozen mixed vegetables', 'p'],
      [2, 'cups', 'cooked rice, preferably day-old', 'k'], [4, 'tbsp', 'ketchup, plus more to serve', 'k'], [4, 'pcs', 'eggs', 'd'],
      [2, 'tbsp', 'butter or oil', 'd'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Melt half the butter in a pan and cook the chicken and onion until the chicken is no longer pink.',
      'Add the mixed vegetables, rice and ketchup and stir-fry until evenly red and hot. Season and divide between two plates, shaping into ovals.',
      'Beat two eggs with a pinch of salt. Melt a little butter in a clean pan and pour in the eggs.',
      'Stir gently until mostly set but still soft on top, then slide the omelette over one mound of rice.',
      'Repeat with the remaining eggs. Finish with a line of ketchup.'
    ]
  },
  {
    id: 'chahan', name: 'Chahan', origin: 'Japan', desc: 'Japanese egg fried rice with ham and green onion',
    meal: ['main'], tags: ['easy', 'lazy', 'budget', 'onepot'], prep: 5, cook: 8, serves: 2,
    ingredients: [
      [3, 'cups', 'day-old cooked rice', 'k'], [2, 'pcs', 'eggs, beaten', 'd'], [4, 'slices', 'ham or bacon, diced', 'm'],
      [3, 'stalks', 'green onions, sliced', 'p'], [1, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and white pepper', 'k']
    ],
    steps: [
      'Heat the oil in a wok over high heat until shimmering.',
      'Pour in the eggs and immediately add the rice on top, stirring so the egg coats the grains.',
      'Add the ham and stir-fry for 3 to 4 minutes, breaking up any clumps, until the rice is loose and dry.',
      'Season with salt and white pepper, then drizzle the soy sauce around the hot edge of the wok and toss.',
      'Stir in the green onions and serve.'
    ]
  },
  {
    id: 'tenshinhan', name: 'Tenshinhan', origin: 'Japan', desc: 'Crab omelette on rice with glossy sweet-sour sauce',
    meal: ['main'], tags: ['easy', 'budget'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [4, 'pcs', 'eggs', 'd'], [4, 'sticks', 'crab sticks, shredded', 's'], [2, 'stalks', 'green onions, sliced', 'p'],
      [2, 'cups', 'cooked rice', 'k'], [0.75, 'cup', 'water with 0.5 tsp chicken powder', 'o'], [1, 'tbsp', 'soy sauce', 'k'],
      [1, 'tbsp', 'vinegar', 'k'], [1, 'tbsp', 'sugar', 'k'], [1, 'tbsp', 'ketchup', 'k'], [2, 'tsp', 'cornstarch mixed with 2 tbsp water', 'k'],
      [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Beat the eggs with the crab sticks, half the green onions and a pinch of salt.',
      'Heat half the oil in a pan, pour in half the egg, and stir gently until soft-set. Slide it over a bowl of rice. Repeat.',
      'In the same pan, bring the chicken water, soy sauce, vinegar, sugar and ketchup to a boil.',
      'Stir in the cornstarch slurry and cook until thick and glossy.',
      'Pour the sauce over the omelettes and top with the rest of the green onions.'
    ]
  },
  {
    id: 'mabo-nasu', name: 'Mabo nasu', origin: 'Japan', desc: 'Eggplant and ground pork in mild savory sauce',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [3, 'pcs', 'eggplants, cut into chunks', 'p'], [200, 'g', 'ground pork', 'm'], [2, 'cloves', 'garlic, minced', 'p'],
      [1, 'tbsp', 'ginger, minced', 'p'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'oyster sauce', 'k'], [1, 'tsp', 'sugar', 'k'],
      [0.5, 'cup', 'water', 'o'], [1, 'tsp', 'cornstarch mixed with 1 tbsp water', 'k'], [3, 'tbsp', 'cooking oil', 'k'],
      [null, '', 'chili flakes or chili garlic sauce (optional)', 'k']
    ],
    steps: [
      'Heat 2 tbsp oil in a wok and fry the eggplant over medium-high heat for 5 minutes until soft and browned. Set aside.',
      'Add the remaining oil and cook the garlic and ginger for 30 seconds, then add the pork and cook until browned.',
      'Stir in the soy sauce, oyster sauce, sugar, water and chili, and bring to a simmer.',
      'Return the eggplant and simmer 2 minutes, then stir in the cornstarch slurry until the sauce thickens.',
      'Serve over hot rice.'
    ]
  },
  {
    id: 'saba-misoni', name: 'Saba misoni', origin: 'Japan', desc: 'Mackerel simmered in sweet miso and ginger',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 5, cook: 20, serves: 2,
    ingredients: [
      [2, 'pcs', 'mackerel (saba or hasa-hasa) fillets', 's'], [1, 'thumb', 'ginger, thinly sliced', 'p'], [0.75, 'cup', 'water', 'o'],
      [2, 'tbsp', 'miso paste', 'k'], [1.5, 'tbsp', 'sugar', 'k'], [1, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'mirin or rice wine (optional)', 'k']
    ],
    steps: [
      'Score the skin of the fish with a shallow cross. Pour hot water over it and drain, to remove any fishy smell.',
      'In a wide pan, bring the water, sugar, soy sauce, mirin and ginger to a boil. Lay in the fish skin side up.',
      'Cover with a piece of foil laid right on the fish and simmer on medium-low for 10 minutes.',
      'Mix the miso with a few spoons of the liquid, stir it into the pan, and simmer uncovered 5 minutes, spooning sauce over the fish until glossy.',
      'Serve with rice and plenty of the sauce.'
    ]
  },
  {
    id: 'hambagu', name: 'Hambagu steak', origin: 'Japan', desc: 'Juicy Japanese burger steak in ketchup gravy',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'ground beef and pork mix', 'm'], [1, 'pc', 'onion, finely chopped', 'p'], [0.5, 'cup', 'panko or breadcrumbs', 'k'],
      [3, 'tbsp', 'milk', 'd'], [1, 'pc', 'egg', 'd'], [1, 'tbsp', 'cooking oil', 'k'], [3, 'tbsp', 'ketchup', 'k'],
      [2, 'tbsp', 'Worcestershire sauce', 'k'], [0.25, 'cup', 'water', 'o'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Cook the onion in a little oil until soft, then let it cool. Soak the panko in the milk.',
      'Mix the meat, onion, soaked panko, egg, salt and pepper until sticky. Shape into 4 thick ovals and press a dent in each center.',
      'Fry in the oil over medium heat for 4 minutes until browned, flip, add 2 tbsp water, cover and cook 8 minutes until cooked through.',
      'Move the patties to plates. Add the ketchup, Worcestershire and water to the pan and simmer 1 minute, scraping up the brown bits.',
      'Pour the sauce over the patties and serve with rice and a fried egg if you like.'
    ]
  },
  {
    id: 'chicken-nanban', name: 'Chicken nanban', origin: 'Japan', desc: 'Fried chicken dipped in sweet vinegar with tartar sauce',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 15, serves: 3,
    ingredients: [
      [500, 'g', 'boneless chicken thighs', 'm'], [0.25, 'cup', 'flour', 'k'], [2, 'pcs', 'eggs', 'd'], [1, 'cup', 'cooking oil', 'k'],
      [3, 'tbsp', 'vinegar', 'k'], [3, 'tbsp', 'soy sauce', 'k'], [3, 'tbsp', 'sugar', 'k'],
      [4, 'tbsp', 'mayonnaise', 'k'], [1, 'tbsp', 'pickle relish or chopped pickles', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Hard-boil one egg for 10 minutes, then chop it and mix with the mayonnaise, relish and a pinch of pepper for the tartar sauce.',
      'Warm the vinegar, soy sauce and sugar in a small pan until the sugar dissolves. Set aside.',
      'Season the chicken, dust it with flour, and dip it in the other beaten egg.',
      'Shallow-fry for 5 to 6 minutes per side until golden and cooked through, then dip each piece into the sweet vinegar sauce.',
      'Slice and serve with tartar sauce spooned on top, with rice and shredded cabbage.'
    ]
  },
  {
    id: 'butadon', name: 'Butadon', origin: 'Japan', desc: 'Pork belly in sweet soy glaze over rice',
    meal: ['main'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [300, 'g', 'thinly sliced pork belly (liempo)', 'm'], [0.5, 'pc', 'onion, sliced', 'p'], [2, 'tbsp', 'soy sauce', 'k'],
      [1, 'tbsp', 'sugar', 'k'], [1, 'tbsp', 'mirin or rice wine (optional)', 'k'], [2, 'cups', 'cooked rice', 'k'],
      [null, '', 'green onions and toasted sesame seeds', 'p']
    ],
    steps: [
      'Fry the pork in a dry pan over medium-high heat until the fat renders and the edges brown.',
      'Pour off most of the fat, add the onion, and cook for 2 minutes.',
      'Add the soy sauce, sugar and mirin and toss until the sauce bubbles and coats the pork.',
      'Spoon over bowls of hot rice and top with green onions and sesame seeds.'
    ]
  },
  {
    id: 'yakitori-don', name: 'Yakitori don', origin: 'Japan', desc: 'Pan-grilled chicken and leeks in tare over rice',
    meal: ['main'], tags: ['easy', 'lazy'], prep: 10, cook: 12, serves: 2,
    ingredients: [
      [400, 'g', 'boneless chicken thighs, cut into chunks', 'm'], [2, 'stalks', 'leeks or thick green onions, cut into 3 cm pieces', 'p'],
      [3, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'sugar', 'k'], [2, 'tbsp', 'mirin or water', 'k'], [1, 'tsp', 'cooking oil', 'k'],
      [2, 'cups', 'cooked rice', 'k'], [null, '', 'nori strips and chili flakes', 'k']
    ],
    steps: [
      'Mix the soy sauce, sugar and mirin in a small bowl.',
      'Heat the oil in a pan and lay the chicken in skin side down. Cook for 5 minutes until crisp, then flip and cook 3 minutes.',
      'Add the leeks and cook 2 minutes until charred in spots.',
      'Pour in the sauce and let it bubble, turning the chicken, until thick and sticky.',
      'Serve over rice with nori and a pinch of chili flakes.'
    ]
  },
  {
    id: 'sukiyaki', name: 'Easy sukiyaki', origin: 'Japan', desc: 'Beef, tofu and vegetables in sweet soy hot pot',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [400, 'g', 'thinly sliced beef (shabu-shabu or sukiyaki cut)', 'm'], [300, 'g', 'firm tofu, cubed', 'p'], [0.25, 'pc', 'napa cabbage (pechay Baguio), chopped', 'p'],
      [100, 'g', 'enoki or shiitake mushrooms', 'p'], [1, 'pc', 'onion, sliced', 'p'], [1, 'pack', 'sotanghon or shirataki noodles, soaked', 'k'],
      [0.5, 'cup', 'soy sauce', 'k'], [0.25, 'cup', 'sugar', 'k'], [0.25, 'cup', 'mirin (optional)', 'k'], [1, 'cup', 'water', 'o'], [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Mix the soy sauce, sugar, mirin and water to make the broth.',
      'Heat the oil in a wide pot and sear half the beef for 1 minute. Pour in a little broth so it caramelizes.',
      'Arrange the tofu, cabbage, mushrooms, onion and noodles in sections around the pot and pour in the rest of the broth.',
      'Cover and simmer for 8 minutes until the vegetables are tender, then add the remaining beef on top and cook 1 to 2 minutes.',
      'Bring the pot to the table and serve with rice. Dipping in beaten raw egg is traditional but optional.'
    ]
  },
  {
    id: 'okonomiyaki', name: 'Okonomiyaki', origin: 'Japan', desc: 'Savory cabbage pancake with sweet sauce and mayo',
    meal: ['merienda', 'main'], tags: ['easy', 'budget'], prep: 10, cook: 15, serves: 2,
    ingredients: [
      [1, 'cup', 'flour', 'k'], [0.75, 'cup', 'water with 0.5 tsp dashi powder', 'o'], [2, 'pcs', 'eggs', 'd'],
      [3, 'cups', 'cabbage, finely shredded', 'p'], [2, 'stalks', 'green onions, sliced', 'p'], [4, 'strips', 'bacon or thin pork belly', 'm'],
      [1, 'tbsp', 'cooking oil', 'k'], [3, 'tbsp', 'okonomiyaki sauce, or 2 tbsp ketchup mixed with 1 tbsp Worcestershire', 'k'],
      [null, '', 'mayonnaise and bonito flakes or nori powder', 'k']
    ],
    steps: [
      'Whisk the flour, dashi water and eggs into a smooth batter, then fold in the cabbage and green onions.',
      'Heat the oil in a pan over medium heat. Pour in half the batter and shape it into a thick round.',
      'Lay two bacon strips on top and cook for 4 minutes until the bottom is golden.',
      'Flip carefully and cook 4 minutes more, bacon side down, until crisp and cooked through. Repeat with the rest.',
      'Brush with the sauce, zigzag with mayonnaise and finish with bonito flakes.'
    ]
  },
  {
    id: 'pan-fried-gyoza', name: 'Pan-fried gyoza', origin: 'Japan', desc: 'Pork and cabbage dumplings with crisp bottoms',
    meal: ['merienda', 'main'], tags: ['budget'], prep: 25, cook: 10, serves: 4,
    ingredients: [
      [250, 'g', 'ground pork', 'm'], [2, 'cups', 'cabbage, finely chopped', 'p'], [2, 'stalks', 'green onions, finely chopped', 'p'],
      [2, 'cloves', 'garlic, minced', 'p'], [1, 'tsp', 'grated ginger', 'p'], [1, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'sesame oil', 'k'],
      [30, 'pcs', 'round dumpling or molo wrappers', 'k'], [2, 'tbsp', 'cooking oil', 'k'], [0.5, 'cup', 'water', 'o'],
      [null, '', 'soy sauce and vinegar for dipping', 'k']
    ],
    steps: [
      'Sprinkle the cabbage with a pinch of salt, leave 5 minutes, then squeeze out as much water as you can.',
      'Mix the cabbage with the pork, green onions, garlic, ginger, soy sauce and sesame oil.',
      'Put a teaspoon of filling in each wrapper, wet the edge, and fold over, pleating one side to seal.',
      'Heat the oil in a nonstick pan and arrange the gyoza flat side down. Fry 2 minutes until golden underneath.',
      'Pour in the water, cover, and steam for 5 minutes. Uncover and cook until the water is gone and the bottoms crisp again. Serve with soy-vinegar dip.'
    ]
  },
  {
    id: 'agedashi-tofu', name: 'Agedashi tofu', origin: 'Japan', desc: 'Crisp fried tofu in warm savory dashi broth',
    meal: ['merienda', 'main'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 10, serves: 2,
    ingredients: [
      [300, 'g', 'firm tofu, cut into 6 blocks', 'p'], [4, 'tbsp', 'cornstarch or potato starch', 'k'], [1, 'cup', 'cooking oil', 'k'],
      [0.5, 'cup', 'water with 0.5 tsp dashi powder', 'o'], [1.5, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'mirin or 1 tsp sugar', 'k'],
      [null, '', 'grated radish (labanos) and green onions', 'p']
    ],
    steps: [
      'Wrap the tofu in paper towels and press under a plate for 10 minutes to remove water.',
      'Bring the dashi water, soy sauce and mirin to a simmer in a small pot and keep warm.',
      'Coat the tofu blocks in cornstarch and fry in hot oil for 3 to 4 minutes, turning, until light golden and crisp.',
      'Drain, place in shallow bowls and pour the warm broth around the tofu.',
      'Top with grated radish and green onions and eat while the coating is still crisp.'
    ]
  },
  {
    id: 'yaki-onigiri', name: 'Yaki onigiri', origin: 'Japan', desc: 'Grilled rice balls brushed with soy until crisp',
    meal: ['merienda'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 10, cook: 10, serves: 2,
    ingredients: [
      [3, 'cups', 'cooked rice, warm', 'k'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'sugar', 'k'],
      [1, 'tsp', 'sesame oil or cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Wet and salt your hands, then press the rice into 6 firm triangles about 2 cm thick.',
      'Mix the soy sauce and sugar in a small bowl.',
      'Lightly oil a nonstick pan and cook the rice balls over medium heat for 3 minutes per side until a crust forms. Do not move them too early.',
      'Brush both sides with the soy mixture and cook 1 minute more per side until browned and fragrant.'
    ]
  },
  {
    id: 'kakiage', name: 'Vegetable kakiage', origin: 'Japan', desc: 'Crispy fritters of carrot, onion and squash',
    meal: ['merienda'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [1, 'pc', 'carrot, cut into thin matchsticks', 'p'], [1, 'pc', 'onion, thinly sliced', 'p'], [1, 'cup', 'squash (kalabasa) or sweet potato, thin matchsticks', 'p'],
      [0.75, 'cup', 'flour', 'k'], [2, 'tbsp', 'cornstarch', 'k'], [0.75, 'cup', 'ice-cold water', 'o'], [2, 'cups', 'cooking oil for frying', 'k'],
      [null, '', 'tsuyu or soy sauce with calamansi for dipping', 'k']
    ],
    steps: [
      'Toss the vegetables in a bowl with 2 tbsp of the flour so they are lightly coated.',
      'Quickly stir the rest of the flour, the cornstarch and the ice water together. Lumps are fine.',
      'Pour the batter over the vegetables and mix just enough to coat.',
      'Slide spoonfuls into hot oil and fry for 3 minutes per side until crisp and golden.',
      'Drain on a rack and serve hot with the dipping sauce.'
    ]
  },
  {
    id: 'purin', name: 'Purin', origin: 'Japan', desc: 'Silky Japanese custard pudding with caramel',
    meal: ['dessert'], tags: ['budget', 'veggie'], prep: 10, cook: 30, serves: 4,
    ingredients: [
      [5, 'tbsp', 'sugar for caramel', 'k'], [2, 'tbsp', 'water', 'o'], [3, 'pcs', 'eggs', 'd'],
      [1.5, 'cups', 'fresh milk', 'd'], [4, 'tbsp', 'sugar', 'k'], [1, 'tsp', 'vanilla extract', 'k']
    ],
    steps: [
      'Melt the 5 tbsp sugar with 1 tbsp water in a small pan until amber. Off the heat, add the other 1 tbsp water carefully, swirl, and pour into 4 cups or llaneras.',
      'Warm the milk with the 4 tbsp sugar until the sugar dissolves. Do not boil.',
      'Whisk the eggs gently without making foam, then slowly stir in the warm milk and vanilla. Strain into the cups.',
      'Cover each cup with foil and steam over very low heat for 20 to 25 minutes until set but still wobbly in the middle.',
      'Cool, then chill at least 2 hours. Run a knife around the edge and turn out onto plates.'
    ]
  },
  {
    id: 'zenzai', name: 'Zenzai', origin: 'Japan', desc: 'Warm sweet red bean soup with chewy mochi',
    meal: ['dessert'], tags: ['easy', 'lazy', 'budget', 'veggie', 'onepot'], prep: 5, cook: 10, serves: 3,
    ingredients: [
      [1, 'can', 'sweetened red beans (about 400 g)', 'k'], [1, 'cup', 'water', 'o'], [1, 'pinch', 'salt', 'k'],
      [0.5, 'cup', 'glutinous rice flour (malagkit flour)', 'k'], [4, 'tbsp', 'water for dough', 'o']
    ],
    steps: [
      'Mix the glutinous rice flour with the 4 tbsp water into a soft dough and roll into small balls. Press each one flat.',
      'Drop the balls into boiling water and cook until they float, then 1 minute more. Scoop into cold water.',
      'Heat the red beans with the 1 cup water and salt in a pot, stirring, until simmering. Add a little sugar if needed.',
      'Ladle into bowls and add the rice balls. Serve warm.'
    ]
  },
  {
    id: 'kinako-mochi', name: 'Kinako mochi', origin: 'Japan', desc: 'Soft rice cakes rolled in sweet roasted soy flour',
    meal: ['dessert', 'merienda'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 5, serves: 3,
    ingredients: [
      [1, 'cup', 'glutinous rice flour (malagkit flour)', 'k'], [0.5, 'cup', 'water', 'o'], [3, 'tbsp', 'kinako (roasted soy flour) or toasted ground peanuts', 'k'],
      [2, 'tbsp', 'sugar', 'k'], [1, 'pinch', 'salt', 'k']
    ],
    steps: [
      'Mix the glutinous rice flour and water into a smooth dough like soft clay. Add water a teaspoon at a time if too dry.',
      'Roll into 12 to 15 small balls and press a dent into each.',
      'Boil until they float, then 1 to 2 minutes more. Scoop out and drain well.',
      'Mix the kinako, sugar and salt on a plate and roll the warm mochi in it until coated. Eat the same day.'
    ]
  },
  {
    id: 'fruit-sando', name: 'Fruit sando', origin: 'Japan', desc: 'Whipped cream and fresh fruit sandwiches',
    meal: ['dessert', 'merienda'], tags: ['easy', 'veggie'], prep: 20, cook: 0, serves: 2,
    ingredients: [
      [4, 'slices', 'soft white bread (Tasty bread)', 'k'], [1, 'cup', 'all-purpose cream, chilled', 'd'], [2, 'tbsp', 'sugar', 'k'],
      [1, 'pc', 'ripe mango, sliced', 'p'], [4, 'pcs', 'strawberries or 1 banana, sliced', 'p'], [1, 'pc', 'kiwi, peeled and sliced (optional)', 'p']
    ],
    steps: [
      'Whip the very cold cream with the sugar until stiff peaks form.',
      'Spread a thick layer of cream on two slices of bread.',
      'Arrange the fruit diagonally across the middle so the cut will show a pretty cross-section, then cover with more cream.',
      'Close with the other slices, wrap tightly in plastic wrap and chill for 15 minutes.',
      'Trim the crusts and cut each sandwich diagonally through the line of fruit.'
    ]
  }
];
