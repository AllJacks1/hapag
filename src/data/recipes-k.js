// Recipe dataset, part K: China, Taiwan and Hong Kong. Same format as parts E to H.
// Ingredient format: [quantity, unit, name, category]
// Categories: m meat, s seafood, p produce, d eggs and dairy, k pantry, o other
// Tags: easy, lazy, budget, onepot, veggie   Meals: breakfast, main, merienda, dessert

export const recipesK = [
  {
    id: 'century-egg-congee', name: 'Century egg and pork congee', origin: 'China', desc: 'Silky rice porridge with century egg and ground pork',
    meal: ['breakfast'], tags: ['easy', 'budget', 'onepot'], prep: 5, cook: 25, serves: 3,
    ingredients: [
      [0.75, 'cup', 'leftover cooked rice', 'k'], [5, 'cups', 'water or chicken stock', 'o'], [150, 'g', 'ground pork', 'm'],
      [2, 'pcs', 'century eggs, peeled and chopped', 'd'], [1, 'thumb', 'ginger, cut into thin strips', 'p'], [1, 'tsp', 'sesame oil', 'k'],
      [2, 'stalks', 'green onions, sliced', 'p'], [null, '', 'salt and white pepper', 'k']
    ],
    steps: [
      'Bring the water and rice to a boil in a pot, then lower the heat and simmer for 15 minutes, stirring now and then, until the grains break down.',
      'Season the ground pork with a pinch of salt and pepper, then drop it into the pot in small pinches along with the ginger.',
      'Add half of the century egg and simmer 8 minutes more, stirring so nothing sticks. Add water if it gets too thick.',
      'Season with salt and white pepper, then serve topped with the rest of the century egg, green onions and a few drops of sesame oil.'
    ]
  },
  {
    id: 'cong-you-bing', name: 'Cong you bing scallion pancake', origin: 'China', desc: 'Flaky pan-fried flatbread layered with green onion',
    meal: ['breakfast', 'merienda'], tags: ['budget', 'veggie'], prep: 15, cook: 12, serves: 2,
    ingredients: [
      [1.5, 'cups', 'all-purpose flour', 'k'], [0.5, 'cup', 'hot water', 'o'], [2, 'tbsp', 'cold water', 'o'],
      [5, 'stalks', 'green onions, finely sliced', 'p'], [3, 'tbsp', 'cooking oil, plus more for frying', 'k'], [0.5, 'tsp', 'salt', 'k']
    ],
    steps: [
      'Stir the hot water into the flour with chopsticks, then add the cold water and knead for 3 minutes into a soft dough. Cover and rest while you slice the onions.',
      'Split the dough in two. Roll one piece into a thin rectangle, brush with oil, and scatter over half the salt and green onions.',
      'Roll it up like a cigar, coil the rope into a snail, then flatten it gently with the rolling pin to about the size of a saucer. Repeat with the other piece.',
      'Fry each pancake in a little oil over medium heat for 3 minutes per side until golden and crisp.',
      'Scrunch the hot pancake with your hands to loosen the layers, then cut into wedges.'
    ]
  },
  {
    id: 'taiwanese-dan-bing', name: 'Taiwanese dan bing', origin: 'Taiwan', desc: 'Soft egg crepe rolled up, a Taipei breakfast stall classic',
    meal: ['breakfast'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [4, 'tbsp', 'all-purpose flour', 'k'], [2, 'tbsp', 'cornstarch', 'k'], [0.5, 'cup', 'water', 'o'], [2, 'pcs', 'eggs', 'd'],
      [2, 'stalks', 'green onions, sliced', 'p'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt', 'k'],
      [null, '', 'soy paste, sweet chili or hoisin sauce, for dipping', 'k']
    ],
    steps: [
      'Whisk the flour, cornstarch, water and a pinch of salt into a thin, smooth batter.',
      'Heat a little oil in a nonstick pan over medium heat and pour in half the batter. Swirl to coat the pan and cook until set, about 1 minute.',
      'Flip the crepe. Beat one egg with half the green onions and a pinch of salt, and pour it over the crepe.',
      'When the egg is just set, flip once more so the egg side touches the pan for 20 seconds, then roll it up and slice.',
      'Repeat with the rest of the batter and serve with your dipping sauce.'
    ]
  },
  {
    id: 'hk-macaroni-soup', name: 'Hong Kong macaroni soup with ham', origin: 'Hong Kong', desc: 'Cha chaan teng breakfast of macaroni, ham and egg in broth',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget', 'onepot'], prep: 5, cook: 15, serves: 2,
    ingredients: [
      [1, 'cup', 'elbow macaroni', 'k'], [4, 'cups', 'water', 'o'], [1, 'pc', 'chicken bouillon cube', 'k'],
      [4, 'slices', 'sweet ham or luncheon meat, cut into strips', 'm'], [2, 'pcs', 'eggs', 'd'], [0.25, 'cup', 'frozen corn or peas', 'p'],
      [1, 'stalk', 'green onion, sliced', 'p'], [null, '', 'white pepper', 'k']
    ],
    steps: [
      'Bring the water to a boil with the bouillon cube and add the macaroni. Cook for about 8 minutes until soft.',
      'Meanwhile fry the eggs sunny side up in a lightly oiled pan.',
      'Add the ham and corn to the soup and simmer 2 minutes.',
      'Ladle into bowls, top each with a fried egg, green onion and a pinch of white pepper.'
    ]
  },
  {
    id: 'hk-french-toast', name: 'Hong Kong French toast', origin: 'Hong Kong', desc: 'Peanut butter sandwich fried in egg, topped with butter and syrup',
    meal: ['breakfast', 'merienda'], tags: ['easy', 'veggie'], prep: 5, cook: 8, serves: 2,
    ingredients: [
      [4, 'slices', 'thick white bread', 'k'], [3, 'tbsp', 'peanut butter', 'k'], [2, 'pcs', 'eggs', 'd'], [2, 'tbsp', 'evaporated milk', 'd'],
      [4, 'tbsp', 'cooking oil', 'k'], [2, 'tbsp', 'butter', 'd'], [null, '', 'condensed milk, honey or syrup', 'k']
    ],
    steps: [
      'Spread peanut butter on two slices of bread and close them into sandwiches. Trim the crusts if you like.',
      'Beat the eggs with the evaporated milk in a wide dish and soak each sandwich for a few seconds per side, including the edges.',
      'Heat the oil in a pan over medium heat and fry the sandwiches for 2 to 3 minutes per side until puffed and deep golden.',
      'Drain briefly, cut in half, and top with a pat of butter and a drizzle of condensed milk or syrup.'
    ]
  },
  {
    id: 'lu-rou-fan', name: 'Lu rou fan braised pork rice', origin: 'Taiwan', desc: 'Soy-braised minced pork belly spooned over rice',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 10, cook: 45, serves: 4,
    ingredients: [
      [500, 'g', 'pork belly (liempo), skin on, finely diced', 'm'], [6, 'cloves', 'garlic, minced', 'p'], [4, 'pcs', 'shallots or 1 small red onion, sliced', 'p'],
      [4, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'dark soy sauce or oyster sauce', 'k'], [1.5, 'tbsp', 'brown sugar', 'k'],
      [2, 'tbsp', 'rice wine or Shaoxing wine (optional)', 'k'], [0.25, 'tsp', 'five-spice powder', 'k'], [1.5, 'cups', 'water', 'o'],
      [4, 'pcs', 'hard-boiled eggs, peeled', 'd'], [4, 'cups', 'cooked rice', 'k']
    ],
    steps: [
      'Fry the diced pork belly in a dry pot over medium heat for about 8 minutes until the fat runs out and the pork turns golden.',
      'Add the shallots and garlic and cook 2 minutes until fragrant and lightly browned.',
      'Stir in the soy sauces, sugar, rice wine and five-spice, then add the water and the whole boiled eggs.',
      'Cover and simmer on low for 30 to 35 minutes, turning the eggs once, until the sauce is glossy and the pork is very tender.',
      'Spoon the pork and sauce over hot rice and serve with a halved egg and some blanched greens.'
    ]
  },
  {
    id: 'three-cup-chicken', name: 'Three cup chicken', origin: 'Taiwan', desc: 'San bei ji: chicken in soy, sesame oil and wine with basil',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 20, serves: 3,
    ingredients: [
      [600, 'g', 'chicken thighs, cut into bite-size pieces', 'm'], [3, 'tbsp', 'sesame oil', 'k'], [1, 'thumb', 'ginger, thinly sliced', 'p'],
      [10, 'cloves', 'garlic, peeled and whole', 'p'], [3, 'tbsp', 'soy sauce', 'k'], [3, 'tbsp', 'rice wine (or water with 1 tsp vinegar)', 'k'],
      [1, 'tbsp', 'brown sugar', 'k'], [1, 'pc', 'red chili, sliced (optional)', 'p'], [1, 'cup', 'Thai basil or regular basil leaves', 'p']
    ],
    steps: [
      'Heat the sesame oil in a wok or pan over medium heat and fry the ginger slices for 2 minutes until they curl and brown at the edges.',
      'Add the garlic cloves and chicken and cook for 5 minutes, turning, until the chicken is browned.',
      'Pour in the soy sauce and rice wine, add the sugar and chili, then cover and simmer for 10 minutes.',
      'Uncover and cook on high, stirring, until the sauce reduces to a sticky glaze.',
      'Turn off the heat, toss in the basil until it wilts, and serve with rice.'
    ]
  },
  {
    id: 'taiwanese-popcorn-chicken', name: 'Taiwanese popcorn chicken', origin: 'Taiwan', desc: 'Night market bite-size fried chicken with pepper salt and basil',
    meal: ['main', 'merienda'], tags: ['easy'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [500, 'g', 'boneless chicken thighs, cut into bite-size pieces', 'm'], [2, 'tbsp', 'soy sauce', 'k'], [3, 'cloves', 'garlic, grated', 'p'],
      [0.5, 'tsp', 'five-spice powder', 'k'], [1, 'pc', 'egg', 'd'], [0.75, 'cup', 'cornstarch or sweet potato starch', 'k'],
      [2, 'cups', 'cooking oil, for frying', 'k'], [1, 'handful', 'basil leaves', 'p'], [1, 'tsp', 'salt mixed with 1 tsp ground pepper', 'k']
    ],
    steps: [
      'Toss the chicken with the soy sauce, garlic, half the five-spice and the egg. Let it sit while the oil heats.',
      'Heat the oil in a small deep pan to about 175 C, or until a piece of bread sizzles straight away.',
      'Roll the chicken pieces in the starch, shake off the excess, and fry in batches for 4 to 5 minutes until crisp and cooked through.',
      'Drop the basil into the hot oil for a few seconds until crisp, standing back as it spatters, and lift it out.',
      'Toss the chicken and basil with the pepper salt and the rest of the five-spice and serve hot.'
    ]
  },
  {
    id: 'taiwanese-beef-noodle-soup', name: 'Quick Taiwanese beef noodle soup', origin: 'Taiwan', desc: 'Spiced soy beef broth with noodles and greens, weeknight version',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 40, serves: 3,
    ingredients: [
      [400, 'g', 'beef brisket or kenchi, cut into chunks', 'm'], [1, 'tbsp', 'cooking oil', 'k'], [1, 'pc', 'onion, quartered', 'p'],
      [1, 'thumb', 'ginger, sliced', 'p'], [5, 'cloves', 'garlic, smashed', 'p'], [1, 'pc', 'tomato, quartered', 'p'],
      [1, 'tbsp', 'chili bean paste (toban djan) or chili garlic sauce', 'k'], [4, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'sugar', 'k'],
      [2, 'pcs', 'star anise', 'k'], [6, 'cups', 'water', 'o'], [300, 'g', 'fresh wheat noodles or miki', 'k'],
      [2, 'heads', 'bok choy (pechay), halved', 'p'], [2, 'stalks', 'green onions, sliced', 'p']
    ],
    steps: [
      'Brown the beef in the oil in a pot or pressure cooker, then add the onion, ginger, garlic and tomato and cook 2 minutes.',
      'Stir in the chili bean paste, soy sauce, sugar and star anise, then pour in the water.',
      'Pressure-cook for 30 minutes, or simmer covered for about 1 hour 30 minutes on the stove, until the beef is tender.',
      'Cook the noodles and bok choy in a separate pot of boiling water, then drain into bowls.',
      'Ladle the beef and broth over the noodles, taste for salt, and top with green onions.'
    ]
  },
  {
    id: 'soy-sauce-chow-mein', name: 'Soy sauce chow mein', origin: 'Hong Kong', desc: 'Dim sum style crispy noodles with bean sprouts and onion',
    meal: ['main'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [250, 'g', 'thin egg noodles or pancit canton', 'k'], [2, 'tbsp', 'cooking oil', 'k'], [0.5, 'pc', 'onion, sliced', 'p'],
      [2, 'cups', 'bean sprouts (togue)', 'p'], [3, 'stalks', 'green onions, cut into 5 cm lengths', 'p'],
      [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'dark soy sauce or oyster sauce', 'k'], [1, 'tsp', 'sugar', 'k'], [1, 'tsp', 'sesame oil', 'k']
    ],
    steps: [
      'Blanch the noodles in boiling water for about 1 minute until just loosened, drain well and shake dry. Mix the soy sauces and sugar in a cup.',
      'Heat the oil in a wok over high heat, spread out the noodles and leave them for 2 minutes to crisp a little underneath, then toss.',
      'Push the noodles aside, add the onion and stir-fry for 1 minute.',
      'Pour in the sauce and toss until every strand is evenly brown.',
      'Add the bean sprouts and green onions, toss for 1 minute so they stay crunchy, drizzle with sesame oil and serve.'
    ]
  },
  {
    id: 'steamed-fish-ginger-scallion', name: 'Steamed fish with ginger and scallion', origin: 'Hong Kong', desc: 'Whole fish steamed, finished with sizzling oil and soy',
    meal: ['main'], tags: ['easy', 'lazy'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [1, 'pc', 'whole tilapia or lapu-lapu (about 600 g), cleaned', 's'], [2, 'thumbs', 'ginger, cut into thin strips', 'p'],
      [4, 'stalks', 'green onions, cut into thin strips', 'p'], [3, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'sugar', 'k'], [2, 'tbsp', 'hot water', 'o'],
      [3, 'tbsp', 'cooking oil', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Score the fish twice on each side, rub lightly with salt, and lay it on a heatproof plate on top of half the ginger.',
      'Steam over boiling water for 10 to 12 minutes, until the flesh at the thickest part flakes easily.',
      'Pour off the liquid that collected on the plate, and top the fish with the rest of the ginger and the green onions.',
      'Heat the oil in a small pan until smoking and pour it carefully over the ginger and onions so they sizzle.',
      'Mix the soy sauce, sugar and hot water, pour it around the fish, and serve straight away with rice.'
    ]
  },
  {
    id: 'chinese-garlic-eggplant', name: 'Chinese garlic eggplant', origin: 'China', desc: 'Soft eggplant in a sweet, sour and garlicky sauce',
    meal: ['main'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [3, 'pcs', 'long eggplants (talong), cut into thick sticks', 'p'], [4, 'tbsp', 'cooking oil', 'k'], [6, 'cloves', 'garlic, minced', 'p'],
      [1, 'pc', 'red chili, chopped (optional)', 'p'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'vinegar', 'k'], [1, 'tbsp', 'sugar', 'k'],
      [1, 'tsp', 'cornstarch mixed with 4 tbsp water', 'k'], [2, 'stalks', 'green onions, sliced', 'p']
    ],
    steps: [
      'Toss the eggplant with a pinch of salt and leave for 5 minutes, then pat dry. Mix the soy sauce, vinegar, sugar and cornstarch water.',
      'Heat the oil in a wide pan over medium-high heat and fry the eggplant for 6 to 8 minutes, turning, until soft and browned. Push it to the side.',
      'Fry the garlic and chili in the space for 30 seconds until fragrant.',
      'Pour in the sauce and toss for 1 minute until it thickens and coats the eggplant.',
      'Top with green onions and serve with rice.'
    ]
  },
  {
    id: 'dry-fried-green-beans', name: 'Dry-fried green beans', origin: 'China', desc: 'Blistered Sichuan-style beans with ground pork and garlic',
    meal: ['main'], tags: ['easy', 'budget'], prep: 5, cook: 15, serves: 3,
    ingredients: [
      [400, 'g', 'green beans (Baguio beans), trimmed', 'p'], [100, 'g', 'ground pork', 'm'], [3, 'tbsp', 'cooking oil', 'k'],
      [4, 'cloves', 'garlic, minced', 'p'], [1, 'tsp', 'ginger, minced', 'p'], [4, 'pcs', 'dried chilies or 1 tsp chili flakes', 'k'],
      [1.5, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'sugar', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Dry the beans well. Heat the oil in a wok over medium-high heat and fry the beans for 6 to 8 minutes, tossing now and then, until wrinkled and blistered. Lift them out.',
      'In the same oil, fry the ground pork for 3 minutes, breaking it up, until browned and a little crisp.',
      'Add the garlic, ginger and chilies and fry for 30 seconds.',
      'Return the beans, add the soy sauce and sugar, and toss for 1 minute. Taste for salt and serve with rice.'
    ]
  },
  {
    id: 'hot-and-sour-soup', name: 'Hot and sour soup', origin: 'China', desc: 'Peppery, tangy egg-drop soup with tofu and mushrooms',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 10, cook: 12, serves: 4,
    ingredients: [
      [5, 'cups', 'chicken stock or water with a bouillon cube', 'o'], [100, 'g', 'pork, cut into thin strips (or ground pork)', 'm'],
      [1, 'block', 'firm tofu (tokwa), cut into thin strips', 'k'], [6, 'pcs', 'shiitake or button mushrooms, sliced', 'p'],
      [0.5, 'pc', 'carrot, cut into thin strips', 'p'], [3, 'tbsp', 'vinegar', 'k'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'ground white or black pepper', 'k'],
      [3, 'tbsp', 'cornstarch mixed with 5 tbsp water', 'k'], [2, 'pcs', 'eggs, beaten', 'd'], [1, 'tsp', 'sesame oil', 'k'], [2, 'stalks', 'green onions, sliced', 'p']
    ],
    steps: [
      'Bring the stock to a boil, add the pork, mushrooms and carrot, and simmer for 5 minutes.',
      'Add the tofu, soy sauce and pepper and simmer 2 minutes more.',
      'Stir the cornstarch mix again, pour it in while stirring, and cook until the soup turns glossy and slightly thick.',
      'Turn the heat to low and drizzle in the beaten egg in a thin stream while slowly stirring, so it sets in ribbons.',
      'Turn off the heat, stir in the vinegar and sesame oil, taste and add more vinegar or pepper to your liking, and top with green onions.'
    ]
  },
  {
    id: 'wonton-soup', name: 'Wonton soup', origin: 'China', desc: 'Pork and shrimp wontons in clear ginger broth with greens',
    meal: ['main'], tags: ['budget', 'onepot'], prep: 20, cook: 10, serves: 3,
    ingredients: [
      [250, 'g', 'ground pork', 'm'], [100, 'g', 'shrimp, peeled and chopped (optional)', 's'], [1, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'sesame oil', 'k'],
      [1, 'tsp', 'ginger, grated', 'p'], [2, 'stalks', 'green onions, finely sliced', 'p'], [30, 'pcs', 'wonton or molo wrappers', 'k'],
      [5, 'cups', 'chicken stock or water with a bouillon cube', 'o'], [2, 'heads', 'bok choy (pechay), halved', 'p'], [null, '', 'salt and white pepper', 'k']
    ],
    steps: [
      'Mix the pork, shrimp, soy sauce, sesame oil, ginger, half the green onions and a pinch of pepper until sticky.',
      'Put a teaspoon of filling in the middle of each wrapper, wet the edges, fold into a triangle and press out the air, then bring the two side corners together and pinch.',
      'Bring the stock to a boil and season with salt and pepper. Drop in the wontons and simmer for 4 to 5 minutes until they float and the filling is cooked.',
      'Add the bok choy for the last minute, then serve topped with the rest of the green onions.'
    ]
  },
  {
    id: 'dan-dan-noodles', name: 'Dan dan noodles', origin: 'China', desc: 'Sichuan noodles with savory pork and a nutty chili sauce',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 15, serves: 2,
    ingredients: [
      [200, 'g', 'wheat noodles or miki', 'k'], [150, 'g', 'ground pork', 'm'], [1, 'tbsp', 'cooking oil', 'k'], [1, 'tbsp', 'hoisin or oyster sauce', 'k'],
      [2, 'tbsp', 'peanut butter or sesame paste', 'k'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'chili oil, or to taste', 'k'], [1, 'tsp', 'vinegar', 'k'],
      [1, 'tsp', 'sugar', 'k'], [2, 'cloves', 'garlic, grated', 'p'], [2, 'heads', 'bok choy (pechay)', 'p'], [2, 'tbsp', 'crushed peanuts', 'k'], [1, 'stalk', 'green onion, sliced', 'p']
    ],
    steps: [
      'Fry the ground pork in the oil over medium-high heat for 5 minutes until browned and crisp at the edges, then stir in the hoisin sauce.',
      'In each serving bowl, mix half the peanut butter, soy sauce, chili oil, vinegar, sugar and garlic with 2 tbsp hot water into a smooth sauce.',
      'Boil the noodles until tender, adding the bok choy for the last minute, then drain.',
      'Divide the noodles and greens between the bowls, top with the pork, peanuts and green onion, and toss everything together before eating.'
    ]
  },
  {
    id: 'zha-jiang-mian', name: 'Zha jiang mian', origin: 'China', desc: 'Beijing noodles with a thick savory pork and bean sauce',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 20, serves: 3,
    ingredients: [
      [300, 'g', 'wheat noodles or miki', 'k'], [250, 'g', 'ground pork', 'm'], [1, 'tbsp', 'cooking oil', 'k'], [3, 'cloves', 'garlic, minced', 'p'],
      [0.5, 'pc', 'onion, diced', 'p'], [3, 'tbsp', 'tausi (salted black beans), mashed, or yellow bean paste', 'k'], [2, 'tbsp', 'hoisin sauce', 'k'],
      [1, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'sugar', 'k'], [0.5, 'cup', 'water', 'o'], [1, 'pc', 'cucumber, cut into thin sticks', 'p']
    ],
    steps: [
      'Fry the pork in the oil for 5 minutes until browned, then add the garlic and onion and cook 2 minutes.',
      'Stir in the bean paste, hoisin sauce, soy sauce and sugar and fry for 1 minute.',
      'Add the water and simmer for 8 to 10 minutes, stirring, until thick and glossy.',
      'Boil the noodles until tender and drain. Serve them topped with the pork sauce and a pile of cucumber sticks, and mix before eating.'
    ]
  },
  {
    id: 'cumin-beef', name: 'Cumin beef stir-fry', origin: 'China', desc: 'Xinjiang-style beef with cumin, chili and onion',
    meal: ['main'], tags: ['easy'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [400, 'g', 'beef sirloin, thinly sliced', 'm'], [1, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'cornstarch', 'k'], [3, 'tbsp', 'cooking oil', 'k'],
      [1, 'pc', 'onion, sliced', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [1.5, 'tsp', 'ground cumin', 'k'], [1, 'tsp', 'chili flakes', 'k'],
      [null, '', 'salt', 'k'], [2, 'stalks', 'green onions or a handful of cilantro (wansoy), chopped', 'p']
    ],
    steps: [
      'Toss the beef with the soy sauce and cornstarch.',
      'Heat the oil in a wok over high heat and spread the beef out in one layer. Sear for 1 minute without moving, then stir-fry until just browned and lift it out.',
      'Fry the onion and garlic in the same pan for 2 minutes until the onion softens.',
      'Return the beef, sprinkle over the cumin, chili flakes and a pinch of salt, and toss for 1 minute until fragrant.',
      'Toss in the green onions or cilantro and serve with rice.'
    ]
  },
  {
    id: 'hong-shao-rou', name: 'Hong shao rou red braised pork', origin: 'China', desc: 'Glossy caramel and soy braised pork belly',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 55, serves: 4,
    ingredients: [
      [600, 'g', 'pork belly (liempo), cut into 3 cm cubes', 'm'], [2, 'tbsp', 'white or brown sugar', 'k'], [1, 'tbsp', 'cooking oil', 'k'],
      [1, 'thumb', 'ginger, sliced', 'p'], [3, 'stalks', 'green onions, cut into lengths', 'p'], [2, 'pcs', 'star anise', 'k'],
      [2, 'tbsp', 'rice wine or Shaoxing wine (optional)', 'k'], [3, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'dark soy sauce', 'k'], [2, 'cups', 'hot water', 'o']
    ],
    steps: [
      'Put the pork in a pot of cold water, bring to a boil for 3 minutes, then drain and rinse.',
      'Heat the oil and sugar in a clean pot over low heat, stirring, until the sugar melts and turns amber.',
      'Add the pork and toss to coat in the caramel, then add the ginger, green onions, star anise, wine and both soy sauces.',
      'Pour in the hot water, cover and simmer on low for 45 minutes until the pork is tender.',
      'Uncover, turn up the heat and reduce the sauce, stirring, until it clings to the pork in a sticky glaze. Serve with rice.'
    ]
  },
  {
    id: 'taiwanese-sesame-noodles', name: 'Taiwanese cold sesame noodles', origin: 'Taiwan', desc: 'Ma jiang mian with a nutty sauce and crunchy cucumber',
    meal: ['main'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 10, cook: 8, serves: 2,
    ingredients: [
      [200, 'g', 'wheat noodles or miki', 'k'], [3, 'tbsp', 'peanut butter or sesame paste', 'k'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'vinegar', 'k'],
      [1, 'tbsp', 'sugar', 'k'], [1, 'tsp', 'sesame oil', 'k'], [2, 'cloves', 'garlic, grated', 'p'], [3, 'tbsp', 'warm water', 'o'],
      [1, 'pc', 'cucumber, cut into thin sticks', 'p'], [null, '', 'chili oil and toasted sesame seeds', 'k']
    ],
    steps: [
      'Boil the noodles until tender, then rinse under cold water and drain well. Toss with a few drops of sesame oil so they do not stick.',
      'Whisk the peanut butter, soy sauce, vinegar, sugar, the rest of the sesame oil, garlic and warm water into a smooth, pourable sauce.',
      'Pile the noodles into bowls, spoon over the sauce, and top with cucumber, chili oil and sesame seeds.',
      'Toss well before eating.'
    ]
  },
  {
    id: 'hk-milk-tea', name: 'Hong Kong milk tea', origin: 'Hong Kong', desc: 'Strong black tea smoothed with evaporated milk',
    meal: ['merienda'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 2, cook: 8, serves: 2,
    ingredients: [
      [4, 'pcs', 'black tea bags', 'k'], [2, 'cups', 'water', 'o'], [0.5, 'cup', 'evaporated milk', 'd'],
      [2, 'tbsp', 'sugar or condensed milk, to taste', 'k'], [null, '', 'ice, for the iced version', 'o']
    ],
    steps: [
      'Bring the water to a boil in a small pot, add the tea bags and simmer on low for 5 minutes so the tea gets very strong.',
      'Squeeze and remove the tea bags. For an extra smooth tea, pour it back and forth between two cups a few times.',
      'Stir in the sugar, then add the evaporated milk.',
      'Serve hot, or let it cool and pour over plenty of ice.'
    ]
  },
  {
    id: 'jian-dui-sesame-balls', name: 'Jian dui sesame balls', origin: 'China', desc: 'Chewy fried glutinous rice balls with sweet bean filling',
    meal: ['merienda', 'dessert'], tags: ['budget', 'veggie'], prep: 15, cook: 15, serves: 4,
    ingredients: [
      [1.5, 'cups', 'glutinous rice flour (malagkit flour)', 'k'], [0.25, 'cup', 'sugar', 'k'], [0.66, 'cup', 'hot water', 'o'],
      [0.5, 'cup', 'sweet red bean paste or ube halaya', 'k'], [0.33, 'cup', 'white sesame seeds', 'k'], [2, 'cups', 'cooking oil, for frying', 'k']
    ],
    steps: [
      'Dissolve the sugar in the hot water, then stir it into the flour and knead into a soft, smooth dough. Add a spoon of water if it cracks.',
      'Divide into 12 balls. Flatten each one, put a teaspoon of bean paste in the middle, pinch closed and roll smooth.',
      'Wet the balls lightly and roll them in the sesame seeds, pressing so the seeds stick.',
      'Heat the oil to medium-low, about 150 C, and fry the balls for 8 to 10 minutes, rolling and gently pressing them against the pan so they puff up and turn golden.',
      'Drain on paper towels and let them cool for a few minutes, as the filling gets very hot.'
    ]
  },
  {
    id: 'mango-pomelo-sago', name: 'Mango pomelo sago', origin: 'Hong Kong', desc: 'Chilled mango cream with sago pearls and pomelo',
    meal: ['dessert'], tags: ['easy', 'veggie'], prep: 15, cook: 15, serves: 4,
    ingredients: [
      [0.33, 'cup', 'small sago pearls', 'k'], [3, 'pcs', 'ripe mangoes', 'p'], [1, 'cup', 'coconut milk or fresh milk', 'd'],
      [0.5, 'cup', 'evaporated milk', 'd'], [3, 'tbsp', 'condensed milk or sugar, to taste', 'k'], [1, 'cup', 'pomelo segments, broken into bits', 'p']
    ],
    steps: [
      'Boil the sago in plenty of water for about 12 minutes, stirring often, until only a tiny white dot is left in the middle. Cover, rest 5 minutes, then rinse in cold water.',
      'Blend two mangoes with the coconut milk, evaporated milk and condensed milk until smooth.',
      'Dice the remaining mango.',
      'Stir the sago into the mango cream and chill. Serve topped with the diced mango and pomelo.'
    ]
  },
  {
    id: 'tang-yuan-ginger-syrup', name: 'Tang yuan in ginger syrup', origin: 'China', desc: 'Chewy glutinous rice balls in warm ginger and brown sugar syrup',
    meal: ['dessert'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [1, 'cup', 'glutinous rice flour (malagkit flour)', 'k'], [0.5, 'cup', 'warm water, plus a little more', 'o'], [3, 'cups', 'water, for the syrup', 'o'],
      [0.33, 'cup', 'brown sugar or muscovado', 'k'], [1, 'thumb', 'ginger, sliced', 'p'], [2, 'pcs', 'pandan leaves, knotted (optional)', 'p']
    ],
    steps: [
      'Simmer the 3 cups of water with the brown sugar, ginger and pandan for 10 minutes while you make the balls.',
      'Stir the warm water into the flour a little at a time and knead into a soft dough like playdough.',
      'Roll into small marble-size balls.',
      'Boil the balls in a separate pot of water for about 3 minutes, until they float and then 1 minute more.',
      'Lift them into bowls and ladle the hot ginger syrup over them.'
    ]
  },
  {
    id: 'douhua-ginger-syrup', name: 'Douhua tofu pudding', origin: 'Taiwan', desc: 'Silken tofu in ginger syrup with peanuts, a taho cousin',
    meal: ['dessert', 'merienda'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 5, cook: 10, serves: 3,
    ingredients: [
      [1, 'pack', 'silken tofu (about 300 g), or fresh taho without syrup', 'k'], [1, 'cup', 'water', 'o'], [0.33, 'cup', 'brown sugar', 'k'],
      [1, 'thumb', 'ginger, sliced', 'p'], [3, 'tbsp', 'roasted peanuts', 'k'], [null, '', 'cooked sago or red beans (optional)', 'k']
    ],
    steps: [
      'Simmer the water, brown sugar and ginger for 8 minutes into a light syrup.',
      'Warm the tofu gently in its pack in hot water for a few minutes, or serve it cold if you prefer.',
      'Scoop the tofu into bowls in thin slices with a large spoon.',
      'Pour over the ginger syrup and top with peanuts and sago or red beans.'
    ]
  }
];
