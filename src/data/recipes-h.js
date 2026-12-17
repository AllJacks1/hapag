// Recipe dataset, part H: the Americas and Oceania. Same format as parts A to D, plus origin.
// Ingredient format: [quantity, unit, name, category]
// Categories: m meat, s seafood, p produce, d eggs and dairy, k pantry, o other
// Tags: easy, lazy, budget, onepot, veggie   Meals: breakfast, main, merienda, dessert

export const recipesH = [
  {
    id: 'huevos-rancheros', name: 'Huevos rancheros', origin: 'Mexico', desc: 'Fried eggs on warm tortillas with tomato salsa and beans',
    meal: ['breakfast'], tags: ['easy', 'veggie'], prep: 10, cook: 15, serves: 2,
    ingredients: [
      [4, 'pcs', 'eggs', 'd'], [4, 'pcs', 'corn or flour tortillas', 'k'], [1, 'can', 'black or red kidney beans, drained', 'k'],
      [3, 'pcs', 'tomatoes, chopped', 'p'], [0.5, 'pc', 'onion, chopped', 'p'], [2, 'cloves', 'garlic, minced', 'p'],
      [1, 'pc', 'green chili, chopped', 'p'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'cilantro (wansoy)', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Saute the onion, garlic and chili in 1 tbsp oil for 2 minutes. Add the tomatoes and a pinch of salt and simmer for 8 minutes into a chunky salsa.',
      'Warm the beans in a small pan with a splash of water and mash them lightly with a fork.',
      'Heat the tortillas in a dry pan for 30 seconds per side.',
      'Fry the eggs in the remaining oil until the whites are set and the yolks are still soft.',
      'Spread beans on each tortilla, top with an egg and spoon the salsa over. Finish with cilantro.'
    ]
  },
  {
    id: 'american-pancakes', name: 'Fluffy American pancakes', origin: 'USA', desc: 'Thick, soft pancakes from pantry staples',
    meal: ['breakfast', 'merienda'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [1.5, 'cups', 'all-purpose flour', 'k'], [2, 'tbsp', 'sugar', 'k'], [1, 'tbsp', 'baking powder', 'k'], [0.5, 'tsp', 'salt', 'k'],
      [1.25, 'cups', 'fresh milk', 'd'], [1, 'pc', 'egg', 'd'], [3, 'tbsp', 'butter, melted', 'd'], [null, '', 'syrup or honey for serving', 'k']
    ],
    steps: [
      'Whisk the flour, sugar, baking powder and salt in a bowl.',
      'In another bowl, beat the milk, egg and melted butter. Pour into the dry mix and stir just until combined. A few lumps are fine.',
      'Heat a lightly buttered pan over medium-low heat. Pour 1/4 cup of batter per pancake.',
      'Cook until bubbles appear on top and the edges look dry, about 2 minutes. Flip and cook 1 minute more.',
      'Serve warm with syrup, honey or butter.'
    ]
  },
  {
    id: 'chilaquiles', name: 'Chilaquiles', origin: 'Mexico', desc: 'Tortilla chips simmered in tomato salsa and topped with egg and cheese',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'veggie'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [1, 'pack', 'plain tortilla chips (about 200 g)', 'k'], [4, 'pcs', 'tomatoes, chopped', 'p'], [0.5, 'pc', 'onion, chopped', 'p'],
      [2, 'cloves', 'garlic', 'p'], [1, 'pc', 'green chili', 'p'], [0.5, 'cup', 'water', 'o'], [3, 'pcs', 'eggs', 'd'],
      [0.5, 'cup', 'cotija or quick-melt cheese, crumbled', 'd'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'sour cream and cilantro (wansoy)', 'd'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Blend the tomatoes, half the onion, garlic, chili and water until smooth.',
      'Heat 1 tbsp oil in a wide pan, pour in the sauce and simmer for 5 minutes. Season with salt.',
      'Fry the eggs in the remaining oil in a separate pan.',
      'Turn off the heat under the sauce, add the chips and toss for 1 minute so they soften slightly but keep some crunch.',
      'Top with the eggs, cheese, remaining onion, sour cream and cilantro. Serve right away.'
    ]
  },
  {
    id: 'smashed-avocado-toast', name: 'Smashed avocado toast', origin: 'Australia', desc: 'Crisp toast piled with lemony smashed avocado',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'veggie'], prep: 5, cook: 5, serves: 2,
    ingredients: [
      [1, 'pc', 'ripe avocado', 'p'], [4, 'slices', 'bread or pandesal, split', 'k'], [0.5, 'pc', 'lemon or 2 calamansi', 'p'],
      [0.25, 'cup', 'kesong puti or feta, crumbled', 'd'], [null, '', 'chili flakes', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Toast the bread until golden and crisp.',
      'Scoop the avocado into a bowl, squeeze in the lemon and mash roughly with a fork. Season with salt and pepper.',
      'Pile the avocado on the toast and top with the cheese and a pinch of chili flakes.'
    ]
  },
  {
    id: 'gallo-pinto', name: 'Gallo pinto', origin: 'Costa Rica', desc: 'Leftover rice fried with beans, served with a fried egg',
    meal: ['breakfast'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 15, serves: 3,
    ingredients: [
      [3, 'cups', 'cooked rice, preferably day-old', 'k'], [1, 'can', 'black or red kidney beans, with a little liquid', 'k'],
      [1, 'pc', 'onion, chopped', 'p'], [0.5, 'pc', 'red bell pepper, chopped', 'p'], [2, 'cloves', 'garlic, minced', 'p'],
      [2, 'tbsp', 'Worcestershire sauce', 'k'], [2, 'tbsp', 'cooking oil', 'k'], [3, 'pcs', 'eggs', 'd'], [null, '', 'cilantro (wansoy)', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Saute the onion, bell pepper and garlic in the oil for 3 minutes until soft.',
      'Add the beans with about 1/4 cup of their liquid and simmer for 2 minutes.',
      'Add the rice and Worcestershire sauce. Stir and fry for 5 minutes until the rice is evenly tinted and hot. Season with salt and pepper.',
      'Push the rice aside, fry the eggs in the same pan and serve on top with cilantro.'
    ]
  },
  {
    id: 'chicken-quesadillas', name: 'Chicken quesadillas', origin: 'Mexico', desc: 'Crisp tortillas filled with spiced chicken and melted cheese',
    meal: ['main', 'merienda'], tags: ['easy'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [300, 'g', 'chicken breast, diced small', 'm'], [8, 'pcs', 'flour tortillas', 'k'], [1.5, 'cups', 'quick-melt or cheddar cheese, grated', 'd'],
      [0.5, 'pc', 'onion, chopped', 'p'], [0.5, 'pc', 'bell pepper, chopped', 'p'], [1, 'tsp', 'cumin', 'k'], [1, 'tsp', 'paprika', 'k'],
      [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'salsa or sour cream for serving', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Season the chicken with cumin, paprika, salt and pepper.',
      'Stir-fry the chicken in the oil over high heat for 5 minutes, add the onion and bell pepper and cook 2 minutes more.',
      'Scatter cheese and chicken over half of each tortilla and fold it over.',
      'Toast in a dry pan over medium heat for about 2 minutes per side, until crisp and the cheese melts.',
      'Cut into wedges and serve with salsa or sour cream.'
    ]
  },
  {
    id: 'ground-beef-tacos', name: 'Ground beef tacos', origin: 'Mexico', desc: 'Seasoned ground beef in tortillas with fresh toppings',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [500, 'g', 'ground beef', 'm'], [1, 'pc', 'onion, chopped', 'p'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'tbsp', 'chili powder or paprika', 'k'],
      [1, 'tsp', 'cumin', 'k'], [2, 'tbsp', 'tomato paste', 'k'], [0.33, 'cup', 'water', 'o'], [8, 'pcs', 'small tortillas or taco shells', 'k'],
      [2, 'cups', 'lettuce or cabbage, shredded', 'p'], [2, 'pcs', 'tomatoes, diced', 'p'], [0.5, 'cup', 'cheddar cheese, grated', 'd'],
      [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Brown the beef in the oil over high heat, breaking it up, for about 6 minutes. Drain excess fat.',
      'Add the onion and garlic and cook 2 minutes. Stir in the chili powder, cumin and tomato paste.',
      'Pour in the water and simmer for 5 minutes until saucy but not wet. Season with salt and pepper.',
      'Warm the tortillas in a dry pan and fill with beef, lettuce, tomato and cheese.'
    ]
  },
  {
    id: 'chicken-fajitas', name: 'Chicken fajitas', origin: 'Mexico', desc: 'Sizzling strips of chicken and peppers wrapped in tortillas',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [500, 'g', 'chicken breast, cut into strips', 'm'], [2, 'pcs', 'bell peppers, sliced', 'p'], [1, 'pc', 'onion, sliced', 'p'],
      [1, 'tsp', 'cumin', 'k'], [1, 'tsp', 'paprika', 'k'], [1, 'tsp', 'garlic powder', 'k'], [1, 'pc', 'lime or 3 calamansi', 'p'],
      [2, 'tbsp', 'cooking oil', 'k'], [8, 'pcs', 'flour tortillas', 'k'], [null, '', 'sour cream or salsa', 'd'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Toss the chicken with the cumin, paprika, garlic powder, salt, pepper and half the lime juice.',
      'Heat 1 tbsp oil in a wide pan until very hot. Sear the chicken for 5 to 6 minutes until browned and cooked through. Set aside.',
      'Add the remaining oil and cook the peppers and onion over high heat for 4 minutes so they char a little but stay crisp.',
      'Return the chicken, squeeze over the rest of the lime and toss.',
      'Serve in warm tortillas with sour cream or salsa.'
    ]
  },
  {
    id: 'sopa-de-fideo', name: 'Sopa de fideo', origin: 'Mexico', desc: 'Toasted thin noodles in a light tomato broth',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 5, cook: 20, serves: 4,
    ingredients: [
      [200, 'g', 'fideo or thin vermicelli (sotanghon-thin pasta), broken', 'k'], [3, 'pcs', 'tomatoes', 'p'], [0.5, 'pc', 'onion', 'p'],
      [2, 'cloves', 'garlic', 'p'], [5, 'cups', 'water', 'o'], [1, 'pc', 'chicken bouillon cube', 'k'], [2, 'tbsp', 'cooking oil', 'k'],
      [null, '', 'cilantro (wansoy) and lime', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Blend the tomatoes, onion and garlic with 1 cup of the water until smooth.',
      'Toast the noodles in the oil over medium heat, stirring, for 3 to 4 minutes until golden brown.',
      'Pour in the tomato mixture carefully, it will sputter, and cook for 2 minutes.',
      'Add the remaining water and the bouillon cube. Simmer for 8 to 10 minutes until the noodles are soft. Season with salt and pepper.',
      'Serve with cilantro and a squeeze of lime.'
    ]
  },
  {
    id: 'arroz-con-pollo', name: 'Arroz con pollo', origin: 'Colombia', desc: 'One-pot chicken and rice with peas, carrots and peppers',
    meal: ['main'], tags: ['onepot', 'lazy'], prep: 10, cook: 35, serves: 5,
    ingredients: [
      [600, 'g', 'chicken thigh fillets, cubed', 'm'], [2, 'cups', 'rice, rinsed', 'k'], [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'pc', 'red bell pepper, chopped', 'p'], [1, 'pc', 'carrot, diced', 'p'], [0.5, 'cup', 'frozen green peas', 'p'], [2, 'tbsp', 'tomato paste', 'k'],
      [1, 'tsp', 'cumin', 'k'], [1, 'tsp', 'ground turmeric or achuete powder', 'k'], [3, 'cups', 'water', 'o'], [1, 'pc', 'chicken bouillon cube', 'k'],
      [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Season the chicken with salt and pepper and brown it in the oil in a heavy pot for 5 minutes.',
      'Add the onion, garlic, bell pepper and carrot and cook for 3 minutes.',
      'Stir in the tomato paste, cumin, turmeric and rice and toast for 1 minute.',
      'Add the water and bouillon cube, bring to a boil, then cover and cook on low for 20 minutes.',
      'Scatter the peas on top, cover again and rest off the heat for 5 minutes. Fluff and serve.'
    ]
  },
  {
    id: 'lomo-saltado', name: 'Lomo saltado', origin: 'Peru', desc: 'Soy-glazed beef stir-fry with tomatoes, onions and fries',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 15, serves: 4,
    ingredients: [
      [500, 'g', 'beef sirloin, cut into strips', 'm'], [1, 'pc', 'red onion, cut into thick wedges', 'p'], [2, 'pcs', 'tomatoes, cut into wedges', 'p'],
      [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'green chili, sliced', 'p'], [3, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'vinegar', 'k'],
      [1, 'tsp', 'cumin', 'k'], [400, 'g', 'frozen french fries', 'k'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'cilantro (wansoy) or parsley', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Cook the fries in the oven, air fryer or oil according to the pack.',
      'Season the beef with cumin, salt and pepper. Sear in very hot oil in two batches, 2 minutes each. Set aside.',
      'In the same pan, stir-fry the onion, garlic and chili for 2 minutes. Add the tomatoes for 1 minute so they hold their shape.',
      'Return the beef, add the soy sauce and vinegar and toss for 1 minute.',
      'Fold in the fries, sprinkle with cilantro and serve with rice.'
    ]
  },
  {
    id: 'chimichurri-steak', name: 'Steak with chimichurri', origin: 'Argentina', desc: 'Pan-seared steak with a bright parsley and garlic sauce',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [500, 'g', 'flank steak or beef sirloin, about 2 cm thick', 'm'], [1, 'cup', 'fresh parsley, finely chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'tsp', 'dried oregano', 'k'], [0.5, 'tsp', 'chili flakes', 'k'], [3, 'tbsp', 'vinegar', 'k'], [0.33, 'cup', 'olive or cooking oil', 'k'],
      [1, 'tbsp', 'cooking oil for searing', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Mix the parsley, garlic, oregano, chili flakes, vinegar and olive oil with a good pinch of salt. Let it sit while you cook.',
      'Pat the steak dry and season well with salt and pepper.',
      'Heat a heavy pan until smoking. Sear the steak for 3 to 4 minutes per side for medium.',
      'Rest the steak for 5 minutes, then slice thinly against the grain.',
      'Spoon the chimichurri over and serve with rice or bread.'
    ]
  },
  {
    id: 'stovetop-mac-and-cheese', name: 'Stovetop mac and cheese', origin: 'USA', desc: 'Creamy one-pot macaroni with cheddar, no oven needed',
    meal: ['main', 'merienda'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 15, serves: 4,
    ingredients: [
      [250, 'g', 'elbow macaroni', 'k'], [2, 'cups', 'water', 'o'], [1.5, 'cups', 'fresh or evaporated milk', 'd'], [2, 'tbsp', 'butter', 'd'],
      [1.5, 'cups', 'cheddar or quick-melt cheese, grated', 'd'], [0.5, 'tsp', 'garlic powder', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Put the macaroni, water, milk and a pinch of salt in a pot and bring to a gentle boil.',
      'Simmer, stirring often so it does not stick, for 10 to 12 minutes until the pasta is tender and most of the liquid is absorbed.',
      'Turn off the heat. Stir in the butter, garlic powder and cheese until smooth and creamy.',
      'Season with pepper and serve hot. Add a splash of milk if it thickens too much.'
    ]
  },
  {
    id: 'sloppy-joes', name: 'Sloppy joes', origin: 'USA', desc: 'Sweet and tangy ground beef piled into soft buns',
    meal: ['main', 'merienda'], tags: ['easy', 'budget'], prep: 5, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'ground beef or pork', 'm'], [1, 'pc', 'onion, chopped', 'p'], [0.5, 'pc', 'bell pepper, chopped', 'p'], [3, 'cloves', 'garlic, minced', 'p'],
      [0.5, 'cup', 'ketchup', 'k'], [1, 'tbsp', 'Worcestershire sauce', 'k'], [1, 'tbsp', 'brown sugar', 'k'], [1, 'tsp', 'mustard', 'k'],
      [0.33, 'cup', 'water', 'o'], [4, 'pcs', 'burger buns or pandesal', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Brown the meat in a pan over high heat for 6 minutes, breaking it up. Drain excess fat.',
      'Add the onion, bell pepper and garlic and cook for 3 minutes.',
      'Stir in the ketchup, Worcestershire sauce, sugar, mustard and water. Simmer for 8 minutes until thick. Season with salt and pepper.',
      'Toast the buns lightly and spoon in the filling.'
    ]
  },
  {
    id: 'chili-con-carne', name: 'Chili con carne', origin: 'USA', desc: 'Hearty beef and bean chili simmered in one pot',
    meal: ['main'], tags: ['onepot', 'lazy', 'budget'], prep: 10, cook: 35, serves: 6,
    ingredients: [
      [500, 'g', 'ground beef', 'm'], [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'bell pepper, chopped', 'p'],
      [2, 'tbsp', 'chili powder or paprika', 'k'], [1, 'tsp', 'cumin', 'k'], [1, 'can', 'crushed tomatoes or tomato sauce (400 g)', 'k'],
      [1, 'can', 'red kidney beans, drained', 'k'], [1, 'cup', 'water', 'o'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'grated cheese and chopped onion', 'd'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Brown the beef in the oil in a heavy pot for 6 minutes.',
      'Add the onion, garlic and bell pepper and cook for 3 minutes. Stir in the chili powder and cumin for 30 seconds.',
      'Add the tomatoes, beans and water. Bring to a boil, then cover partly and simmer on low for 25 minutes, stirring now and then.',
      'Season with salt and pepper. Serve over rice with cheese and chopped onion.'
    ]
  },
  {
    id: 'jambalaya', name: 'Jambalaya', origin: 'USA', desc: 'Spicy Louisiana rice with chicken and smoked sausage',
    meal: ['main'], tags: ['onepot', 'lazy'], prep: 10, cook: 35, serves: 5,
    ingredients: [
      [300, 'g', 'chicken thigh fillets, cubed', 'm'], [200, 'g', 'smoked sausage or chorizo, sliced', 'm'], [1, 'pc', 'onion, chopped', 'p'],
      [1, 'pc', 'green bell pepper, chopped', 'p'], [2, 'stalks', 'celery, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [1.5, 'cups', 'rice, rinsed', 'k'],
      [1, 'can', 'diced tomatoes or tomato sauce (400 g)', 'k'], [2.5, 'cups', 'water', 'o'], [1, 'pc', 'chicken bouillon cube', 'k'], [2, 'tsp', 'paprika', 'k'],
      [0.5, 'tsp', 'cayenne or chili flakes', 'k'], [1, 'tsp', 'dried thyme or oregano', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Brown the sausage in the oil in a heavy pot for 3 minutes. Add the chicken and cook 4 minutes more.',
      'Add the onion, bell pepper, celery and garlic and cook for 3 minutes until soft.',
      'Stir in the paprika, cayenne, thyme and rice, then the tomatoes, water and bouillon cube.',
      'Bring to a boil, cover and cook on low for 20 to 22 minutes without stirring, until the rice is tender.',
      'Rest covered for 5 minutes, fluff and season with salt and pepper.'
    ]
  },
  {
    id: 'loco-moco', name: 'Loco moco', origin: 'USA (Hawaii)', desc: 'Rice topped with a burger patty, fried egg and brown gravy',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'ground beef', 'm'], [0.5, 'pc', 'onion, minced', 'p'], [4, 'pcs', 'eggs', 'd'], [4, 'cups', 'cooked rice', 'k'],
      [2, 'tbsp', 'butter', 'd'], [2, 'tbsp', 'all-purpose flour', 'k'], [1.5, 'cups', 'water', 'o'], [1, 'pc', 'beef bouillon cube', 'k'],
      [1, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'green onions', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Mix the beef with the onion, salt and pepper and shape into 4 flat patties.',
      'Fry the patties in the oil over medium-high heat for 4 minutes per side. Set aside.',
      'In the same pan, melt the butter, stir in the flour and cook for 1 minute. Whisk in the water, bouillon cube and soy sauce and simmer for 3 minutes until thick.',
      'Fry the eggs sunny side up.',
      'Serve each bowl of rice with a patty, gravy over it, an egg on top and green onions.'
    ]
  },
  {
    id: 'hawaiian-garlic-shrimp', name: 'Hawaiian garlic shrimp', origin: 'USA (Hawaii)', desc: 'Shell-on shrimp fried in lots of garlic butter, food truck style',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [500, 'g', 'medium shrimp, shell on, deveined', 's'], [1, 'head', 'garlic, minced', 'p'], [3, 'tbsp', 'butter', 'd'], [1, 'tbsp', 'cooking oil', 'k'],
      [2, 'tbsp', 'all-purpose flour', 'k'], [1, 'tsp', 'paprika', 'k'], [1, 'pc', 'lemon or 3 calamansi', 'p'], [null, '', 'green onions', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Toss the shrimp with the flour, paprika, salt and pepper.',
      'Heat the oil and half the butter in a wide pan. Fry the shrimp in one layer for 2 minutes per side until pink and crisp. Set aside.',
      'Lower the heat, add the remaining butter and the garlic and cook for 2 minutes until golden, not brown.',
      'Return the shrimp and toss to coat. Squeeze over the lemon and serve with rice and green onions.'
    ]
  },
  {
    id: 'galinhada', name: 'Galinhada', origin: 'Brazil', desc: 'Golden turmeric rice cooked with chicken in one pot',
    meal: ['main'], tags: ['onepot', 'lazy', 'budget'], prep: 10, cook: 35, serves: 5,
    ingredients: [
      [600, 'g', 'chicken thighs and drumsticks, chopped', 'm'], [2, 'cups', 'rice, rinsed', 'k'], [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [2, 'pcs', 'tomatoes, chopped', 'p'], [1.5, 'tsp', 'ground turmeric or luyang dilaw', 'k'], [3.5, 'cups', 'water', 'o'], [1, 'pc', 'chicken bouillon cube', 'k'],
      [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'parsley or green onions', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Season the chicken with salt and pepper and brown it in the oil in a heavy pot for 6 to 8 minutes.',
      'Add the onion, garlic and tomatoes and cook for 3 minutes until soft. Stir in the turmeric and rice.',
      'Pour in the water and bouillon cube and bring to a boil.',
      'Cover and cook on low for 20 minutes until the rice is tender and the chicken is cooked through.',
      'Rest for 5 minutes, then fluff and finish with parsley or green onions.'
    ]
  },
  {
    id: 'black-bean-soup', name: 'Cuban black bean soup', origin: 'Cuba', desc: 'Thick, cumin-scented black bean soup from canned beans',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [2, 'cans', 'black beans, with liquid', 'k'], [1, 'pc', 'onion, chopped', 'p'], [1, 'pc', 'green bell pepper, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'tsp', 'cumin', 'k'], [1, 'tsp', 'dried oregano', 'k'], [1, 'pc', 'bay leaf', 'k'], [2, 'cups', 'water', 'o'], [1, 'tbsp', 'vinegar', 'k'],
      [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'chopped onion for topping', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Saute the onion, bell pepper and garlic in the oil for 5 minutes until soft.',
      'Stir in the cumin and oregano, then add the beans with their liquid, the water and the bay leaf.',
      'Simmer for 15 minutes. Mash about a third of the beans against the side of the pot to thicken the soup.',
      'Stir in the vinegar and season with salt and pepper. Serve with chopped onion on top and rice on the side.'
    ]
  },
  {
    id: 'tallarines-verdes', name: 'Tallarines verdes', origin: 'Peru', desc: 'Spaghetti in a creamy spinach and basil sauce',
    meal: ['main'], tags: ['easy', 'veggie'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [400, 'g', 'spaghetti', 'k'], [2, 'cups', 'spinach or kangkong leaves', 'p'], [1, 'cup', 'fresh basil leaves', 'p'], [0.5, 'pc', 'onion', 'p'],
      [2, 'cloves', 'garlic', 'p'], [0.5, 'cup', 'evaporated milk', 'd'], [0.5, 'cup', 'kesong puti or queso fresco', 'd'], [2, 'tbsp', 'cooking oil', 'k'],
      [null, '', 'grated parmesan', 'd'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Cook the spaghetti in salted boiling water until al dente. Reserve 1/2 cup of the pasta water and drain.',
      'While it cooks, saute the onion and garlic in the oil for 3 minutes. Add the spinach and cook for 1 minute until wilted.',
      'Blend the spinach mixture with the basil, milk and cheese until smooth. Season with salt and pepper.',
      'Toss the spaghetti with the sauce over low heat, adding pasta water to loosen. Serve with parmesan.'
    ]
  },
  {
    id: 'chicken-tinga', name: 'Chicken tinga', origin: 'Mexico', desc: 'Shredded chicken in smoky tomato sauce for tacos or rice',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'chicken breast', 'm'], [3, 'pcs', 'tomatoes', 'p'], [1, 'pc', 'onion, sliced', 'p'], [3, 'cloves', 'garlic', 'p'],
      [1, 'tbsp', 'chipotle in adobo, or 1 tsp smoked paprika plus chili flakes', 'k'], [1, 'tsp', 'dried oregano', 'k'], [0.5, 'cup', 'water', 'o'],
      [1, 'tbsp', 'cooking oil', 'k'], [8, 'pcs', 'tortillas or tostadas', 'k'], [null, '', 'shredded cabbage and sour cream', 'p'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Blend the tomatoes, garlic, chipotle, oregano and water until smooth.',
      'Saute the onion in the oil for 3 minutes. Pour in the sauce and bring to a simmer.',
      'Add the whole chicken breasts, cover and simmer for 15 minutes, turning once, until cooked through.',
      'Shred the chicken in the pan with two forks and stir it into the sauce. Season with salt.',
      'Serve on tortillas or tostadas with cabbage and sour cream, or over rice.'
    ]
  },
  {
    id: 'moqueca', name: 'Moqueca', origin: 'Brazil', desc: 'Fish stewed with peppers and tomatoes in coconut milk',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'firm white fish fillet (cream dory or tanigue), cut into chunks', 's'], [1, 'pc', 'lime or 3 calamansi', 'p'], [1, 'pc', 'onion, sliced', 'p'],
      [1, 'pc', 'red bell pepper, sliced', 'p'], [2, 'pcs', 'tomatoes, sliced', 'p'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'tsp', 'paprika', 'k'],
      [1, 'can', 'coconut milk (400 ml)', 'k'], [2, 'tbsp', 'cooking oil', 'k'], [null, '', 'cilantro (wansoy)', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Season the fish with the lime juice, garlic, salt and pepper while you slice the vegetables.',
      'Heat the oil in a wide pot and cook the onion and bell pepper for 4 minutes. Add the tomatoes and paprika and cook 2 minutes more.',
      'Pour in the coconut milk and bring to a gentle simmer.',
      'Nestle the fish into the sauce, cover and simmer for 8 to 10 minutes until it flakes easily. Do not stir hard or it will break up.',
      'Taste for salt, scatter cilantro on top and serve with rice.'
    ]
  },
  {
    id: 'esquites', name: 'Esquites (Mexican corn cups)', origin: 'Mexico', desc: 'Buttery corn tossed with mayo, cheese, lime and chili',
    meal: ['merienda'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 10, serves: 4,
    ingredients: [
      [2, 'cans', 'whole kernel corn, drained, or 4 ears sweet corn, kernels cut off', 'k'], [1, 'tbsp', 'butter', 'd'], [3, 'tbsp', 'mayonnaise', 'k'],
      [0.33, 'cup', 'cotija or quick-melt cheese, grated', 'd'], [1, 'pc', 'lime or 3 calamansi', 'p'], [0.5, 'tsp', 'chili powder or chili flakes', 'k'],
      [null, '', 'cilantro (wansoy) or green onions', 'p'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Melt the butter in a pan over high heat. Add the corn and cook without stirring for 2 minutes, then stir and cook 5 minutes more until some kernels char.',
      'Take off the heat and stir in the mayonnaise and lime juice. Season with salt.',
      'Spoon into cups and top with cheese, chili powder and cilantro.'
    ]
  },
  {
    id: 'tuna-melt', name: 'Tuna melt', origin: 'USA', desc: 'Toasted tuna salad sandwich with melted cheese',
    meal: ['merienda', 'main'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [1, 'can', 'tuna flakes in water or oil, drained', 's'], [3, 'tbsp', 'mayonnaise', 'k'], [0.25, 'pc', 'onion, minced', 'p'], [1, 'tbsp', 'pickle relish', 'k'],
      [4, 'slices', 'bread', 'k'], [2, 'slices', 'cheddar or quick-melt cheese', 'd'], [1, 'tbsp', 'butter', 'd'], [null, '', 'pepper', 'k']
    ],
    steps: [
      'Mix the tuna, mayonnaise, onion, relish and pepper.',
      'Spread the tuna on two slices of bread, add a slice of cheese to each and close with the other slices.',
      'Butter the outsides and cook in a pan over medium-low heat for 3 to 4 minutes per side, pressing gently, until golden and the cheese melts.'
    ]
  },
  {
    id: 'nachos', name: 'Bean and cheese nachos', origin: 'Mexico', desc: 'Loaded tortilla chips with beans, cheese and salsa',
    meal: ['merienda'], tags: ['easy', 'lazy', 'veggie'], prep: 10, cook: 10, serves: 4,
    ingredients: [
      [1, 'pack', 'tortilla chips (about 200 g)', 'k'], [1, 'can', 'black or red kidney beans, drained', 'k'], [1.5, 'cups', 'cheddar or quick-melt cheese, grated', 'd'],
      [2, 'pcs', 'tomatoes, diced', 'p'], [0.5, 'pc', 'onion, diced', 'p'], [1, 'pc', 'green chili or jalapeno, sliced', 'p'], [1, 'pc', 'lime or 3 calamansi', 'p'],
      [null, '', 'sour cream', 'd'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Mix the tomatoes, onion, chili, lime juice and a pinch of salt for a quick salsa.',
      'Spread the chips on a baking tray or oven-safe plate. Scatter the beans and cheese over.',
      'Bake or toast at 200 C for 6 to 8 minutes until the cheese melts. A microwave works too, about 1 to 2 minutes.',
      'Top with the salsa and sour cream and eat right away.'
    ]
  },
  {
    id: 'brigadeiro', name: 'Brigadeiro', origin: 'Brazil', desc: 'Chocolate condensed milk fudge, eaten by the spoon or rolled into balls',
    meal: ['dessert', 'merienda'], tags: ['easy', 'budget'], prep: 5, cook: 15, serves: 6,
    ingredients: [
      [1, 'can', 'condensed milk (300 ml)', 'd'], [2, 'tbsp', 'cocoa powder', 'k'], [1, 'tbsp', 'butter', 'd'], [null, '', 'chocolate sprinkles', 'k']
    ],
    steps: [
      'Put the condensed milk, cocoa and butter in a nonstick pan over medium-low heat.',
      'Stir constantly for 10 to 12 minutes until thick and the mixture pulls away from the pan in one mass.',
      'Spoon into small cups and eat warm, or cool completely, roll into small balls with buttered hands and coat in sprinkles.'
    ]
  },
  {
    id: 'arroz-con-leche', name: 'Arroz con leche', origin: 'Mexico', desc: 'Creamy cinnamon rice pudding',
    meal: ['dessert', 'merienda'], tags: ['easy', 'budget', 'onepot'], prep: 5, cook: 30, serves: 5,
    ingredients: [
      [0.75, 'cup', 'rice, rinsed', 'k'], [2, 'cups', 'water', 'o'], [1, 'pc', 'cinnamon stick or 1 tsp ground cinnamon', 'k'], [2, 'cups', 'fresh or evaporated milk', 'd'],
      [0.5, 'can', 'condensed milk', 'd'], [1, 'pc', 'calamansi or lemon peel strip', 'p'], [0.25, 'cup', 'raisins (optional)', 'k'], [null, '', 'ground cinnamon for topping', 'k']
    ],
    steps: [
      'Simmer the rice in the water with the cinnamon and peel for 15 minutes until most of the water is absorbed.',
      'Add the milk and condensed milk and cook on low, stirring often, for 12 to 15 minutes until creamy and the rice is very soft.',
      'Stir in the raisins, remove the cinnamon stick and peel, and dust with ground cinnamon. Serve warm or chilled.'
    ]
  },
  {
    id: 'mug-brownie', name: 'Microwave mug brownie', origin: 'USA', desc: 'A single fudgy brownie made in a mug in two minutes',
    meal: ['dessert'], tags: ['easy', 'lazy', 'budget'], prep: 3, cook: 2, serves: 1,
    ingredients: [
      [4, 'tbsp', 'all-purpose flour', 'k'], [3, 'tbsp', 'sugar', 'k'], [2, 'tbsp', 'cocoa powder', 'k'], [null, '', 'pinch of salt', 'k'],
      [3, 'tbsp', 'milk', 'd'], [2, 'tbsp', 'cooking oil or melted butter', 'k'], [1, 'tbsp', 'chocolate chips (optional)', 'k']
    ],
    steps: [
      'Mix the flour, sugar, cocoa and salt in a large microwave-safe mug.',
      'Stir in the milk and oil until smooth, then drop the chocolate chips on top.',
      'Microwave on high for 60 to 90 seconds until the top looks set but the middle is still soft. Let it cool for 1 minute before eating.'
    ]
  },
  {
    id: 'bananas-foster', name: 'Bananas foster', origin: 'USA', desc: 'Bananas in buttery brown sugar caramel over ice cream',
    meal: ['dessert'], tags: ['easy'], prep: 5, cook: 10, serves: 4,
    ingredients: [
      [4, 'pcs', 'ripe saba or lakatan bananas, halved lengthwise', 'p'], [3, 'tbsp', 'butter', 'd'], [0.33, 'cup', 'brown sugar', 'k'],
      [0.5, 'tsp', 'ground cinnamon', 'k'], [2, 'tbsp', 'rum or 1 tsp vanilla (optional)', 'k'], [4, 'scoops', 'vanilla ice cream', 'd']
    ],
    steps: [
      'Melt the butter in a wide pan over medium heat and stir in the brown sugar and cinnamon until bubbling.',
      'Add the bananas cut side down and cook for 2 minutes per side until soft and glazed. Saba may need a minute longer.',
      'Take the pan off the heat and stir in the rum or vanilla, then return to the heat for 30 seconds.',
      'Spoon the bananas and sauce over ice cream and serve right away.'
    ]
  }
]
