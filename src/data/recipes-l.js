// Recipe dataset, part L: more Southeast and South Asia. Same format as parts E to H.
// Ingredient format: [quantity, unit, name, category]
// Categories: m meat, s seafood, p produce, d eggs and dairy, k pantry, o other
// Tags: easy, lazy, budget, onepot, veggie   Meals: breakfast, main, merienda, dessert

export const recipesL = [
  {
    id: 'egg-bhurji', name: 'Egg bhurji', origin: 'India', desc: 'Spiced soft scrambled eggs with onion and tomato',
    meal: ['breakfast'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 8, serves: 2,
    ingredients: [
      [4, 'pcs', 'eggs', 'd'], [1, 'pc', 'onion, finely chopped', 'p'], [1, 'pc', 'tomato, chopped', 'p'],
      [1, 'pc', 'green chili (siling haba), sliced', 'p'], [0.25, 'tsp', 'ground turmeric (luyang dilaw)', 'k'],
      [0.5, 'tsp', 'chili powder', 'k'], [1, 'tbsp', 'butter or cooking oil', 'd'], [null, '', 'salt', 'k'],
      [null, '', 'cilantro (wansoy), chopped', 'p'], [4, 'pcs', 'pandesal or toasted bread', 'k']
    ],
    steps: [
      'Melt the butter in a pan over medium heat and fry the onion and green chili for 2 minutes until soft.',
      'Add the tomato, turmeric, chili powder and a pinch of salt, and cook for 2 minutes until the tomato breaks down.',
      'Beat the eggs, pour them in, and stir slowly over low heat until just set but still moist.',
      'Scatter cilantro on top and serve with pandesal or toast.'
    ]
  },
  {
    id: 'pol-roti', name: 'Pol roti', origin: 'Sri Lanka', desc: 'Pan-cooked coconut flatbread with onion and chili',
    meal: ['breakfast'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [2, 'cups', 'all-purpose flour', 'k'], [1, 'cup', 'grated fresh or desiccated coconut', 'k'], [1, 'pc', 'small onion, finely chopped', 'p'],
      [1, 'pc', 'green chili (siling haba), finely chopped', 'p'], [0.5, 'tsp', 'salt', 'k'], [0.75, 'cup', 'water, more as needed', 'o'],
      [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Mix the flour, coconut, onion, chili and salt in a bowl.',
      'Add the water little by little and knead into a soft dough that does not stick to your hands.',
      'Divide into 6 balls, then pat each one into a round about as thick as your finger on an oiled plate.',
      'Cook in a dry or lightly oiled pan over medium-low heat for 3 to 4 minutes per side until speckled brown.',
      'Serve warm with pol sambol, curry, or simply butter and coffee.'
    ]
  },
  {
    id: 'roti-telur', name: 'Roti telur', origin: 'Malaysia', desc: 'Flaky paratha folded around egg and onion',
    meal: ['breakfast', 'merienda'], tags: ['easy', 'lazy', 'veggie'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [2, 'pcs', 'frozen paratha (roti canai)', 'k'], [2, 'pcs', 'eggs', 'd'], [0.5, 'pc', 'onion, thinly sliced', 'p'],
      [null, '', 'salt and pepper', 'k'], [1, 'tsp', 'cooking oil', 'k'], [null, '', 'curry sauce or ketchup for dipping', 'k']
    ],
    steps: [
      'Beat each egg in a small bowl with a little onion, salt and pepper.',
      'Heat a lightly oiled pan over medium heat and cook one frozen paratha for 1 minute per side until it softens and starts to puff.',
      'Pour one egg into the middle of the paratha and quickly fold the four sides over it like an envelope.',
      'Cook 2 minutes, flip, and cook 2 minutes more until the egg is set and the roti is crisp. Repeat with the second one.',
      'Cut into squares and dip in curry sauce or ketchup.'
    ]
  },
  {
    id: 'quick-mohinga', name: 'Quick mohinga', origin: 'Myanmar', desc: 'Fish and lemongrass noodle soup, a Burmese breakfast',
    meal: ['breakfast', 'main'], tags: ['budget', 'onepot'], prep: 10, cook: 25, serves: 4,
    ingredients: [
      [2, 'cans', 'sardines or mackerel in water or oil (155 g each)', 's'], [2, 'stalks', 'lemongrass (tanglad), bruised', 'p'],
      [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, grated', 'p'],
      [0.5, 'tsp', 'ground turmeric (luyang dilaw)', 'k'], [3, 'tbsp', 'rice flour or toasted chickpea flour', 'k'],
      [2, 'tbsp', 'fish sauce (patis)', 'k'], [6, 'cups', 'water', 'o'], [250, 'g', 'thin rice noodles (bihon)', 'k'],
      [2, 'pcs', 'hard-boiled eggs, halved', 'd'], [null, '', 'calamansi, cilantro (wansoy) and chili flakes', 'p'], [2, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Heat the oil in a pot and fry the onion, garlic, ginger and turmeric for 3 minutes until fragrant.',
      'Add the water, lemongrass and the fish with its liquid. Break the fish into flakes and simmer for 10 minutes.',
      'Whisk the rice flour with a little cold water, stir it into the pot, and simmer 5 minutes until slightly thick. Season with fish sauce.',
      'Soak or boil the noodles according to the pack, drain, and divide into bowls.',
      'Ladle the soup over the noodles and top with egg halves, cilantro, chili flakes and a squeeze of calamansi.'
    ]
  },
  {
    id: 'burmese-chicken-curry', name: 'Burmese chicken curry', origin: 'Myanmar', desc: 'Mild oily-rich curry of onion, garlic and ginger',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [600, 'g', 'boneless chicken thighs, cut into chunks', 'm'], [2, 'pcs', 'onions, finely chopped', 'p'], [6, 'cloves', 'garlic, minced', 'p'],
      [1, 'thumb', 'ginger, grated', 'p'], [1, 'tsp', 'ground turmeric (luyang dilaw)', 'k'], [1, 'tsp', 'paprika', 'k'],
      [0.5, 'tsp', 'chili powder', 'k'], [1, 'tbsp', 'fish sauce (patis)', 'k'], [1, 'pc', 'tomato, chopped', 'p'],
      [0.5, 'cup', 'water', 'o'], [3, 'tbsp', 'cooking oil', 'k'], [null, '', 'cooked rice', 'k']
    ],
    steps: [
      'Rub the chicken with the turmeric and fish sauce.',
      'Heat the oil in a pot and cook the onion, garlic and ginger over medium heat for 5 minutes until soft and golden.',
      'Stir in the paprika, chili powder and tomato and cook 2 minutes into a thick paste.',
      'Add the chicken and fry for 3 minutes, then pour in the water, cover, and simmer 12 minutes until cooked and the oil rises to the top.',
      'Serve with plenty of rice.'
    ]
  },
  {
    id: 'lok-lak', name: 'Lok lak', origin: 'Cambodia', desc: 'Peppery stir-fried beef with lime pepper dip',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [400, 'g', 'beef sirloin, cut into cubes', 'm'], [2, 'tbsp', 'oyster sauce', 'k'], [1, 'tbsp', 'soy sauce', 'k'],
      [1, 'tbsp', 'ketchup', 'k'], [1, 'tsp', 'sugar', 'k'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, cut into wedges', 'p'],
      [1, 'tsp', 'coarse black pepper, plus more for the dip', 'k'], [2, 'pcs', 'lime or 4 calamansi, juiced', 'p'],
      [null, '', 'lettuce, tomato and cucumber slices', 'p'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Mix the beef with the oyster sauce, soy sauce, ketchup, sugar and half the garlic. Leave for 5 minutes.',
      'For the dip, stir the lime juice with 1 tsp black pepper and a good pinch of salt.',
      'Heat the oil in a wok over high heat, fry the remaining garlic for a few seconds, then add the beef in one layer and sear 2 minutes.',
      'Add the onion and pepper and toss 2 minutes more until the beef is browned outside but still juicy.',
      'Serve on lettuce with tomato, cucumber, rice and the pepper dip.'
    ]
  },
  {
    id: 'fish-amok', name: 'Fish amok', origin: 'Cambodia', desc: 'Fish steamed in a soft coconut curry custard',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 20, serves: 3,
    ingredients: [
      [400, 'g', 'white fish fillet (cream dory or tilapia), in chunks', 's'], [1, 'cup', 'coconut milk (gata)', 'k'], [1, 'pc', 'egg', 'd'],
      [2, 'tbsp', 'Thai red curry paste', 'k'], [1, 'stalk', 'lemongrass (tanglad), finely chopped', 'p'], [1, 'tbsp', 'fish sauce (patis)', 'k'],
      [1, 'tsp', 'sugar', 'k'], [1, 'cup', 'malunggay or spinach leaves', 'p'], [null, '', 'red chili slices to garnish', 'p']
    ],
    steps: [
      'Whisk the coconut milk, egg, curry paste, lemongrass, fish sauce and sugar until smooth. Keep 2 tbsp of coconut milk aside.',
      'Stir the fish into the mixture.',
      'Line 3 small heatproof bowls or one wide dish with the leaves and spoon the fish mixture on top.',
      'Steam over simmering water for 15 to 20 minutes until the custard is set and the fish is opaque.',
      'Drizzle with the reserved coconut milk, top with chili, and serve with rice.'
    ]
  },
  {
    id: 'lao-larb', name: 'Lao larb', origin: 'Laos', desc: 'Warm minced pork salad with lime, mint and toasted rice',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [400, 'g', 'ground pork or chicken', 'm'], [2, 'tbsp', 'uncooked rice (malagkit or regular)', 'k'], [3, 'tbsp', 'fish sauce (patis)', 'k'],
      [3, 'tbsp', 'lime or calamansi juice', 'p'], [1, 'tsp', 'chili flakes', 'k'], [1, 'pc', 'red onion or 3 shallots, thinly sliced', 'p'],
      [3, 'stalks', 'green onions, sliced', 'p'], [0.5, 'cup', 'mint or cilantro (wansoy) leaves', 'p'], [3, 'tbsp', 'water', 'o'],
      [null, '', 'cabbage leaves and sticky rice', 'p']
    ],
    steps: [
      'Toast the raw rice in a dry pan over medium heat for 5 minutes until deep golden, then pound or blend into a coarse powder.',
      'Cook the pork with the water in the same pan over medium heat, breaking it up, for 5 minutes until no longer pink. Take it off the heat.',
      'Stir in the fish sauce, lime juice and chili flakes, then toss in the red onion, green onions, herbs and 1 tbsp of the rice powder.',
      'Taste and adjust so it is sour, salty and spicy, and serve with cabbage leaves and sticky rice.'
    ]
  },
  {
    id: 'khao-piak-sen', name: 'Khao piak sen', origin: 'Laos', desc: 'Thick chewy noodles in a garlicky chicken broth',
    meal: ['main'], tags: ['budget', 'onepot'], prep: 10, cook: 30, serves: 4,
    ingredients: [
      [500, 'g', 'chicken thighs or legs, bone-in', 'm'], [1, 'stalk', 'lemongrass (tanglad), bruised', 'p'], [1, 'thumb', 'ginger, sliced', 'p'],
      [8, 'cups', 'water', 'o'], [400, 'g', 'fresh thick round noodles (fresh miki or udon)', 'k'], [3, 'tbsp', 'fish sauce (patis)', 'k'],
      [8, 'cloves', 'garlic, minced', 'p'], [3, 'tbsp', 'cooking oil', 'k'], [3, 'stalks', 'green onions, sliced', 'p'],
      [null, '', 'cilantro (wansoy), calamansi and chili', 'p']
    ],
    steps: [
      'Put the chicken, lemongrass, ginger and water in a pot, bring to a boil, then simmer for 25 minutes.',
      'While it simmers, fry the garlic in the oil over low heat until golden. Set the garlic oil aside.',
      'Lift out the chicken, shred the meat, and return it to the pot. Season with fish sauce.',
      'Add the noodles and simmer 3 to 5 minutes until tender. The starch will thicken the broth a little.',
      'Serve topped with garlic oil, green onions, cilantro, calamansi and chili.'
    ]
  },
  {
    id: 'sri-lankan-dhal-curry', name: 'Sri Lankan dhal curry', origin: 'Sri Lanka', desc: 'Red lentils simmered in turmeric coconut milk',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 25, serves: 4,
    ingredients: [
      [1, 'cup', 'red lentils, rinsed', 'k'], [2, 'cups', 'water', 'o'], [1, 'cup', 'coconut milk (gata)', 'k'],
      [0.5, 'tsp', 'ground turmeric (luyang dilaw)', 'k'], [1, 'pc', 'onion, sliced', 'p'], [3, 'cloves', 'garlic, sliced', 'p'],
      [1, 'pc', 'green chili (siling haba), slit', 'p'], [1, 'tsp', 'mustard seeds or cumin seeds', 'k'], [6, 'pcs', 'curry leaves (optional)', 'p'],
      [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Simmer the lentils in the water with the turmeric, half the onion and the green chili for 15 minutes until soft.',
      'Stir in the coconut milk and a teaspoon of salt and simmer 5 minutes more until creamy.',
      'In a small pan, heat the oil and fry the mustard seeds until they pop, then add the rest of the onion, the garlic and curry leaves and fry until golden.',
      'Pour the hot oil mixture over the dhal, stir, and serve with rice or roti.'
    ]
  },
  {
    id: 'kottu-roti', name: 'Kottu roti', origin: 'Sri Lanka', desc: 'Chopped flatbread stir-fried with egg, cabbage and curry',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 15, serves: 2,
    ingredients: [
      [3, 'pcs', 'frozen paratha, cooked and cut into strips', 'k'], [2, 'pcs', 'eggs', 'd'], [150, 'g', 'leftover chicken, shredded', 'm'],
      [2, 'cups', 'cabbage, thinly sliced', 'p'], [1, 'pc', 'carrot, cut into thin strips', 'p'], [1, 'pc', 'onion, sliced', 'p'],
      [3, 'cloves', 'garlic, minced', 'p'], [1, 'tsp', 'curry powder', 'k'], [0.5, 'cup', 'chicken curry sauce or broth', 'k'],
      [1, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Heat the oil in a wok and fry the onion and garlic for 2 minutes. Add the carrot and cabbage and stir-fry 3 minutes.',
      'Push the vegetables aside, crack in the eggs and scramble them.',
      'Add the chicken, curry powder and roti strips and toss well.',
      'Pour in the curry sauce and soy sauce, then keep chopping and tossing with the edge of your spatula for 3 minutes so everything mixes and softens.',
      'Season with salt and pepper and serve hot with extra curry sauce.'
    ]
  },
  {
    id: 'aloo-tama', name: 'Aloo tama', origin: 'Nepal', desc: 'Tangy potato, bamboo shoot and bean curry',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [2, 'pcs', 'potatoes, cubed', 'p'], [1, 'cup', 'canned bamboo shoots (labong), sliced and rinsed', 'k'], [1, 'can', 'white beans or black-eyed peas, drained', 'k'],
      [1, 'pc', 'onion, chopped', 'p'], [2, 'pcs', 'tomatoes, chopped', 'p'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, grated', 'p'],
      [0.5, 'tsp', 'ground turmeric (luyang dilaw)', 'k'], [1, 'tsp', 'ground cumin', 'k'], [0.5, 'tsp', 'chili powder', 'k'],
      [2, 'cups', 'water', 'o'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Heat the oil in a pot and fry the onion, garlic and ginger for 3 minutes.',
      'Add the turmeric, cumin, chili powder and tomatoes and cook 3 minutes until saucy.',
      'Stir in the potatoes, bamboo shoots, beans and water with a teaspoon of salt.',
      'Cover and simmer for 15 minutes until the potatoes are tender and the broth has thickened a little. Serve with rice.'
    ]
  },
  {
    id: 'dim-bhuna', name: 'Dim bhuna', origin: 'Bangladesh', desc: 'Boiled eggs fried in a thick spiced onion masala',
    meal: ['main'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 20, serves: 3,
    ingredients: [
      [6, 'pcs', 'eggs, hard-boiled and peeled', 'd'], [2, 'pcs', 'onions, thinly sliced', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'thumb', 'ginger, grated', 'p'], [1, 'pc', 'tomato, chopped', 'p'], [0.5, 'tsp', 'ground turmeric (luyang dilaw)', 'k'],
      [1, 'tsp', 'chili powder', 'k'], [1, 'tsp', 'ground cumin', 'k'], [0.5, 'tsp', 'garam masala or curry powder', 'k'],
      [0.5, 'cup', 'water', 'o'], [3, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Score the eggs lightly, rub with a pinch of turmeric and salt, and fry in the oil for 2 minutes until blistered. Lift them out.',
      'In the same oil, fry the onions over medium heat for 8 minutes until deep golden.',
      'Add the garlic, ginger, tomato and all the spices with a splash of water and stir for 3 to 4 minutes until the oil separates.',
      'Return the eggs, add the rest of the water, and simmer 3 minutes until the masala clings to the eggs. Serve with rice or roti.'
    ]
  },
  {
    id: 'shortcut-hainanese-chicken-rice', name: 'Shortcut Hainanese chicken rice', origin: 'Singapore', desc: 'Poached chicken with ginger rice and chili sauce',
    meal: ['main'], tags: ['budget'], prep: 10, cook: 40, serves: 4,
    ingredients: [
      [4, 'pcs', 'chicken legs or thighs, bone-in', 'm'], [2, 'thumbs', 'ginger, half sliced and half grated', 'p'], [8, 'cloves', 'garlic, 4 smashed and 4 minced', 'p'],
      [6, 'cups', 'water', 'o'], [2, 'cups', 'uncooked rice, rinsed', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [1, 'tsp', 'sesame oil', 'k'],
      [3, 'tbsp', 'soy sauce', 'k'], [3, 'tbsp', 'sweet chili sauce', 'k'], [2, 'tbsp', 'calamansi juice', 'p'],
      [1, 'pc', 'cucumber, sliced', 'p'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Bring the water to a boil with the sliced ginger, smashed garlic and 1 tsp salt. Add the chicken, simmer 5 minutes, then cover, turn off the heat and leave 25 minutes.',
      'Meanwhile fry the minced garlic in the cooking oil until golden, add the rice and stir 2 minutes until coated.',
      'Move the rice to a rice cooker, add the usual amount of the hot chicken broth instead of water, and cook.',
      'For the sauce, mix the grated ginger, sweet chili sauce and calamansi juice. Brush the chicken with sesame oil and a little soy sauce.',
      'Slice the chicken and serve with the rice, cucumber, chili sauce, soy sauce and a bowl of the leftover broth.'
    ]
  },
  {
    id: 'chili-crab-style-shrimp', name: 'Chili crab-style shrimp', origin: 'Singapore', desc: 'Shrimp in sweet-spicy tomato sauce with egg ribbons',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 12, serves: 3,
    ingredients: [
      [500, 'g', 'shrimp, trimmed or peeled', 's'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, minced', 'p'],
      [2, 'pcs', 'red chilies (siling labuyo or haba), chopped', 'p'], [0.5, 'cup', 'ketchup', 'k'], [3, 'tbsp', 'sweet chili sauce', 'k'],
      [1, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'sugar', 'k'], [0.75, 'cup', 'water', 'o'], [1, 'tbsp', 'cornstarch mixed with 2 tbsp water', 'k'],
      [1, 'pc', 'egg, beaten', 'd'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'pandesal or rice', 'k']
    ],
    steps: [
      'Heat the oil in a wok and fry the garlic, ginger and chilies for 1 minute.',
      'Add the ketchup, sweet chili sauce, soy sauce, sugar and water and bring to a simmer.',
      'Add the shrimp and cook 3 to 4 minutes until pink.',
      'Stir in the cornstarch mixture to thicken, then drizzle in the beaten egg and stir gently so it forms soft ribbons.',
      'Serve with pandesal for mopping up the sauce, or with rice.'
    ]
  },
  {
    id: 'easy-nasi-lemak', name: 'Easy nasi lemak', origin: 'Malaysia', desc: 'Coconut rice with sambal, egg, peanuts and dilis',
    meal: ['main', 'breakfast'], tags: ['easy', 'budget'], prep: 10, cook: 20, serves: 3,
    ingredients: [
      [1.5, 'cups', 'uncooked rice, rinsed', 'k'], [1, 'cup', 'coconut milk (gata)', 'k'], [0.75, 'cup', 'water', 'o'], [1, 'thumb', 'ginger, sliced', 'p'],
      [2, 'pcs', 'pandan leaves, knotted (optional)', 'p'], [3, 'pcs', 'eggs, hard-boiled or fried', 'd'], [0.5, 'cup', 'dried anchovies (dilis)', 's'],
      [0.5, 'cup', 'roasted peanuts', 'k'], [1, 'pc', 'cucumber, sliced', 'p'], [1, 'pc', 'onion, sliced', 'p'],
      [2, 'tbsp', 'chili garlic sauce', 'k'], [1, 'tbsp', 'brown sugar', 'k'], [1, 'tbsp', 'tamarind or sinigang mix dissolved in 2 tbsp water', 'k'],
      [3, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Cook the rice in a rice cooker with the coconut milk, water, ginger, pandan and a pinch of salt.',
      'Fry the dilis in the oil until crisp, then lift them out.',
      'In the same oil, fry the onion for 3 minutes, then add the chili garlic sauce, sugar and tamarind water and simmer 3 minutes into a thick sambal.',
      'Fluff the rice and serve with the sambal, eggs, crispy dilis, peanuts and cucumber.'
    ]
  },
  {
    id: 'soto-ayam', name: 'Soto ayam', origin: 'Indonesia', desc: 'Turmeric chicken soup with noodles and egg',
    meal: ['main'], tags: ['budget', 'onepot'], prep: 10, cook: 30, serves: 4,
    ingredients: [
      [500, 'g', 'chicken thighs, bone-in', 'm'], [1, 'stalk', 'lemongrass (tanglad), bruised', 'p'], [4, 'cloves', 'garlic', 'p'],
      [3, 'pcs', 'shallots or 1 small onion', 'p'], [1, 'thumb', 'ginger', 'p'], [1, 'tsp', 'ground turmeric (luyang dilaw)', 'k'],
      [8, 'cups', 'water', 'o'], [2, 'tbsp', 'fish sauce (patis)', 'k'], [100, 'g', 'glass noodles (sotanghon)', 'k'],
      [1, 'cup', 'bean sprouts (togue)', 'p'], [2, 'pcs', 'hard-boiled eggs, halved', 'd'], [null, '', 'fried garlic, calamansi and sliced celery', 'p'],
      [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Pound or blend the garlic, shallots, ginger and turmeric into a paste and fry it in the oil for 3 minutes.',
      'Add the water, chicken and lemongrass, bring to a boil and simmer 25 minutes.',
      'Lift out the chicken, shred it, and season the broth with fish sauce.',
      'Soak the sotanghon in hot water for 5 minutes and blanch the togue.',
      'Put noodles, togue, chicken and egg in each bowl, pour the hot broth over, and finish with fried garlic, celery and calamansi.'
    ]
  },
  {
    id: 'ayam-kecap', name: 'Ayam kecap', origin: 'Indonesia', desc: 'Chicken glazed in sweet soy with garlic and chili',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 5, cook: 25, serves: 4,
    ingredients: [
      [600, 'g', 'chicken thighs or drumsticks', 'm'], [4, 'tbsp', 'kecap manis (or 3 tbsp soy sauce plus 2 tbsp brown sugar)', 'k'],
      [1, 'tbsp', 'soy sauce', 'k'], [5, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, sliced', 'p'], [1, 'thumb', 'ginger, sliced', 'p'],
      [2, 'pcs', 'red chilies, sliced', 'p'], [1, 'pc', 'tomato, wedged', 'p'], [0.75, 'cup', 'water', 'o'], [2, 'tbsp', 'cooking oil', 'k'],
      [null, '', 'pepper', 'k']
    ],
    steps: [
      'Brown the chicken in the oil for 5 minutes, turning once. Push it to one side.',
      'Fry the garlic, onion, ginger and chilies in the same pan for 2 minutes.',
      'Add the kecap manis, soy sauce, water and a pinch of pepper. Cover and simmer 15 minutes, turning the chicken halfway.',
      'Add the tomato and cook uncovered 3 minutes more until the sauce is sticky and glossy. Serve with rice.'
    ]
  },
  {
    id: 'bun-thit-nuong', name: 'Bun thit nuong', origin: 'Vietnam', desc: 'Lemongrass pork over rice noodles with herbs',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 10, serves: 3,
    ingredients: [
      [400, 'g', 'pork shoulder (kasim), thinly sliced', 'm'], [1, 'stalk', 'lemongrass (tanglad), finely minced', 'p'], [3, 'cloves', 'garlic, minced', 'p'],
      [2, 'tbsp', 'fish sauce (patis)', 'k'], [1, 'tbsp', 'brown sugar', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [200, 'g', 'rice noodles (bihon)', 'k'],
      [null, '', 'lettuce, cucumber, mint and crushed peanuts', 'p'],
      [3, 'tbsp', 'fish sauce for the dressing', 'k'], [3, 'tbsp', 'sugar', 'k'], [3, 'tbsp', 'calamansi or lime juice', 'p'], [0.5, 'cup', 'warm water', 'o'],
      [1, 'pc', 'red chili, minced', 'p']
    ],
    steps: [
      'Mix the pork with the lemongrass, garlic, 2 tbsp fish sauce, brown sugar and oil and leave for 10 minutes.',
      'Stir the dressing ingredients (fish sauce, sugar, calamansi, warm water and chili) until the sugar dissolves.',
      'Cook the noodles according to the pack, rinse in cold water and drain.',
      'Pan-fry the pork in a hot pan for 2 to 3 minutes per side until caramelized at the edges.',
      'Fill bowls with lettuce, cucumber and noodles, top with the pork, mint and peanuts, and pour the dressing over.'
    ]
  },
  {
    id: 'chicken-momo', name: 'Chicken momo', origin: 'Nepal', desc: 'Steamed spiced chicken dumplings with tomato achar',
    meal: ['merienda', 'main'], tags: ['budget'], prep: 35, cook: 15, serves: 4,
    ingredients: [
      [400, 'g', 'ground chicken', 'm'], [1, 'pc', 'onion, finely chopped', 'p'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, grated', 'p'],
      [2, 'stalks', 'green onions, chopped', 'p'], [0.5, 'tsp', 'ground cumin', 'k'], [0.5, 'tsp', 'garam masala or curry powder', 'k'],
      [1, 'tsp', 'salt', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [30, 'pcs', 'round dumpling or siomai wrappers', 'k'],
      [2, 'pcs', 'tomatoes', 'p'], [1, 'pc', 'red chili', 'p'], [1, 'tbsp', 'calamansi juice', 'p']
    ],
    steps: [
      'Mix the chicken, onion, garlic, ginger, green onions, cumin, garam masala, salt and oil well.',
      'Put a teaspoon of filling on each wrapper, wet the edge, and pleat it closed into a little purse.',
      'Steam on an oiled steamer for 12 to 15 minutes until the filling is firm and cooked through.',
      'For the achar, char the tomatoes and chili in a dry pan, then blend with the calamansi juice and a pinch of salt.',
      'Serve the momo hot with the tomato achar.'
    ]
  },
  {
    id: 'pisang-goreng', name: 'Pisang goreng', origin: 'Indonesia', desc: 'Crisp battered banana fritters',
    meal: ['merienda'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 10, serves: 4,
    ingredients: [
      [4, 'pcs', 'ripe saba bananas, halved lengthwise', 'p'], [0.75, 'cup', 'all-purpose flour', 'k'], [2, 'tbsp', 'rice flour or cornstarch', 'k'],
      [1, 'tbsp', 'sugar', 'k'], [0.25, 'tsp', 'salt', 'k'], [0.5, 'tsp', 'baking powder', 'k'], [0.75, 'cup', 'cold water', 'o'],
      [2, 'cups', 'cooking oil for frying', 'k']
    ],
    steps: [
      'Whisk the flour, rice flour, sugar, salt and baking powder, then add the cold water to make a smooth batter like thick cream.',
      'Heat the oil in a deep pan over medium-high heat.',
      'Dip the banana pieces in the batter and fry a few at a time for 3 to 4 minutes, turning, until golden and crisp.',
      'Drain on paper towels and eat warm, plain or with a drizzle of condensed milk.'
    ]
  },
  {
    id: 'jhal-muri', name: 'Jhal muri', origin: 'Bangladesh', desc: 'Spicy puffed rice snack with peanuts and onion',
    meal: ['merienda'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 10, cook: 0, serves: 2,
    ingredients: [
      [3, 'cups', 'puffed rice (plain rice crispies or ampaw, crumbled)', 'k'], [0.25, 'cup', 'roasted peanuts', 'k'], [0.5, 'pc', 'red onion, finely chopped', 'p'],
      [1, 'pc', 'tomato, seeded and diced', 'p'], [0.5, 'pc', 'cucumber, diced', 'p'], [1, 'pc', 'green chili, finely chopped', 'p'],
      [1, 'tbsp', 'mustard oil or sesame oil', 'k'], [0.5, 'tsp', 'chili powder', 'k'], [0.5, 'tsp', 'ground cumin', 'k'],
      [1, 'tbsp', 'calamansi juice', 'p'], [null, '', 'salt and chopped cilantro (wansoy)', 'k']
    ],
    steps: [
      'Put the onion, tomato, cucumber, chili and peanuts in a big bowl.',
      'Add the oil, chili powder, cumin, calamansi juice and a pinch of salt and stir.',
      'Tip in the puffed rice and toss quickly so it stays crunchy.',
      'Top with cilantro and eat right away from paper cones or bowls.'
    ]
  },
  {
    id: 'mango-sticky-rice', name: 'Mango sticky rice', origin: 'Thailand', desc: 'Sweet coconut malagkit with ripe mango',
    meal: ['dessert'], tags: ['easy', 'veggie'], prep: 5, cook: 25, serves: 4,
    ingredients: [
      [1, 'cup', 'glutinous rice (malagkit), rinsed', 'k'], [1, 'cup', 'water', 'o'], [1, 'cup', 'coconut milk (gata)', 'k'],
      [4, 'tbsp', 'sugar', 'k'], [0.5, 'tsp', 'salt', 'k'], [1, 'tsp', 'cornstarch', 'k'], [2, 'pcs', 'ripe mangoes, sliced', 'p'],
      [1, 'tbsp', 'toasted sesame seeds (optional)', 'k']
    ],
    steps: [
      'Cook the malagkit with the water in a rice cooker or covered pot over low heat for about 20 minutes until tender.',
      'Warm 3/4 cup of the coconut milk with 3 tbsp sugar and a pinch of salt until dissolved, then stir it into the hot rice. Cover and rest 5 minutes.',
      'For the topping, heat the rest of the coconut milk with the remaining sugar, salt and cornstarch until slightly thick.',
      'Serve the rice with mango slices, spoon the topping over, and sprinkle sesame seeds.'
    ]
  },
  {
    id: 'che-chuoi', name: 'Che chuoi', origin: 'Vietnam', desc: 'Warm banana and sago in sweet coconut milk',
    meal: ['dessert'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 20, serves: 4,
    ingredients: [
      [5, 'pcs', 'ripe saba bananas, sliced', 'p'], [0.25, 'cup', 'small sago or tapioca pearls', 'k'], [2, 'cups', 'water', 'o'],
      [1.5, 'cups', 'coconut milk (gata)', 'k'], [0.33, 'cup', 'sugar', 'k'], [0.25, 'tsp', 'salt', 'k'],
      [2, 'tbsp', 'crushed roasted peanuts', 'k']
    ],
    steps: [
      'Boil the sago in the water for about 12 minutes, stirring often, until almost clear.',
      'Add the bananas, coconut milk, sugar and salt and simmer gently for 6 to 8 minutes until the bananas are soft.',
      'Serve warm or chilled, topped with crushed peanuts.'
    ]
  },
  {
    id: 'mango-lassi', name: 'Mango lassi', origin: 'India', desc: 'Thick chilled mango and yogurt drink',
    meal: ['dessert', 'merienda'], tags: ['easy', 'lazy', 'veggie'], prep: 5, cook: 0, serves: 2,
    ingredients: [
      [2, 'pcs', 'ripe mangoes, flesh only', 'p'], [1, 'cup', 'plain yogurt', 'd'], [0.5, 'cup', 'cold milk', 'd'],
      [2, 'tbsp', 'sugar or honey', 'k'], [1, 'pinch', 'ground cardamom (optional)', 'k'], [1, 'cup', 'ice', 'o']
    ],
    steps: [
      'Put the mango, yogurt, milk, sugar and cardamom in a blender.',
      'Add the ice and blend until smooth and frothy.',
      'Taste, add more sugar if the mangoes are tart, and pour into tall glasses.'
    ]
  }
];
