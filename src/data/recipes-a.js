// Recipe dataset, part A. Ingredient lists are common knowledge; the method text
// is written for Hapag. Each recipe links to Panlasang Pinoy for the full original.
// Ingredient format: [quantity, unit, name, category]
// Categories: m meat, s seafood, p produce, d eggs and dairy, k pantry, o other
// Tags: easy, lazy, budget, onepot, veggie   Meals: breakfast, main, merienda, dessert

export const recipesA = [
  {
    id: 'tapsilog', name: 'Tapsilog', desc: 'Garlicky cured beef with fried rice and egg',
    meal: ['breakfast'], tags: ['easy'], prep: 15, cook: 15, serves: 3,
    ingredients: [
      [500, 'g', 'beef sirloin, thinly sliced', 'm'], [4, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'calamansi juice', 'p'],
      [1, 'tbsp', 'sugar', 'k'], [1, 'head', 'garlic, minced', 'p'], [3, 'cups', 'cooked rice, day-old', 'k'],
      [3, 'pcs', 'eggs', 'd'], [3, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Mix the soy sauce, calamansi juice, sugar, half the garlic and some pepper. Coat the beef and marinate at least 30 minutes, or overnight in the fridge.',
      'Fry the beef in a little oil over high heat until browned and slightly caramelized. Set aside.',
      'In the same pan, toast the remaining garlic until golden, then add the rice and a pinch of salt. Stir-fry until hot.',
      'Fry the eggs sunny side up and serve with the beef and garlic rice.'
    ]
  },
  {
    id: 'longsilog', name: 'Longsilog', desc: 'Sweet pork sausage with garlic rice and egg',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 20, serves: 3,
    ingredients: [
      [6, 'pcs', 'longganisa (sweet pork sausage)', 'm'], [3, 'cups', 'cooked rice, day-old', 'k'], [6, 'cloves', 'garlic, minced', 'p'],
      [3, 'pcs', 'eggs', 'd'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'vinegar with chili, for dipping', 'k']
    ],
    steps: [
      'Put the longganisa in a pan with about half a cup of water. Simmer until the water evaporates.',
      'Let the sausages fry in their own fat, turning, until browned and sticky. Set aside.',
      'Toast the garlic in oil, add the rice and salt, and stir-fry until hot.',
      'Fry the eggs and serve everything with spiced vinegar on the side.'
    ]
  },
  {
    id: 'tocilog', name: 'Tocilog', desc: 'Sweet cured pork, garlic rice and egg',
    meal: ['breakfast'], tags: ['easy'], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'pork shoulder, thinly sliced', 'm'], [0.5, 'cup', 'brown sugar', 'k'], [2, 'tbsp', 'soy sauce', 'k'],
      [2, 'tbsp', 'pineapple juice', 'k'], [1, 'tsp', 'salt', 'k'], [4, 'cloves', 'garlic, minced', 'p'],
      [3, 'cups', 'cooked rice, day-old', 'k'], [4, 'pcs', 'eggs', 'd']
    ],
    steps: [
      'Mix the sugar, soy sauce, pineapple juice, salt and half the garlic. Coat the pork and refrigerate overnight.',
      'Put the pork in a pan with a splash of water and simmer until the liquid is gone.',
      'Keep cooking over medium heat until the sugar caramelizes. Watch it closely; it burns fast.',
      'Make garlic rice with the remaining garlic, fry the eggs, and serve together.'
    ]
  },
  {
    id: 'sinangag', name: 'Sinangag', desc: 'Classic garlic fried rice',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget', 'onepot'], prep: 5, cook: 10, serves: 4,
    ingredients: [
      [4, 'cups', 'cooked rice, day-old', 'k'], [1, 'head', 'garlic, minced', 'p'], [3, 'tbsp', 'cooking oil', 'k'], [1, 'tsp', 'salt', 'k']
    ],
    steps: [
      'Break up any clumps in the cold rice with your hands.',
      'Heat the oil over medium-low and cook the garlic until golden. Scoop out half for topping.',
      'Add the rice and salt, raise the heat and stir-fry until every grain is hot and coated.',
      'Top with the reserved crispy garlic.'
    ]
  },
  {
    id: 'champorado', name: 'Champorado', desc: 'Chocolate rice porridge',
    meal: ['breakfast', 'merienda'], tags: ['easy', 'onepot', 'budget'], prep: 5, cook: 30, serves: 4,
    ingredients: [
      [1, 'cup', 'glutinous rice', 'k'], [5, 'cups', 'water', 'o'], [4, 'pcs', 'tablea (cacao tablets)', 'k'],
      [0.5, 'cup', 'sugar', 'k'], [null, '', 'evaporated milk, to serve', 'd']
    ],
    steps: [
      'Bring the water to a boil, add the rinsed glutinous rice and simmer, stirring often, for about 15 minutes.',
      'Add the tablea and stir until fully melted.',
      'Add the sugar and keep stirring until the rice is soft and the porridge is thick.',
      'Serve hot with a drizzle of evaporated milk. Fried dried fish (tuyo) on the side is traditional.'
    ]
  },
  {
    id: 'arroz-caldo', name: 'Arroz caldo', desc: 'Chicken and ginger rice porridge',
    meal: ['breakfast', 'merienda'], tags: ['onepot', 'budget', 'lazy'], prep: 10, cook: 45, serves: 5,
    ingredients: [
      [500, 'g', 'chicken, cut into pieces', 'm'], [1, 'cup', 'glutinous rice', 'k'], [8, 'cups', 'water', 'o'],
      [1, 'thumb', 'ginger, cut into strips', 'p'], [1, 'pc', 'onion, chopped', 'p'], [6, 'cloves', 'garlic, minced', 'p'],
      [3, 'tbsp', 'fish sauce', 'k'], [4, 'pcs', 'eggs, hard-boiled', 'd'], [2, 'stalks', 'green onion, chopped', 'p'],
      [null, '', 'calamansi, to serve', 'p']
    ],
    steps: [
      'Sauté the garlic, onion and ginger in a little oil until fragrant. Fry some extra garlic until crisp and set it aside for topping.',
      'Add the chicken and cook until lightly browned. Season with fish sauce.',
      'Add the rice and stir for a minute, then pour in the water and bring to a boil.',
      'Simmer, stirring now and then, for 30 to 40 minutes until the rice breaks down and thickens.',
      'Serve topped with boiled egg, green onion and crispy garlic, with calamansi on the side.'
    ]
  },
  {
    id: 'tortang-talong', name: 'Tortang talong', desc: 'Grilled eggplant omelette',
    meal: ['breakfast', 'main'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 20, serves: 3,
    ingredients: [
      [3, 'pcs', 'eggplant (long)', 'p'], [3, 'pcs', 'eggs', 'd'], [null, '', 'salt and pepper', 'k'],
      [4, 'tbsp', 'cooking oil', 'k'], [null, '', 'banana ketchup, to serve', 'k']
    ],
    steps: [
      'Grill or broil the eggplants, turning, until the skin is charred and the flesh is soft.',
      'Let them cool a bit, peel off the skin and leave the stem on. Flatten each one with a fork.',
      'Beat the eggs with salt and pepper. Dip each eggplant to coat it.',
      'Fry in hot oil, spooning extra egg on top, until golden on both sides. Serve with banana ketchup.'
    ]
  },
  {
    id: 'daing-na-bangus', name: 'Daing na bangus', desc: 'Vinegar-marinated fried milkfish',
    meal: ['breakfast', 'main'], tags: ['easy'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [1, 'pc', 'milkfish (bangus), butterflied and deboned', 's'], [0.5, 'cup', 'cane vinegar', 'k'], [1, 'head', 'garlic, crushed', 'p'],
      [1, 'tsp', 'black peppercorns, crushed', 'k'], [1, 'tsp', 'salt', 'k'], [0.5, 'cup', 'cooking oil', 'k']
    ],
    steps: [
      'Combine the vinegar, garlic, pepper and salt in a dish.',
      'Lay the fish in the marinade, flesh side down, and refrigerate for at least 3 hours or overnight.',
      'Pat the fish dry. Fry skin side down in hot oil until crisp, then flip and fry the flesh side.',
      'Serve with garlic rice, sliced tomatoes and spiced vinegar.'
    ]
  },
  {
    id: 'corned-beef-guisado', name: 'Ginisang corned beef', desc: 'Corned beef sautéed with potatoes',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget', 'onepot'], prep: 5, cook: 15, serves: 3,
    ingredients: [
      [1, 'can', 'corned beef (260 g)', 'k'], [1, 'pc', 'potato, diced small', 'p'], [1, 'pc', 'onion, chopped', 'p'],
      [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'tomato, diced', 'p'], [2, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Fry the diced potato in oil until golden and tender. Push it to one side.',
      'Sauté the garlic, onion and tomato until soft.',
      'Add the corned beef, break it up and cook for 3 to 5 minutes, stirring everything together.',
      'Season with pepper and serve with rice and eggs.'
    ]
  },
  {
    id: 'chicken-adobo', name: 'Chicken adobo', desc: 'Chicken braised in soy sauce and vinegar',
    meal: ['main'], tags: ['easy', 'lazy', 'onepot'], prep: 10, cook: 40, serves: 4,
    ingredients: [
      [1, 'kg', 'chicken, cut into pieces', 'm'], [0.5, 'cup', 'soy sauce', 'k'], [0.33, 'cup', 'cane vinegar', 'k'],
      [1, 'head', 'garlic, crushed', 'p'], [3, 'pcs', 'bay leaves', 'k'], [1, 'tsp', 'whole peppercorns', 'k'],
      [1, 'cup', 'water', 'o'], [1, 'tbsp', 'sugar (optional)', 'k']
    ],
    steps: [
      'Put the chicken, soy sauce, garlic, bay leaves and peppercorns in a pot. Marinate for 30 minutes if you have time.',
      'Add the water and bring to a boil, then simmer covered for 20 minutes.',
      'Pour in the vinegar and let it boil for a few minutes without stirring so the sharpness cooks off.',
      'Simmer uncovered until the chicken is tender and the sauce reduces. Add sugar if you like it sweeter.',
      'For extra flavor, fry the chicken pieces briefly and pour the sauce back over them.'
    ]
  },
  {
    id: 'pork-adobo', name: 'Pork adobo', desc: 'Pork belly braised in soy, vinegar and garlic',
    meal: ['main'], tags: ['easy', 'lazy', 'onepot'], prep: 10, cook: 60, serves: 4,
    ingredients: [
      [1, 'kg', 'pork belly, cubed', 'm'], [0.5, 'cup', 'soy sauce', 'k'], [0.5, 'cup', 'cane vinegar', 'k'],
      [1, 'head', 'garlic, crushed', 'p'], [3, 'pcs', 'bay leaves', 'k'], [1, 'tsp', 'whole peppercorns', 'k'], [1.5, 'cups', 'water', 'o']
    ],
    steps: [
      'Brown the pork in a dry pot over medium heat until some fat renders out. Add the garlic and cook until fragrant.',
      'Add the soy sauce, water, bay leaves and peppercorns. Bring to a boil.',
      'Add the vinegar and let it boil uncovered for 3 minutes before stirring.',
      'Cover and simmer for 45 minutes or until the pork is tender. Reduce the sauce to your liking.'
    ]
  },
  {
    id: 'adobong-kangkong', name: 'Adobong kangkong', desc: 'Water spinach in adobo sauce',
    meal: ['main'], tags: ['easy', 'budget', 'veggie', 'onepot'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [2, 'bunches', 'kangkong (water spinach)', 'p'], [6, 'cloves', 'garlic, minced', 'p'], [3, 'tbsp', 'soy sauce', 'k'],
      [2, 'tbsp', 'cane vinegar', 'k'], [1, 'tsp', 'sugar', 'k'], [2, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Separate the kangkong stems from the leaves and cut into short lengths.',
      'Fry the garlic in oil until golden. Add the stems and cook for 2 minutes.',
      'Add the soy sauce and vinegar and let it boil without stirring for a minute.',
      'Add the leaves and sugar and toss just until wilted.'
    ]
  },
  {
    id: 'sinigang-na-baboy', name: 'Sinigang na baboy', desc: 'Sour tamarind soup with pork',
    meal: ['main'], tags: ['onepot', 'lazy'], prep: 15, cook: 75, serves: 6,
    ingredients: [
      [1, 'kg', 'pork ribs or belly, cut up', 'm'], [1, 'pack', 'sinigang mix (or 250 g fresh tamarind)', 'k'], [8, 'cups', 'water', 'o'],
      [2, 'pcs', 'tomatoes, quartered', 'p'], [1, 'pc', 'onion, quartered', 'p'], [1, 'pc', 'radish (labanos), sliced', 'p'],
      [1, 'bunch', 'string beans (sitaw), cut', 'p'], [2, 'pcs', 'eggplant, sliced', 'p'], [1, 'bunch', 'kangkong', 'p'],
      [3, 'pcs', 'long green chili', 'p'], [2, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Boil the pork in the water, skimming off the scum. Add the onion and tomatoes.',
      'Simmer for about an hour until the pork is tender.',
      'Add the radish and cook for 5 minutes, then the string beans, eggplant and chili for another 5.',
      'Stir in the sinigang mix and season with fish sauce. Taste and adjust the sourness.',
      'Add the kangkong last and turn off the heat once it wilts.'
    ]
  },
  {
    id: 'sinigang-na-hipon', name: 'Sinigang na hipon', desc: 'Sour tamarind soup with shrimp',
    meal: ['main'], tags: ['easy', 'quick', 'onepot'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'shrimp, whole', 's'], [1, 'pack', 'sinigang mix', 'k'], [6, 'cups', 'water', 'o'], [2, 'pcs', 'tomatoes, quartered', 'p'],
      [1, 'pc', 'onion, quartered', 'p'], [1, 'pc', 'radish, sliced', 'p'], [1, 'bunch', 'string beans, cut', 'p'],
      [1, 'bunch', 'kangkong', 'p'], [2, 'pcs', 'long green chili', 'p'], [1, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Boil the water with the tomatoes and onion for 5 minutes.',
      'Add the radish, string beans and chili and cook for 5 minutes.',
      'Stir in the sinigang mix, then add the shrimp. Cook for only 2 to 3 minutes so they stay tender.',
      'Season with fish sauce, add the kangkong, and turn off the heat.'
    ]
  },
  {
    id: 'tinola', name: 'Tinolang manok', desc: 'Ginger chicken soup with green papaya',
    meal: ['main'], tags: ['easy', 'onepot', 'budget', 'lazy'], prep: 10, cook: 40, serves: 5,
    ingredients: [
      [1, 'kg', 'chicken, cut into pieces', 'm'], [1, 'thumb', 'ginger, sliced', 'p'], [1, 'pc', 'onion, sliced', 'p'],
      [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'green papaya (or sayote), cut into wedges', 'p'],
      [1, 'cup', 'chili leaves or malunggay', 'p'], [6, 'cups', 'water', 'o'], [2, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Sauté the garlic, onion and ginger in a little oil until fragrant.',
      'Add the chicken and fish sauce and cook until the chicken turns opaque.',
      'Pour in the water, bring to a boil and simmer for 25 minutes.',
      'Add the papaya and cook until just tender, about 8 minutes.',
      'Add the leaves, turn off the heat and season to taste.'
    ]
  },
  {
    id: 'nilagang-baka', name: 'Nilagang baka', desc: 'Clear boiled beef and vegetable soup',
    meal: ['main'], tags: ['onepot', 'lazy', 'easy'], prep: 15, cook: 120, serves: 6,
    ingredients: [
      [1, 'kg', 'beef shank or brisket', 'm'], [10, 'cups', 'water', 'o'], [1, 'pc', 'onion, quartered', 'p'],
      [1, 'tsp', 'whole peppercorns', 'k'], [3, 'pcs', 'potatoes, halved', 'p'], [1, 'pc', 'corn, cut into 3', 'p'],
      [0.5, 'head', 'cabbage, quartered', 'p'], [1, 'bunch', 'pechay (bok choy)', 'p'], [3, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Boil the beef in the water for 5 minutes, then skim off all the scum.',
      'Add the onion and peppercorns and simmer gently for 1.5 to 2 hours until tender.',
      'Add the corn and potatoes and cook for 15 minutes.',
      'Add the cabbage, then the pechay, and cook just until wilted. Season with fish sauce.'
    ]
  },
  {
    id: 'bulalo', name: 'Bulalo', desc: 'Beef shank and bone marrow soup',
    meal: ['main'], tags: ['onepot', 'lazy'], prep: 15, cook: 180, serves: 6,
    ingredients: [
      [1.5, 'kg', 'beef shank with marrow bone', 'm'], [12, 'cups', 'water', 'o'], [1, 'pc', 'onion, quartered', 'p'],
      [1, 'tsp', 'whole peppercorns', 'k'], [2, 'pcs', 'corn, cut up', 'p'], [0.5, 'head', 'cabbage', 'p'],
      [1, 'bunch', 'pechay', 'p'], [3, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Blanch the beef in boiling water for 5 minutes, drain and rinse to get a clear broth.',
      'Return to the pot with fresh water, onion and peppercorns. Simmer very gently for about 3 hours.',
      'Add the corn and cook for 10 minutes.',
      'Add the cabbage and pechay, season with fish sauce, and serve hot with fish sauce and calamansi.'
    ]
  },
  {
    id: 'kare-kare', name: 'Kare-kare', desc: 'Oxtail and vegetables in peanut sauce',
    meal: ['main'], tags: [], prep: 20, cook: 150, serves: 6,
    ingredients: [
      [1.5, 'kg', 'oxtail (or beef tripe), cut up', 'm'], [0.75, 'cup', 'peanut butter', 'k'], [0.25, 'cup', 'toasted rice flour', 'k'],
      [2, 'tbsp', 'annatto powder', 'k'], [1, 'pc', 'onion, chopped', 'p'], [6, 'cloves', 'garlic, minced', 'p'],
      [1, 'bunch', 'string beans, cut', 'p'], [2, 'pcs', 'eggplant, sliced', 'p'], [1, 'bunch', 'pechay', 'p'],
      [1, 'pc', 'banana heart (optional)', 'p'], [null, '', 'bagoong (shrimp paste), to serve', 'k']
    ],
    steps: [
      'Simmer the oxtail in water for 2 to 2.5 hours until very tender. Keep the broth.',
      'In another pot, sauté the garlic and onion. Add the meat and about 4 cups of broth.',
      'Stir in the peanut butter and annatto. Thicken with the toasted rice flour mixed in a little broth.',
      'Blanch the vegetables separately so they stay bright, then arrange them with the stew.',
      'Serve with bagoong on the side; the stew itself is mild on purpose.'
    ]
  },
  {
    id: 'menudo', name: 'Pork menudo', desc: 'Pork and liver stew in tomato sauce',
    meal: ['main'], tags: ['onepot'], prep: 20, cook: 50, serves: 6,
    ingredients: [
      [1, 'kg', 'pork shoulder, small cubes', 'm'], [200, 'g', 'pork liver, cubed', 'm'], [1, 'can', 'tomato sauce (225 g)', 'k'],
      [2, 'pcs', 'potatoes, diced', 'p'], [2, 'pcs', 'carrots, diced', 'p'], [1, 'pc', 'red bell pepper, diced', 'p'],
      [0.5, 'cup', 'raisins', 'k'], [1, 'pc', 'onion, chopped', 'p'], [5, 'cloves', 'garlic, minced', 'p'],
      [3, 'tbsp', 'soy sauce', 'k'], [1, 'cup', 'water', 'o']
    ],
    steps: [
      'Marinate the pork in soy sauce for 30 minutes.',
      'Sauté the garlic and onion, add the pork and cook until lightly browned.',
      'Add the tomato sauce and water and simmer for 30 minutes.',
      'Add the potatoes and carrots and cook until tender, then the liver, bell pepper and raisins for 5 more minutes.',
      'Season with salt, pepper and a pinch of sugar.'
    ]
  },
  {
    id: 'chicken-afritada', name: 'Chicken afritada', desc: 'Chicken stewed in tomato sauce with vegetables',
    meal: ['main'], tags: ['easy', 'onepot', 'lazy'], prep: 15, cook: 40, serves: 5,
    ingredients: [
      [1, 'kg', 'chicken, cut into pieces', 'm'], [1, 'can', 'tomato sauce (225 g)', 'k'], [2, 'pcs', 'potatoes, quartered', 'p'],
      [1, 'pc', 'carrot, chunked', 'p'], [1, 'pc', 'green bell pepper, sliced', 'p'], [1, 'pc', 'onion, chopped', 'p'],
      [5, 'cloves', 'garlic, minced', 'p'], [1, 'cup', 'water', 'o'], [2, 'tbsp', 'fish sauce', 'k'], [2, 'pcs', 'bay leaves', 'k']
    ],
    steps: [
      'Brown the chicken pieces lightly in oil. Set aside.',
      'Sauté the garlic and onion, return the chicken and add the fish sauce.',
      'Add the tomato sauce, water and bay leaves. Simmer covered for 20 minutes.',
      'Add the potatoes and carrot and cook until tender, then add the bell pepper for the last 3 minutes.'
    ]
  },
  {
    id: 'beef-caldereta', name: 'Beef caldereta', desc: 'Rich beef stew with liver spread and cheese',
    meal: ['main'], tags: ['onepot'], prep: 20, cook: 120, serves: 6,
    ingredients: [
      [1, 'kg', 'beef chuck, cubed', 'm'], [1, 'can', 'tomato sauce (225 g)', 'k'], [0.5, 'can', 'liver spread', 'k'],
      [2, 'pcs', 'potatoes, cubed', 'p'], [1, 'pc', 'carrot, cubed', 'p'], [1, 'pc', 'red bell pepper, sliced', 'p'],
      [0.5, 'cup', 'green olives', 'k'], [0.5, 'cup', 'grated cheese', 'd'], [1, 'pc', 'onion, chopped', 'p'],
      [5, 'cloves', 'garlic, minced', 'p'], [2, 'cups', 'beef broth or water', 'o'], [2, 'pcs', 'chili (optional)', 'p']
    ],
    steps: [
      'Brown the beef in batches. Set aside.',
      'Sauté the garlic and onion, return the beef, then add the tomato sauce and broth.',
      'Cover and simmer for about 1.5 hours until the beef is tender, adding water if needed.',
      'Add the potatoes and carrot and cook until soft.',
      'Stir in the liver spread, cheese, olives, bell pepper and chili. Simmer until the sauce is thick.'
    ]
  },
  {
    id: 'beef-mechado', name: 'Beef mechado', desc: 'Beef braised in soy, calamansi and tomato',
    meal: ['main'], tags: ['onepot', 'lazy'], prep: 15, cook: 120, serves: 6,
    ingredients: [
      [1, 'kg', 'beef chuck, cubed', 'm'], [0.25, 'cup', 'soy sauce', 'k'], [3, 'tbsp', 'calamansi juice', 'p'],
      [1, 'can', 'tomato sauce (225 g)', 'k'], [2, 'pcs', 'potatoes, cubed', 'p'], [1, 'pc', 'carrot, cubed', 'p'],
      [1, 'pc', 'onion, sliced', 'p'], [5, 'cloves', 'garlic, minced', 'p'], [2, 'pcs', 'bay leaves', 'k'], [2, 'cups', 'water', 'o']
    ],
    steps: [
      'Marinate the beef in soy sauce and calamansi for at least an hour.',
      'Drain (keep the marinade) and brown the beef. Sauté the garlic and onion with it.',
      'Add the marinade, tomato sauce, water and bay leaves. Simmer covered for 1.5 hours.',
      'Add the potatoes and carrot and cook until tender. Season to taste.'
    ]
  },
  {
    id: 'pochero', name: 'Pork pochero', desc: 'Pork, saba banana and vegetables in tomato broth',
    meal: ['main'], tags: ['onepot'], prep: 20, cook: 70, serves: 6,
    ingredients: [
      [1, 'kg', 'pork belly, cubed', 'm'], [3, 'pcs', 'saba bananas, sliced', 'p'], [1, 'can', 'chickpeas', 'k'],
      [1, 'can', 'tomato sauce (225 g)', 'k'], [2, 'pcs', 'potatoes, cubed', 'p'], [0.5, 'head', 'cabbage', 'p'],
      [1, 'bunch', 'pechay', 'p'], [1, 'pc', 'onion, chopped', 'p'], [5, 'cloves', 'garlic, minced', 'p'],
      [3, 'cups', 'water', 'o'], [2, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Fry the banana slices until golden. Set aside.',
      'Sauté the garlic and onion, add the pork and cook until browned.',
      'Add the tomato sauce, water and fish sauce. Simmer for 45 minutes.',
      'Add the potatoes and chickpeas and cook for 10 minutes.',
      'Add the fried bananas, cabbage and pechay and cook until the greens wilt.'
    ]
  },
  {
    id: 'bistek-tagalog', name: 'Bistek tagalog', desc: 'Beef steak in soy, calamansi and onion rings',
    meal: ['main'], tags: ['easy', 'quick'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'beef sirloin, thinly sliced', 'm'], [0.33, 'cup', 'soy sauce', 'k'], [0.25, 'cup', 'calamansi juice', 'p'],
      [2, 'pcs', 'onions, sliced into rings', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [0.5, 'cup', 'water', 'o'], [3, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Marinate the beef in soy sauce, calamansi, garlic and pepper for 30 minutes.',
      'Fry the onion rings briefly until just soft. Set aside.',
      'Sear the beef in the same pan over high heat. Do it in batches so it browns.',
      'Add the marinade and water and simmer until the beef is tender and the sauce reduces. Top with the onions.'
    ]
  },
  {
    id: 'lechon-kawali', name: 'Lechon kawali', desc: 'Crispy deep-fried pork belly',
    meal: ['main'], tags: [], prep: 10, cook: 75, serves: 5,
    ingredients: [
      [1, 'kg', 'pork belly slab', 'm'], [1, 'tbsp', 'salt', 'k'], [1, 'head', 'garlic, crushed', 'p'],
      [3, 'pcs', 'bay leaves', 'k'], [1, 'tsp', 'peppercorns', 'k'], [null, '', 'oil for deep frying', 'k'],
      [null, '', 'liver sauce or spiced vinegar, to serve', 'k']
    ],
    steps: [
      'Boil the pork with salt, garlic, bay leaves and peppercorns for 40 minutes until tender.',
      'Drain and pat completely dry. Leave it uncovered in the fridge for a few hours for the crispiest skin.',
      'Cut into large pieces and deep fry in hot oil until golden and blistered. Keep a lid nearby; it splatters.',
      'Chop into bite-size pieces and serve with liver sauce or spiced vinegar.'
    ]
  },
  {
    id: 'sisig', name: 'Pork sisig', desc: 'Sizzling chopped pork with onion and chili',
    meal: ['main'], tags: [], prep: 20, cook: 60, serves: 4,
    ingredients: [
      [500, 'g', 'pork belly or pork face', 'm'], [200, 'g', 'chicken liver', 'm'], [1, 'pc', 'red onion, finely chopped', 'p'],
      [3, 'pcs', 'chili (siling labuyo), chopped', 'p'], [3, 'tbsp', 'calamansi juice', 'p'], [2, 'tbsp', 'soy sauce', 'k'],
      [2, 'tbsp', 'mayonnaise', 'k'], [1, 'pc', 'egg', 'd'], [2, 'tbsp', 'butter', 'd']
    ],
    steps: [
      'Boil the pork for 40 minutes until tender. Drain, then grill or broil until the skin is charred and crisp.',
      'Grill or pan-fry the chicken liver until cooked.',
      'Chop the pork and liver very finely.',
      'Melt butter in a hot pan or sizzling plate. Add the onion, then the chopped meat, soy sauce, calamansi, chili and mayonnaise.',
      'Crack an egg on top and stir it in at the table.'
    ]
  },
  {
    id: 'pork-bbq', name: 'Pinoy pork barbecue', desc: 'Sweet grilled pork skewers',
    meal: ['main', 'merienda'], tags: [], prep: 30, cook: 20, serves: 5,
    ingredients: [
      [1, 'kg', 'pork shoulder, thin bite-size slices', 'm'], [0.5, 'cup', 'soy sauce', 'k'], [0.5, 'cup', 'banana ketchup', 'k'],
      [0.5, 'cup', 'lemon-lime soda', 'k'], [0.33, 'cup', 'brown sugar', 'k'], [1, 'head', 'garlic, minced', 'p'],
      [3, 'tbsp', 'calamansi juice', 'p'], [20, 'pcs', 'bamboo skewers, soaked', 'o']
    ],
    steps: [
      'Mix everything except the pork and skewers. Set aside half a cup for basting.',
      'Marinate the pork overnight in the fridge.',
      'Thread the pork onto the soaked skewers.',
      'Grill over medium coals, turning and basting often, until cooked and slightly charred.'
    ]
  },
  {
    id: 'inihaw-na-liempo', name: 'Inihaw na liempo', desc: 'Grilled marinated pork belly',
    meal: ['main'], tags: ['easy', 'lazy'], prep: 10, cook: 30, serves: 4,
    ingredients: [
      [1, 'kg', 'pork belly, sliced 1 cm thick', 'm'], [0.5, 'cup', 'soy sauce', 'k'], [0.25, 'cup', 'calamansi juice', 'p'],
      [0.25, 'cup', 'banana ketchup', 'k'], [2, 'tbsp', 'brown sugar', 'k'], [1, 'head', 'garlic, minced', 'p']
    ],
    steps: [
      'Combine the soy sauce, calamansi, ketchup, sugar, garlic and pepper.',
      'Marinate the pork for at least 2 hours.',
      'Grill over medium heat for about 15 minutes per side, basting with leftover marinade.',
      'Slice and serve with soy-vinegar dip with onion and chili.'
    ]
  },
  {
    id: 'bicol-express', name: 'Bicol express', desc: 'Spicy pork in coconut milk',
    meal: ['main'], tags: ['onepot'], prep: 15, cook: 45, serves: 5,
    ingredients: [
      [1, 'kg', 'pork belly, strips', 'm'], [2, 'cups', 'coconut milk', 'k'], [1, 'cup', 'coconut cream', 'k'],
      [3, 'tbsp', 'bagoong alamang (shrimp paste)', 'k'], [10, 'pcs', 'long green chili, sliced', 'p'], [5, 'pcs', 'siling labuyo (optional)', 'p'],
      [1, 'pc', 'onion, chopped', 'p'], [6, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, minced', 'p']
    ],
    steps: [
      'Sauté the garlic, onion and ginger in a little oil.',
      'Add the pork and cook until lightly browned and some fat renders.',
      'Stir in the shrimp paste, then the coconut milk. Simmer for 30 minutes until the pork is tender.',
      'Add the chilies and coconut cream and cook until the sauce is thick and oily.'
    ]
  }
];
