// Recipe dataset, part G: Europe. Same format as parts A to D, plus origin.
// Ingredient format: [quantity, unit, name, category]
// Categories: m meat, s seafood, p produce, d eggs and dairy, k pantry, o other
// Tags: easy, lazy, budget, onepot, veggie   Meals: breakfast, main, merienda, dessert

export const recipesG = [
  {
    id: 'french-omelette', name: 'French omelette', origin: 'France', desc: 'Soft, buttery rolled omelette with chives',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 3, cook: 3, serves: 1,
    ingredients: [
      [3, 'pcs', 'eggs', 'd'], [1, 'tbsp', 'butter', 'd'], [1, 'tbsp', 'chives or green onion, finely chopped', 'p'],
      [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Beat the eggs with a pinch of salt until no streaks of white remain.',
      'Melt the butter in a small nonstick pan over medium heat until it foams.',
      'Pour in the eggs and stir quickly with a spatula while shaking the pan, about 1 minute, until softly set but still glossy on top.',
      'Stop stirring, scatter the chives, then roll the omelette toward the edge of the pan and tip it onto a plate seam side down.'
    ]
  },
  {
    id: 'strapatsada', name: 'Strapatsada', origin: 'Greece', desc: 'Eggs scrambled into fresh tomato sauce with feta',
    meal: ['breakfast'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 12, serves: 2,
    ingredients: [
      [3, 'pcs', 'ripe tomatoes, grated or finely chopped', 'p'], [4, 'pcs', 'eggs', 'd'], [50, 'g', 'feta or kesong puti, crumbled', 'd'],
      [2, 'tbsp', 'olive oil', 'k'], [0.5, 'tsp', 'dried oregano', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Heat the olive oil in a pan over medium heat and add the tomatoes with a pinch of salt.',
      'Cook for 6 to 8 minutes, stirring now and then, until most of the liquid has cooked off.',
      'Beat the eggs, pour them in and stir gently until just set, about 2 minutes.',
      'Take off the heat, crumble the feta over and finish with oregano and pepper. Serve with bread.'
    ]
  },
  {
    id: 'syrniki', name: 'Syrniki', origin: 'Ukraine', desc: 'Golden cottage cheese pancakes with honey or jam',
    meal: ['breakfast', 'dessert'], tags: ['easy', 'veggie'], prep: 10, cook: 12, serves: 3,
    ingredients: [
      [400, 'g', 'cottage cheese or ricotta, drained', 'd'], [1, 'pc', 'egg', 'd'], [2, 'tbsp', 'sugar', 'k'],
      [5, 'tbsp', 'all-purpose flour, plus extra for dusting', 'k'], [null, '', 'salt', 'k'], [2, 'tbsp', 'cooking oil', 'k'],
      [null, '', 'honey, jam or sour cream to serve', 'k']
    ],
    steps: [
      'Mash the cottage cheese with the egg, sugar and salt, then stir in the flour to make a soft dough.',
      'With floured hands, shape into 10 small patties about 1.5 cm thick and dust them with flour.',
      'Fry in the oil over medium-low heat for 3 minutes per side until golden. Work in batches so they do not crowd.',
      'Serve warm with honey, jam or sour cream.'
    ]
  },
  {
    id: 'bauernfruhstuck', name: "Farmer's breakfast", origin: 'Germany', desc: 'Crisp potatoes, bacon and onion bound with eggs',
    meal: ['breakfast', 'main'], tags: ['easy', 'budget', 'onepot'], prep: 10, cook: 20, serves: 3,
    ingredients: [
      [500, 'g', 'potatoes, boiled and sliced (leftovers are ideal)', 'p'], [150, 'g', 'bacon, chopped', 'm'], [1, 'pc', 'onion, sliced', 'p'],
      [5, 'pcs', 'eggs', 'd'], [1, 'tbsp', 'cooking oil', 'k'], [2, 'tbsp', 'green onion or parsley, chopped', 'p'],
      [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Cook the bacon in the oil in a large pan over medium heat until it renders its fat, about 4 minutes.',
      'Add the onion and potatoes and fry for 10 minutes, turning occasionally, until the potatoes are crisp at the edges.',
      'Beat the eggs with salt and pepper and pour over the potatoes.',
      'Cover and cook on low for 3 to 4 minutes until the eggs are set. Sprinkle with green onion and serve from the pan.'
    ]
  },
  {
    id: 'croque-monsieur', name: 'Croque monsieur', origin: 'France', desc: 'Toasted ham and cheese sandwich with a creamy top',
    meal: ['breakfast', 'merienda'], tags: ['easy'], prep: 10, cook: 12, serves: 2,
    ingredients: [
      [4, 'slices', 'white bread or tasty bread', 'k'], [4, 'slices', 'sweet ham', 'm'], [100, 'g', 'quick-melt or cheddar cheese, grated', 'd'],
      [1, 'tbsp', 'butter', 'd'], [1, 'tbsp', 'all-purpose flour', 'k'], [0.5, 'cup', 'milk', 'd'], [1, 'tsp', 'mustard', 'k'],
      [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Melt the butter in a small pot, stir in the flour for 1 minute, then whisk in the milk and simmer until thick, about 2 minutes. Season with salt and pepper.',
      'Spread mustard on 2 bread slices, top with ham and half the cheese, and close with the other slices.',
      'Toast the sandwiches in a dry pan over medium heat for 2 minutes per side.',
      'Spread the sauce on top, scatter the rest of the cheese, and broil or bake in an oven toaster for 4 to 5 minutes until bubbling and spotted brown.'
    ]
  },
  {
    id: 'spaghetti-aglio-olio', name: 'Spaghetti aglio e olio', origin: 'Italy', desc: 'Spaghetti tossed in garlic, chili and olive oil',
    meal: ['main'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 5, cook: 15, serves: 3,
    ingredients: [
      [300, 'g', 'spaghetti', 'k'], [6, 'cloves', 'garlic, thinly sliced', 'p'], [0.33, 'cup', 'olive oil', 'k'],
      [1, 'tsp', 'chili flakes or 2 siling labuyo, chopped', 'p'], [2, 'tbsp', 'parsley, chopped', 'p'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Boil the spaghetti in well-salted water until just al dente. Save 1 cup of the pasta water before draining.',
      'While the pasta cooks, warm the olive oil and garlic in a pan over low heat until the garlic turns pale gold, about 4 minutes. Do not let it brown.',
      'Add the chili, then the drained spaghetti and half a cup of the pasta water.',
      'Toss hard over medium heat for 1 minute until the oil and water turn into a light sauce. Add parsley and serve.'
    ]
  },
  {
    id: 'spaghetti-carbonara', name: 'Spaghetti carbonara', origin: 'Italy', desc: 'Silky egg and cheese sauce with crisp bacon, no cream',
    meal: ['main'], tags: ['easy'], prep: 5, cook: 15, serves: 3,
    ingredients: [
      [300, 'g', 'spaghetti', 'k'], [150, 'g', 'guanciale, pancetta or thick bacon, diced', 'm'], [3, 'pcs', 'egg yolks', 'd'],
      [1, 'pc', 'whole egg', 'd'], [60, 'g', 'pecorino or parmesan, finely grated', 'd'], [1, 'tsp', 'coarse black pepper', 'k'],
      [null, '', 'salt', 'k']
    ],
    steps: [
      'Boil the spaghetti in salted water until al dente. Save 1 cup of the pasta water.',
      'Meanwhile, fry the bacon in a dry pan over medium heat until crisp, about 6 minutes. Turn off the heat.',
      'Whisk the yolks, whole egg, cheese and pepper in a bowl.',
      'Add the drained pasta to the bacon pan off the heat, pour in the egg mixture and a splash of pasta water, and toss quickly until creamy. Add more water if it looks thick.'
    ]
  },
  {
    id: 'cacio-e-pepe', name: 'Cacio e pepe', origin: 'Italy', desc: 'Pasta with a creamy sauce of cheese and black pepper',
    meal: ['main'], tags: ['easy', 'lazy', 'veggie'], prep: 5, cook: 12, serves: 2,
    ingredients: [
      [200, 'g', 'spaghetti or tonnarelli', 'k'], [80, 'g', 'pecorino or parmesan, very finely grated', 'd'],
      [2, 'tsp', 'black peppercorns, freshly cracked', 'k'], [1, 'tbsp', 'butter', 'd'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Cook the pasta in less water than usual with a little salt, so the water gets starchy. Save 1 cup before draining.',
      'Toast the pepper in a wide pan over medium heat for 1 minute, then add the butter and a ladle of pasta water.',
      'Add the pasta and toss. Take the pan off the heat and wait 30 seconds.',
      'Add the cheese in handfuls with splashes of pasta water, tossing constantly, until it melts into a smooth sauce.'
    ]
  },
  {
    id: 'pasta-e-ceci', name: 'Pasta e ceci', origin: 'Italy', desc: 'Thick chickpea and pasta soup with garlic and rosemary',
    meal: ['main'], tags: ['easy', 'lazy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 25, serves: 4,
    ingredients: [
      [1, 'can', 'chickpeas (garbanzos), drained', 'k'], [150, 'g', 'small pasta (ditalini or elbow macaroni)', 'k'],
      [3, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, chopped', 'p'], [2, 'tbsp', 'tomato paste', 'k'],
      [1, 'tsp', 'dried rosemary', 'k'], [4, 'cups', 'water or broth', 'o'], [3, 'tbsp', 'olive oil', 'k'],
      [null, '', 'parmesan, salt and pepper', 'd']
    ],
    steps: [
      'Saute the onion and garlic in the olive oil for 3 minutes, then stir in the tomato paste and rosemary for 1 minute.',
      'Add the chickpeas and water, bring to a boil and simmer for 8 minutes. Mash about a third of the chickpeas against the pot to thicken.',
      'Add the pasta and cook, stirring often, until tender, about 10 minutes. Add a splash of water if it gets too thick.',
      'Season with salt and pepper and serve with grated parmesan and a drizzle of oil.'
    ]
  },
  {
    id: 'frittata', name: 'Vegetable frittata', origin: 'Italy', desc: 'Thick open omelette with potato, spinach and cheese',
    meal: ['main', 'breakfast'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [6, 'pcs', 'eggs', 'd'], [1, 'pc', 'potato, diced small', 'p'], [1, 'pc', 'onion, sliced', 'p'], [2, 'cups', 'spinach or kangkong leaves', 'p'],
      [50, 'g', 'cheese, grated', 'd'], [2, 'tbsp', 'olive oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Fry the potato in the oil in an ovenproof or nonstick pan over medium heat, covered, for 8 minutes until tender.',
      'Add the onion and cook 2 minutes, then the spinach until wilted.',
      'Beat the eggs with the cheese, salt and pepper and pour over the vegetables.',
      'Cook on low, covered, for 8 to 10 minutes until the top is just set. Slide out and cut into wedges.'
    ]
  },
  {
    id: 'pollo-al-ajillo', name: 'Garlic chicken', origin: 'Spain', desc: 'Chicken pieces browned with lots of garlic and white wine',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 25, serves: 4,
    ingredients: [
      [800, 'g', 'chicken thighs and wings, chopped into small pieces', 'm'], [1, 'head', 'garlic, cloves lightly crushed', 'p'],
      [0.5, 'cup', 'white wine or chicken broth', 'k'], [1, 'pc', 'bay leaf', 'k'], [3, 'tbsp', 'olive oil', 'k'],
      [2, 'tbsp', 'parsley, chopped', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Season the chicken with salt and pepper.',
      'Brown the chicken in the olive oil in a wide pan over medium-high heat, about 8 minutes, turning until golden all over.',
      'Push the chicken aside, add the garlic and bay leaf and fry for 2 minutes until fragrant.',
      'Pour in the wine, cover and simmer for 12 to 15 minutes until the chicken is cooked through and the sauce has reduced. Finish with parsley.'
    ]
  },
  {
    id: 'tortilla-espanola', name: 'Spanish potato omelette', origin: 'Spain', desc: 'Thick omelette of soft potatoes and onion',
    meal: ['main', 'merienda'], tags: ['budget', 'veggie'], prep: 10, cook: 30, serves: 4,
    ingredients: [
      [600, 'g', 'potatoes, peeled and thinly sliced', 'p'], [1, 'pc', 'onion, thinly sliced', 'p'], [6, 'pcs', 'eggs', 'd'],
      [0.5, 'cup', 'olive or cooking oil', 'k'], [1, 'tsp', 'salt', 'k']
    ],
    steps: [
      'Cook the potatoes and onion gently in the oil in a nonstick pan over medium-low heat, covered, for 15 to 20 minutes until soft but not browned.',
      'Drain the potatoes, keeping 1 tablespoon of the oil. Beat the eggs with the salt and fold in the potatoes.',
      'Heat the reserved oil in the pan, pour in the mixture and cook on low for 5 minutes until the edges set.',
      'Flip it onto a plate, slide it back into the pan and cook 3 more minutes. Serve warm or at room temperature in wedges.'
    ]
  },
  {
    id: 'caldo-verde', name: 'Caldo verde', origin: 'Portugal', desc: 'Potato and greens soup with slices of smoked sausage',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 10, cook: 25, serves: 4,
    ingredients: [
      [500, 'g', 'potatoes, peeled and diced', 'p'], [1, 'pc', 'onion, chopped', 'p'], [3, 'cloves', 'garlic, minced', 'p'],
      [150, 'g', 'chorizo or smoked sausage, sliced', 'm'], [3, 'cups', 'kale, pechay or malunggay leaves, finely shredded', 'p'],
      [5, 'cups', 'water', 'o'], [2, 'tbsp', 'olive oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Fry the sausage slices in the olive oil until browned. Remove and set aside.',
      'In the same pot, saute the onion and garlic for 3 minutes. Add the potatoes and water and simmer for 15 minutes until very soft.',
      'Mash or blend the potatoes into a smooth soup and season with salt and pepper.',
      'Stir in the greens and simmer for 3 minutes until tender. Serve topped with the sausage.'
    ]
  },
  {
    id: 'chorizo-garbanzos', name: 'Chorizo with chickpeas', origin: 'Spain', desc: 'Smoky chorizo and chickpeas in a quick tomato stew',
    meal: ['main'], tags: ['easy', 'lazy', 'onepot'], prep: 5, cook: 20, serves: 3,
    ingredients: [
      [150, 'g', 'chorizo, sliced', 'm'], [1, 'can', 'chickpeas (garbanzos), drained', 'k'], [1, 'pc', 'onion, chopped', 'p'],
      [3, 'cloves', 'garlic, minced', 'p'], [1, 'cup', 'tomato sauce', 'k'], [1, 'tsp', 'paprika', 'k'], [0.5, 'cup', 'water', 'o'],
      [1, 'tbsp', 'olive oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Fry the chorizo in the oil over medium heat for 3 minutes until it releases its red oil.',
      'Add the onion and garlic and cook for 3 minutes until soft. Stir in the paprika.',
      'Add the chickpeas, tomato sauce and water. Simmer for 10 to 12 minutes until thick.',
      'Season and serve with rice or crusty bread.'
    ]
  },
  {
    id: 'swedish-meatballs', name: 'Swedish meatballs', origin: 'Sweden', desc: 'Small meatballs in a creamy brown gravy',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'ground pork and beef', 'm'], [1, 'pc', 'onion, grated', 'p'], [1, 'pc', 'egg', 'd'], [0.33, 'cup', 'breadcrumbs', 'k'],
      [2, 'tbsp', 'butter', 'd'], [2, 'tbsp', 'all-purpose flour', 'k'], [1.5, 'cups', 'beef broth', 'k'], [0.5, 'cup', 'all-purpose cream', 'd'],
      [1, 'tbsp', 'soy sauce', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Mix the meat, onion, egg, breadcrumbs, salt and pepper and roll into small balls about 3 cm across.',
      'Brown the meatballs in the butter over medium heat for 8 minutes, turning, until cooked through. Set aside.',
      'Stir the flour into the pan fat for 1 minute, then whisk in the broth and soy sauce and simmer until thickened.',
      'Stir in the cream, return the meatballs and simmer 3 minutes. Serve with mashed potatoes and a little jam if you like.'
    ]
  },
  {
    id: 'currywurst', name: 'Currywurst', origin: 'Germany', desc: 'Fried sausages in a sweet curry ketchup sauce',
    meal: ['main', 'merienda'], tags: ['easy', 'lazy'], prep: 5, cook: 15, serves: 3,
    ingredients: [
      [6, 'pcs', 'bratwurst or jumbo hotdogs', 'm'], [1, 'pc', 'onion, finely chopped', 'p'], [1, 'cup', 'banana or tomato ketchup', 'k'],
      [2, 'tsp', 'curry powder, plus extra to dust', 'k'], [1, 'tsp', 'paprika', 'k'], [1, 'tbsp', 'Worcestershire sauce', 'k'],
      [0.33, 'cup', 'water', 'o'], [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Pan-fry the sausages in the oil over medium heat for 8 to 10 minutes until browned all over.',
      'In a small pot, soften the onion in a little oil for 3 minutes, then add the curry powder and paprika and stir for 30 seconds.',
      'Add the ketchup, Worcestershire sauce and water and simmer for 5 minutes.',
      'Slice the sausages, pour the sauce over, dust with more curry powder and serve with fries or bread.'
    ]
  },
  {
    id: 'chicken-paprikash', name: 'Chicken paprikash', origin: 'Hungary', desc: 'Chicken braised in a creamy paprika and onion sauce',
    meal: ['main'], tags: ['onepot', 'lazy'], prep: 10, cook: 35, serves: 4,
    ingredients: [
      [800, 'g', 'chicken thighs and legs', 'm'], [2, 'pcs', 'onions, chopped', 'p'], [2, 'tbsp', 'sweet paprika', 'k'],
      [1, 'pc', 'red bell pepper, sliced', 'p'], [1, 'pc', 'tomato, chopped', 'p'], [1, 'cup', 'chicken broth', 'k'],
      [0.5, 'cup', 'sour cream or all-purpose cream', 'd'], [1, 'tbsp', 'all-purpose flour', 'k'], [2, 'tbsp', 'cooking oil', 'k'],
      [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Season the chicken and brown it in the oil, skin side down, for 5 minutes. Set aside.',
      'Cook the onions in the same pot for 5 minutes until soft. Take the pot off the heat and stir in the paprika so it does not burn.',
      'Add the bell pepper, tomato, broth and chicken. Cover and simmer for 25 minutes until the chicken is tender.',
      'Mix the cream with the flour, stir it into the sauce and simmer 2 minutes until thick. Serve with rice or noodles.'
    ]
  },
  {
    id: 'bangers-and-mash', name: 'Bangers and mash', origin: 'UK', desc: 'Sausages on mashed potatoes with onion gravy',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 25, serves: 4,
    ingredients: [
      [8, 'pcs', 'pork sausages or skinless longganisa', 'm'], [1, 'kg', 'potatoes, peeled and quartered', 'p'], [2, 'tbsp', 'butter', 'd'],
      [0.5, 'cup', 'milk', 'd'], [2, 'pcs', 'onions, sliced', 'p'], [1, 'tbsp', 'all-purpose flour', 'k'], [1.5, 'cups', 'beef broth', 'k'],
      [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Boil the potatoes in salted water for 15 to 20 minutes until soft. Drain and mash with the butter and warm milk. Season.',
      'Meanwhile, fry the sausages in the oil over medium heat for 12 minutes, turning, until browned and cooked through. Set aside.',
      'Cook the onions in the same pan for 8 minutes until golden. Stir in the flour, then the broth, and simmer until thick.',
      'Serve the sausages on the mash with the onion gravy poured over.'
    ]
  },
  {
    id: 'moules-marinieres', name: 'Mussels in white wine', origin: 'Belgium', desc: 'Steamed mussels in garlic, butter and white wine',
    meal: ['main'], tags: ['easy', 'lazy', 'budget', 'onepot'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [1, 'kg', 'mussels (tahong), scrubbed and beards removed', 's'], [2, 'tbsp', 'butter', 'd'], [1, 'pc', 'onion, finely chopped', 'p'],
      [4, 'cloves', 'garlic, minced', 'p'], [0.5, 'cup', 'white wine or broth', 'k'], [2, 'tbsp', 'parsley, chopped', 'p'],
      [null, '', 'pepper', 'k']
    ],
    steps: [
      'Throw away any mussels that are cracked or stay open when tapped.',
      'Melt the butter in a large pot and cook the onion and garlic over medium heat for 3 minutes until soft.',
      'Add the wine and bring to a boil, then add the mussels and cover tightly.',
      'Steam for 4 to 5 minutes, shaking the pot once, until the shells open. Discard any that stay shut. Add parsley and pepper and serve with bread for the broth.'
    ]
  },
  {
    id: 'beef-stroganoff', name: 'Beef stroganoff', origin: 'Russia', desc: 'Strips of beef and mushrooms in a creamy sauce',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'beef sirloin, cut into thin strips', 'm'], [200, 'g', 'button mushrooms, sliced', 'p'], [1, 'pc', 'onion, sliced', 'p'],
      [2, 'cloves', 'garlic, minced', 'p'], [1, 'tbsp', 'all-purpose flour', 'k'], [1, 'cup', 'beef broth', 'k'],
      [0.5, 'cup', 'sour cream or all-purpose cream', 'd'], [1, 'tsp', 'mustard', 'k'], [2, 'tbsp', 'butter', 'd'],
      [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Season the beef and sear it in half the butter over high heat for 2 minutes, in batches. Set aside.',
      'Add the rest of the butter and cook the onion, garlic and mushrooms for 6 minutes until browned.',
      'Stir in the flour, then the broth and mustard, and simmer for 5 minutes until thick.',
      'Lower the heat, stir in the cream and the beef with its juices, and warm through without boiling. Serve over rice or egg noodles.'
    ]
  },
  {
    id: 'chicken-piccata', name: 'Chicken piccata', origin: 'Italy', desc: 'Thin chicken cutlets in a lemon, butter and caper sauce',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [2, 'pcs', 'chicken breasts, halved horizontally and pounded thin', 'm'], [0.33, 'cup', 'all-purpose flour', 'k'],
      [3, 'tbsp', 'butter', 'd'], [1, 'tbsp', 'olive oil', 'k'], [0.5, 'cup', 'chicken broth', 'k'], [1, 'pc', 'lemon, juiced', 'p'],
      [2, 'tbsp', 'capers, rinsed', 'k'], [2, 'tbsp', 'parsley, chopped', 'p'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Season the chicken with salt and pepper and dredge lightly in the flour.',
      'Fry in the oil and 1 tablespoon of butter over medium-high heat for 3 minutes per side until golden and cooked through. Set aside.',
      'Add the broth, lemon juice and capers to the pan and boil for 2 minutes, scraping up the browned bits.',
      'Turn off the heat, swirl in the remaining butter, and pour the sauce over the chicken. Top with parsley.'
    ]
  },
  {
    id: 'horiatiki', name: 'Greek salad', origin: 'Greece', desc: 'Tomato, cucumber, onion and olives with a slab of feta',
    meal: ['main', 'merienda'], tags: ['easy', 'lazy', 'veggie'], prep: 10, cook: 0, serves: 3,
    ingredients: [
      [3, 'pcs', 'ripe tomatoes, cut into wedges', 'p'], [1, 'pc', 'cucumber, sliced thick', 'p'], [1, 'pc', 'red onion, thinly sliced', 'p'],
      [1, 'pc', 'green bell pepper, sliced', 'p'], [0.33, 'cup', 'black olives', 'k'], [150, 'g', 'feta or kesong puti', 'd'],
      [3, 'tbsp', 'olive oil', 'k'], [1, 'tsp', 'dried oregano', 'k'], [1, 'tbsp', 'vinegar', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Put the tomatoes, cucumber, onion and bell pepper in a wide bowl and season with salt.',
      'Scatter the olives over and place the feta on top in one piece.',
      'Drizzle with the olive oil and vinegar and sprinkle the oregano over everything.',
      'Serve right away with bread to soak up the juices.'
    ]
  },
  {
    id: 'chicken-souvlaki', name: 'Chicken souvlaki', origin: 'Greece', desc: 'Lemon and oregano chicken skewers with garlic yogurt',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 12, serves: 4,
    ingredients: [
      [600, 'g', 'chicken thigh fillets, cubed', 'm'], [3, 'tbsp', 'olive oil', 'k'], [1, 'pc', 'lemon, juiced', 'p'],
      [3, 'cloves', 'garlic, minced', 'p'], [2, 'tsp', 'dried oregano', 'k'], [1, 'cup', 'plain yogurt', 'd'],
      [0.5, 'pc', 'cucumber, grated and squeezed', 'p'], [4, 'pcs', 'pita bread or tortillas', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Toss the chicken with the oil, lemon juice, two thirds of the garlic, the oregano, salt and pepper. Let it sit for 10 minutes.',
      'Mix the yogurt, cucumber, the rest of the garlic and a pinch of salt for the sauce.',
      'Thread the chicken onto skewers and cook on a hot grill pan for 10 to 12 minutes, turning, until charred and cooked through.',
      'Serve with warm pita, the yogurt sauce and sliced tomato and onion.'
    ]
  },
  {
    id: 'patatas-bravas', name: 'Patatas bravas', origin: 'Spain', desc: 'Crisp fried potatoes with spicy tomato sauce and garlic mayo',
    meal: ['merienda'], tags: ['budget', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [700, 'g', 'potatoes, cut into bite-size cubes', 'p'], [1, 'cup', 'cooking oil', 'k'], [0.5, 'cup', 'tomato sauce', 'k'],
      [1, 'tsp', 'paprika', 'k'], [0.5, 'tsp', 'chili flakes or cayenne', 'k'], [0.33, 'cup', 'mayonnaise', 'k'],
      [1, 'cloves', 'garlic, grated', 'p'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Par-boil the potatoes in salted water for 5 minutes, drain well and let them steam dry.',
      'Fry them in the hot oil for 10 to 12 minutes, turning, until deep golden and crisp. Drain and salt.',
      'Simmer the tomato sauce with the paprika and chili for 3 minutes. Mix the mayonnaise with the garlic.',
      'Pile the potatoes on a plate and spoon both sauces over the top.'
    ]
  },
  {
    id: 'bruschetta', name: 'Tomato bruschetta', origin: 'Italy', desc: 'Garlic-rubbed toast piled with fresh tomato and basil',
    meal: ['merienda'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 10, cook: 5, serves: 4,
    ingredients: [
      [1, 'pc', 'baguette or pandesal, sliced', 'k'], [4, 'pcs', 'ripe tomatoes, diced', 'p'], [1, 'cloves', 'garlic, halved', 'p'],
      [0.25, 'cup', 'basil leaves, torn', 'p'], [3, 'tbsp', 'olive oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Mix the tomatoes, basil, 2 tablespoons of olive oil, salt and pepper and let it stand while you toast the bread.',
      'Toast the bread slices in a pan or oven toaster for 2 to 3 minutes until crisp and golden.',
      'Rub each warm toast with the cut side of the garlic.',
      'Spoon the tomato mixture on top, drizzle with the rest of the oil and eat right away.'
    ]
  },
  {
    id: 'welsh-rarebit', name: 'Welsh rarebit', origin: 'UK', desc: 'Toast topped with a tangy melted cheese sauce',
    meal: ['merienda', 'breakfast'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [4, 'slices', 'thick bread', 'k'], [150, 'g', 'cheddar or quick-melt cheese, grated', 'd'], [1, 'tbsp', 'butter', 'd'],
      [1, 'tbsp', 'all-purpose flour', 'k'], [0.25, 'cup', 'milk or beer', 'd'], [1, 'tsp', 'mustard', 'k'],
      [1, 'tsp', 'Worcestershire sauce', 'k'], [null, '', 'pepper', 'k']
    ],
    steps: [
      'Toast the bread lightly on both sides.',
      'Melt the butter in a small pot, stir in the flour for 1 minute, then add the milk and stir until thick.',
      'Take it off the heat and stir in the cheese, mustard, Worcestershire sauce and pepper until smooth.',
      'Spread thickly on the toast and broil or bake in an oven toaster for 3 to 4 minutes until bubbling and browned.'
    ]
  },
  {
    id: 'french-crepes', name: 'French crepes', origin: 'France', desc: 'Thin pancakes with sugar and lemon or chocolate spread',
    meal: ['dessert', 'breakfast'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [1, 'cup', 'all-purpose flour', 'k'], [2, 'pcs', 'eggs', 'd'], [1.25, 'cups', 'milk', 'd'], [2, 'tbsp', 'butter, melted, plus more for the pan', 'd'],
      [1, 'tbsp', 'sugar', 'k'], [null, '', 'salt', 'k'], [null, '', 'sugar and calamansi or chocolate spread to serve', 'k']
    ],
    steps: [
      'Whisk the flour, sugar, salt and eggs, then slowly whisk in the milk and melted butter until smooth and thin like cream.',
      'Heat a nonstick pan over medium heat and brush with a little butter.',
      'Pour in about 3 tablespoons of batter and swirl to coat the pan thinly. Cook 1 minute until the edges lift, flip and cook 30 seconds.',
      'Stack the crepes as you go. Fill with sugar and a squeeze of calamansi, or chocolate spread, and fold into quarters.'
    ]
  },
  {
    id: 'affogato', name: 'Affogato', origin: 'Italy', desc: 'Vanilla ice cream drowned in hot espresso',
    meal: ['dessert'], tags: ['easy', 'lazy', 'veggie'], prep: 3, cook: 2, serves: 2,
    ingredients: [
      [2, 'scoops', 'vanilla ice cream', 'd'], [0.33, 'cup', 'hot espresso or strong instant coffee', 'k'],
      [null, '', 'chocolate shavings or crushed biscuits', 'k']
    ],
    steps: [
      'Put a scoop of ice cream into each small glass or cup.',
      'Make the espresso, or dissolve 2 teaspoons of instant coffee in 3 tablespoons of hot water per serving.',
      'Pour the hot coffee over the ice cream at the table and top with chocolate or crushed biscuits. Eat right away.'
    ]
  },
  {
    id: 'eton-mess', name: 'Eton mess', origin: 'UK', desc: 'Crushed meringue, whipped cream and fresh berries',
    meal: ['dessert'], tags: ['easy', 'lazy', 'veggie'], prep: 10, cook: 0, serves: 4,
    ingredients: [
      [1, 'cup', 'whipping cream, chilled', 'd'], [1, 'tbsp', 'sugar', 'k'], [6, 'pcs', 'store-bought meringues or merengue', 'k'],
      [250, 'g', 'strawberries or ripe mango, chopped', 'p']
    ],
    steps: [
      'Whip the cream with the sugar until it holds soft peaks.',
      'Crush the meringues roughly into bite-size pieces.',
      'Gently fold the meringue and most of the fruit into the cream, leaving streaks.',
      'Spoon into glasses, top with the rest of the fruit and serve straight away so the meringue stays crisp.'
    ]
  },
  {
    id: 'churros', name: 'Churros with chocolate', origin: 'Spain', desc: 'Crisp fried dough sticks with a thick chocolate dip',
    meal: ['dessert', 'merienda'], tags: ['budget', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [1, 'cup', 'water', 'o'], [1, 'cup', 'all-purpose flour', 'k'], [1, 'tbsp', 'sugar', 'k'], [0.25, 'tsp', 'salt', 'k'],
      [1, 'tbsp', 'butter', 'd'], [2, 'cups', 'cooking oil, for frying', 'k'], [0.33, 'cup', 'sugar mixed with 1 tsp cinnamon', 'k'],
      [100, 'g', 'dark chocolate or tablea', 'k'], [0.75, 'cup', 'milk', 'd']
    ],
    steps: [
      'Bring the water, butter, sugar and salt to a boil. Dump in the flour and stir hard for 1 minute until it forms a smooth ball. Let it cool 5 minutes.',
      'Spoon the dough into a piping bag with a star tip, or a thick plastic bag with the corner cut.',
      'Pipe 10 cm lengths into the hot oil and fry 3 to 4 minutes, turning, until deep golden. Drain and roll in the cinnamon sugar.',
      'Heat the milk with the chocolate, stirring, until melted and thick. Serve hot for dipping.'
    ]
  }
]
