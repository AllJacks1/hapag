// Recipe dataset, part C. Same format and rules as parts A and B: ingredient lists are
// common knowledge, the method text is written for Hapag, and each recipe links to
// Panlasang Pinoy for the full original.
// Ingredient format: [quantity, unit, name, category]
// Categories: m meat, s seafood, p produce, d eggs and dairy, k pantry, o other
// Tags: easy, lazy, budget, onepot, veggie   Meals: breakfast, main, merienda, dessert

export const recipesC = [
  {
    id: 'hotsilog', name: 'Hotsilog', desc: 'Red hotdogs with garlic rice and egg',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 15, serves: 3,
    ingredients: [
      [6, 'pcs', 'red hotdogs', 'm'], [3, 'cups', 'cooked rice, day-old', 'k'], [6, 'cloves', 'garlic, minced', 'p'],
      [3, 'pcs', 'eggs', 'd'], [3, 'tbsp', 'cooking oil', 'k'], [null, '', 'banana ketchup, to serve', 'k']
    ],
    steps: [
      'Score the hotdogs with shallow diagonal cuts so they curl and crisp up.',
      'Fry them in a little oil over medium heat, rolling them around, until blistered. Set aside.',
      'Toast the garlic in the same pan, add the rice and a pinch of salt, and stir-fry until hot.',
      'Fry the eggs and serve with banana ketchup.'
    ]
  },
  {
    id: 'tuyo-kamatis', name: 'Tuyo with tomato salad', desc: 'Crispy dried herring with fresh tomatoes and onion',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [10, 'pcs', 'tuyo (dried herring)', 's'], [3, 'pcs', 'tomatoes, diced', 'p'], [1, 'pc', 'red onion, diced', 'p'],
      [2, 'tbsp', 'cane vinegar', 'k'], [0.5, 'cup', 'cooking oil', 'k'], [3, 'cups', 'cooked rice', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Open a window or turn on the hood; tuyo smells strong when frying.',
      'Fry the tuyo in hot oil for about a minute per side until crisp. Drain on paper towels.',
      'Toss the tomatoes and onion with a pinch of salt and a splash of vinegar.',
      'Serve the tuyo with rice and the tomato salad on the side.'
    ]
  },
  {
    id: 'tortang-giniling', name: 'Tortang giniling', desc: 'Ground pork omelette patties',
    meal: ['breakfast', 'main'], tags: ['easy', 'budget'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [250, 'g', 'ground pork', 'm'], [5, 'pcs', 'eggs', 'd'], [1, 'pc', 'onion, chopped', 'p'], [3, 'cloves', 'garlic, minced', 'p'],
      [1, 'pc', 'tomato, chopped', 'p'], [1, 'pc', 'potato, finely diced', 'p'], [4, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Saute the garlic, onion and tomato, then add the pork and potato. Cook until the pork is browned and the potato is tender. Season and let it cool a little.',
      'Beat the eggs with a pinch of salt and stir in the pork mixture.',
      'Heat a little oil in a small pan and ladle in about half a cup of the mixture. Fry until set, then flip and brown the other side.',
      'Repeat with the rest. Serve with rice and banana ketchup.'
    ]
  },
  {
    id: 'tortang-sardinas', name: 'Tortang sardinas', desc: 'Canned sardine omelette',
    meal: ['breakfast', 'main'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 10, serves: 3,
    ingredients: [
      [1, 'can', 'sardines in tomato sauce (155 g)', 's'], [4, 'pcs', 'eggs', 'd'], [1, 'pc', 'onion, chopped', 'p'],
      [1, 'pc', 'tomato, chopped', 'p'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Drain the sardines, keeping the sauce, and mash them roughly with a fork.',
      'Beat the eggs and mix in the sardines, onion, tomato, salt and pepper.',
      'Pour into a hot oiled pan and cook over medium-low heat until the bottom is set. Flip using a plate and cook the other side.',
      'Serve with rice and the reserved sauce, warmed, on the side.'
    ]
  },
  {
    id: 'itlog-kamatis', name: 'Scrambled eggs with tomato', desc: 'Soft eggs sauteed with tomato and onion',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget', 'onepot'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [4, 'pcs', 'eggs', 'd'], [2, 'pcs', 'tomatoes, chopped', 'p'], [1, 'pc', 'onion, chopped', 'p'], [2, 'cloves', 'garlic, minced', 'p'],
      [1, 'tbsp', 'cooking oil', 'k'], [1, 'tsp', 'fish sauce', 'k'], [null, '', 'pepper', 'k']
    ],
    steps: [
      'Saute the garlic and onion in oil until soft.',
      'Add the tomatoes and cook until they break down and get saucy.',
      'Pour in the beaten eggs with the fish sauce. Let them set a few seconds, then fold gently until just cooked.',
      'Season with pepper and serve with rice or pandesal.'
    ]
  },
  {
    id: 'goto', name: 'Goto', desc: 'Rice porridge with beef tripe and ginger',
    meal: ['breakfast', 'merienda'], tags: ['onepot', 'budget'], prep: 15, cook: 90, serves: 6,
    ingredients: [
      [500, 'g', 'beef tripe, cleaned', 'm'], [1, 'cup', 'uncooked rice', 'k'], [0.5, 'cup', 'glutinous rice', 'k'],
      [1, 'thumb', 'ginger, cut into strips', 'p'], [1, 'pc', 'onion, chopped', 'p'], [1, 'head', 'garlic, minced', 'p'],
      [8, 'cups', 'water', 'o'], [3, 'tbsp', 'fish sauce', 'k'], [3, 'pcs', 'hard-boiled eggs', 'd'],
      [null, '', 'green onions, crispy garlic and calamansi, to serve', 'p']
    ],
    steps: [
      'Boil the tripe in water for about an hour until tender. Drain, cool, and cut into small pieces.',
      'In a large pot, saute half the garlic, the onion and the ginger. Add the tripe and fish sauce and cook for a minute.',
      'Add both kinds of rice and the water. Simmer, stirring often so it does not stick, for 25 to 30 minutes until thick.',
      'Fry the remaining garlic in oil until golden for topping.',
      'Serve with halved eggs, green onions, crispy garlic and calamansi.'
    ]
  },
  {
    id: 'lugaw', name: 'Lugaw', desc: 'Plain ginger rice porridge with egg',
    meal: ['breakfast', 'merienda'], tags: ['easy', 'lazy', 'budget', 'onepot'], prep: 5, cook: 35, serves: 4,
    ingredients: [
      [1, 'cup', 'uncooked rice', 'k'], [7, 'cups', 'water', 'o'], [1, 'thumb', 'ginger, sliced', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'pc', 'onion, chopped', 'p'], [2, 'tbsp', 'fish sauce', 'k'], [4, 'pcs', 'hard-boiled eggs', 'd'], [null, '', 'green onions and calamansi', 'p']
    ],
    steps: [
      'Saute the garlic, onion and ginger in a little oil until fragrant.',
      'Add the rinsed rice and stir for a minute, then pour in the water and fish sauce.',
      'Simmer, stirring every few minutes, until the rice breaks down into a thick porridge, about 30 minutes. Add water if it gets too thick.',
      'Serve with a boiled egg, green onions and calamansi.'
    ]
  },
  {
    id: 'chicken-tocino', name: 'Chicken tocino', desc: 'Sweet cured chicken thighs',
    meal: ['breakfast'], tags: ['easy'], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [600, 'g', 'boneless chicken thighs, sliced', 'm'], [0.5, 'cup', 'brown sugar', 'k'], [3, 'tbsp', 'pineapple juice', 'k'],
      [2, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'salt', 'k'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Mix the sugar, pineapple juice, soy sauce, salt and garlic. Coat the chicken and marinate overnight in the fridge.',
      'Put the chicken and its marinade in a pan with a quarter cup of water. Simmer until the liquid is almost gone.',
      'Add the oil and fry, turning, until caramelized at the edges. Keep the heat moderate so the sugar does not burn.',
      'Serve with garlic rice and a fried egg.'
    ]
  },
  {
    id: 'adobong-sitaw', name: 'Adobong sitaw', desc: 'Long beans braised adobo style with a little pork',
    meal: ['main'], tags: ['easy', 'budget', 'veggie', 'onepot'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [2, 'bundles', 'sitaw (long beans), cut 2 inches', 'p'], [150, 'g', 'pork belly, diced', 'm'], [1, 'head', 'garlic, crushed', 'p'],
      [3, 'tbsp', 'soy sauce', 'k'], [3, 'tbsp', 'cane vinegar', 'k'], [0.5, 'cup', 'water', 'o'], [1, 'tsp', 'peppercorns', 'k'], [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Fry the pork in the oil until it renders its fat and browns.',
      'Add the garlic and cook until fragrant.',
      'Add the soy sauce, water and peppercorns, then the vinegar. Let it boil for a minute without stirring.',
      'Add the sitaw and simmer for 6 to 8 minutes, until tender but still green.'
    ]
  },
  {
    id: 'adobo-sa-gata', name: 'Adobo sa gata', desc: 'Pork adobo finished in coconut milk',
    meal: ['main'], tags: ['onepot'], prep: 10, cook: 50, serves: 5,
    ingredients: [
      [1, 'kg', 'pork belly, cubed', 'm'], [1, 'head', 'garlic, crushed', 'p'], [0.33, 'cup', 'soy sauce', 'k'], [0.33, 'cup', 'cane vinegar', 'k'],
      [1, 'can', 'coconut milk (400 ml)', 'k'], [1, 'cup', 'water', 'o'], [3, 'pcs', 'bay leaves', 'k'], [1, 'tsp', 'peppercorns', 'k'],
      [3, 'pcs', 'siling haba (finger chilies)', 'p']
    ],
    steps: [
      'Brown the pork in a pot over medium-high heat until some fat renders out. Add the garlic and cook until fragrant.',
      'Add the soy sauce, water, bay leaves and peppercorns. Pour in the vinegar and let it boil uncovered for a minute.',
      'Cover and simmer for about 35 minutes until the pork is tender.',
      'Stir in the coconut milk and chilies. Simmer uncovered until the sauce thickens and turns oily.'
    ]
  },
  {
    id: 'binagoongang-baboy', name: 'Binagoongang baboy', desc: 'Pork stewed in shrimp paste',
    meal: ['main'], tags: ['onepot'], prep: 10, cook: 45, serves: 5,
    ingredients: [
      [1, 'kg', 'pork belly, cubed', 'm'], [4, 'tbsp', 'sauteed shrimp paste (bagoong alamang)', 's'], [1, 'head', 'garlic, minced', 'p'],
      [1, 'pc', 'onion, chopped', 'p'], [2, 'pcs', 'tomatoes, chopped', 'p'], [2, 'tbsp', 'cane vinegar', 'k'], [1, 'tbsp', 'sugar', 'k'],
      [1, 'cup', 'water', 'o'], [2, 'pcs', 'eggplants, sliced (optional)', 'p'], [3, 'pcs', 'siling haba (finger chilies)', 'p']
    ],
    steps: [
      'Simmer the pork in the water until it is almost dry and the fat starts to render. Let it brown in its own fat.',
      'Push the pork aside and saute the garlic, onion and tomatoes until soft.',
      'Stir in the bagoong, vinegar and sugar. Let it bubble for a few minutes.',
      'Add the eggplants and chilies and cook until the eggplant is soft. Add a splash of water if it gets too dry.'
    ]
  },
  {
    id: 'paksiw-na-pata', name: 'Paksiw na pata', desc: 'Pork hock braised sweet and sour with banana blossoms',
    meal: ['main'], tags: ['onepot', 'lazy'], prep: 10, cook: 120, serves: 6,
    ingredients: [
      [1.5, 'kg', 'pork hock (pata), cut into pieces', 'm'], [0.5, 'cup', 'cane vinegar', 'k'], [0.5, 'cup', 'soy sauce', 'k'],
      [0.5, 'cup', 'brown sugar', 'k'], [1, 'head', 'garlic, crushed', 'p'], [3, 'pcs', 'bay leaves', 'k'], [1, 'tsp', 'peppercorns', 'k'],
      [3, 'cups', 'water', 'o'], [1, 'cup', 'dried banana blossoms, soaked', 'k']
    ],
    steps: [
      'Put everything except the sugar and banana blossoms in a heavy pot. Bring to a boil without stirring.',
      'Cover and simmer over low heat for about 90 minutes, until the skin is very soft. Add water if needed.',
      'Stir in the sugar and banana blossoms and simmer for another 15 to 20 minutes.',
      'The sauce should be glossy and slightly thick. Serve with lots of rice.'
    ]
  },
  {
    id: 'lechon-paksiw', name: 'Lechon paksiw', desc: 'Leftover roast pork simmered in liver sauce and vinegar',
    meal: ['main'], tags: ['easy', 'lazy', 'onepot'], prep: 5, cook: 30, serves: 4,
    ingredients: [
      [700, 'g', 'leftover lechon or lechon kawali, chopped', 'm'], [1, 'cup', 'lechon sauce (liver sauce)', 'k'], [0.5, 'cup', 'cane vinegar', 'k'],
      [0.25, 'cup', 'brown sugar', 'k'], [1, 'head', 'garlic, crushed', 'p'], [1, 'pc', 'onion, sliced', 'p'], [2, 'pcs', 'bay leaves', 'k'],
      [1, 'cup', 'water', 'o'], [null, '', 'pepper', 'k']
    ],
    steps: [
      'Saute the garlic and onion in a little oil, then add the pork.',
      'Pour in the water, vinegar and bay leaves. Bring to a boil and let it bubble for a minute without stirring.',
      'Add the lechon sauce and sugar. Simmer for 20 minutes, stirring now and then, until the sauce is thick.',
      'Season with pepper. It tastes even better the next day.'
    ]
  },
  {
    id: 'sinigang-na-bangus', name: 'Sinigang na bangus', desc: 'Milkfish in sour tamarind broth',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 25, serves: 4,
    ingredients: [
      [1, 'pc', 'bangus (milkfish), cut into steaks', 's'], [1, 'pack', 'sinigang mix (40 g) or fresh tamarind', 'k'], [2, 'pcs', 'tomatoes, quartered', 'p'],
      [1, 'pc', 'onion, quartered', 'p'], [1, 'pc', 'radish, sliced', 'p'], [1, 'bundle', 'kangkong', 'p'], [4, 'pcs', 'okra', 'p'],
      [2, 'pcs', 'siling haba (finger chilies)', 'p'], [6, 'cups', 'water', 'o'], [2, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Boil the water with the tomatoes and onion for 5 minutes.',
      'Add the radish and cook for 5 minutes, then stir in the sinigang mix.',
      'Gently add the fish and okra. Simmer for 6 to 8 minutes without stirring too much so the fish stays whole.',
      'Season with fish sauce, add the chilies and kangkong, and turn off the heat after a minute.'
    ]
  },
  {
    id: 'sinigang-sa-miso', name: 'Sinigang sa miso', desc: 'Fish head or salmon in sour miso broth',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 25, serves: 4,
    ingredients: [
      [600, 'g', 'salmon head or fish belly, cut up', 's'], [3, 'tbsp', 'miso paste', 'k'], [1, 'pack', 'sinigang mix (40 g)', 'k'],
      [2, 'pcs', 'tomatoes, quartered', 'p'], [1, 'pc', 'onion, sliced', 'p'], [1, 'thumb', 'ginger, sliced', 'p'], [1, 'bunch', 'mustard greens (mustasa)', 'p'],
      [2, 'pcs', 'siling haba (finger chilies)', 'p'], [6, 'cups', 'water', 'o'], [1, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Saute the ginger, onion and tomatoes in a little oil until soft. Stir in the miso and cook for a minute.',
      'Pour in the water and bring to a boil. Add the sinigang mix.',
      'Add the fish and simmer gently for 8 to 10 minutes.',
      'Season with fish sauce, then add the chilies and mustard greens. Cook for one more minute.'
    ]
  },
  {
    id: 'sinabawang-tahong', name: 'Sinabawang tahong', desc: 'Mussels in ginger broth',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 15, cook: 15, serves: 4,
    ingredients: [
      [1, 'kg', 'tahong (mussels), cleaned', 's'], [1, 'thumb', 'ginger, cut into strips', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'pc', 'onion, sliced', 'p'], [1, 'bunch', 'chili leaves or malunggay', 'p'], [5, 'cups', 'water', 'o'], [2, 'tbsp', 'fish sauce', 'k'], [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Scrub the mussels and pull off the beards. Throw away any that are open and do not close when tapped.',
      'Saute the garlic, onion and ginger in oil until fragrant.',
      'Add the water and bring to a boil, then add the mussels. Cover and cook for 5 to 6 minutes until they open.',
      'Season with fish sauce, add the leaves and turn off the heat. Discard any mussels that stayed shut.'
    ]
  },
  {
    id: 'ginataang-hipon-kalabasa', name: 'Ginataang hipon at kalabasa', desc: 'Shrimp and squash in coconut milk',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'shrimp, trimmed', 's'], [400, 'g', 'kalabasa (squash), cubed', 'p'], [1, 'bundle', 'sitaw (long beans), cut', 'p'],
      [1, 'can', 'coconut milk (400 ml)', 'k'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, chopped', 'p'], [1, 'thumb', 'ginger, sliced', 'p'],
      [1, 'tbsp', 'shrimp paste (bagoong)', 's'], [null, '', 'fish sauce, to taste', 'k']
    ],
    steps: [
      'Saute the garlic, onion and ginger. Stir in the shrimp paste.',
      'Pour in the coconut milk and bring to a gentle simmer. Add the squash and cook for 8 to 10 minutes until almost tender.',
      'Add the sitaw and cook for 3 minutes.',
      'Add the shrimp and cook just until pink, 2 to 3 minutes. Season with fish sauce.'
    ]
  },
  {
    id: 'kinilaw-na-isda', name: 'Kinilaw na isda', desc: 'Fresh fish cured in vinegar with ginger and chili',
    meal: ['main'], tags: ['easy'], prep: 30, cook: 0, serves: 4,
    ingredients: [
      [500, 'g', 'very fresh tuna or tanigue, cubed', 's'], [1, 'cup', 'coconut vinegar', 'k'], [1, 'pc', 'red onion, sliced', 'p'],
      [1, 'thumb', 'ginger, minced', 'p'], [1, 'pc', 'cucumber, diced', 'p'], [3, 'pcs', 'siling labuyo (bird chilies), chopped', 'p'],
      [4, 'pcs', 'calamansi', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Use only fish sold as sashimi-grade or caught that day, and keep it cold.',
      'Wash the cubes in half the vinegar, then drain and discard that vinegar.',
      'Toss the fish with the remaining vinegar, the calamansi juice, onion, ginger, chilies, salt and pepper.',
      'Chill for 15 to 20 minutes until the outside of the fish turns opaque. Fold in the cucumber and serve cold.'
    ]
  },
  {
    id: 'ginisang-togue', name: 'Ginisang togue', desc: 'Stir-fried mung bean sprouts with tofu',
    meal: ['main'], tags: ['easy', 'budget', 'veggie', 'onepot'], prep: 10, cook: 10, serves: 4,
    ingredients: [
      [500, 'g', 'togue (mung bean sprouts)', 'p'], [1, 'block', 'firm tofu, cubed and fried', 'p'], [100, 'g', 'shrimp, chopped (optional)', 's'],
      [1, 'pc', 'carrot, cut into strips', 'p'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, sliced', 'p'], [1, 'tbsp', 'oyster sauce', 'k'],
      [1, 'tbsp', 'fish sauce', 'k'], [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Saute the garlic and onion, then add the shrimp and cook until pink.',
      'Add the carrot and stir-fry for 2 minutes.',
      'Add the sprouts, oyster sauce and fish sauce. Toss over high heat for 2 to 3 minutes; they should stay crunchy.',
      'Fold in the fried tofu and serve.'
    ]
  },
  {
    id: 'ginisang-repolyo', name: 'Ginisang repolyo', desc: 'Sauteed cabbage with ground pork',
    meal: ['main'], tags: ['easy', 'lazy', 'budget', 'onepot', 'veggie'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [0.5, 'head', 'cabbage, sliced', 'p'], [150, 'g', 'ground pork', 'm'], [1, 'pc', 'carrot, cut into strips', 'p'],
      [3, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, sliced', 'p'], [1, 'tbsp', 'fish sauce', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'pepper', 'k']
    ],
    steps: [
      'Saute the garlic and onion in oil, then add the pork and cook until browned.',
      'Add the carrot and a quarter cup of water. Cook for 3 minutes.',
      'Add the cabbage and toss until just wilted, about 3 minutes.',
      'Season with fish sauce and pepper.'
    ]
  },
  {
    id: 'ginisang-upo', name: 'Ginisang upo', desc: 'Bottle gourd sauteed with pork and tomato',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [1, 'pc', 'upo (bottle gourd), peeled and sliced', 'p'], [150, 'g', 'ground pork or shrimp', 'm'], [2, 'pcs', 'tomatoes, chopped', 'p'],
      [3, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, chopped', 'p'], [1, 'cup', 'water', 'o'], [1, 'tbsp', 'fish sauce', 'k'], [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Saute the garlic, onion and tomatoes until soft.',
      'Add the pork and cook until browned. Season with fish sauce.',
      'Add the upo and water. Cover and simmer for 6 to 8 minutes until the gourd is translucent and tender.',
      'Taste and adjust the seasoning. Optionally add a handful of misua noodles at the end.'
    ]
  },
  {
    id: 'utan-bisaya', name: 'Utan bisaya', desc: 'Visayan clear vegetable soup',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [300, 'g', 'kalabasa (squash), cubed', 'p'], [1, 'bundle', 'sitaw (long beans), cut', 'p'], [1, 'pc', 'eggplant, sliced', 'p'],
      [5, 'pcs', 'okra', 'p'], [1, 'bunch', 'malunggay leaves', 'p'], [1, 'pc', 'onion, sliced', 'p'], [1, 'stalk', 'lemongrass, bruised', 'p'],
      [5, 'cups', 'water', 'o'], [2, 'pcs', 'dried fish (tuyo), broken up, or fish sauce', 's'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Bring the water to a boil with the onion, lemongrass and dried fish.',
      'Add the squash and cook for 7 minutes.',
      'Add the sitaw, eggplant and okra and cook for 5 more minutes.',
      'Season with salt, add the malunggay, and turn off the heat.'
    ]
  },
  {
    id: 'dinengdeng', name: 'Dinengdeng', desc: 'Ilocano vegetables in bagoong broth with grilled fish',
    meal: ['main'], tags: ['budget', 'onepot', 'veggie'], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [1, 'pc', 'grilled or fried fish (galunggong or tilapia)', 's'], [3, 'tbsp', 'bagoong isda (fermented fish sauce)', 's'],
      [1, 'pc', 'ampalaya, sliced', 'p'], [1, 'pc', 'eggplant, sliced', 'p'], [1, 'bundle', 'sitaw, cut', 'p'], [200, 'g', 'kalabasa, cubed', 'p'],
      [1, 'bunch', 'saluyot or malunggay leaves', 'p'], [1, 'pc', 'tomato, quartered', 'p'], [5, 'cups', 'water', 'o']
    ],
    steps: [
      'Bring the water to a boil with the tomato. Stir in the bagoong isda and strain out any bones if needed.',
      'Add the squash and cook for 6 minutes.',
      'Add the sitaw, eggplant and ampalaya and simmer for 5 minutes.',
      'Add the fish and the leaves. Simmer for 2 more minutes and serve.'
    ]
  },
  {
    id: 'batchoy', name: 'La Paz batchoy', desc: 'Iloilo noodle soup with pork, liver and crushed chicharon',
    meal: ['main', 'merienda'], tags: [], prep: 20, cook: 60, serves: 4,
    ingredients: [
      [300, 'g', 'pork shoulder', 'm'], [150, 'g', 'pork liver, thinly sliced', 'm'], [500, 'g', 'fresh miki (egg noodles)', 'k'],
      [1, 'kg', 'pork bones', 'm'], [1, 'head', 'garlic, minced', 'p'], [1, 'pc', 'onion, chopped', 'p'], [1, 'tbsp', 'shrimp paste (bagoong)', 's'],
      [2, 'tbsp', 'fish sauce', 'k'], [1, 'cup', 'chicharon, crushed', 'k'], [4, 'pcs', 'eggs (optional)', 'd'], [null, '', 'green onions', 'p']
    ],
    steps: [
      'Simmer the bones and pork shoulder in 10 cups of water for about 45 minutes. Remove the meat, slice it thin, and keep the broth.',
      'Fry half the garlic in oil until golden and set aside for topping.',
      'Saute the remaining garlic and onion with the shrimp paste. Add the liver and cook briefly, then pour in the broth and fish sauce.',
      'Blanch the noodles and divide them into bowls. Top with sliced pork and liver, then ladle the hot broth over. Crack in a raw egg if you like.',
      'Finish with crushed chicharon, fried garlic and green onions.'
    ]
  },
  {
    id: 'chicken-mami', name: 'Chicken mami', desc: 'Egg noodle soup with shredded chicken',
    meal: ['main', 'merienda'], tags: ['easy', 'onepot'], prep: 10, cook: 40, serves: 4,
    ingredients: [
      [500, 'g', 'chicken breast or thighs, bone-in', 'm'], [400, 'g', 'fresh miki or egg noodles', 'k'], [1, 'pc', 'onion, quartered', 'p'],
      [4, 'cloves', 'garlic, minced', 'p'], [1, 'head', 'pechay or bok choy', 'p'], [2, 'tbsp', 'fish sauce', 'k'], [8, 'cups', 'water', 'o'],
      [4, 'pcs', 'hard-boiled eggs', 'd'], [null, '', 'green onions and fried garlic', 'p']
    ],
    steps: [
      'Simmer the chicken with the onion in the water for 25 to 30 minutes. Lift out the chicken, shred the meat and return the bones to the pot for 10 more minutes.',
      'Strain the broth and season with fish sauce.',
      'Cook the noodles in the broth for 2 to 3 minutes, adding the pechay in the last minute.',
      'Divide into bowls and top with chicken, halved eggs, green onions and fried garlic.'
    ]
  },
  {
    id: 'pancit-palabok', name: 'Pancit palabok', desc: 'Rice noodles with orange shrimp sauce and toppings',
    meal: ['main', 'merienda'], tags: [], prep: 30, cook: 30, serves: 6,
    ingredients: [
      [500, 'g', 'thick rice noodles (bihon for palabok)', 'k'], [300, 'g', 'shrimp, shells kept', 's'], [200, 'g', 'ground pork', 'm'],
      [3, 'tbsp', 'annatto (atsuete) powder or oil', 'k'], [0.33, 'cup', 'flour or cornstarch', 'k'], [3, 'tbsp', 'fish sauce', 'k'],
      [1, 'head', 'garlic, minced', 'p'], [3, 'pcs', 'hard-boiled eggs, sliced', 'd'], [1, 'cup', 'chicharon, crushed', 'k'],
      [null, '', 'green onions, calamansi and fried garlic', 'p'], [4, 'cups', 'water', 'o']
    ],
    steps: [
      'Peel the shrimp. Boil the heads and shells in the water for 10 minutes, mash them, and strain to get a shrimp stock. Cook the shrimp briefly in it and set them aside.',
      'Saute half the garlic, add the pork and cook until browned. Add the annatto and stock and bring to a simmer.',
      'Whisk the flour with a little cold water and stir it in. Cook, stirring, until the sauce is thick. Season with fish sauce.',
      'Soak the noodles in hot water until soft, then drain.',
      'Plate the noodles, pour the sauce over, and top with shrimp, eggs, chicharon, fried garlic and green onions. Squeeze calamansi on top.'
    ]
  },
  {
    id: 'sotanghon-guisado', name: 'Sotanghon guisado', desc: 'Stir-fried glass noodles with chicken and vegetables',
    meal: ['main', 'merienda'], tags: ['easy', 'onepot'], prep: 15, cook: 20, serves: 5,
    ingredients: [
      [250, 'g', 'sotanghon (glass noodles)', 'k'], [300, 'g', 'chicken breast, sliced thin', 'm'], [1, 'pc', 'carrot, cut into strips', 'p'],
      [0.25, 'head', 'cabbage, sliced', 'p'], [1, 'handful', 'snow peas', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, sliced', 'p'],
      [3, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'annatto powder (optional)', 'k'], [2, 'cups', 'chicken broth', 'k'], [null, '', 'calamansi', 'p']
    ],
    steps: [
      'Soak the sotanghon in water for 10 minutes, drain, and cut into shorter lengths with scissors.',
      'Saute the garlic and onion, add the chicken and cook through.',
      'Add the carrot, snow peas and cabbage and stir-fry for 2 minutes. Scoop out half the vegetables to keep them crisp.',
      'Pour in the broth, soy sauce and annatto. When it boils, add the noodles and toss until the liquid is absorbed.',
      'Return the vegetables, toss, and serve with calamansi.'
    ]
  },
  {
    id: 'picadillo', name: 'Picadillo', desc: 'Ground beef and potato soup',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 10, cook: 25, serves: 4,
    ingredients: [
      [300, 'g', 'ground beef', 'm'], [2, 'pcs', 'potatoes, diced', 'p'], [1, 'pc', 'carrot, diced', 'p'], [2, 'pcs', 'tomatoes, chopped', 'p'],
      [3, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, chopped', 'p'], [4, 'cups', 'water', 'o'], [2, 'tbsp', 'fish sauce', 'k'], [null, '', 'pepper', 'k']
    ],
    steps: [
      'Saute the garlic, onion and tomatoes until soft.',
      'Add the beef and cook until browned, breaking it up as it cooks.',
      'Add the water, potatoes and carrot. Simmer for 15 minutes until the potatoes are tender.',
      'Season with fish sauce and pepper. Serve hot over rice.'
    ]
  },
  {
    id: 'almondigas', name: 'Almondigas', desc: 'Pork meatball soup with misua',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [300, 'g', 'ground pork', 'm'], [1, 'pc', 'egg', 'd'], [1, 'pc', 'onion, minced', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'pc', 'patola (sponge gourd), sliced', 'p'], [50, 'g', 'misua (thin wheat noodles)', 'k'], [5, 'cups', 'water', 'o'],
      [2, 'tbsp', 'fish sauce', 'k'], [null, '', 'salt, pepper and green onions', 'k']
    ],
    steps: [
      'Mix the pork with the egg, half the onion, salt and pepper. Roll into small balls.',
      'Saute the garlic and remaining onion in a pot, then add the water and bring to a boil.',
      'Drop in the meatballs and simmer for 8 minutes until cooked through. Season with fish sauce.',
      'Add the patola and cook for 2 minutes, then the misua for 1 minute. Top with green onions.'
    ]
  },
  {
    id: 'pininyahang-manok', name: 'Pininyahang manok', desc: 'Chicken in pineapple and milk sauce',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 35, serves: 4,
    ingredients: [
      [1, 'kg', 'chicken, cut up', 'm'], [1, 'can', 'pineapple chunks (565 g), juice kept', 'k'], [0.5, 'cup', 'evaporated milk', 'd'],
      [1, 'pc', 'carrot, cubed', 'p'], [1, 'pc', 'potato, cubed', 'p'], [1, 'pc', 'red bell pepper, sliced', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'pc', 'onion, chopped', 'p'], [2, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Saute the garlic and onion, then add the chicken and brown it lightly. Season with fish sauce.',
      'Pour in the pineapple juice and simmer, covered, for 15 minutes.',
      'Add the potato and carrot and cook for 10 minutes until tender.',
      'Add the pineapple chunks, bell pepper and milk. Simmer gently for 3 to 5 minutes without boiling hard.'
    ]
  },
  {
    id: 'chicken-pastel', name: 'Chicken pastel', desc: 'Creamy chicken stew with sausage and vegetables',
    meal: ['main'], tags: ['onepot'], prep: 15, cook: 40, serves: 5,
    ingredients: [
      [1, 'kg', 'chicken, cut up', 'm'], [3, 'pcs', 'Vienna sausages or hotdogs, sliced', 'm'], [1, 'pc', 'carrot, cubed', 'p'], [1, 'pc', 'potato, cubed', 'p'],
      [1, 'cup', 'button mushrooms, sliced', 'p'], [0.5, 'cup', 'green peas', 'p'], [0.5, 'cup', 'evaporated milk or cream', 'd'], [2, 'tbsp', 'butter', 'd'],
      [3, 'tbsp', 'soy sauce', 'k'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, chopped', 'p'], [1, 'cup', 'chicken broth', 'k']
    ],
    steps: [
      'Marinate the chicken in the soy sauce for 15 minutes.',
      'Melt the butter, saute the garlic and onion, then add the chicken and brown it.',
      'Add the broth and simmer, covered, for 20 minutes.',
      'Add the potato, carrot and sausage and cook until the vegetables are tender. Stir in the mushrooms and peas.',
      'Pour in the milk and simmer for 3 minutes until the sauce is creamy. Traditionally it is also baked under a pie crust.'
    ]
  },
  {
    id: 'sinampalukang-manok', name: 'Sinampalukang manok', desc: 'Chicken in sour tamarind broth with ginger',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 35, serves: 4,
    ingredients: [
      [1, 'kg', 'chicken, cut up', 'm'], [1, 'pack', 'sinigang mix (40 g) or fresh tamarind', 'k'], [1, 'thumb', 'ginger, sliced', 'p'],
      [1, 'pc', 'onion, sliced', 'p'], [2, 'pcs', 'tomatoes, quartered', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'bunch', 'young tamarind or kangkong leaves', 'p'],
      [2, 'pcs', 'siling haba (finger chilies)', 'p'], [6, 'cups', 'water', 'o'], [2, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Saute the garlic, onion, ginger and tomatoes until soft.',
      'Add the chicken and fish sauce and cook for 5 minutes until the chicken firms up.',
      'Pour in the water and simmer for 25 minutes. Stir in the sinigang mix.',
      'Add the chilies and leaves, cook for one more minute, and serve.'
    ]
  }
];
