// Recipe dataset, part B. Same format as recipes-a.js.

export const recipesB = [
  {
    id: 'laing', name: 'Laing', desc: 'Dried taro leaves in spicy coconut milk',
    meal: ['main'], tags: ['veggie', 'onepot', 'lazy'], prep: 10, cook: 60, serves: 5,
    ingredients: [
      [100, 'g', 'dried taro leaves', 'p'], [4, 'cups', 'coconut milk', 'k'], [1, 'cup', 'coconut cream', 'k'],
      [150, 'g', 'pork belly, small strips (optional)', 'm'], [2, 'tbsp', 'bagoong alamang', 'k'], [1, 'thumb', 'ginger, minced', 'p'],
      [6, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, chopped', 'p'], [5, 'pcs', 'siling labuyo', 'p']
    ],
    steps: [
      'Put the coconut milk, pork, garlic, onion, ginger and shrimp paste in a pot and bring to a boil.',
      'Add the dried taro leaves on top. Do not stir; let them soak and soften for about 15 minutes.',
      'Once the leaves are soft, stir gently and simmer for 30 to 40 minutes until most of the liquid is absorbed.',
      'Add the coconut cream and chili and cook until thick and oily.'
    ]
  },
  {
    id: 'ginataang-kalabasa', name: 'Ginataang kalabasa at sitaw', desc: 'Squash and string beans in coconut milk',
    meal: ['main'], tags: ['easy', 'budget', 'veggie', 'onepot'], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'squash (kalabasa), cubed', 'p'], [1, 'bunch', 'string beans, cut', 'p'], [2, 'cups', 'coconut milk', 'k'],
      [200, 'g', 'shrimp or pork (optional)', 's'], [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'tbsp', 'bagoong or fish sauce', 'k']
    ],
    steps: [
      'Sauté the garlic and onion. Add the shrimp or pork if using and cook briefly.',
      'Add the coconut milk and bring to a gentle boil.',
      'Add the squash and simmer until almost tender, about 10 minutes.',
      'Add the string beans and cook for 5 minutes more. Season with bagoong or fish sauce.'
    ]
  },
  {
    id: 'pinakbet', name: 'Pinakbet', desc: 'Mixed vegetables with shrimp paste',
    meal: ['main'], tags: ['veggie', 'budget', 'onepot'], prep: 15, cook: 25, serves: 4,
    ingredients: [
      [150, 'g', 'pork belly, small cubes', 'm'], [1, 'pc', 'ampalaya (bitter gourd), sliced', 'p'], [2, 'pcs', 'eggplant, sliced', 'p'],
      [200, 'g', 'squash, cubed', 'p'], [1, 'bunch', 'string beans, cut', 'p'], [8, 'pcs', 'okra', 'p'],
      [2, 'pcs', 'tomatoes, chopped', 'p'], [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [2, 'tbsp', 'bagoong (shrimp or fish paste)', 'k'], [1, 'cup', 'water', 'o']
    ],
    steps: [
      'Cook the pork in a pan until it renders fat and browns.',
      'Add the garlic, onion and tomatoes and cook until soft. Stir in the bagoong.',
      'Add the water and squash and simmer for 5 minutes.',
      'Add the remaining vegetables and cover. Cook for 8 to 10 minutes, shaking the pan instead of stirring so the vegetables keep their shape.'
    ]
  },
  {
    id: 'ginisang-monggo', name: 'Ginisang monggo', desc: 'Mung bean stew with greens',
    meal: ['main'], tags: ['budget', 'veggie', 'onepot', 'lazy'], prep: 10, cook: 60, serves: 5,
    ingredients: [
      [1, 'cup', 'dried mung beans', 'k'], [6, 'cups', 'water', 'o'], [150, 'g', 'pork, small cubes (or chicharon)', 'm'],
      [2, 'pcs', 'tomatoes, chopped', 'p'], [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'cup', 'malunggay or spinach leaves', 'p'], [2, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Boil the mung beans in the water for 40 minutes or until soft and splitting.',
      'In another pan, brown the pork, then sauté the garlic, onion and tomatoes until soft.',
      'Pour the cooked beans into the pan and simmer for 10 minutes, adding water if too thick.',
      'Season with fish sauce and stir in the leaves just before serving.'
    ]
  },
  {
    id: 'chopsuey', name: 'Chopsuey', desc: 'Stir-fried mixed vegetables',
    meal: ['main'], tags: ['easy', 'quick', 'veggie'], prep: 15, cook: 15, serves: 4,
    ingredients: [
      [200, 'g', 'chicken or pork, thin slices', 'm'], [100, 'g', 'shrimp, peeled', 's'], [1, 'pc', 'carrot, sliced', 'p'],
      [1, 'cup', 'cauliflower or broccoli florets', 'p'], [1, 'cup', 'snow peas', 'p'], [0.25, 'head', 'cabbage, chopped', 'p'],
      [1, 'pc', 'bell pepper, sliced', 'p'], [8, 'pcs', 'quail eggs, boiled (optional)', 'd'], [2, 'tbsp', 'oyster sauce', 'k'],
      [1, 'tbsp', 'cornstarch in 0.5 cup water', 'k'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, sliced', 'p']
    ],
    steps: [
      'Sauté the garlic and onion, then add the meat and cook until no longer pink. Add the shrimp.',
      'Add the carrot and cauliflower first and stir-fry for 2 minutes.',
      'Add the snow peas, bell pepper and cabbage and stir-fry for 2 more minutes.',
      'Add the oyster sauce and cornstarch slurry and toss until glossy. Fold in the quail eggs.'
    ]
  },
  {
    id: 'ginisang-ampalaya', name: 'Ginisang ampalaya', desc: 'Bitter gourd sautéed with egg',
    meal: ['main'], tags: ['easy', 'quick', 'budget', 'veggie'], prep: 15, cook: 10, serves: 3,
    ingredients: [
      [2, 'pcs', 'ampalaya (bitter gourd)', 'p'], [2, 'pcs', 'eggs, beaten', 'd'], [1, 'pc', 'tomato, chopped', 'p'],
      [1, 'pc', 'onion, sliced', 'p'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'tbsp', 'salt (for soaking)', 'k'], [1, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Halve the ampalaya, scoop out the seeds and slice thinly. Rub with salt, leave 10 minutes, then squeeze and rinse to reduce the bitterness.',
      'Sauté the garlic, onion and tomato until soft.',
      'Add the ampalaya and cook for 2 to 3 minutes; keep it a little crunchy.',
      'Pour in the eggs and fish sauce. Let them set for a few seconds, then stir gently.'
    ]
  },
  {
    id: 'giniling', name: 'Pork giniling', desc: 'Ground pork with potatoes, carrots and raisins',
    meal: ['main'], tags: ['easy', 'quick', 'budget', 'onepot', 'lazy'], prep: 10, cook: 25, serves: 4,
    ingredients: [
      [500, 'g', 'ground pork', 'm'], [1, 'pc', 'potato, small dice', 'p'], [1, 'pc', 'carrot, small dice', 'p'],
      [0.25, 'cup', 'raisins', 'k'], [0.5, 'cup', 'green peas', 'p'], [1, 'can', 'tomato sauce (225 g)', 'k'],
      [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'tbsp', 'fish sauce', 'k'], [0.5, 'cup', 'water', 'o']
    ],
    steps: [
      'Sauté the garlic and onion, add the ground pork and cook until browned.',
      'Add the tomato sauce, water and fish sauce. Simmer for 5 minutes.',
      'Add the potato and carrot and cook until tender, about 10 minutes.',
      'Stir in the peas and raisins and cook for 2 minutes. Season with salt and pepper.'
    ]
  },
  {
    id: 'pinoy-fried-chicken', name: 'Pinoy fried chicken', desc: 'Calamansi and garlic marinated fried chicken',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 25, serves: 4,
    ingredients: [
      [1, 'kg', 'chicken, cut into pieces', 'm'], [3, 'tbsp', 'calamansi juice', 'p'], [2, 'tbsp', 'fish sauce', 'k'],
      [5, 'cloves', 'garlic, minced', 'p'], [1, 'cup', 'flour', 'k'], [0.25, 'cup', 'cornstarch', 'k'], [null, '', 'oil for frying', 'k']
    ],
    steps: [
      'Marinate the chicken in calamansi, fish sauce, garlic and pepper for at least an hour.',
      'Mix the flour, cornstarch, salt and pepper. Dredge each piece well.',
      'Fry in oil at medium heat for 12 to 15 minutes, turning, until golden and cooked through.',
      'Drain on a rack and serve with banana ketchup or gravy.'
    ]
  },
  {
    id: 'chicken-inasal', name: 'Chicken inasal', desc: 'Grilled chicken with lemongrass and annatto',
    meal: ['main'], tags: [], prep: 20, cook: 30, serves: 4,
    ingredients: [
      [1, 'kg', 'chicken leg quarters', 'm'], [0.5, 'cup', 'coconut or cane vinegar', 'k'], [0.25, 'cup', 'calamansi juice', 'p'],
      [3, 'stalks', 'lemongrass, pounded and chopped', 'p'], [1, 'thumb', 'ginger, grated', 'p'], [1, 'head', 'garlic, minced', 'p'],
      [2, 'tbsp', 'brown sugar', 'k'], [0.25, 'cup', 'annatto oil', 'k'], [2, 'tbsp', 'butter, melted', 'd']
    ],
    steps: [
      'Combine the vinegar, calamansi, lemongrass, ginger, garlic, sugar, salt and pepper. Marinate the chicken overnight.',
      'Mix the annatto oil with melted butter and a pinch of salt for basting.',
      'Grill the chicken over medium coals, turning often, for about 30 minutes.',
      'Baste generously with the annatto butter while grilling. Serve with rice, extra annatto oil and soy-calamansi dip.'
    ]
  },
  {
    id: 'paksiw-na-isda', name: 'Paksiw na isda', desc: 'Fish simmered in vinegar and ginger',
    meal: ['main'], tags: ['easy', 'quick', 'budget', 'onepot', 'lazy'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [1, 'kg', 'fish (galunggong or bangus), cleaned', 's'], [0.75, 'cup', 'cane vinegar', 'k'], [0.75, 'cup', 'water', 'o'],
      [1, 'thumb', 'ginger, sliced', 'p'], [6, 'cloves', 'garlic, crushed', 'p'], [1, 'pc', 'onion, sliced', 'p'],
      [1, 'pc', 'eggplant, sliced', 'p'], [1, 'pc', 'ampalaya, sliced (optional)', 'p'], [3, 'pcs', 'long green chili', 'p'], [1, 'tsp', 'peppercorns', 'k']
    ],
    steps: [
      'Line a pot with the ginger, garlic and onion. Arrange the fish and vegetables on top.',
      'Pour in the vinegar and water and add the chili, peppercorns and some salt.',
      'Bring to a boil without stirring, then cover and simmer for 15 minutes.',
      'Serve with rice. Paksiw tastes even better the next day.'
    ]
  },
  {
    id: 'escabeche', name: 'Fish escabeche', desc: 'Fried fish in sweet and sour sauce',
    meal: ['main'], tags: [], prep: 15, cook: 25, serves: 4,
    ingredients: [
      [1, 'pc', 'whole fish (tilapia or lapu-lapu), about 800 g', 's'], [0.5, 'cup', 'vinegar', 'k'], [0.33, 'cup', 'sugar', 'k'],
      [0.25, 'cup', 'banana ketchup', 'k'], [1, 'pc', 'carrot, julienned', 'p'], [1, 'pc', 'bell pepper, strips', 'p'],
      [1, 'thumb', 'ginger, julienned', 'p'], [1, 'pc', 'onion, sliced', 'p'], [1, 'tbsp', 'cornstarch in 0.5 cup water', 'k'], [null, '', 'oil for frying', 'k']
    ],
    steps: [
      'Score the fish, rub with salt and fry until crisp on both sides. Place on a platter.',
      'In a clean pan, sauté the ginger, onion, carrot and bell pepper for 2 minutes.',
      'Add the vinegar, sugar and ketchup and bring to a boil.',
      'Thicken with the cornstarch slurry and pour the sauce over the fish.'
    ]
  },
  {
    id: 'ginataang-tilapia', name: 'Ginataang tilapia', desc: 'Tilapia simmered in coconut milk',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 25, serves: 4,
    ingredients: [
      [2, 'pcs', 'tilapia, cleaned', 's'], [2, 'cups', 'coconut milk', 'k'], [1, 'thumb', 'ginger, sliced', 'p'],
      [1, 'pc', 'onion, sliced', 'p'], [4, 'cloves', 'garlic, crushed', 'p'], [1, 'bunch', 'pechay or mustard greens', 'p'],
      [3, 'pcs', 'long green chili', 'p'], [1, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Fry the tilapia lightly on both sides (optional, but it keeps the fish whole).',
      'Sauté the garlic, onion and ginger, then add the coconut milk and bring to a gentle boil.',
      'Add the fish and chili and simmer for 10 minutes, spooning sauce over the fish.',
      'Add the greens and fish sauce and cook until wilted.'
    ]
  },
  {
    id: 'sarciadong-isda', name: 'Sarciadong isda', desc: 'Fried fish in tomato and egg sauce',
    meal: ['main'], tags: ['easy', 'quick', 'budget'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [2, 'pcs', 'tilapia or galunggong, cleaned', 's'], [4, 'pcs', 'tomatoes, chopped', 'p'], [1, 'pc', 'onion, chopped', 'p'],
      [4, 'cloves', 'garlic, minced', 'p'], [2, 'pcs', 'eggs, beaten', 'd'], [0.5, 'cup', 'water', 'o'], [1, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Salt the fish and fry until crisp. Set aside. Leftover fried fish works well here.',
      'Sauté the garlic, onion and tomatoes until the tomatoes break down.',
      'Add the water and fish sauce, bring to a simmer and pour in the eggs, stirring gently.',
      'Return the fish to the pan and spoon the sauce over it.'
    ]
  },
  {
    id: 'adobong-pusit', name: 'Adobong pusit', desc: 'Squid cooked in its ink with vinegar',
    meal: ['main'], tags: ['quick', 'onepot'], prep: 15, cook: 15, serves: 4,
    ingredients: [
      [500, 'g', 'small squid, cleaned (ink sacs kept)', 's'], [0.25, 'cup', 'cane vinegar', 'k'], [2, 'tbsp', 'soy sauce', 'k'],
      [2, 'pcs', 'tomatoes, chopped', 'p'], [1, 'pc', 'onion, chopped', 'p'], [5, 'cloves', 'garlic, minced', 'p'], [1, 'tsp', 'sugar', 'k']
    ],
    steps: [
      'Sauté the garlic, onion and tomatoes until soft.',
      'Add the squid and cook for 1 to 2 minutes.',
      'Add the vinegar and let it boil without stirring, then add the soy sauce, ink, sugar and pepper.',
      'Simmer for 3 to 5 minutes only; longer makes squid rubbery.'
    ]
  },
  {
    id: 'garlic-butter-shrimp', name: 'Garlic butter shrimp', desc: 'Shrimp in garlic butter and lemon-lime soda',
    meal: ['main'], tags: ['easy', 'quick'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [500, 'g', 'shrimp, whole', 's'], [4, 'tbsp', 'butter', 'd'], [1, 'head', 'garlic, minced', 'p'],
      [0.5, 'cup', 'lemon-lime soda', 'k'], [1, 'tbsp', 'calamansi or lemon juice', 'p'], [1, 'tbsp', 'parsley, chopped', 'p']
    ],
    steps: [
      'Soak the shrimp in the soda for 10 minutes. Drain and keep the soda.',
      'Melt the butter and cook the garlic until golden.',
      'Add the shrimp and stir-fry until they turn orange, about 2 minutes.',
      'Pour in the reserved soda and calamansi and cook until the sauce reduces. Top with parsley.'
    ]
  },
  {
    id: 'dinuguan', name: 'Dinuguan', desc: 'Pork stewed in pork blood and vinegar',
    meal: ['main'], tags: ['onepot'], prep: 15, cook: 60, serves: 6,
    ingredients: [
      [1, 'kg', 'pork shoulder or belly, cubed', 'm'], [2, 'cups', 'pork blood', 'm'], [0.5, 'cup', 'cane vinegar', 'k'],
      [1, 'pc', 'onion, chopped', 'p'], [6, 'cloves', 'garlic, minced', 'p'], [4, 'pcs', 'long green chili', 'p'],
      [2, 'tbsp', 'fish sauce', 'k'], [2, 'cups', 'water', 'o'], [1, 'tbsp', 'sugar', 'k']
    ],
    steps: [
      'Sauté the garlic and onion, add the pork and cook until lightly browned. Season with fish sauce.',
      'Add the water and simmer for 40 minutes until tender.',
      'Add the vinegar and boil for 3 minutes without stirring.',
      'Slowly pour in the blood while stirring constantly so it does not curdle. Add the sugar and chili.',
      'Simmer, stirring, for 10 minutes until thick. Great with puto (steamed rice cakes).'
    ]
  },
  {
    id: 'lumpiang-shanghai', name: 'Lumpiang shanghai', desc: 'Crispy pork spring rolls',
    meal: ['main', 'merienda'], tags: [], prep: 40, cook: 20, serves: 6,
    ingredients: [
      [500, 'g', 'ground pork', 'm'], [1, 'pc', 'carrot, minced', 'p'], [1, 'pc', 'onion, minced', 'p'],
      [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'egg', 'd'], [1, 'tbsp', 'soy sauce', 'k'],
      [30, 'pcs', 'spring roll wrappers', 'k'], [null, '', 'oil for frying', 'k'], [null, '', 'sweet chili sauce, to serve', 'k']
    ],
    steps: [
      'Mix the pork, carrot, onion, garlic, egg, soy sauce, salt and pepper.',
      'Place a thin line of filling on a wrapper, roll tightly and seal the edge with water.',
      'Cut each roll into 2 or 3 pieces.',
      'Fry in medium-hot oil until golden, about 5 minutes. Drain and serve with sweet chili sauce. Uncooked rolls freeze well.'
    ]
  },
  {
    id: 'pancit-canton', name: 'Pancit canton', desc: 'Stir-fried egg noodles with meat and vegetables',
    meal: ['main', 'merienda'], tags: ['quick'], prep: 15, cook: 20, serves: 5,
    ingredients: [
      [250, 'g', 'pancit canton (dried egg noodles)', 'k'], [200, 'g', 'chicken or pork, thin slices', 'm'], [150, 'g', 'shrimp, peeled', 's'],
      [1, 'pc', 'carrot, julienned', 'p'], [0.25, 'head', 'cabbage, shredded', 'p'], [1, 'cup', 'snow peas', 'p'],
      [3, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'oyster sauce', 'k'], [2.5, 'cups', 'chicken broth', 'k'],
      [1, 'pc', 'onion, sliced', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [null, '', 'calamansi, to serve', 'p']
    ],
    steps: [
      'Sauté the garlic and onion, add the meat and cook through, then the shrimp.',
      'Add the carrot, snow peas and cabbage and stir-fry for 2 minutes. Scoop everything out.',
      'Pour the broth, soy sauce and oyster sauce into the pan and bring to a boil.',
      'Add the noodles and toss until they absorb the liquid. Return the meat and vegetables and toss again.',
      'Serve with calamansi.'
    ]
  },
  {
    id: 'pancit-bihon', name: 'Pancit bihon', desc: 'Stir-fried rice noodles',
    meal: ['main', 'merienda'], tags: ['quick', 'budget'], prep: 15, cook: 20, serves: 5,
    ingredients: [
      [250, 'g', 'bihon (rice noodles)', 'k'], [200, 'g', 'chicken, thin slices', 'm'], [1, 'pc', 'carrot, julienned', 'p'],
      [0.25, 'head', 'cabbage, shredded', 'p'], [1, 'stalk', 'celery, sliced', 'p'], [3, 'tbsp', 'soy sauce', 'k'],
      [2.5, 'cups', 'chicken broth', 'k'], [1, 'pc', 'onion, sliced', 'p'], [4, 'cloves', 'garlic, minced', 'p']
    ],
    steps: [
      'Soak the bihon in water for 10 minutes, then drain.',
      'Sauté the garlic, onion and chicken until cooked. Add the vegetables and cook for 2 minutes. Set aside half.',
      'Add the broth and soy sauce and bring to a boil.',
      'Add the noodles and toss until the liquid is absorbed. Top with the reserved vegetables and chicken.'
    ]
  },
  {
    id: 'sopas', name: 'Chicken sopas', desc: 'Creamy chicken macaroni soup',
    meal: ['breakfast', 'merienda', 'main'], tags: ['easy', 'onepot', 'budget'], prep: 10, cook: 30, serves: 6,
    ingredients: [
      [300, 'g', 'chicken breast', 'm'], [2, 'cups', 'elbow macaroni', 'k'], [6, 'cups', 'water', 'o'],
      [1, 'can', 'evaporated milk (370 ml)', 'd'], [2, 'pcs', 'hotdogs, sliced', 'm'], [1, 'pc', 'carrot, diced', 'p'],
      [0.25, 'head', 'cabbage, shredded', 'p'], [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [2, 'tbsp', 'butter', 'd'], [2, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Boil the chicken in the water for 15 minutes. Shred it and keep the broth.',
      'Melt the butter and sauté the garlic, onion and hotdogs.',
      'Add the broth and chicken and bring to a boil. Add the macaroni and carrot and cook until tender.',
      'Stir in the evaporated milk and cabbage, season with fish sauce, and heat through without boiling hard.'
    ]
  },
  {
    id: 'pinoy-chicken-curry', name: 'Pinoy chicken curry', desc: 'Mild coconut chicken curry with potatoes',
    meal: ['main'], tags: ['easy', 'onepot', 'lazy'], prep: 15, cook: 40, serves: 5,
    ingredients: [
      [1, 'kg', 'chicken, cut into pieces', 'm'], [2, 'tbsp', 'curry powder', 'k'], [2, 'cups', 'coconut milk', 'k'],
      [2, 'pcs', 'potatoes, cubed', 'p'], [1, 'pc', 'carrot, cubed', 'p'], [1, 'pc', 'red bell pepper, cubed', 'p'],
      [1, 'stalk', 'celery, sliced', 'p'], [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'thumb', 'ginger, minced', 'p'], [2, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Fry the potatoes and carrot until lightly browned. Set aside.',
      'Sauté the garlic, onion and ginger, add the chicken and cook until it changes color. Add the fish sauce.',
      'Stir in the curry powder, then the coconut milk. Simmer covered for 20 minutes.',
      'Add the potatoes, carrot, bell pepper and celery and cook for 10 minutes until the sauce thickens.'
    ]
  },
  {
    id: 'ginataang-manok', name: 'Ginataang manok', desc: 'Chicken and green papaya in coconut milk',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 40, serves: 5,
    ingredients: [
      [1, 'kg', 'chicken, cut into pieces', 'm'], [2, 'cups', 'coconut milk', 'k'], [1, 'pc', 'green papaya or sayote, wedges', 'p'],
      [1, 'thumb', 'ginger, sliced', 'p'], [1, 'pc', 'onion, sliced', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'cup', 'chili leaves or spinach', 'p'], [3, 'pcs', 'long green chili', 'p'], [2, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Sauté the garlic, onion and ginger. Add the chicken and fish sauce and cook for 5 minutes.',
      'Add the coconut milk and a cup of water and simmer for 20 minutes.',
      'Add the papaya and chili and cook until tender.',
      'Add the leaves, simmer for 1 minute and season to taste.'
    ]
  },
  {
    id: 'tokwat-baboy', name: "Tokwa't baboy", desc: 'Fried tofu and pork in soy-vinegar sauce',
    meal: ['main', 'merienda'], tags: ['budget'], prep: 15, cook: 50, serves: 4,
    ingredients: [
      [300, 'g', 'pork belly or ears', 'm'], [400, 'g', 'firm tofu', 'p'], [0.33, 'cup', 'soy sauce', 'k'],
      [0.33, 'cup', 'cane vinegar', 'k'], [1, 'pc', 'red onion, chopped', 'p'], [3, 'pcs', 'siling labuyo, chopped', 'p'],
      [1, 'tsp', 'sugar', 'k'], [null, '', 'oil for frying', 'k']
    ],
    steps: [
      'Boil the pork for 40 minutes until tender. Drain, cool and slice into bite-size pieces.',
      'Cube the tofu, pat dry and fry until golden and crisp.',
      'Mix the soy sauce, vinegar, onion, chili, sugar and pepper.',
      'Toss the tofu and pork with the sauce or serve it on the side.'
    ]
  },
  {
    id: 'pork-humba', name: 'Pork humba', desc: 'Sweet braised pork with black beans',
    meal: ['main'], tags: ['onepot', 'lazy'], prep: 10, cook: 90, serves: 5,
    ingredients: [
      [1, 'kg', 'pork belly, large cubes', 'm'], [0.5, 'cup', 'soy sauce', 'k'], [0.25, 'cup', 'vinegar', 'k'],
      [0.33, 'cup', 'brown sugar', 'k'], [2, 'tbsp', 'salted black beans (tausi)', 'k'], [1, 'head', 'garlic, crushed', 'p'],
      [3, 'pcs', 'bay leaves', 'k'], [0.25, 'cup', 'dried banana blossoms (optional)', 'k'], [2, 'cups', 'water', 'o']
    ],
    steps: [
      'Brown the pork in a pot until some fat renders. Add the garlic.',
      'Add the soy sauce, water and bay leaves and bring to a boil. Add the vinegar and boil for 3 minutes without stirring.',
      'Add the sugar, black beans and banana blossoms.',
      'Cover and simmer for about an hour until the pork is very tender and the sauce is sticky.'
    ]
  },
  {
    id: 'embutido', name: 'Embutido', desc: 'Steamed pork meatloaf with egg and sausage',
    meal: ['main'], tags: [], prep: 30, cook: 60, serves: 8,
    ingredients: [
      [1, 'kg', 'ground pork', 'm'], [1, 'pc', 'carrot, minced', 'p'], [1, 'pc', 'onion, minced', 'p'],
      [0.5, 'cup', 'sweet pickle relish', 'k'], [0.5, 'cup', 'raisins', 'k'], [0.5, 'cup', 'grated cheese', 'd'],
      [2, 'pcs', 'raw eggs', 'd'], [3, 'pcs', 'hard-boiled eggs, quartered', 'd'], [4, 'pcs', 'hotdogs, halved lengthwise', 'm'],
      [0.5, 'cup', 'breadcrumbs', 'k'], [null, '', 'aluminum foil', 'o']
    ],
    steps: [
      'Mix the pork, carrot, onion, relish, raisins, cheese, raw eggs, breadcrumbs, salt and pepper.',
      'Spread a portion on foil, lay boiled egg and hotdog down the middle, and roll tightly into a log. Twist the ends closed.',
      'Steam for 1 hour.',
      'Cool, slice and serve, or pan-fry the slices for a crisp edge. Extra rolls freeze well.'
    ]
  },
  {
    id: 'ginisang-sayote', name: 'Ginisang sayote', desc: 'Chayote sautéed with pork or shrimp',
    meal: ['main'], tags: ['easy', 'budget', 'veggie', 'onepot', 'lazy'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [2, 'pcs', 'sayote (chayote), peeled and julienned', 'p'], [150, 'g', 'ground pork or small shrimp', 'm'],
      [1, 'pc', 'tomato, chopped', 'p'], [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [0.5, 'cup', 'water', 'o'], [1, 'tbsp', 'fish sauce', 'k']
    ],
    steps: [
      'Sauté the garlic, onion and tomato until soft.',
      'Add the pork or shrimp and cook until done. Season with fish sauce.',
      'Add the sayote and water, cover and simmer for 5 to 7 minutes until tender but still slightly crisp.',
      'Season with pepper and serve with rice.'
    ]
  },
  {
    id: 'turon', name: 'Turon', desc: 'Caramelized banana spring rolls',
    meal: ['merienda', 'dessert'], tags: ['easy', 'budget'], prep: 15, cook: 15, serves: 6,
    ingredients: [
      [6, 'pcs', 'saba bananas, halved lengthwise', 'p'], [12, 'pcs', 'spring roll wrappers', 'k'], [0.5, 'cup', 'brown sugar', 'k'],
      [0.5, 'cup', 'ripe jackfruit strips (optional)', 'p'], [null, '', 'oil for frying', 'k']
    ],
    steps: [
      'Roll each banana half in brown sugar.',
      'Place on a wrapper with a strip of jackfruit, roll up tightly and seal with water.',
      'Fry in medium oil. Sprinkle a little brown sugar into the oil so it caramelizes onto the rolls.',
      'Fry until golden and glossy, then drain on a rack so the caramel hardens.'
    ]
  },
  {
    id: 'ginataang-bilo-bilo', name: 'Ginataang bilo-bilo', desc: 'Sticky rice balls in sweet coconut milk',
    meal: ['merienda', 'dessert'], tags: ['onepot'], prep: 20, cook: 25, serves: 6,
    ingredients: [
      [1, 'cup', 'glutinous rice flour', 'k'], [0.5, 'cup', 'water (for dough)', 'o'], [3, 'cups', 'coconut milk', 'k'],
      [0.5, 'cup', 'sugar', 'k'], [2, 'pcs', 'saba bananas, cubed', 'p'], [1, 'pc', 'sweet potato, cubed', 'p'],
      [1, 'cup', 'taro or ube, cubed', 'p'], [0.5, 'cup', 'small sago pearls, cooked', 'k'], [0.5, 'cup', 'jackfruit strips', 'p']
    ],
    steps: [
      'Mix the rice flour and water into a soft dough. Roll into small balls.',
      'Bring the coconut milk and a cup of water to a gentle boil. Add the sweet potato and taro and cook for 8 minutes.',
      'Add the rice balls; they are done when they float.',
      'Add the bananas, sugar, sago and jackfruit and simmer for 5 minutes. Serve warm or cold.'
    ]
  },
  {
    id: 'maja-blanca', name: 'Maja blanca', desc: 'Coconut and corn pudding',
    meal: ['dessert', 'merienda'], tags: ['easy'], prep: 10, cook: 25, serves: 8,
    ingredients: [
      [4, 'cups', 'coconut milk', 'k'], [0.75, 'cup', 'cornstarch', 'k'], [0.75, 'cup', 'sugar', 'k'],
      [1, 'can', 'cream-style corn', 'k'], [1, 'can', 'condensed milk (optional)', 'd'], [0.5, 'cup', 'toasted grated coconut, for topping', 'k']
    ],
    steps: [
      'Dissolve the cornstarch in one cup of the coconut milk.',
      'Heat the rest of the coconut milk with the sugar, corn and condensed milk until simmering.',
      'Pour in the cornstarch mixture and stir constantly until very thick, about 10 minutes.',
      'Pour into a greased dish, smooth the top and chill until set. Top with toasted coconut and slice.'
    ]
  },
  {
    id: 'leche-flan', name: 'Leche flan', desc: 'Silky steamed caramel custard',
    meal: ['dessert'], tags: [], prep: 20, cook: 50, serves: 8,
    ingredients: [
      [10, 'pcs', 'egg yolks', 'd'], [1, 'can', 'condensed milk (390 g)', 'd'], [1, 'can', 'evaporated milk (370 ml)', 'd'],
      [1, 'tsp', 'vanilla extract', 'k'], [1, 'cup', 'sugar (for caramel)', 'k']
    ],
    steps: [
      'Melt the sugar in the llanera (flan mold) over low heat until amber. Swirl to coat the bottom and let it harden.',
      'Gently mix the yolks, condensed milk, evaporated milk and vanilla. Do not whisk hard; you want no bubbles.',
      'Strain the mixture twice and pour it over the caramel. Cover with foil.',
      'Steam over low heat for 40 to 50 minutes until set.',
      'Chill completely, then run a knife around the edge and flip onto a plate.'
    ]
  },
  {
    id: 'banana-cue', name: 'Banana cue', desc: 'Fried saba bananas coated in caramelized sugar',
    meal: ['merienda'], tags: ['easy', 'quick', 'budget'], prep: 5, cook: 15, serves: 4,
    ingredients: [
      [8, 'pcs', 'saba bananas, peeled', 'p'], [0.75, 'cup', 'brown sugar', 'k'], [2, 'cups', 'cooking oil', 'k'], [8, 'pcs', 'bamboo skewers', 'o']
    ],
    steps: [
      'Heat the oil over medium heat and fry the bananas for 3 to 4 minutes.',
      'Sprinkle the brown sugar into the oil. It will melt and coat the bananas.',
      'Keep turning the bananas until evenly coated in caramel.',
      'Lift out, skewer two per stick and let the caramel cool and harden.'
    ]
  }
];
