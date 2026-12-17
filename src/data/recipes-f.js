// Recipe dataset, part F: South Asia, the Middle East and Africa. Same format as parts A to D, plus origin.
// Ingredient format: [quantity, unit, name, category]
// Categories: m meat, s seafood, p produce, d eggs and dairy, k pantry, o other
// Tags: easy, lazy, budget, onepot, veggie   Meals: breakfast, main, merienda, dessert

export const recipesF = [
  // Breakfast
  {
    id: 'shakshuka', name: 'Shakshuka', origin: 'Tunisia', desc: 'Eggs poached in a spiced tomato and pepper sauce',
    meal: ['breakfast', 'main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 20, serves: 3,
    ingredients: [
      [6, 'pcs', 'eggs', 'd'], [1, 'can', 'crushed or diced tomatoes (400 g)', 'k'], [1, 'pc', 'onion, chopped', 'p'],
      [1, 'pc', 'red bell pepper, sliced', 'p'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'tsp', 'cumin', 'k'],
      [1, 'tsp', 'paprika', 'k'], [2, 'tbsp', 'olive or cooking oil', 'k'], [null, '', 'salt, pepper and chopped parsley', 'p']
    ],
    steps: [
      'Saute the onion and bell pepper in oil over medium heat for 5 minutes until soft.',
      'Add the garlic, cumin and paprika and stir for 30 seconds until fragrant.',
      'Pour in the tomatoes, season with salt and pepper, and simmer for 8 minutes until slightly thick.',
      'Make 6 wells in the sauce and crack an egg into each. Cover and cook on low for 5 to 7 minutes until the whites set.',
      'Top with parsley and serve straight from the pan with bread or pandesal.'
    ]
  },
  {
    id: 'masala-omelette', name: 'Masala omelette', origin: 'India', desc: 'Fluffy omelette with onion, tomato, chili and spices',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 5, cook: 5, serves: 2,
    ingredients: [
      [4, 'pcs', 'eggs', 'd'], [1, 'pc', 'small onion, finely chopped', 'p'], [1, 'pc', 'tomato, seeded and chopped', 'p'],
      [1, 'pc', 'green chili, chopped', 'p'], [0.25, 'tsp', 'turmeric', 'k'], [0.25, 'tsp', 'chili powder', 'k'],
      [1, 'tbsp', 'chopped cilantro (wansoy)', 'p'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Beat the eggs with the onion, tomato, chili, turmeric, chili powder, cilantro and a pinch of salt.',
      'Heat the oil in a pan over medium heat and pour in the egg mixture.',
      'Cook for 2 minutes until the bottom sets, then fold or flip and cook 1 minute more.',
      'Serve hot with toast, roti or rice.'
    ]
  },
  {
    id: 'poha', name: 'Poha', origin: 'India', desc: 'Light flattened rice with potato, peanuts and turmeric',
    meal: ['breakfast', 'merienda'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [2, 'cups', 'poha (flattened rice) or pinipig', 'k'], [1, 'pc', 'potato, small dice', 'p'], [1, 'pc', 'onion, chopped', 'p'],
      [0.25, 'cup', 'roasted peanuts', 'k'], [1, 'pc', 'green chili, chopped', 'p'], [1, 'tsp', 'mustard seeds (optional)', 'k'],
      [0.5, 'tsp', 'turmeric', 'k'], [1, 'tsp', 'sugar', 'k'], [1, 'pc', 'calamansi or lemon', 'p'],
      [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and chopped cilantro', 'p']
    ],
    steps: [
      'Rinse the poha in a strainer under running water for a few seconds, then leave it to soften while you cook.',
      'Heat the oil, add the mustard seeds and let them pop. Add the potato and cook covered for 5 minutes until tender.',
      'Add the onion and chili and cook for 2 minutes, then stir in the turmeric and peanuts.',
      'Add the poha, sugar and salt, toss gently and cook for 2 minutes until heated through.',
      'Squeeze over the calamansi and top with cilantro.'
    ]
  },
  {
    id: 'ful-medames', name: 'Ful medames', origin: 'Egypt', desc: 'Warm mashed beans with garlic, lemon, cumin and olive oil',
    meal: ['breakfast', 'main'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 5, cook: 10, serves: 3,
    ingredients: [
      [2, 'cans', 'fava beans or kidney beans, drained', 'k'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'tsp', 'cumin', 'k'],
      [1, 'pc', 'lemon or 4 calamansi, juiced', 'p'], [3, 'tbsp', 'olive oil', 'k'], [1, 'pc', 'tomato, diced', 'p'],
      [0.5, 'cup', 'water', 'o'], [null, '', 'salt, chili flakes and chopped parsley', 'p'], [null, '', 'pita or pandesal, to serve', 'k']
    ],
    steps: [
      'Simmer the beans with the water and garlic in a small pot for 8 minutes.',
      'Mash roughly with a fork or potato masher, leaving some beans whole.',
      'Stir in the cumin, lemon juice, salt and half the olive oil.',
      'Top with tomato, parsley, chili flakes and the rest of the oil, and eat with warm bread.'
    ]
  },
  {
    id: 'menemen', name: 'Menemen', origin: 'Turkey', desc: 'Soft scrambled eggs cooked into peppers and tomatoes',
    meal: ['breakfast'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 12, serves: 2,
    ingredients: [
      [4, 'pcs', 'eggs', 'd'], [2, 'pcs', 'tomatoes, chopped', 'p'], [2, 'pcs', 'long green chilies (siling haba), sliced', 'p'],
      [1, 'pc', 'small onion, chopped (optional)', 'p'], [1, 'tbsp', 'butter or oil', 'd'], [0.5, 'tsp', 'chili flakes', 'k'],
      [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Melt the butter in a pan and cook the onion and green chilies for 3 minutes until soft.',
      'Add the tomatoes and a pinch of salt and cook for 5 minutes until saucy.',
      'Crack in the eggs and stir gently over low heat for 2 to 3 minutes, taking them off while still a little soft.',
      'Sprinkle with chili flakes and pepper and serve with bread.'
    ]
  },

  // Mains
  {
    id: 'dal-tadka', name: 'Dal tadka', origin: 'India', desc: 'Creamy red lentils finished with sizzling garlic and cumin oil',
    meal: ['main'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 25, serves: 4,
    ingredients: [
      [1, 'cup', 'red lentils, rinsed', 'k'], [3, 'cups', 'water', 'o'], [0.5, 'tsp', 'turmeric', 'k'], [1, 'pc', 'onion, chopped', 'p'],
      [1, 'pc', 'tomato, chopped', 'p'], [4, 'cloves', 'garlic, sliced', 'p'], [1, 'thumb', 'ginger, minced', 'p'],
      [1, 'tsp', 'cumin seeds or ground cumin', 'k'], [0.5, 'tsp', 'chili powder', 'k'], [2, 'tbsp', 'butter or oil', 'd'],
      [null, '', 'salt and chopped cilantro', 'p']
    ],
    steps: [
      'Boil the lentils with the water and turmeric, then simmer for 15 minutes, stirring now and then, until soft and broken down. Salt to taste.',
      'Meanwhile heat half the butter and cook the onion, ginger and tomato for 6 minutes until jammy. Stir it into the lentils.',
      'In the same pan heat the rest of the butter, add the cumin and garlic and fry for 1 minute until golden.',
      'Pour the sizzling garlic butter over the dal, add cilantro and serve with rice.'
    ]
  },
  {
    id: 'chana-masala', name: 'Chana masala', origin: 'India', desc: 'Chickpeas simmered in a tangy spiced tomato gravy',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [2, 'cans', 'chickpeas (garbanzos), drained', 'k'], [1, 'can', 'crushed tomatoes (400 g)', 'k'], [1, 'pc', 'onion, chopped', 'p'],
      [4, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, minced', 'p'], [1, 'pc', 'green chili, sliced', 'p'],
      [2, 'tsp', 'garam masala or curry powder', 'k'], [1, 'tsp', 'cumin', 'k'], [0.5, 'tsp', 'turmeric', 'k'],
      [0.5, 'cup', 'water', 'o'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt, calamansi and cilantro', 'p']
    ],
    steps: [
      'Cook the onion in oil over medium heat for 5 minutes until golden at the edges.',
      'Add the garlic, ginger and chili and cook for 1 minute, then stir in the spices for 30 seconds.',
      'Add the tomatoes and cook for 5 minutes until the oil starts to separate.',
      'Add the chickpeas and water, and simmer for 8 minutes, mashing a few chickpeas to thicken the sauce.',
      'Season with salt and a squeeze of calamansi, top with cilantro and serve with rice or roti.'
    ]
  },
  {
    id: 'egg-curry', name: 'Egg curry', origin: 'India', desc: 'Boiled eggs in an onion and tomato curry sauce',
    meal: ['main'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 25, serves: 4,
    ingredients: [
      [6, 'pcs', 'eggs', 'd'], [2, 'pcs', 'onions, finely chopped', 'p'], [2, 'pcs', 'tomatoes, chopped', 'p'],
      [4, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, minced', 'p'], [2, 'tsp', 'garam masala or curry powder', 'k'],
      [0.5, 'tsp', 'turmeric', 'k'], [0.5, 'tsp', 'chili powder', 'k'], [1, 'cup', 'water', 'o'],
      [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and cilantro', 'p']
    ],
    steps: [
      'Boil the eggs for 9 minutes, cool in water, peel, and make a few shallow slits on each.',
      'While the eggs boil, cook the onions in oil for 7 minutes until golden. Add the garlic and ginger for 1 minute.',
      'Stir in the spices, then the tomatoes, and cook for 5 minutes until soft and thick.',
      'Add the water and eggs, season with salt and simmer for 5 minutes. Finish with cilantro and serve with rice.'
    ]
  },
  {
    id: 'aloo-gobi', name: 'Aloo gobi', origin: 'India', desc: 'Dry-spiced potatoes and cauliflower with turmeric and cumin',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [2, 'pcs', 'potatoes, cubed', 'p'], [0.5, 'head', 'cauliflower, cut into small florets', 'p'], [1, 'pc', 'onion, sliced', 'p'],
      [1, 'pc', 'tomato, chopped', 'p'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, minced', 'p'],
      [1, 'tsp', 'cumin', 'k'], [0.5, 'tsp', 'turmeric', 'k'], [1, 'tsp', 'garam masala or curry powder', 'k'],
      [3, 'tbsp', 'cooking oil', 'k'], [0.25, 'cup', 'water', 'o'], [null, '', 'salt and cilantro', 'p']
    ],
    steps: [
      'Heat the oil in a wide pan and cook the onion for 3 minutes. Add the garlic, ginger and spices and stir for 30 seconds.',
      'Add the potatoes and cauliflower, season with salt and toss to coat.',
      'Add the tomato and water, cover and cook on medium-low for 12 to 15 minutes, stirring twice, until the potatoes are tender.',
      'Uncover and cook 2 minutes more to dry it out. Top with cilantro.'
    ]
  },
  {
    id: 'keema-matar', name: 'Keema matar', origin: 'India', desc: 'Spiced ground meat with green peas',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 5, cook: 25, serves: 4,
    ingredients: [
      [500, 'g', 'ground pork or beef', 'm'], [1, 'cup', 'frozen green peas', 'p'], [1, 'pc', 'onion, chopped', 'p'],
      [2, 'pcs', 'tomatoes, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, minced', 'p'],
      [2, 'tsp', 'garam masala or curry powder', 'k'], [1, 'tsp', 'cumin', 'k'], [0.5, 'tsp', 'chili powder', 'k'],
      [0.5, 'cup', 'water', 'o'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and cilantro', 'p']
    ],
    steps: [
      'Cook the onion in oil for 4 minutes, then add the garlic and ginger for 1 minute.',
      'Add the ground meat and break it up, cooking for 6 minutes until browned.',
      'Stir in the spices and tomatoes and cook for 5 minutes until the tomatoes collapse.',
      'Add the peas and water, season with salt and simmer for 8 minutes until thick. Serve with rice or pandesal.'
    ]
  },
  {
    id: 'palak-paneer', name: 'Palak paneer', origin: 'India', desc: 'Soft cheese or tofu cubes in a smooth spiced spinach sauce',
    meal: ['main'], tags: ['easy', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [250, 'g', 'paneer or firm tofu, cubed', 'd'], [2, 'bunches', 'spinach or kangkong leaves', 'p'], [1, 'pc', 'onion, chopped', 'p'],
      [1, 'pc', 'tomato, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, minced', 'p'],
      [1, 'pc', 'green chili', 'p'], [1, 'tsp', 'garam masala or curry powder', 'k'], [1, 'tsp', 'cumin', 'k'],
      [0.25, 'cup', 'all-purpose cream', 'd'], [2, 'tbsp', 'butter or oil', 'd'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Blanch the spinach in boiling water for 1 minute, drain and blend with the green chili and a splash of water until smooth.',
      'Lightly brown the paneer or tofu in half the butter and set aside.',
      'Cook the onion in the remaining butter for 4 minutes, add the garlic, ginger and spices for 1 minute, then the tomato for 3 minutes.',
      'Add the spinach puree, season with salt and simmer for 5 minutes. Stir in the cream and paneer and heat through.'
    ]
  },
  {
    id: 'khichdi', name: 'Khichdi', origin: 'India', desc: 'Soft rice and lentil porridge, the ultimate comfort bowl',
    meal: ['main'], tags: ['lazy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 30, serves: 4,
    ingredients: [
      [0.75, 'cup', 'rice, rinsed', 'k'], [0.5, 'cup', 'red or yellow lentils, rinsed', 'k'], [5, 'cups', 'water', 'o'],
      [0.5, 'tsp', 'turmeric', 'k'], [1, 'tsp', 'cumin', 'k'], [1, 'thumb', 'ginger, minced', 'p'], [1, 'cup', 'frozen mixed vegetables (optional)', 'p'],
      [2, 'tbsp', 'butter or ghee', 'd'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Melt the butter in a pot and fry the cumin and ginger for 30 seconds.',
      'Add the rice, lentils, turmeric, vegetables, water and a good pinch of salt. Bring to a boil.',
      'Lower the heat, cover and simmer for 25 minutes, stirring now and then, until soft and porridge-like. Add hot water if it gets too thick.',
      'Serve with a spoon of butter, pickles or yogurt.'
    ]
  },
  {
    id: 'chicken-karahi', name: 'Chicken karahi', origin: 'Pakistan', desc: 'Wok-cooked chicken in tomato, ginger and green chili',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 30, serves: 4,
    ingredients: [
      [800, 'g', 'chicken, cut into small pieces', 'm'], [4, 'pcs', 'tomatoes, chopped', 'p'], [6, 'cloves', 'garlic, minced', 'p'],
      [2, 'thumb', 'ginger, half minced and half cut into thin strips', 'p'], [3, 'pcs', 'green chilies, slit', 'p'],
      [1, 'tsp', 'cumin', 'k'], [1, 'tsp', 'chili powder', 'k'], [1, 'tsp', 'garam masala or curry powder', 'k'], [1, 'tsp', 'black pepper', 'k'],
      [0.25, 'cup', 'plain yogurt', 'd'], [3, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and cilantro', 'p']
    ],
    steps: [
      'Heat the oil in a wok over high heat and sear the chicken for 6 minutes until lightly browned.',
      'Add the minced garlic and ginger and cook for 1 minute.',
      'Add the tomatoes, salt and spices, cover and cook on medium for 12 minutes, stirring now and then, until the tomatoes melt into a sauce.',
      'Stir in the yogurt and green chilies and cook uncovered for 5 minutes until the oil shines on top.',
      'Scatter the ginger strips and cilantro over and serve with rice or roti.'
    ]
  },
  {
    id: 'chicken-shawarma-bowl', name: 'Chicken shawarma rice bowl', origin: 'Lebanon', desc: 'Spiced pan-seared chicken over rice with garlic yogurt sauce',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 15, serves: 4,
    ingredients: [
      [500, 'g', 'boneless chicken thighs, thinly sliced', 'm'], [1, 'tsp', 'cumin', 'k'], [1, 'tsp', 'paprika', 'k'],
      [0.5, 'tsp', 'turmeric', 'k'], [0.5, 'tsp', 'cinnamon', 'k'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'lemon or 4 calamansi, juiced', 'p'],
      [2, 'tbsp', 'cooking oil', 'k'], [0.5, 'cup', 'plain yogurt', 'd'], [1, 'pc', 'cucumber, diced', 'p'], [2, 'pcs', 'tomatoes, diced', 'p'],
      [4, 'cups', 'cooked rice', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Toss the chicken with the spices, half the garlic, half the lemon juice, salt and 1 tbsp oil. Let sit for 10 minutes.',
      'Mix the yogurt with the rest of the garlic, a squeeze of lemon and a pinch of salt for the sauce.',
      'Heat the remaining oil in a large pan over high heat and cook the chicken in one layer for 10 to 12 minutes, turning, until charred at the edges.',
      'Pile the chicken over rice with cucumber and tomato, and spoon the garlic yogurt on top.'
    ]
  },
  {
    id: 'kofta', name: 'Beef kofta with pita', origin: 'Lebanon', desc: 'Pan-fried spiced beef logs tucked into pita with salad',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 12, serves: 4,
    ingredients: [
      [500, 'g', 'ground beef', 'm'], [1, 'pc', 'small onion, grated', 'p'], [2, 'cloves', 'garlic, minced', 'p'],
      [2, 'tbsp', 'chopped parsley', 'p'], [1, 'tsp', 'cumin', 'k'], [1, 'tsp', 'paprika', 'k'], [0.5, 'tsp', 'cinnamon', 'k'],
      [1, 'tbsp', 'cooking oil', 'k'], [4, 'pcs', 'pita bread', 'k'], [0.5, 'cup', 'plain yogurt', 'd'],
      [1, 'pc', 'tomato, sliced', 'p'], [1, 'pc', 'cucumber, sliced', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Mix the beef, onion, garlic, parsley, spices, 1 tsp salt and pepper with your hands until sticky.',
      'Shape into 12 small logs, about the length of your finger.',
      'Fry in oil over medium-high heat for 8 to 10 minutes, turning, until browned all over and cooked through.',
      'Warm the pita and fill with kofta, tomato, cucumber and a spoon of yogurt.'
    ]
  },
  {
    id: 'mujaddara', name: 'Mujaddara', origin: 'Lebanon', desc: 'Lentils and rice topped with sweet fried onions',
    meal: ['main'], tags: ['lazy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 40, serves: 4,
    ingredients: [
      [1, 'cup', 'brown or green lentils, rinsed', 'k'], [1, 'cup', 'rice, rinsed', 'k'], [3, 'pcs', 'onions, thinly sliced', 'p'],
      [0.25, 'cup', 'cooking oil', 'k'], [1, 'tsp', 'cumin', 'k'], [4, 'cups', 'water', 'o'], [null, '', 'salt and pepper', 'k'],
      [null, '', 'plain yogurt or cucumber salad, to serve', 'd']
    ],
    steps: [
      'Boil the lentils in the water for 12 minutes until half cooked. Do not drain.',
      'Meanwhile fry the onions in the oil over medium-high heat for 15 minutes, stirring, until deep brown. Lift out half for topping.',
      'Add the cumin, rice, 1 tsp salt, and the lentils with their water to the pot with the remaining onions.',
      'Cover and simmer on low for 18 minutes until the rice is tender, then rest 5 minutes.',
      'Fluff, top with the crispy onions and serve with yogurt.'
    ]
  },
  {
    id: 'fattoush', name: 'Fattoush', origin: 'Lebanon', desc: 'Crunchy bread salad with lemon and sumac dressing',
    meal: ['main', 'merienda'], tags: ['easy', 'lazy', 'veggie'], prep: 15, cook: 5, serves: 4,
    ingredients: [
      [2, 'pcs', 'pita bread, torn into pieces', 'k'], [1, 'head', 'romaine or lettuce, chopped', 'p'], [2, 'pcs', 'tomatoes, chopped', 'p'],
      [1, 'pc', 'cucumber, chopped', 'p'], [1, 'pc', 'small red onion, sliced', 'p'], [0.5, 'cup', 'chopped parsley or mint', 'p'],
      [4, 'tbsp', 'olive oil', 'k'], [1, 'pc', 'lemon or 4 calamansi, juiced', 'p'], [1, 'tsp', 'sumac or paprika', 'k'],
      [1, 'cloves', 'garlic, grated', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Toast the pita pieces in a dry pan or toaster oven for 5 minutes until crisp.',
      'Whisk the olive oil, lemon juice, garlic, sumac, salt and pepper in a big bowl.',
      'Add the lettuce, tomatoes, cucumber, onion and herbs and toss well.',
      'Add the crisp pita right before eating so it stays crunchy.'
    ]
  },
  {
    id: 'mercimek-corbasi', name: 'Turkish red lentil soup', origin: 'Turkey', desc: 'Smooth golden lentil soup with a paprika butter drizzle',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 25, serves: 4,
    ingredients: [
      [1, 'cup', 'red lentils, rinsed', 'k'], [1, 'pc', 'onion, chopped', 'p'], [1, 'pc', 'carrot, chopped', 'p'],
      [1, 'pc', 'potato, chopped', 'p'], [1, 'tbsp', 'tomato paste', 'k'], [1, 'tsp', 'cumin', 'k'], [5, 'cups', 'water', 'o'],
      [1, 'pc', 'chicken or vegetable broth cube', 'k'], [2, 'tbsp', 'butter', 'd'], [1, 'tsp', 'paprika', 'k'],
      [1, 'pc', 'lemon or calamansi, in wedges', 'p'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Melt half the butter in a pot and cook the onion and carrot for 4 minutes. Stir in the tomato paste and cumin.',
      'Add the lentils, potato, water and broth cube. Bring to a boil and simmer for 18 minutes until everything is very soft.',
      'Blend or mash until smooth and season with salt.',
      'Melt the rest of the butter with the paprika and drizzle over each bowl. Serve with lemon.'
    ]
  },
  {
    id: 'vegetable-couscous', name: 'Vegetable couscous', origin: 'Morocco', desc: 'Fluffy couscous with spiced chickpeas and vegetables',
    meal: ['main'], tags: ['easy', 'lazy', 'veggie'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [1.5, 'cups', 'couscous', 'k'], [1.5, 'cups', 'boiling water', 'o'], [1, 'can', 'chickpeas, drained', 'k'],
      [1, 'pc', 'carrot, diced', 'p'], [1, 'pc', 'zucchini or upo, diced', 'p'], [1, 'pc', 'onion, chopped', 'p'],
      [1, 'tsp', 'cumin', 'k'], [1, 'tsp', 'paprika', 'k'], [0.5, 'tsp', 'cinnamon', 'k'], [0.25, 'cup', 'raisins', 'k'],
      [3, 'tbsp', 'olive or cooking oil', 'k'], [1, 'pc', 'vegetable or chicken broth cube', 'k'], [null, '', 'salt and parsley', 'p']
    ],
    steps: [
      'Dissolve the broth cube in the boiling water, pour it over the couscous with 1 tbsp oil, cover and leave for 5 minutes.',
      'Cook the onion and carrot in the remaining oil for 5 minutes, then add the zucchini and spices for 3 minutes.',
      'Add the chickpeas, raisins and a splash of water and cook for 4 minutes until hot. Season with salt.',
      'Fluff the couscous with a fork, spoon the vegetables on top and finish with parsley.'
    ]
  },
  {
    id: 'jollof-rice', name: 'Jollof rice', origin: 'Nigeria', desc: 'Smoky tomato and pepper rice cooked in one pot',
    meal: ['main'], tags: ['lazy', 'budget', 'onepot', 'veggie'], prep: 10, cook: 35, serves: 5,
    ingredients: [
      [2, 'cups', 'long-grain rice, rinsed', 'k'], [1, 'can', 'crushed tomatoes (400 g)', 'k'], [2, 'tbsp', 'tomato paste', 'k'],
      [1, 'pc', 'red bell pepper', 'p'], [2, 'pcs', 'onions', 'p'], [1, 'pc', 'siling labuyo or scotch bonnet', 'p'],
      [1, 'tsp', 'curry powder', 'k'], [1, 'tsp', 'dried thyme', 'k'], [2, 'pcs', 'bay leaves', 'k'],
      [1, 'pc', 'chicken or vegetable broth cube', 'k'], [2.5, 'cups', 'water', 'o'], [0.25, 'cup', 'cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Blend the tomatoes, bell pepper, one onion and the chili until smooth. Slice the other onion.',
      'Fry the sliced onion in the oil for 3 minutes, add the tomato paste and fry for 2 minutes, then pour in the blended sauce and cook for 8 minutes until thick.',
      'Add the curry powder, thyme, bay leaves, broth cube, water and salt, then stir in the rice.',
      'Cover tightly and cook on low for 20 minutes without stirring, until the rice is tender. A little browning at the bottom is good.',
      'Fluff and serve with fried chicken, eggs or fried saba.'
    ]
  },
  {
    id: 'misir-wot', name: 'Misir wot', origin: 'Ethiopia', desc: 'Spicy red lentil stew with onion and berbere-style spice',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 25, serves: 4,
    ingredients: [
      [1, 'cup', 'red lentils, rinsed', 'k'], [2, 'pcs', 'onions, finely chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'thumb', 'ginger, minced', 'p'], [2, 'tbsp', 'tomato paste', 'k'],
      [2, 'tbsp', 'berbere, or 1 tbsp paprika with 1 tsp chili powder and 0.5 tsp cinnamon', 'k'],
      [3, 'cups', 'water', 'o'], [3, 'tbsp', 'cooking oil or butter', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Cook the onions in the oil over medium heat for 7 minutes until soft and golden.',
      'Add the garlic, ginger, tomato paste and spices and stir for 2 minutes.',
      'Add the lentils and water, bring to a boil, then simmer for 15 minutes, stirring often, until thick and soft.',
      'Season with salt and serve with rice or flatbread.'
    ]
  },
  {
    id: 'sukuma-wiki', name: 'Sukuma wiki', origin: 'Kenya', desc: 'Sauteed greens with tomato and onion, served with rice or ugali',
    meal: ['main'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 10, cook: 10, serves: 4,
    ingredients: [
      [2, 'bunches', 'kale, mustard greens (mustasa) or pechay, sliced', 'p'], [1, 'pc', 'onion, sliced', 'p'],
      [2, 'pcs', 'tomatoes, chopped', 'p'], [2, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'green chili (optional)', 'p'],
      [2, 'tbsp', 'cooking oil', 'k'], [1, 'pc', 'chicken or vegetable broth cube (optional)', 'k'], [null, '', 'salt', 'k'],
      [null, '', 'rice or ugali (white cornmeal porridge), to serve', 'k']
    ],
    steps: [
      'Cook the onion in oil for 3 minutes, then the garlic and chili for 30 seconds.',
      'Add the tomatoes and crumbled broth cube and cook for 3 minutes until soft.',
      'Add the greens with a splash of water, toss and cook for 3 to 4 minutes until just wilted. Season with salt.',
      'Serve with rice or ugali and a fried egg or grilled meat if you like.'
    ]
  },
  {
    id: 'maafe', name: 'Maafe', origin: 'Senegal', desc: 'Chicken and sweet potato in a rich peanut tomato stew',
    meal: ['main'], tags: ['lazy', 'budget', 'onepot'], prep: 10, cook: 35, serves: 4,
    ingredients: [
      [600, 'g', 'chicken thighs, cut into pieces', 'm'], [0.5, 'cup', 'peanut butter (unsweetened if possible)', 'k'],
      [2, 'tbsp', 'tomato paste', 'k'], [1, 'pc', 'onion, chopped', 'p'], [3, 'cloves', 'garlic, minced', 'p'],
      [1, 'thumb', 'ginger, minced', 'p'], [1, 'pc', 'kamote (sweet potato), cubed', 'p'], [1, 'pc', 'carrot, chopped', 'p'],
      [1, 'pc', 'chicken broth cube', 'k'], [3, 'cups', 'water', 'o'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and chili flakes', 'k']
    ],
    steps: [
      'Brown the chicken in oil for 5 minutes. Add the onion, garlic and ginger and cook for 3 minutes.',
      'Stir in the tomato paste for 1 minute, then add the water and broth cube.',
      'Whisk in the peanut butter until smooth, add the kamote and carrot, and simmer for 25 minutes, stirring now and then, until the chicken is tender and the sauce is thick.',
      'Season with salt and chili and serve over rice.'
    ]
  },
  {
    id: 'red-red', name: 'Red red', origin: 'Ghana', desc: 'Black-eyed bean stew in red palm-style oil with fried saba',
    meal: ['main'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [2, 'cans', 'black-eyed peas or red kidney beans, drained', 'k'], [1, 'pc', 'onion, chopped', 'p'], [2, 'pcs', 'tomatoes, chopped', 'p'],
      [2, 'tbsp', 'tomato paste', 'k'], [2, 'cloves', 'garlic, minced', 'p'], [1, 'thumb', 'ginger, minced', 'p'],
      [1, 'tsp', 'paprika', 'k'], [1, 'pc', 'siling labuyo, chopped', 'p'], [4, 'tbsp', 'cooking oil (or palm oil)', 'k'],
      [0.5, 'cup', 'water', 'o'], [4, 'pcs', 'ripe saba bananas or plantains, sliced on the diagonal', 'p'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Heat 2 tbsp oil and cook the onion for 4 minutes. Add the garlic, ginger, chili, paprika and tomato paste and stir for 1 minute.',
      'Add the tomatoes and cook for 4 minutes, then the beans and water. Simmer for 8 minutes and season with salt.',
      'Meanwhile fry the saba slices in the remaining oil for 2 to 3 minutes per side until caramelized.',
      'Serve the beans with the fried saba alongside.'
    ]
  },

  // Merienda
  {
    id: 'hummus', name: 'Hummus', origin: 'Lebanon', desc: 'Smooth chickpea dip with garlic, lemon and sesame',
    meal: ['merienda'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 10, cook: 0, serves: 6,
    ingredients: [
      [1, 'can', 'chickpeas, drained (keep the liquid)', 'k'], [3, 'tbsp', 'tahini or peanut butter', 'k'], [1, 'cloves', 'garlic', 'p'],
      [1, 'pc', 'lemon or 4 calamansi, juiced', 'p'], [3, 'tbsp', 'olive oil', 'k'], [0.5, 'tsp', 'cumin', 'k'],
      [null, '', 'salt and paprika', 'k'], [null, '', 'pita, crackers or cucumber sticks, to serve', 'k']
    ],
    steps: [
      'Blend the chickpeas, tahini, garlic, lemon juice, cumin and a pinch of salt until thick.',
      'With the blender running, add 3 to 4 tbsp of the chickpea liquid or ice water until smooth and fluffy.',
      'Spread in a shallow bowl, drizzle with olive oil and dust with paprika.',
      'Serve with warm pita or vegetables.'
    ]
  },
  {
    id: 'onion-pakora', name: 'Onion pakora', origin: 'India', desc: 'Crispy spiced onion fritters in chickpea flour batter',
    meal: ['merienda'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [2, 'pcs', 'onions, thinly sliced', 'p'], [1, 'cup', 'chickpea flour (besan) or all-purpose flour', 'k'], [2, 'tbsp', 'rice flour or cornstarch', 'k'],
      [1, 'pc', 'green chili, chopped', 'p'], [0.5, 'tsp', 'turmeric', 'k'], [0.5, 'tsp', 'chili powder', 'k'], [0.5, 'tsp', 'cumin', 'k'],
      [0.25, 'cup', 'water', 'o'], [2, 'cups', 'cooking oil, for frying', 'k'], [null, '', 'salt and cilantro', 'p']
    ],
    steps: [
      'Toss the onions with 1 tsp salt and let them sit 5 minutes to release moisture.',
      'Add the flours, chili, spices and cilantro and mix, adding water a spoon at a time until it forms a thick, sticky batter.',
      'Heat the oil to medium-hot. Drop in small loose clumps and fry for 3 to 4 minutes, turning, until deep golden and crisp.',
      'Drain on paper towels and serve hot with ketchup or spiced vinegar.'
    ]
  },
  {
    id: 'manakish', name: 'Za\'atar manakish on pita', origin: 'Lebanon', desc: 'Pita brushed with olive oil and za\'atar, baked until crisp',
    meal: ['merienda', 'breakfast'], tags: ['easy', 'lazy', 'veggie'], prep: 5, cook: 8, serves: 4,
    ingredients: [
      [4, 'pcs', 'pita bread or flour tortillas', 'k'], [3, 'tbsp', 'za\'atar, or dried thyme with toasted sesame seeds', 'k'],
      [4, 'tbsp', 'olive oil', 'k'], [null, '', 'salt', 'k'], [null, '', 'tomato, cucumber and mint leaves, to serve', 'p'],
      [0.5, 'cup', 'grated mozzarella or quickmelt cheese (optional)', 'd']
    ],
    steps: [
      'Mix the za\'atar and olive oil into a loose paste with a pinch of salt.',
      'Spread it thinly over the pitas, adding cheese if you like.',
      'Bake in an oven toaster or hot oven for 6 to 8 minutes until the edges are crisp.',
      'Cut into wedges and eat with tomato, cucumber and mint.'
    ]
  },

  // Desserts
  {
    id: 'sheer-khurma', name: 'Sheer khurma', origin: 'Pakistan', desc: 'Sweet vermicelli milk pudding with dates and nuts',
    meal: ['dessert'], tags: ['easy', 'onepot'], prep: 5, cook: 20, serves: 4,
    ingredients: [
      [0.5, 'cup', 'thin vermicelli or bihon-style wheat vermicelli, broken', 'k'], [4, 'cups', 'fresh milk', 'd'], [0.33, 'cup', 'sugar', 'k'],
      [6, 'pcs', 'dates, pitted and sliced', 'k'], [2, 'tbsp', 'chopped nuts (cashews, almonds or peanuts)', 'k'], [2, 'tbsp', 'raisins', 'k'],
      [2, 'tbsp', 'butter or ghee', 'd'], [0.25, 'tsp', 'ground cardamom or a pinch of cinnamon', 'k']
    ],
    steps: [
      'Melt the butter in a pot and toast the nuts and raisins for 1 minute. Scoop out and set aside.',
      'Toast the vermicelli in the same butter for 2 minutes until golden.',
      'Pour in the milk and bring to a gentle boil, stirring. Add the dates and simmer for 10 minutes until the milk thickens slightly.',
      'Stir in the sugar and cardamom, cook 2 minutes more, then top with the nuts and raisins. Serve warm or cold.'
    ]
  },
  {
    id: 'mahalabia', name: 'Mahalabia', origin: 'Lebanon', desc: 'Silky chilled milk pudding with a hint of rose or vanilla',
    meal: ['dessert'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 10, serves: 4,
    ingredients: [
      [3, 'cups', 'fresh milk', 'd'], [0.25, 'cup', 'cornstarch', 'k'], [0.33, 'cup', 'sugar', 'k'],
      [1, 'tsp', 'rose water or vanilla extract', 'k'], [2, 'tbsp', 'chopped pistachios or peanuts', 'k']
    ],
    steps: [
      'Whisk the cornstarch and sugar into the cold milk in a pot until no lumps remain.',
      'Cook over medium heat, stirring constantly, for 8 to 10 minutes until it thickens like custard.',
      'Stir in the rose water or vanilla and pour into small cups.',
      'Chill for at least 1 hour and top with chopped nuts before serving.'
    ]
  },
  {
    id: 'suji-halwa', name: 'Suji halwa', origin: 'India', desc: 'Warm buttery semolina pudding with cardamom and raisins',
    meal: ['dessert', 'merienda'], tags: ['easy', 'budget'], prep: 2, cook: 15, serves: 4,
    ingredients: [
      [0.5, 'cup', 'semolina (suji) or farina', 'k'], [0.25, 'cup', 'butter or ghee', 'd'], [0.5, 'cup', 'sugar', 'k'],
      [1.5, 'cups', 'water or milk', 'o'], [0.25, 'tsp', 'ground cardamom or cinnamon', 'k'], [2, 'tbsp', 'raisins', 'k'],
      [2, 'tbsp', 'chopped cashews or peanuts', 'k']
    ],
    steps: [
      'Bring the water, sugar and cardamom to a boil in a small pot and keep it hot.',
      'In another pan, melt the butter and toast the semolina over medium-low heat for 6 to 8 minutes, stirring, until golden and nutty.',
      'Carefully pour in the hot syrup while stirring; it will bubble up. Add the raisins and nuts.',
      'Stir for 2 to 3 minutes until it pulls away from the pan. Serve warm.'
    ]
  }
]
