// Recipe dataset, part E: East and Southeast Asia. Same format as parts A to D, plus origin.
// Ingredient format: [quantity, unit, name, category]
// Categories: m meat, s seafood, p produce, d eggs and dairy, k pantry, o other
// Tags: easy, lazy, budget, onepot, veggie   Meals: breakfast, main, merienda, dessert

export const recipesE = [
  {
    id: 'tamago-kake-gohan', name: 'Tamago kake gohan', origin: 'Japan', desc: 'Hot rice stirred with raw egg and soy sauce',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 3, cook: 0, serves: 1,
    ingredients: [
      [1, 'cup', 'freshly cooked hot rice', 'k'], [1, 'pc', 'very fresh egg', 'd'], [2, 'tsp', 'soy sauce', 'k'],
      [null, '', 'green onions, sliced', 'p'], [null, '', 'furikake or toasted sesame seeds', 'k']
    ],
    steps: [
      'Scoop the rice into a bowl while it is still steaming hot and make a small well in the middle.',
      'Crack the egg into the well and add the soy sauce.',
      'Stir quickly with chopsticks for about 30 seconds until the rice turns pale and creamy.',
      'Top with green onions and furikake and eat right away. Use only very fresh eggs for this.'
    ]
  },
  {
    id: 'gyeran-mari', name: 'Gyeran-mari rolled omelette', origin: 'South Korea', desc: 'Soft layered egg roll with carrot and green onion',
    meal: ['breakfast'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [5, 'pcs', 'eggs', 'd'], [0.25, 'pc', 'carrot, finely diced', 'p'], [2, 'stalks', 'green onions, finely sliced', 'p'],
      [0.25, 'pc', 'onion, finely diced', 'p'], [1, 'tbsp', 'water', 'o'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Beat the eggs with the water and a good pinch of salt, then stir in the carrot, green onions and onion.',
      'Heat a lightly oiled pan over low to medium heat and pour in about a third of the egg.',
      'When the bottom is set but the top is still wet, roll the egg from one side to the other and push the roll to the edge.',
      'Pour in more egg, let it run under the roll, and roll again once set. Repeat until all the egg is used.',
      'Rest the roll for 2 minutes, then slice into thick pieces.'
    ]
  },
  {
    id: 'kai-jeow', name: 'Kai jeow Thai omelette', origin: 'Thailand', desc: 'Puffy crisp-edged omelette fried in hot oil, served on rice',
    meal: ['breakfast', 'main'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 3, cook: 5, serves: 1,
    ingredients: [
      [2, 'pcs', 'eggs', 'd'], [1, 'tsp', 'fish sauce', 'k'], [1, 'tsp', 'lime or calamansi juice', 'p'], [3, 'tbsp', 'cooking oil', 'k'],
      [1, 'cup', 'cooked rice', 'k'], [null, '', 'sriracha or banana ketchup', 'k']
    ],
    steps: [
      'Beat the eggs hard with the fish sauce and lime juice until frothy.',
      'Heat the oil in a small pan or wok over high heat until it just starts to smoke.',
      'Pour the eggs in from a little height. They will puff up right away.',
      'Fry for about 1 minute until the edges are brown and crisp, flip, and cook 30 seconds more.',
      'Slide it onto hot rice and serve with sriracha.'
    ]
  },
  {
    id: 'kaya-toast', name: 'Kaya toast with soft eggs', origin: 'Singapore', desc: 'Toast with coconut jam and butter, with soft-boiled eggs for dipping',
    meal: ['breakfast', 'merienda'], tags: ['easy', 'lazy', 'veggie'], prep: 5, cook: 8, serves: 2,
    ingredients: [
      [4, 'slices', 'white bread', 'k'], [4, 'tbsp', 'kaya (coconut jam) or coco jam', 'k'], [2, 'tbsp', 'cold butter, thinly sliced', 'd'],
      [4, 'pcs', 'eggs', 'd'], [null, '', 'soy sauce and white pepper', 'k'], [4, 'cups', 'boiling water', 'o']
    ],
    steps: [
      'Put the eggs in a heatproof bowl, pour the boiling water over them, cover, and leave for 7 minutes.',
      'Meanwhile toast the bread until crisp and golden.',
      'Spread kaya on one slice, lay thin slices of cold butter on top, and close with a second slice. Cut into strips.',
      'Crack the eggs into small bowls, season with a few drops of soy sauce and white pepper, and dip the toast in.'
    ]
  },
  {
    id: 'chinese-steamed-egg', name: 'Chinese steamed egg', origin: 'China', desc: 'Silky savory egg custard with soy sauce and sesame oil',
    meal: ['breakfast', 'main'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 12, serves: 2,
    ingredients: [
      [3, 'pcs', 'eggs', 'd'], [1, 'cup', 'warm water', 'o'], [0.5, 'tsp', 'salt', 'k'], [1, 'tbsp', 'soy sauce', 'k'],
      [1, 'tsp', 'sesame oil', 'k'], [1, 'stalk', 'green onion, sliced', 'p']
    ],
    steps: [
      'Beat the eggs gently with the salt, then stir in the warm water. Strain into a shallow heatproof bowl and skim off any foam.',
      'Cover the bowl with a plate or foil so water does not drip in.',
      'Steam over gently simmering water for 10 to 12 minutes, until the center just jiggles like soft tofu.',
      'Drizzle with soy sauce and sesame oil, scatter green onion, and serve with rice.'
    ]
  },
  {
    id: 'oyakodon', name: 'Oyakodon', origin: 'Japan', desc: 'Chicken and egg simmered in sweet soy broth over rice',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 15, serves: 2,
    ingredients: [
      [300, 'g', 'boneless chicken thigh, bite-size pieces', 'm'], [1, 'pc', 'onion, thinly sliced', 'p'], [3, 'pcs', 'eggs', 'd'],
      [0.5, 'cup', 'water', 'o'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'mirin or 1 tsp sugar', 'k'], [1, 'tbsp', 'sugar', 'k'],
      [2, 'cups', 'cooked rice', 'k'], [1, 'stalk', 'green onion, sliced', 'p']
    ],
    steps: [
      'Bring the water, soy sauce, mirin and sugar to a simmer in a small pan.',
      'Add the onion and chicken and simmer for 8 to 10 minutes until the chicken is cooked through.',
      'Lightly beat the eggs, leaving some streaks of white, and pour them over the chicken.',
      'Cover and cook over low heat for 1 to 2 minutes until the egg is just set but still soft.',
      'Slide everything with some of the broth over bowls of hot rice and top with green onion.'
    ]
  },
  {
    id: 'gyudon', name: 'Gyudon', origin: 'Japan', desc: 'Thin beef and onion simmered in sweet soy over rice',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [400, 'g', 'beef, sliced paper thin (shabu-shabu cut)', 'm'], [1, 'pc', 'onion, sliced', 'p'], [0.75, 'cup', 'water', 'o'],
      [3, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'mirin or 2 tsp sugar', 'k'], [1, 'tbsp', 'sugar', 'k'], [1, 'thumb', 'ginger, grated', 'p'],
      [3, 'cups', 'cooked rice', 'k'], [null, '', 'pickled ginger and green onions', 'p']
    ],
    steps: [
      'Simmer the water, soy sauce, mirin, sugar and grated ginger in a pan.',
      'Add the onion and cook for 5 minutes until soft.',
      'Add the beef, separating the slices, and simmer for 3 to 5 minutes. Skim off any foam.',
      'Spoon the beef, onion and some sauce over hot rice and top with pickled ginger and green onions.'
    ]
  },
  {
    id: 'yakisoba', name: 'Yakisoba', origin: 'Japan', desc: 'Stir-fried noodles with pork, cabbage and tangy sauce',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [3, 'packs', 'pancit canton or fresh yakisoba noodles', 'k'], [200, 'g', 'pork belly, thinly sliced', 'm'], [0.25, 'head', 'cabbage, shredded', 'p'],
      [1, 'pc', 'carrot, cut into strips', 'p'], [1, 'pc', 'onion, sliced', 'p'], [3, 'tbsp', 'Worcestershire sauce', 'k'],
      [2, 'tbsp', 'ketchup', 'k'], [1, 'tbsp', 'oyster sauce', 'k'], [1, 'tsp', 'sugar', 'k'], [1, 'tbsp', 'cooking oil', 'k'],
      [null, '', 'Japanese mayonnaise and pickled ginger', 'k']
    ],
    steps: [
      'Mix the Worcestershire sauce, ketchup, oyster sauce and sugar in a small bowl.',
      'Soak or boil the noodles briefly until just loose and drain well. Skip any seasoning packets.',
      'Fry the pork in the oil over high heat until browned, then add the onion, carrot and cabbage and stir-fry for 2 minutes.',
      'Add the noodles and the sauce and toss for 2 to 3 minutes until everything is coated and hot.',
      'Serve with a squiggle of mayonnaise and some pickled ginger.'
    ]
  },
  {
    id: 'chicken-teriyaki', name: 'Chicken teriyaki', origin: 'Japan', desc: 'Pan-fried chicken thigh glazed in sweet soy sauce',
    meal: ['main'], tags: ['easy'], prep: 5, cook: 20, serves: 3,
    ingredients: [
      [500, 'g', 'boneless chicken thighs, skin on', 'm'], [3, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'mirin or 2 tsp sugar', 'k'],
      [1, 'tbsp', 'brown sugar', 'k'], [2, 'tbsp', 'water', 'o'], [1, 'tsp', 'cooking oil', 'k'], [null, '', 'toasted sesame seeds and green onions', 'p']
    ],
    steps: [
      'Pat the chicken dry. Mix the soy sauce, mirin, sugar and water in a bowl.',
      'Put the chicken skin side down in a lightly oiled cold pan, then turn the heat to medium.',
      'Cook for 8 to 10 minutes without moving until the skin is crisp, then flip and cook 5 minutes more.',
      'Wipe out most of the fat, pour in the sauce, and let it bubble, turning the chicken, until thick and glossy.',
      'Slice and serve over rice with sesame seeds and green onions.'
    ]
  },
  {
    id: 'kimchi-fried-rice', name: 'Kimchi fried rice', origin: 'South Korea', desc: 'Day-old rice fried with kimchi, topped with a fried egg',
    meal: ['main'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [3, 'cups', 'day-old cooked rice', 'k'], [1, 'cup', 'kimchi, chopped, plus 2 tbsp of its juice', 'k'], [100, 'g', 'Spam or pork belly, diced', 'm'],
      [1, 'tbsp', 'gochujang (optional)', 'k'], [1, 'tsp', 'sesame oil', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [2, 'pcs', 'eggs', 'd'],
      [null, '', 'green onions and toasted seaweed', 'p']
    ],
    steps: [
      'Fry the Spam in the oil over medium-high heat until browned at the edges.',
      'Add the kimchi and cook for 2 to 3 minutes until it smells toasty.',
      'Add the rice, kimchi juice and gochujang and stir-fry for 4 minutes, pressing out any clumps.',
      'Stir in the sesame oil. Fry the eggs sunny side up in a separate pan.',
      'Top each plate with an egg, green onions and crumbled seaweed.'
    ]
  },
  {
    id: 'jeyuk-bokkeum', name: 'Jeyuk bokkeum', origin: 'South Korea', desc: 'Spicy gochujang pork stir-fry with onions',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 10, serves: 3,
    ingredients: [
      [500, 'g', 'pork belly or kasim, thinly sliced', 'm'], [1, 'pc', 'onion, sliced', 'p'], [2, 'stalks', 'green onions, cut into lengths', 'p'],
      [2, 'tbsp', 'gochujang', 'k'], [1, 'tbsp', 'gochugaru or chili flakes', 'k'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'sugar', 'k'],
      [4, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, grated', 'p'], [1, 'tsp', 'sesame oil', 'k'], [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Mix the gochujang, chili flakes, soy sauce, sugar, garlic, ginger and sesame oil into a paste.',
      'Rub the paste into the pork and let it sit for 10 minutes while you slice the vegetables.',
      'Stir-fry the pork in the oil over high heat for 5 to 6 minutes until cooked and slightly charred.',
      'Add the onion and green onions and cook 2 minutes more. Serve with rice and lettuce leaves for wrapping.'
    ]
  },
  {
    id: 'tomato-egg-stir-fry', name: 'Tomato and egg stir-fry', origin: 'China', desc: 'Soft scrambled eggs in a sweet and tangy tomato sauce',
    meal: ['main'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 10, serves: 3,
    ingredients: [
      [4, 'pcs', 'eggs', 'd'], [4, 'pcs', 'ripe tomatoes, cut into wedges', 'p'], [1, 'tbsp', 'ketchup', 'k'], [1, 'tsp', 'sugar', 'k'],
      [2, 'cloves', 'garlic, minced', 'p'], [2, 'stalks', 'green onions, sliced', 'p'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Beat the eggs with a pinch of salt. Scramble them in half the oil over medium heat until barely set, then remove.',
      'Add the rest of the oil and fry the garlic for a few seconds, then add the tomatoes.',
      'Cook for 3 to 4 minutes, pressing the tomatoes, until they soften into a sauce. Stir in the ketchup, sugar and salt.',
      'Return the eggs, fold gently for 30 seconds, and finish with green onions. Serve over rice.'
    ]
  },
  {
    id: 'mapo-tofu', name: 'Mapo tofu', origin: 'China', desc: 'Soft tofu and ground pork in a spicy bean sauce',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [1, 'pack', 'soft tofu (about 400 g), cubed', 'p'], [150, 'g', 'ground pork', 'm'], [2, 'tbsp', 'chili bean paste (doubanjiang) or 1 tbsp tausi plus chili garlic sauce', 'k'],
      [3, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, minced', 'p'], [1, 'tbsp', 'soy sauce', 'k'], [1, 'cup', 'water', 'o'],
      [1, 'tbsp', 'cornstarch', 'k'], [0.5, 'tsp', 'ground Sichuan pepper (optional)', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [2, 'stalks', 'green onions, sliced', 'p']
    ],
    steps: [
      'Brown the ground pork in the oil over medium-high heat until crumbly.',
      'Add the chili bean paste, garlic and ginger and fry for 1 minute until the oil turns red.',
      'Pour in the water and soy sauce, bring to a simmer, and slide in the tofu. Simmer gently for 5 minutes without stirring hard.',
      'Thicken with the cornstarch mixed in a little water, nudging the pan rather than stirring so the tofu stays whole.',
      'Sprinkle with Sichuan pepper and green onions and serve with lots of rice.'
    ]
  },
  {
    id: 'egg-fried-rice', name: 'Egg fried rice', origin: 'China', desc: 'Simple fried rice with egg, peas and green onion',
    meal: ['main'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [3, 'cups', 'day-old cooked rice', 'k'], [3, 'pcs', 'eggs', 'd'], [0.5, 'cup', 'frozen peas and carrots', 'p'], [3, 'stalks', 'green onions, sliced', 'p'],
      [2, 'cloves', 'garlic, minced', 'p'], [1, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and white pepper', 'k']
    ],
    steps: [
      'Break up the cold rice with your hands so there are no clumps.',
      'Scramble the eggs in hot oil until just set, then push them to the side and fry the garlic for a few seconds.',
      'Add the rice and the peas and carrots and stir-fry over high heat for 4 to 5 minutes until the rice is hot and a little toasty.',
      'Season with soy sauce, salt and white pepper, then toss in the green onions.'
    ]
  },
  {
    id: 'scallion-oil-noodles', name: 'Scallion oil noodles', origin: 'China', desc: 'Noodles tossed in fragrant fried green onion oil and soy',
    meal: ['main'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [200, 'g', 'dried wheat noodles or miki', 'k'], [1, 'bunch', 'green onions, cut into 5 cm lengths', 'p'], [0.25, 'cup', 'cooking oil', 'k'],
      [3, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'dark soy sauce or oyster sauce', 'k'], [1, 'tbsp', 'sugar', 'k']
    ],
    steps: [
      'Fry the green onions in the oil over medium-low heat for 6 to 8 minutes, stirring now and then, until dark and crisp.',
      'Turn off the heat, stir in both soy sauces and the sugar, and let it sizzle.',
      'Meanwhile boil the noodles until tender and drain well.',
      'Toss the hot noodles with a few spoonfuls of the scallion oil and top with the crispy onions.'
    ]
  },
  {
    id: 'kung-pao-chicken', name: 'Kung pao chicken', origin: 'China', desc: 'Chicken, peanuts and dried chilies in a glossy sweet-sour sauce',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 10, serves: 3,
    ingredients: [
      [400, 'g', 'boneless chicken thigh, cubed', 'm'], [0.5, 'cup', 'roasted peanuts', 'k'], [8, 'pcs', 'dried chilies or 1 tsp chili flakes', 'k'],
      [4, 'cloves', 'garlic, sliced', 'p'], [1, 'thumb', 'ginger, sliced', 'p'], [3, 'stalks', 'green onions, cut into lengths', 'p'],
      [3, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'vinegar', 'k'], [1, 'tbsp', 'sugar', 'k'], [1, 'tbsp', 'cornstarch', 'k'],
      [3, 'tbsp', 'water', 'o'], [2, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Toss the chicken with 1 tbsp of the soy sauce and half the cornstarch.',
      'Mix the rest of the soy sauce, the vinegar, sugar, remaining cornstarch and water for the sauce.',
      'Stir-fry the chicken in hot oil for 4 to 5 minutes until browned and cooked. Push it aside.',
      'Fry the chilies, garlic and ginger for 30 seconds, then add the sauce and stir until thick.',
      'Toss in the peanuts and green onions and serve with rice.'
    ]
  },
  {
    id: 'pad-kra-pao', name: 'Pad kra pao', origin: 'Thailand', desc: 'Holy basil pork stir-fry over rice with a crispy fried egg',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 10, serves: 2,
    ingredients: [
      [300, 'g', 'ground pork', 'm'], [5, 'cloves', 'garlic', 'p'], [4, 'pcs', 'siling labuyo (bird chilies)', 'p'], [1, 'cup', 'holy basil or Thai basil leaves', 'p'],
      [1, 'tbsp', 'oyster sauce', 'k'], [1, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'fish sauce', 'k'], [1, 'tsp', 'sugar', 'k'],
      [2, 'tbsp', 'water', 'o'], [3, 'tbsp', 'cooking oil', 'k'], [2, 'pcs', 'eggs', 'd'], [2, 'cups', 'cooked rice', 'k']
    ],
    steps: [
      'Pound or finely chop the garlic and chilies together.',
      'Fry the eggs in 2 tbsp hot oil until the edges are brown and crisp. Set aside.',
      'In the remaining oil, fry the garlic and chilies for 30 seconds, then add the pork and cook over high heat until no longer pink.',
      'Add the oyster sauce, soy sauce, fish sauce, sugar and water and stir until the pork is glazed.',
      'Turn off the heat, stir in the basil until wilted, and serve over rice with the fried egg on top.'
    ]
  },
  {
    id: 'pad-see-ew', name: 'Pad see ew', origin: 'Thailand', desc: 'Wide rice noodles stir-fried with chicken, egg and greens',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 10, serves: 2,
    ingredients: [
      [200, 'g', 'dried wide rice noodles, soaked until soft', 'k'], [200, 'g', 'chicken breast, thinly sliced', 'm'], [2, 'pcs', 'eggs', 'd'],
      [1, 'bunch', 'Chinese broccoli (kailan) or pechay, cut into lengths', 'p'], [3, 'cloves', 'garlic, minced', 'p'],
      [1, 'tbsp', 'dark soy sauce', 'k'], [1, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'oyster sauce', 'k'], [1, 'tsp', 'sugar', 'k'],
      [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'white pepper and chili vinegar', 'k']
    ],
    steps: [
      'Mix the dark soy, soy sauce, oyster sauce and sugar in a small bowl.',
      'Stir-fry the garlic and chicken in hot oil over high heat for 3 minutes until cooked.',
      'Add the greens and cook 1 minute, then push everything aside and scramble the eggs in the space.',
      'Add the drained noodles and sauce and toss, letting the noodles sit for a few seconds between tosses so they char slightly.',
      'Season with white pepper and serve with chili vinegar on the side.'
    ]
  },
  {
    id: 'tom-yum-goong', name: 'Tom yum goong', origin: 'Thailand', desc: 'Hot and sour shrimp soup with lemongrass and lime',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [400, 'g', 'shrimp, peeled, heads kept', 's'], [5, 'cups', 'water', 'o'], [2, 'stalks', 'lemongrass, bruised and cut', 'p'],
      [1, 'thumb', 'galangal or ginger, sliced', 'p'], [4, 'pcs', 'kaffir lime leaves (optional)', 'p'], [2, 'tbsp', 'tom yum paste', 'k'],
      [200, 'g', 'oyster or straw mushrooms', 'p'], [2, 'pcs', 'tomatoes, wedged', 'p'], [3, 'tbsp', 'fish sauce', 'k'],
      [3, 'tbsp', 'lime or calamansi juice', 'p'], [3, 'pcs', 'siling labuyo, crushed', 'p'], [null, '', 'cilantro (wansoy)', 'p']
    ],
    steps: [
      'Simmer the shrimp heads in the water with the lemongrass, galangal and lime leaves for 8 minutes, then scoop out the heads.',
      'Stir in the tom yum paste, then add the mushrooms and tomatoes and simmer for 3 minutes.',
      'Add the shrimp and cook for 2 minutes, just until pink.',
      'Turn off the heat, then add the fish sauce, lime juice and chilies. Taste and adjust until it is sour, salty and spicy.',
      'Top with cilantro and serve with rice.'
    ]
  },
  {
    id: 'thai-green-curry', name: 'Thai green curry', origin: 'Thailand', desc: 'Chicken and vegetables in creamy green curry coconut milk',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'boneless chicken thigh, sliced', 'm'], [3, 'tbsp', 'green curry paste', 'k'], [2, 'cans', 'coconut milk', 'k'],
      [2, 'pcs', 'eggplants, cut into chunks', 'p'], [1, 'pc', 'red bell pepper, sliced', 'p'], [1, 'cup', 'Thai basil or regular basil', 'p'],
      [2, 'tbsp', 'fish sauce', 'k'], [1, 'tbsp', 'brown sugar', 'k'], [4, 'pcs', 'kaffir lime leaves (optional)', 'p'], [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Fry the curry paste in the oil with a few spoonfuls of the thick coconut cream for 2 minutes until fragrant.',
      'Add the chicken and stir to coat, cooking for 3 minutes.',
      'Pour in the rest of the coconut milk, add the eggplant and lime leaves, and simmer for 10 to 12 minutes.',
      'Add the bell pepper, fish sauce and sugar and cook 2 minutes more.',
      'Stir in the basil off the heat and serve with rice.'
    ]
  },
  {
    id: 'nasi-goreng', name: 'Nasi goreng', origin: 'Indonesia', desc: 'Sweet soy fried rice with chili and a fried egg on top',
    meal: ['main'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [3, 'cups', 'day-old cooked rice', 'k'], [3, 'pcs', 'shallots or 1 small onion, sliced', 'p'], [3, 'cloves', 'garlic, minced', 'p'],
      [2, 'pcs', 'siling labuyo, chopped', 'p'], [1, 'tsp', 'shrimp paste (bagoong alamang)', 's'], [2, 'tbsp', 'kecap manis or soy sauce with 1 tbsp brown sugar', 'k'],
      [2, 'tbsp', 'cooking oil', 'k'], [2, 'pcs', 'eggs', 'd'], [null, '', 'cucumber and tomato slices, fried shallots', 'p']
    ],
    steps: [
      'Fry the shallots, garlic, chilies and shrimp paste in the oil for 2 minutes until fragrant.',
      'Add the rice and stir-fry over high heat for 3 minutes, breaking up any lumps.',
      'Pour in the kecap manis and toss until every grain is evenly brown. Season with salt if needed.',
      'Fry the eggs separately and serve on top of the rice with cucumber, tomato and fried shallots.'
    ]
  },
  {
    id: 'mee-goreng', name: 'Mee goreng', origin: 'Malaysia', desc: 'Spicy fried yellow noodles with shrimp, tofu and egg',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [400, 'g', 'fresh yellow noodles (miki)', 'k'], [150, 'g', 'shrimp, peeled', 's'], [1, 'pc', 'tokwa (firm tofu), cubed', 'p'], [2, 'pcs', 'eggs', 'd'],
      [2, 'cups', 'pechay or cabbage, chopped', 'p'], [3, 'cloves', 'garlic, minced', 'p'], [2, 'tbsp', 'chili sauce or sambal', 'k'],
      [2, 'tbsp', 'ketchup', 'k'], [1, 'tbsp', 'kecap manis or soy sauce with 1 tsp sugar', 'k'], [1, 'tbsp', 'soy sauce', 'k'],
      [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'calamansi wedges', 'p']
    ],
    steps: [
      'Rinse the noodles under hot water to loosen them and drain.',
      'Fry the tofu in the oil until golden on the sides, then add the garlic and shrimp and cook for 2 minutes.',
      'Push everything aside, scramble the eggs, then add the greens and noodles.',
      'Add the chili sauce, ketchup, kecap manis and soy sauce and toss over high heat for 3 minutes.',
      'Serve with calamansi to squeeze over.'
    ]
  },
  {
    id: 'gado-gado', name: 'Gado-gado', origin: 'Indonesia', desc: 'Boiled vegetables, egg and tofu with peanut sauce',
    meal: ['main'], tags: ['easy', 'budget', 'veggie'], prep: 15, cook: 15, serves: 4,
    ingredients: [
      [3, 'pcs', 'potatoes, cubed', 'p'], [2, 'cups', 'sitaw (long beans), cut', 'p'], [2, 'cups', 'cabbage, shredded', 'p'],
      [2, 'cups', 'togue (mung bean sprouts)', 'p'], [1, 'pc', 'tokwa (firm tofu), fried and cubed', 'p'], [4, 'pcs', 'eggs, hard-boiled', 'd'],
      [1, 'pc', 'cucumber, sliced', 'p'], [0.5, 'cup', 'peanut butter', 'k'], [2, 'tbsp', 'kecap manis or soy sauce with 1 tbsp brown sugar', 'k'],
      [1, 'tbsp', 'chili garlic sauce', 'k'], [2, 'tbsp', 'calamansi juice', 'p'], [0.5, 'cup', 'hot water', 'o']
    ],
    steps: [
      'Boil the potatoes in salted water for 10 minutes until tender. Add the long beans for the last 3 minutes and the cabbage and sprouts for the last minute. Drain.',
      'Whisk the peanut butter, kecap manis, chili garlic sauce and calamansi with the hot water until smooth and pourable.',
      'Arrange the vegetables, tofu, halved eggs and cucumber on a platter.',
      'Pour the peanut sauce over just before eating. Add crackers on the side if you have them.'
    ]
  },
  {
    id: 'ga-xao-xa-ot', name: 'Ga xao xa ot', origin: 'Vietnam', desc: 'Lemongrass and chili chicken stir-fry',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 15, serves: 3,
    ingredients: [
      [500, 'g', 'boneless chicken thigh, bite-size pieces', 'm'], [3, 'stalks', 'lemongrass, finely minced', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [3, 'pcs', 'siling labuyo, chopped', 'p'], [1, 'pc', 'onion, sliced', 'p'], [2, 'tbsp', 'fish sauce', 'k'], [1, 'tbsp', 'sugar', 'k'],
      [0.5, 'tsp', 'ground turmeric (optional)', 'k'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'black pepper and cilantro', 'p']
    ],
    steps: [
      'Toss the chicken with the fish sauce, half the lemongrass, the turmeric and plenty of black pepper. Let it sit for 10 minutes.',
      'Fry the rest of the lemongrass, the garlic and chilies in the oil over medium heat for 2 minutes until golden and fragrant.',
      'Turn the heat up, add the chicken, and sear for 6 to 8 minutes until browned and cooked through.',
      'Add the onion and sugar and toss for 2 minutes until the chicken looks sticky. Top with cilantro and serve with rice.'
    ]
  },
  {
    id: 'onigiri', name: 'Tuna mayo onigiri', origin: 'Japan', desc: 'Rice balls filled with tuna mayo and wrapped in seaweed',
    meal: ['merienda'], tags: ['easy', 'lazy', 'budget'], prep: 15, cook: 0, serves: 3,
    ingredients: [
      [3, 'cups', 'warm cooked rice (Japanese or regular)', 'k'], [1, 'can', 'tuna flakes in oil, drained', 's'], [3, 'tbsp', 'mayonnaise', 'k'],
      [1, 'tsp', 'soy sauce', 'k'], [3, 'pcs', 'nori sheets, halved', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Mix the tuna with the mayonnaise and soy sauce.',
      'Wet your hands and rub a pinch of salt over your palms.',
      'Flatten a handful of rice in your palm, put a spoonful of tuna in the middle, and cover it with a little more rice.',
      'Press firmly into a triangle or ball, turning it a few times.',
      'Wrap a strip of nori around each one just before eating so it stays crisp.'
    ]
  },
  {
    id: 'tteokbokki', name: 'Tteokbokki', origin: 'South Korea', desc: 'Chewy rice cakes in sweet and spicy gochujang sauce',
    meal: ['merienda'], tags: ['easy', 'onepot'], prep: 5, cook: 15, serves: 3,
    ingredients: [
      [500, 'g', 'Korean rice cakes (tteok), soaked if hard', 'k'], [2, 'cups', 'water', 'o'], [3, 'tbsp', 'gochujang', 'k'],
      [1, 'tbsp', 'gochugaru or chili flakes', 'k'], [1, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'sugar', 'k'], [2, 'pcs', 'fish balls or fish cakes, sliced', 's'],
      [2, 'stalks', 'green onions, cut into lengths', 'p'], [2, 'pcs', 'eggs, hard-boiled (optional)', 'd']
    ],
    steps: [
      'Stir the gochujang, chili flakes, soy sauce and sugar into the water in a wide pan and bring to a boil.',
      'Add the rice cakes and fish cakes and simmer for 8 to 10 minutes, stirring often so nothing sticks.',
      'Cook until the sauce is thick and glossy and the rice cakes are soft and chewy.',
      'Add the green onions and boiled eggs, toss for a minute, and serve hot.'
    ]
  },
  {
    id: 'banh-mi-op-la', name: 'Banh mi op la', origin: 'Vietnam', desc: 'Fried eggs in a crusty roll with pickles, cucumber and chili',
    meal: ['merienda', 'breakfast'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 5, cook: 5, serves: 2,
    ingredients: [
      [2, 'pcs', 'baguette or pan de sal rolls', 'k'], [4, 'pcs', 'eggs', 'd'], [1, 'tbsp', 'butter or mayonnaise', 'd'],
      [0.5, 'pc', 'cucumber, cut into strips', 'p'], [0.5, 'cup', 'atchara or quick pickled carrot', 'p'], [null, '', 'cilantro, sliced chili and soy sauce', 'p'],
      [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Warm the rolls in a pan or toaster until the crust is crisp, then split them and spread with butter.',
      'Fry the eggs in the oil until the whites are set and lacy at the edges, keeping the yolks runny.',
      'Tuck two eggs into each roll and add a few drops of soy sauce.',
      'Stuff in the cucumber, pickles, cilantro and chili and eat while hot.'
    ]
  },
  {
    id: 'smashed-cucumber-salad', name: 'Smashed cucumber salad', origin: 'China', desc: 'Cold garlicky cucumber with vinegar, soy and chili oil',
    meal: ['merienda'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 10, cook: 0, serves: 3,
    ingredients: [
      [2, 'pcs', 'cucumbers', 'p'], [1, 'tsp', 'salt', 'k'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'tbsp', 'soy sauce', 'k'],
      [1, 'tbsp', 'vinegar', 'k'], [1, 'tsp', 'sugar', 'k'], [1, 'tsp', 'sesame oil', 'k'], [1, 'tbsp', 'chili oil or chili garlic sauce', 'k']
    ],
    steps: [
      'Lay each cucumber on the board and whack it with the flat of a knife until it cracks open. Cut into bite-size chunks.',
      'Toss with the salt and leave for 5 minutes, then pour off the water.',
      'Mix the garlic, soy sauce, vinegar, sugar, sesame oil and chili oil.',
      'Pour the dressing over the cucumber, toss, and serve cold.'
    ]
  },
  {
    id: 'kluay-buat-chi', name: 'Kluay buat chi', origin: 'Thailand', desc: 'Saba bananas simmered in salty-sweet coconut milk',
    meal: ['dessert'], tags: ['easy', 'budget', 'veggie', 'onepot'], prep: 5, cook: 15, serves: 4,
    ingredients: [
      [6, 'pcs', 'ripe saba bananas, cut into chunks', 'p'], [1, 'can', 'coconut milk', 'k'], [0.5, 'cup', 'water', 'o'],
      [0.25, 'cup', 'sugar', 'k'], [0.25, 'tsp', 'salt', 'k'], [2, 'pcs', 'pandan leaves, knotted (optional)', 'p']
    ],
    steps: [
      'Bring the coconut milk, water and pandan to a gentle simmer over medium-low heat.',
      'Stir in the sugar and salt until dissolved.',
      'Add the bananas and simmer for 10 minutes, without boiling hard, until soft and slightly translucent.',
      'Serve warm or chilled.'
    ]
  },
  {
    id: 'dorayaki', name: 'Dorayaki', origin: 'Japan', desc: 'Fluffy honey pancakes sandwiched with sweet red bean',
    meal: ['dessert'], tags: ['easy', 'budget', 'veggie'], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [2, 'pcs', 'eggs', 'd'], [0.33, 'cup', 'sugar', 'k'], [1, 'tbsp', 'honey', 'k'], [1, 'cup', 'all-purpose flour', 'k'],
      [1, 'tsp', 'baking powder', 'k'], [0.25, 'cup', 'water or milk', 'o'], [1, 'cup', 'sweet red bean paste (munggo or adzuki)', 'k'],
      [1, 'tsp', 'cooking oil', 'k']
    ],
    steps: [
      'Whisk the eggs, sugar and honey until pale and slightly thick, then stir in the water.',
      'Sift in the flour and baking powder and mix just until smooth. Rest the batter for 10 minutes.',
      'Wipe a nonstick pan with a little oil and heat over low to medium heat. Pour in about 3 tbsp batter per pancake.',
      'Cook until bubbles appear on top, about 2 minutes, then flip and cook 30 seconds more. Repeat with the rest.',
      'Spread red bean paste on one pancake and press a second one on top. Serve once cool enough to hold.'
    ]
  }
];
