// Recipe dataset, part J: South Korea. Same format as parts E to H.
// Ingredient format: [quantity, unit, name, category]
// Categories: m meat, s seafood, p produce, d eggs and dairy, k pantry, o other
// Tags: easy, lazy, budget, onepot, veggie   Meals: breakfast, main, merienda, dessert

export const recipesJ = [
  {
    id: 'gyeran-jjim', name: 'Gyeran-jjim steamed egg', origin: 'South Korea', desc: 'Fluffy, puffed-up egg custard cooked in a small pot',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget', 'onepot'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [3, 'pcs', 'eggs', 'd'], [0.75, 'cup', 'water', 'o'], [1, 'tsp', 'fish sauce (or 0.5 tsp salt)', 'k'],
      [1, 'stalk', 'green onion, finely sliced', 'p'], [1, 'tsp', 'sesame oil', 'k'], [null, '', 'toasted sesame seeds', 'k']
    ],
    steps: [
      'Beat the eggs with the water and fish sauce until smooth and no streaks of white remain.',
      'Pour the mixture into a small pot and set it over medium heat.',
      'Stir gently along the bottom for about 3 minutes until soft curds start to form.',
      'Scatter the green onion on top, cover with a lid, and turn the heat to the lowest setting. Cook for 5 to 6 minutes until puffed and set.',
      'Drizzle with sesame oil, sprinkle with sesame seeds, and serve straight from the pot with rice.'
    ]
  },
  {
    id: 'gyeran-bap', name: 'Gyeran-bap butter egg rice', origin: 'South Korea', desc: 'Hot rice with a fried egg, butter, soy and seaweed',
    meal: ['breakfast'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 2, cook: 5, serves: 1,
    ingredients: [
      [1, 'cup', 'hot cooked rice', 'k'], [1, 'pc', 'egg', 'd'], [1, 'tbsp', 'butter', 'd'], [2, 'tsp', 'soy sauce', 'k'],
      [0.5, 'tsp', 'sesame oil', 'k'], [1, 'pack', 'roasted seaweed snack, crumbled', 'k'], [1, 'tsp', 'cooking oil', 'k']
    ],
    steps: [
      'Fry the egg in the oil over medium heat until the edges are crisp and the yolk is still runny.',
      'Put the hot rice in a bowl and bury the butter in the middle so it melts.',
      'Slide the egg on top, then add the soy sauce and sesame oil.',
      'Scatter the crumbled seaweed over everything and mix it all together before eating.'
    ]
  },
  {
    id: 'gilgeori-toast', name: 'Korean street toast', origin: 'South Korea', desc: 'Buttered toast with a cabbage omelette, ham and cheese',
    meal: ['breakfast', 'merienda'], tags: ['easy', 'budget'], prep: 8, cook: 10, serves: 2,
    ingredients: [
      [4, 'slices', 'white bread', 'k'], [2, 'pcs', 'eggs', 'd'], [1, 'cup', 'cabbage, finely shredded', 'p'],
      [0.25, 'pc', 'carrot, finely shredded', 'p'], [1, 'stalk', 'green onion, sliced', 'p'], [2, 'slices', 'sandwich ham', 'm'],
      [2, 'slices', 'cheese', 'd'], [2, 'tbsp', 'butter', 'd'], [2, 'tsp', 'sugar', 'k'], [null, '', 'ketchup and salt', 'k']
    ],
    steps: [
      'Beat the eggs with a pinch of salt, then stir in the cabbage, carrot and green onion.',
      'Melt half the butter in a pan and toast the bread on both sides until golden. Set aside.',
      'Melt the rest of the butter, split the egg mixture into two square patties roughly the size of the bread, and fry 2 minutes per side.',
      'Lay the ham in the pan for a few seconds to warm it.',
      'Build each sandwich with toast, egg patty, ham and cheese, then sprinkle with a teaspoon of sugar and squeeze on ketchup before closing.'
    ]
  },
  {
    id: 'yachae-juk', name: 'Yachae-juk vegetable rice porridge', origin: 'South Korea', desc: 'Gentle rice porridge with finely diced vegetables',
    meal: ['breakfast'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 8, cook: 20, serves: 2,
    ingredients: [
      [1.5, 'cups', 'cooked rice', 'k'], [4, 'cups', 'water', 'o'], [0.5, 'pc', 'carrot, finely diced', 'p'],
      [0.5, 'pc', 'zucchini or sayote, finely diced', 'p'], [0.5, 'pc', 'onion, finely diced', 'p'], [3, 'pcs', 'fresh mushrooms, diced', 'p'],
      [1, 'tbsp', 'sesame oil', 'k'], [1, 'tsp', 'soy sauce', 'k'], [null, '', 'salt and toasted sesame seeds', 'k']
    ],
    steps: [
      'Heat the sesame oil in a pot over medium heat and stir the carrot, zucchini, onion and mushrooms for 2 minutes.',
      'Add the cooked rice and stir for a minute so it soaks up the oil.',
      'Pour in the water and bring to a boil, then lower the heat and simmer for about 15 minutes, stirring often so it does not stick.',
      'When the rice is soft and the porridge is thick, season with the soy sauce and salt to taste.',
      'Serve hot with sesame seeds on top. Add a splash of water if it gets too thick.'
    ]
  },
  {
    id: 'kongnamul-guk', name: 'Kongnamul-guk bean sprout soup', origin: 'South Korea', desc: 'Light, clean sprout soup with garlic and green onion',
    meal: ['breakfast', 'main'], tags: ['easy', 'budget', 'onepot'], prep: 5, cook: 15, serves: 3,
    ingredients: [
      [250, 'g', 'soybean sprouts (or mung bean togue)', 'p'], [5, 'cups', 'water', 'o'], [1, 'tsp', 'anchovy or dashi stock powder', 'k'],
      [3, 'cloves', 'garlic, minced', 'p'], [1, 'tbsp', 'fish sauce', 'k'], [2, 'stalks', 'green onions, sliced', 'p'],
      [0.5, 'tsp', 'gochugaru (or chili flakes), optional', 'k'], [null, '', 'salt', 'k']
    ],
    steps: [
      'Rinse the sprouts well and pick off any loose skins.',
      'Bring the water and stock powder to a boil in a pot, then add the sprouts and cover with a lid.',
      'Cook covered for 8 minutes without lifting the lid, which keeps the sprouts from tasting grassy.',
      'Add the garlic and fish sauce, simmer 2 minutes more, and season with salt.',
      'Stir in the green onions and gochugaru, if using, and serve with rice.'
    ]
  },
  {
    id: 'miyeok-guk', name: 'Miyeok-guk seaweed soup', origin: 'South Korea', desc: 'Beef and wakame soup, the Korean birthday soup',
    meal: ['breakfast', 'main'], tags: ['budget', 'onepot'], prep: 10, cook: 25, serves: 4,
    ingredients: [
      [15, 'g', 'dried wakame seaweed', 'k'], [150, 'g', 'beef (brisket or sirloin), thinly sliced', 'm'], [1, 'tbsp', 'sesame oil', 'k'],
      [3, 'cloves', 'garlic, minced', 'p'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'fish sauce', 'k'], [6, 'cups', 'water', 'o'],
      [null, '', 'salt', 'k']
    ],
    steps: [
      'Soak the wakame in a bowl of water for 10 minutes until it swells, then drain, squeeze dry and cut into bite-size pieces.',
      'Heat the sesame oil in a pot over medium heat and stir-fry the beef until it loses its pink color.',
      'Add the wakame and garlic, plus 1 tablespoon of the soy sauce, and stir-fry for 2 minutes.',
      'Pour in the water, bring to a boil, then simmer uncovered for 20 minutes so the broth gets rich.',
      'Season with the remaining soy sauce, the fish sauce and salt to taste. Serve with rice.'
    ]
  },
  {
    id: 'kimchi-jjigae', name: 'Kimchi jjigae', origin: 'South Korea', desc: 'Sour, spicy kimchi stew with pork belly and tofu',
    meal: ['main'], tags: ['easy', 'budget', 'onepot'], prep: 10, cook: 20, serves: 3,
    ingredients: [
      [200, 'g', 'pork belly, sliced thin', 'm'], [2, 'cups', 'sour, well-fermented kimchi, chopped', 'k'], [0.25, 'cup', 'kimchi juice', 'k'],
      [0.5, 'pc', 'onion, sliced', 'p'], [2, 'cloves', 'garlic, minced', 'p'], [1, 'tbsp', 'gochujang', 'k'], [1, 'tsp', 'gochugaru', 'k'],
      [0.5, 'tsp', 'sugar', 'k'], [2.5, 'cups', 'water', 'o'], [1, 'block', 'tofu, sliced', 'k'], [2, 'stalks', 'green onions, cut', 'p']
    ],
    steps: [
      'Fry the pork belly in a pot over medium heat for 3 to 4 minutes until some fat renders out.',
      'Add the kimchi, onion and garlic and stir-fry for 3 minutes until the kimchi softens.',
      'Stir in the gochujang, gochugaru and sugar, then pour in the water and kimchi juice.',
      'Bring to a boil and simmer for 10 minutes.',
      'Lay the tofu slices on top, simmer 3 more minutes, then add the green onions and serve bubbling with rice.'
    ]
  },
  {
    id: 'doenjang-jjigae', name: 'Doenjang jjigae', origin: 'South Korea', desc: 'Hearty soybean paste stew with tofu and vegetables',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [2, 'tbsp', 'doenjang (or white miso)', 'k'], [0.5, 'tbsp', 'gochujang', 'k'], [2.5, 'cups', 'water', 'o'],
      [1, 'pc', 'small potato, cubed', 'p'], [0.5, 'pc', 'zucchini or sayote, cubed', 'p'], [0.5, 'pc', 'onion, diced', 'p'],
      [4, 'pcs', 'fresh mushrooms, sliced', 'p'], [2, 'cloves', 'garlic, minced', 'p'], [1, 'block', 'tofu, cubed', 'k'],
      [1, 'pc', 'green chili (siling haba), sliced', 'p'], [1, 'stalk', 'green onion, sliced', 'p']
    ],
    steps: [
      'Bring the water to a boil in a small pot and dissolve the doenjang and gochujang in it.',
      'Add the potato and simmer for 5 minutes.',
      'Add the zucchini, onion, mushrooms and garlic and simmer 5 more minutes until the potato is tender.',
      'Slide in the tofu and chili and cook for 3 minutes.',
      'Top with green onion and serve hot with rice.'
    ]
  },
  {
    id: 'sundubu-jjigae', name: 'Sundubu jjigae', origin: 'South Korea', desc: 'Spicy silken tofu stew with shrimp and a cracked egg',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 5, cook: 15, serves: 2,
    ingredients: [
      [300, 'g', 'silken tofu (1 tube or pack)', 'k'], [150, 'g', 'shrimp or clams, cleaned', 's'], [1, 'tbsp', 'cooking oil', 'k'],
      [1.5, 'tbsp', 'gochugaru', 'k'], [0.5, 'pc', 'onion, diced', 'p'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'tbsp', 'soy sauce', 'k'],
      [1, 'tsp', 'fish sauce', 'k'], [1.5, 'cups', 'water', 'o'], [1, 'pc', 'egg', 'd'], [1, 'stalk', 'green onion, sliced', 'p']
    ],
    steps: [
      'Heat the oil in a small pot over low heat, add the gochugaru, onion and garlic, and stir for 1 minute to make a red chili oil.',
      'Add the soy sauce and water and bring to a boil.',
      'Spoon in the silken tofu in big chunks and add the shrimp. Simmer for 5 minutes, breaking the tofu up a little.',
      'Season with the fish sauce, crack the egg into the middle, and cook 1 to 2 minutes until just set.',
      'Scatter the green onion on top and serve right away with rice.'
    ]
  },
  {
    id: 'budae-jjigae', name: 'Budae jjigae army stew', origin: 'South Korea', desc: 'Spam, hotdog, kimchi and ramyeon in one spicy pot',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 15, serves: 3,
    ingredients: [
      [0.5, 'can', 'Spam or luncheon meat, sliced', 'm'], [3, 'pcs', 'hotdogs, sliced diagonally', 'm'], [1, 'cup', 'kimchi, chopped', 'k'],
      [0.5, 'pc', 'onion, sliced', 'p'], [3, 'tbsp', 'baked beans', 'k'], [1, 'pack', 'instant ramyeon noodles (discard seasoning)', 'k'],
      [1, 'slice', 'cheese', 'd'], [4, 'cups', 'water', 'o'], [1, 'tbsp', 'gochugaru', 'k'], [1, 'tbsp', 'gochujang', 'k'],
      [1, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'minced garlic', 'p'], [1, 'tsp', 'sugar', 'k'], [2, 'stalks', 'green onions, cut', 'p']
    ],
    steps: [
      'Mix the gochugaru, gochujang, soy sauce, garlic and sugar in a small bowl to make the sauce.',
      'Arrange the Spam, hotdogs, kimchi, onion and baked beans in sections in a wide pot, and spoon the sauce into the middle.',
      'Pour in the water, cover and bring to a boil, then simmer for 8 minutes.',
      'Add the ramyeon noodles and cook for 3 minutes, loosening them with chopsticks.',
      'Lay the cheese on top, add the green onions, and serve at the table straight from the pot.'
    ]
  },
  {
    id: 'pan-bibimbap', name: 'Pan bibimbap', origin: 'South Korea', desc: 'Rice bowl with beef, vegetables, egg and gochujang sauce',
    meal: ['main'], tags: ['budget'], prep: 15, cook: 20, serves: 3,
    ingredients: [
      [3, 'cups', 'cooked rice', 'k'], [200, 'g', 'ground beef', 'm'], [1, 'pc', 'carrot, cut into thin strips', 'p'],
      [1, 'bunch', 'spinach or pechay, cut', 'p'], [2, 'cups', 'mung bean sprouts (togue)', 'p'], [3, 'pcs', 'eggs', 'd'],
      [2, 'tbsp', 'soy sauce', 'k'], [2, 'cloves', 'garlic, minced', 'p'], [2, 'tbsp', 'sesame oil', 'k'], [1, 'tbsp', 'cooking oil', 'k'],
      [3, 'tbsp', 'gochujang', 'k'], [1, 'tbsp', 'sugar', 'k'], [1, 'tsp', 'vinegar', 'k'], [null, '', 'salt and toasted sesame seeds', 'k']
    ],
    steps: [
      'Make the sauce by stirring the gochujang, sugar, vinegar, 1 tablespoon sesame oil and 1 tablespoon water together.',
      'Blanch the sprouts and then the spinach in boiling water for 1 minute each, squeeze dry, and season each with a pinch of salt and a few drops of sesame oil.',
      'Stir-fry the carrot in a little oil for 2 minutes with a pinch of salt and set aside. Then brown the beef with the garlic and soy sauce.',
      'Fry the eggs sunny side up.',
      'Spoon rice into bowls, arrange the vegetables and beef on top in sections, add an egg, and serve with the sauce to mix in.'
    ]
  },
  {
    id: 'beef-bulgogi', name: 'Beef bulgogi', origin: 'South Korea', desc: 'Sweet soy-marinated beef, seared fast and hot',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 10, serves: 4,
    ingredients: [
      [400, 'g', 'beef (sirloin or shabu-shabu cut), thinly sliced', 'm'], [4, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'sugar', 'k'],
      [1, 'tbsp', 'sesame oil', 'k'], [4, 'cloves', 'garlic, minced', 'p'], [0.25, 'pc', 'pear or apple, grated', 'p'],
      [1, 'pc', 'onion, sliced', 'p'], [2, 'stalks', 'green onions, cut', 'p'], [1, 'tbsp', 'cooking oil', 'k'],
      [null, '', 'black pepper and toasted sesame seeds', 'k']
    ],
    steps: [
      'Mix the soy sauce, sugar, sesame oil, garlic, grated pear and a good pinch of pepper in a bowl.',
      'Add the beef and onion, massage the marinade in, and leave for 10 minutes.',
      'Heat the oil in a wide pan over high heat until very hot.',
      'Spread the beef in one layer and sear for 3 to 4 minutes, turning once, until browned and the sauce is sticky. Cook in batches if the pan is crowded.',
      'Toss in the green onions, sprinkle with sesame seeds and serve with rice and lettuce.'
    ]
  },
  {
    id: 'dak-galbi', name: 'Dak galbi', origin: 'South Korea', desc: 'Spicy chicken stir-fry with cabbage and kamote',
    meal: ['main'], tags: ['onepot'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'boneless chicken thighs, cut into chunks', 'm'], [0.25, 'pc', 'cabbage, cut into chunks', 'p'],
      [1, 'pc', 'kamote (sweet potato), sliced thin', 'p'], [1, 'pc', 'onion, sliced', 'p'], [2, 'stalks', 'green onions, cut', 'p'],
      [3, 'tbsp', 'gochujang', 'k'], [1, 'tbsp', 'gochugaru', 'k'], [2, 'tbsp', 'soy sauce', 'k'], [1.5, 'tbsp', 'sugar', 'k'],
      [1, 'tbsp', 'minced garlic', 'p'], [1, 'tsp', 'grated ginger', 'p'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'sliced cheese, optional', 'd']
    ],
    steps: [
      'Mix the gochujang, gochugaru, soy sauce, sugar, garlic and ginger, then toss the chicken in half of the sauce.',
      'Heat the oil in a large pan over medium-high heat and cook the chicken for 5 minutes until it starts to brown.',
      'Add the kamote, cabbage, onion and the rest of the sauce with 3 tablespoons of water.',
      'Stir-fry for 10 to 12 minutes until the chicken is cooked and the kamote is tender.',
      'Toss in the green onions. If you like, lay cheese on top and cover for a minute to melt.'
    ]
  },
  {
    id: 'japchae', name: 'Japchae', origin: 'South Korea', desc: 'Glass noodles stir-fried with beef and vegetables',
    meal: ['main'], tags: [], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [150, 'g', 'sweet potato glass noodles (or sotanghon)', 'k'], [150, 'g', 'beef or pork, cut into strips', 'm'],
      [1, 'bunch', 'spinach, cut', 'p'], [1, 'pc', 'carrot, cut into thin strips', 'p'], [1, 'pc', 'onion, sliced', 'p'],
      [5, 'pcs', 'mushrooms, sliced', 'p'], [3, 'cloves', 'garlic, minced', 'p'], [4, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'sugar', 'k'],
      [2, 'tbsp', 'sesame oil', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [null, '', 'toasted sesame seeds and black pepper', 'k']
    ],
    steps: [
      'Boil the noodles for 6 minutes (or as the pack says), drain, rinse briefly, and cut into shorter lengths with scissors. Toss with 1 tablespoon sesame oil.',
      'Mix the soy sauce, sugar and remaining sesame oil in a bowl to make the sauce.',
      'In a wide pan with the cooking oil, stir-fry the meat with the garlic for 3 minutes, then add the onion, carrot and mushrooms and cook 3 more minutes.',
      'Add the spinach and stir until wilted.',
      'Add the noodles and sauce and toss over medium heat for 2 to 3 minutes until glossy. Finish with sesame seeds and pepper.'
    ]
  },
  {
    id: 'jjajangmyeon', name: 'Jjajangmyeon', origin: 'South Korea', desc: 'Noodles in a thick black bean sauce with pork',
    meal: ['main'], tags: [], prep: 10, cook: 20, serves: 3,
    ingredients: [
      [300, 'g', 'fresh noodles (udon or thick miki)', 'k'], [200, 'g', 'pork belly, diced', 'm'], [4, 'tbsp', 'chunjang black bean paste', 'k'],
      [2, 'pcs', 'onions, diced', 'p'], [1, 'pc', 'potato, diced small', 'p'], [0.5, 'pc', 'zucchini or sayote, diced', 'p'],
      [1, 'tbsp', 'sugar', 'k'], [3, 'tbsp', 'cooking oil', 'k'], [1.5, 'cups', 'water', 'o'], [1.5, 'tbsp', 'cornstarch', 'k'],
      [0.5, 'pc', 'cucumber, cut into matchsticks', 'p']
    ],
    steps: [
      'Fry the black bean paste in 2 tablespoons of the oil over low heat for 2 minutes, stirring, then scoop it out.',
      'In the same pot, add the remaining oil and cook the pork for 4 minutes until browned. Add the potato, onions and zucchini and cook 4 more minutes.',
      'Stir in the fried paste, sugar and water, and simmer for 8 minutes until the potato is soft.',
      'Mix the cornstarch with 3 tablespoons of water, stir it in, and cook 1 minute until the sauce is thick and glossy.',
      'Cook the noodles as the pack says, drain, and ladle the sauce over them. Top with cucumber.'
    ]
  },
  {
    id: 'bibim-guksu', name: 'Bibim guksu', origin: 'South Korea', desc: 'Cold spicy-sweet somen tossed with kimchi and cucumber',
    meal: ['main', 'merienda'], tags: ['easy', 'budget'], prep: 10, cook: 10, serves: 2,
    ingredients: [
      [200, 'g', 'somen or thin wheat noodles', 'k'], [3, 'tbsp', 'gochujang', 'k'], [2, 'tbsp', 'vinegar', 'k'], [1.5, 'tbsp', 'sugar', 'k'],
      [1, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'sesame oil', 'k'], [1, 'tsp', 'minced garlic', 'p'], [0.5, 'cup', 'kimchi, chopped', 'k'],
      [0.5, 'pc', 'cucumber, cut into matchsticks', 'p'], [1, 'pc', 'hard-boiled egg, halved', 'd'], [null, '', 'toasted sesame seeds', 'k']
    ],
    steps: [
      'Stir the gochujang, vinegar, sugar, soy sauce, sesame oil and garlic together in a large bowl.',
      'Cook the noodles as the pack says, usually 3 to 4 minutes.',
      'Drain and rinse the noodles under cold running water, rubbing them with your hands to remove starch, then drain well.',
      'Add the noodles and kimchi to the sauce and toss until evenly red.',
      'Pile into bowls and top with cucumber, the egg halves and sesame seeds.'
    ]
  },
  {
    id: 'janchi-guksu', name: 'Janchi guksu', origin: 'South Korea', desc: 'Warm somen in light anchovy broth with egg strips',
    meal: ['main'], tags: ['easy', 'budget'], prep: 10, cook: 20, serves: 2,
    ingredients: [
      [200, 'g', 'somen noodles', 'k'], [5, 'cups', 'water', 'o'], [1.5, 'tsp', 'anchovy or dashi stock powder', 'k'],
      [1, 'tbsp', 'soy sauce', 'k'], [1, 'tsp', 'fish sauce', 'k'], [0.5, 'pc', 'zucchini or sayote, cut into thin strips', 'p'],
      [0.5, 'pc', 'carrot, cut into thin strips', 'p'], [1, 'pc', 'egg', 'd'], [0.5, 'cup', 'kimchi, chopped', 'k'],
      [1, 'sheet', 'roasted nori, cut into strips', 'k'], [1, 'stalk', 'green onion, sliced', 'p'], [1, 'tsp', 'cooking oil', 'k']
    ],
    steps: [
      'Bring the water and stock powder to a boil, season with the soy sauce and fish sauce, and keep at a low simmer.',
      'Beat the egg, pour it thinly into a lightly oiled pan, cook until set on both sides, and slice into strips.',
      'Drop the zucchini and carrot into the broth for 2 minutes, then lift them out.',
      'Cook the noodles in a separate pot of boiling water, drain and rinse in cold water so they stay springy.',
      'Put the noodles in bowls, ladle the hot broth over, and top with the vegetables, egg strips, kimchi, nori and green onion.'
    ]
  },
  {
    id: 'kimchi-cheese-ramyeon', name: 'Kimchi cheese ramyeon', origin: 'South Korea', desc: 'Instant ramyeon upgraded with kimchi, egg and cheese',
    meal: ['main', 'merienda'], tags: ['easy', 'lazy', 'budget', 'onepot'], prep: 2, cook: 6, serves: 1,
    ingredients: [
      [1, 'pack', 'Korean instant ramyeon (any spicy kind)', 'k'], [2.5, 'cups', 'water', 'o'], [0.33, 'cup', 'kimchi, chopped', 'k'],
      [1, 'pc', 'egg', 'd'], [1, 'slice', 'cheese', 'd'], [1, 'stalk', 'green onion, sliced', 'p']
    ],
    steps: [
      'Bring the water to a boil with the kimchi and the soup packets.',
      'Add the noodles and cook for 2 minutes, lifting them with chopsticks a few times so they stay chewy.',
      'Crack the egg into the pot and cook 1 more minute without stirring.',
      'Turn off the heat, lay the cheese on top, and scatter the green onion. Eat while the cheese melts into the broth.'
    ]
  },
  {
    id: 'dubu-jorim', name: 'Dubu jorim braised tofu', origin: 'South Korea', desc: 'Pan-fried tofu simmered in spicy soy sauce',
    meal: ['main'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 15, serves: 3,
    ingredients: [
      [1, 'block', 'firm tofu, sliced 1 cm thick', 'k'], [2, 'tbsp', 'cooking oil', 'k'], [3, 'tbsp', 'soy sauce', 'k'], [0.5, 'cup', 'water', 'o'],
      [1, 'tsp', 'gochugaru (or chili flakes)', 'k'], [1, 'tsp', 'sugar', 'k'], [2, 'cloves', 'garlic, minced', 'p'], [1, 'tsp', 'sesame oil', 'k'],
      [1, 'stalk', 'green onion, sliced', 'p'], [null, '', 'toasted sesame seeds', 'k']
    ],
    steps: [
      'Pat the tofu slices dry with paper towels.',
      'Fry them in the oil over medium heat for about 3 minutes per side until golden.',
      'Mix the soy sauce, water, gochugaru, sugar, garlic and sesame oil in a bowl.',
      'Pour the sauce over the tofu, cover, and simmer on low for 5 to 6 minutes, spooning the sauce over the top once or twice, until most of it is absorbed.',
      'Finish with green onion and sesame seeds and serve with rice.'
    ]
  },
  {
    id: 'dubu-kimchi', name: 'Dubu kimchi', origin: 'South Korea', desc: 'Stir-fried pork and kimchi with warm sliced tofu',
    meal: ['main'], tags: ['easy', 'budget'], prep: 5, cook: 15, serves: 3,
    ingredients: [
      [150, 'g', 'pork belly or kasim, thinly sliced', 'm'], [1.5, 'cups', 'kimchi, chopped', 'k'], [0.5, 'pc', 'onion, sliced', 'p'],
      [1, 'tsp', 'gochujang', 'k'], [1, 'tsp', 'sugar', 'k'], [1, 'tbsp', 'cooking oil', 'k'], [1, 'tsp', 'sesame oil', 'k'],
      [1, 'block', 'firm tofu', 'k'], [1, 'stalk', 'green onion, sliced', 'p'], [null, '', 'toasted sesame seeds', 'k']
    ],
    steps: [
      'Simmer the whole block of tofu in lightly salted water for 5 minutes, then drain and cut into thick slices.',
      'Meanwhile, stir-fry the pork in the oil over medium-high heat for 4 minutes until browned.',
      'Add the kimchi, onion, gochujang and sugar and stir-fry for 5 minutes until the kimchi is soft and a little caramelized.',
      'Stir in the sesame oil and green onion.',
      'Arrange the tofu slices around a plate, pile the kimchi pork in the middle, and sprinkle with sesame seeds.'
    ]
  },
  {
    id: 'gamja-jorim', name: 'Gamja jorim soy-glazed potatoes', origin: 'South Korea', desc: 'Sweet and salty glazed potato cubes, great with rice',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [3, 'pcs', 'medium potatoes, cut into small cubes', 'p'], [0.5, 'pc', 'onion, diced', 'p'], [0.5, 'pc', 'carrot, diced', 'p'],
      [1, 'tbsp', 'cooking oil', 'k'], [3, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'sugar', 'k'], [1, 'tbsp', 'honey or corn syrup', 'k'],
      [2, 'cloves', 'garlic, minced', 'p'], [1, 'cup', 'water', 'o'], [1, 'tsp', 'sesame oil', 'k'], [null, '', 'toasted sesame seeds', 'k']
    ],
    steps: [
      'Soak the potato cubes in water for 5 minutes to remove some starch, then drain.',
      'Fry the potatoes in the oil over medium heat for 3 minutes until the edges turn clear.',
      'Add the onion, carrot, garlic, soy sauce, sugar and water. Bring to a boil, then simmer uncovered for 12 to 15 minutes, stirring now and then.',
      'When the potatoes are tender and only a little sauce is left, stir in the honey and cook 1 minute more until glossy.',
      'Turn off the heat and toss with the sesame oil and seeds.'
    ]
  },
  {
    id: 'egg-jangjorim', name: 'Egg jangjorim', origin: 'South Korea', desc: 'Boiled eggs braised in sweet garlic soy sauce',
    meal: ['main'], tags: ['easy', 'budget', 'onepot', 'veggie'], prep: 5, cook: 25, serves: 4,
    ingredients: [
      [8, 'pcs', 'eggs', 'd'], [0.5, 'cup', 'soy sauce', 'k'], [1, 'cup', 'water', 'o'], [3, 'tbsp', 'sugar', 'k'],
      [6, 'cloves', 'garlic, peeled', 'p'], [2, 'pcs', 'green chilies (siling haba)', 'p'], [1, 'tsp', 'sesame oil', 'k']
    ],
    steps: [
      'Boil the eggs for 8 minutes, cool them in cold water, and peel.',
      'Put the soy sauce, water, sugar, garlic and chilies in a small pot and bring to a boil.',
      'Add the peeled eggs and simmer on low for 15 minutes, rolling them around every few minutes so they color evenly.',
      'Turn off the heat and stir in the sesame oil.',
      'Serve the eggs halved with some of the sauce and garlic over rice. They keep in the fridge in their sauce for 5 days.'
    ]
  },
  {
    id: 'eomuk-bokkeum', name: 'Eomuk bokkeum fish cake stir-fry', origin: 'South Korea', desc: 'Sweet soy fish cake strips with onion and carrot',
    meal: ['main'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 8, serves: 3,
    ingredients: [
      [200, 'g', 'Korean fish cakes (or fish tofu), sliced into strips', 's'], [0.5, 'pc', 'onion, sliced', 'p'],
      [0.25, 'pc', 'carrot, cut into thin strips', 'p'], [1, 'tbsp', 'cooking oil', 'k'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'sugar', 'k'],
      [2, 'tbsp', 'water', 'o'], [1, 'clove', 'garlic, minced', 'p'], [0.5, 'tsp', 'gochugaru, optional', 'k'], [1, 'tsp', 'sesame oil', 'k']
    ],
    steps: [
      'Pour hot water over the fish cake strips to rinse off excess oil, then drain.',
      'Stir-fry the onion and carrot in the oil over medium heat for 2 minutes.',
      'Add the fish cakes and garlic and stir-fry for 2 minutes.',
      'Add the soy sauce, sugar, water and gochugaru and toss until the sauce is absorbed and sticky, about 2 minutes.',
      'Turn off the heat, add the sesame oil, and serve with rice or pack it in a baon.'
    ]
  },
  {
    id: 'ojingeo-bokkeum', name: 'Ojingeo bokkeum spicy squid', origin: 'South Korea', desc: 'Squid and vegetables in a fiery gochujang glaze',
    meal: ['main'], tags: ['easy'], prep: 15, cook: 8, serves: 3,
    ingredients: [
      [500, 'g', 'squid, cleaned and sliced into rings', 's'], [1, 'pc', 'onion, sliced', 'p'], [0.5, 'pc', 'carrot, sliced thin', 'p'],
      [1, 'cup', 'cabbage, cut into chunks', 'p'], [2, 'stalks', 'green onions, cut', 'p'], [1, 'pc', 'green chili, sliced', 'p'],
      [2, 'tbsp', 'gochujang', 'k'], [1.5, 'tbsp', 'gochugaru', 'k'], [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'sugar', 'k'],
      [1, 'tbsp', 'minced garlic', 'p'], [1, 'tbsp', 'cooking oil', 'k'], [1, 'tsp', 'sesame oil', 'k']
    ],
    steps: [
      'Mix the gochujang, gochugaru, soy sauce, sugar and garlic into a paste.',
      'Heat the oil in a wok over high heat and stir-fry the onion, carrot and cabbage for 2 minutes.',
      'Add the squid and the sauce and stir-fry for 3 to 4 minutes, just until the squid turns white and curls. Do not overcook or it gets tough.',
      'Toss in the green onions and chili, drizzle with sesame oil, and serve hot with rice.'
    ]
  },
  {
    id: 'spam-mayo-deopbap', name: 'Spam mayo rice bowl', origin: 'South Korea', desc: 'Glazed Spam and soft egg over rice with mayo and nori',
    meal: ['main'], tags: ['easy', 'lazy'], prep: 5, cook: 10, serves: 2,
    ingredients: [
      [0.5, 'can', 'Spam or luncheon meat, diced', 'm'], [3, 'pcs', 'eggs', 'd'], [0.5, 'pc', 'onion, diced', 'p'],
      [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'sugar', 'k'], [2, 'tbsp', 'water', 'o'], [2, 'cups', 'hot cooked rice', 'k'],
      [2, 'tbsp', 'mayonnaise', 'k'], [1, 'sheet', 'roasted nori, cut into strips', 'k'], [1, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Fry the Spam in a dry pan over medium heat until browned on all sides, then add the onion and cook 2 minutes.',
      'Add the soy sauce, sugar and water and stir until the sauce coats the Spam. Set aside.',
      'Wipe the pan, add the oil, and softly scramble the eggs.',
      'Divide the rice between bowls, top with the egg and Spam, zigzag the mayonnaise over, and finish with nori strips.'
    ]
  },
  {
    id: 'dakgangjeong', name: 'Dakgangjeong crispy glazed chicken', origin: 'South Korea', desc: 'Crunchy fried chicken bites in honey garlic glaze',
    meal: ['main', 'merienda'], tags: [], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'boneless chicken thighs, cut into bite-size pieces', 'm'], [0.5, 'cup', 'cornstarch', 'k'], [null, '', 'salt and pepper', 'k'],
      [2, 'cups', 'cooking oil for frying', 'k'], [2, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'sugar', 'k'], [2, 'tbsp', 'honey', 'k'],
      [1, 'tbsp', 'gochujang, optional for heat', 'k'], [3, 'cloves', 'garlic, minced', 'p'], [2, 'tbsp', 'water', 'o'],
      [2, 'tbsp', 'roasted peanuts, crushed', 'k']
    ],
    steps: [
      'Season the chicken with salt and pepper, then toss in the cornstarch until every piece is coated.',
      'Fry in hot oil in batches for 5 to 6 minutes until golden and cooked through. For extra crunch, fry everything a second time for 1 minute.',
      'In a wide pan, simmer the soy sauce, sugar, honey, gochujang, garlic and water for 2 to 3 minutes until bubbly and slightly thick.',
      'Turn off the heat, add the fried chicken, and toss until glazed.',
      'Sprinkle with crushed peanuts and serve right away while still crisp.'
    ]
  },
  {
    id: 'kimchijeon', name: 'Kimchijeon kimchi pancake', origin: 'South Korea', desc: 'Crisp-edged pancake made with sour kimchi',
    meal: ['merienda'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 12, serves: 2,
    ingredients: [
      [1, 'cup', 'sour kimchi, chopped', 'k'], [3, 'tbsp', 'kimchi juice', 'k'], [0.75, 'cup', 'all-purpose flour', 'k'],
      [0.5, 'cup', 'cold water', 'o'], [0.25, 'pc', 'onion, sliced thin', 'p'], [0.5, 'tsp', 'sugar', 'k'], [3, 'tbsp', 'cooking oil', 'k'],
      [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'vinegar', 'k']
    ],
    steps: [
      'Mix the kimchi, kimchi juice, flour, cold water, onion and sugar into a thick batter. A few lumps are fine.',
      'Heat 2 tablespoons of oil in a large pan over medium-high heat and spread the batter thinly to the edges.',
      'Fry for 4 minutes until the bottom is crisp and brown, then flip, add the rest of the oil around the edges, and fry 3 to 4 minutes more.',
      'Mix the soy sauce and vinegar for dipping, cut the pancake into wedges, and serve hot.'
    ]
  },
  {
    id: 'pajeon', name: 'Pajeon green onion pancake', origin: 'South Korea', desc: 'Savory pancake packed with long green onions',
    meal: ['merienda'], tags: ['easy', 'budget', 'veggie'], prep: 5, cook: 12, serves: 2,
    ingredients: [
      [1, 'bunch', 'green onions, cut into 10 cm lengths', 'p'], [1, 'cup', 'all-purpose flour', 'k'], [2, 'tbsp', 'cornstarch', 'k'],
      [1, 'cup', 'ice-cold water', 'o'], [1, 'pc', 'egg', 'd'], [0.5, 'tsp', 'salt', 'k'], [3, 'tbsp', 'cooking oil', 'k'],
      [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'vinegar', 'k'], [null, '', 'gochugaru or chili flakes', 'k']
    ],
    steps: [
      'Whisk the flour, cornstarch, salt and ice-cold water into a smooth, runny batter. Cold water keeps it crisp.',
      'Heat 2 tablespoons of oil in a large pan over medium-high heat and lay the green onions side by side in it.',
      'Pour the batter evenly over the onions, then drizzle the beaten egg on top.',
      'Fry for 4 minutes until the bottom is golden, flip, add the rest of the oil, and press down with a spatula. Fry 3 to 4 minutes more.',
      'Serve in squares with a dip of soy sauce, vinegar and a pinch of gochugaru.'
    ]
  },
  {
    id: 'tuna-mayo-kimbap', name: 'Tuna mayo kimbap', origin: 'South Korea', desc: 'Seaweed rice rolls filled with creamy tuna and egg',
    meal: ['merienda', 'main'], tags: ['easy', 'budget'], prep: 20, cook: 5, serves: 3,
    ingredients: [
      [2.5, 'cups', 'cooked rice, still warm', 'k'], [1, 'tbsp', 'sesame oil', 'k'], [null, '', 'salt and toasted sesame seeds', 'k'],
      [3, 'sheets', 'roasted nori for kimbap or sushi', 'k'], [1, 'can', 'tuna, well drained', 's'], [3, 'tbsp', 'mayonnaise', 'k'],
      [2, 'pcs', 'eggs', 'd'], [0.5, 'pc', 'cucumber, cut into long strips', 'p'], [0.5, 'pc', 'carrot, cut into long strips', 'p'],
      [3, 'strips', 'yellow pickled radish (or sweet pickle spears)', 'k'], [1, 'tsp', 'cooking oil', 'k']
    ],
    steps: [
      'Season the warm rice with the sesame oil, a pinch of salt and sesame seeds. Mix the tuna with the mayonnaise and a little pepper.',
      'Beat the eggs, cook them in a thin layer in the oiled pan, and slice into long strips. Stir-fry the carrot for 1 minute.',
      'Lay a nori sheet shiny side down, spread a thin layer of rice over two thirds of it, and line up the tuna, egg, cucumber, carrot and radish near the bottom.',
      'Roll tightly away from you, pressing as you go, and seal the end with a few grains of rice.',
      'Brush the roll with a little sesame oil and slice into rounds with a wet knife.'
    ]
  },
  {
    id: 'gun-mandu', name: 'Gun mandu pan-fried dumplings', origin: 'South Korea', desc: 'Frozen dumplings crisped on one side, steamed on top',
    meal: ['merienda'], tags: ['easy', 'lazy'], prep: 2, cook: 10, serves: 2,
    ingredients: [
      [16, 'pcs', 'frozen mandu or gyoza', 'o'], [2, 'tbsp', 'cooking oil', 'k'], [0.25, 'cup', 'water', 'o'],
      [2, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'vinegar', 'k'], [0.5, 'tsp', 'gochugaru or chili flakes', 'k'], [null, '', 'pinch of sugar', 'k']
    ],
    steps: [
      'Heat the oil in a nonstick pan over medium heat and set the frozen dumplings in flat side down.',
      'Fry for 2 to 3 minutes until the bottoms are golden.',
      'Pour in the water, cover right away, and steam for 5 minutes until the water is gone and the filling is hot.',
      'Uncover and fry 1 more minute to re-crisp the bottoms.',
      'Stir the soy sauce, vinegar, gochugaru and sugar together for dipping.'
    ]
  },
  {
    id: 'gyeranppang', name: 'Gyeranppang egg bread', origin: 'South Korea', desc: 'Sweet little breads baked with a whole egg on top',
    meal: ['merienda', 'breakfast'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [0.5, 'cup', 'all-purpose flour', 'k'], [1, 'tsp', 'baking powder', 'k'], [2, 'tbsp', 'sugar', 'k'], [null, '', 'pinch of salt', 'k'],
      [0.33, 'cup', 'milk', 'd'], [5, 'pcs', 'eggs (1 for batter, 4 for topping)', 'd'], [1, 'tbsp', 'melted butter, plus more for greasing', 'd'],
      [null, '', 'chopped parsley or grated cheese, optional', 'd']
    ],
    steps: [
      'Heat the oven or oven toaster to 200 C and butter 4 ramekins or large muffin cups.',
      'Whisk the flour, baking powder, sugar and salt, then stir in the milk, 1 egg and the melted butter until smooth.',
      'Fill each cup halfway with batter and crack an egg on top of each.',
      'Bake for 13 to 15 minutes until the bread is puffed and golden and the egg white is set.',
      'Sprinkle with parsley or cheese and eat warm.'
    ]
  },
  {
    id: 'hotteok', name: 'Hotteok sweet pancakes', origin: 'South Korea', desc: 'Chewy pan-fried buns with melted brown sugar inside',
    meal: ['dessert', 'merienda'], tags: ['budget', 'veggie'], prep: 60, cook: 10, serves: 6,
    ingredients: [
      [1.5, 'cups', 'all-purpose flour', 'k'], [1, 'tsp', 'instant yeast', 'k'], [1, 'tbsp', 'white sugar', 'k'], [null, '', 'pinch of salt', 'k'],
      [0.66, 'cup', 'lukewarm water or milk', 'o'], [1, 'tbsp', 'cooking oil, plus more for frying', 'k'],
      [0.33, 'cup', 'brown sugar', 'k'], [0.5, 'tsp', 'cinnamon', 'k'], [2, 'tbsp', 'roasted peanuts, chopped', 'k']
    ],
    steps: [
      'Mix the flour, yeast, white sugar, salt, lukewarm water and oil into a soft, sticky dough. Cover and let it rise for 45 minutes until doubled.',
      'Stir the brown sugar, cinnamon and peanuts together for the filling.',
      'With oiled hands, divide the dough into 6 pieces. Flatten each in your palm, spoon in a heaped tablespoon of filling, and pinch the edges closed.',
      'Fry seam side down in an oiled pan over medium-low heat for 1 minute, flip, and press flat with a spatula or cup.',
      'Cook 2 to 3 minutes per side until golden. Let them cool a minute before biting, as the sugar inside is very hot.'
    ]
  },
  {
    id: 'dalgona', name: 'Dalgona honeycomb candy', origin: 'South Korea', desc: 'Two-ingredient puffed sugar candy from the street',
    meal: ['dessert', 'merienda'], tags: ['easy', 'lazy', 'budget', 'veggie'], prep: 1, cook: 4, serves: 1,
    ingredients: [
      [2, 'tbsp', 'white sugar', 'k'], [null, '', 'a small pinch of baking soda', 'k'], [null, '', 'cooking oil for greasing', 'k']
    ],
    steps: [
      'Lightly oil a sheet of baking paper or a flat plate and the bottom of a flat cup or measuring cup.',
      'Melt the sugar in a ladle or very small pan over low heat, stirring with a chopstick, until it turns fully clear and light amber.',
      'Take it off the heat, add the baking soda, and stir fast for a few seconds until it puffs and turns pale.',
      'Pour it onto the oiled paper, wait 10 seconds, then press it flat with the cup. Press a cookie cutter in lightly if you want a shape.',
      'Let it harden for a minute before lifting it off.'
    ]
  },
  {
    id: 'patbingsu', name: 'Easy patbingsu', origin: 'South Korea', desc: 'Milky shaved ice with sweet red beans and condensed milk',
    meal: ['dessert', 'merienda'], tags: ['easy', 'lazy', 'veggie'], prep: 10, cook: 0, serves: 2,
    ingredients: [
      [3, 'cups', 'ice cubes', 'o'], [0.5, 'cup', 'cold fresh milk', 'd'], [3, 'tbsp', 'condensed milk', 'd'],
      [0.5, 'cup', 'sweetened red beans (or halo-halo red mongo)', 'k'], [0.25, 'cup', 'small mochi or nata de coco', 'k'],
      [null, '', 'cornflakes or toasted soybean powder, optional', 'k']
    ],
    steps: [
      'Blend the ice cubes with the cold milk in short pulses until fluffy and snowy, not watery.',
      'Pile the milky ice into chilled bowls.',
      'Drizzle the condensed milk over the top.',
      'Spoon the red beans on top and add the mochi and a handful of cornflakes. Eat right away before it melts.'
    ]
  },
  {
    id: 'goguma-mattang', name: 'Goguma mattang candied sweet potato', origin: 'South Korea', desc: 'Fried kamote chunks in a crackly sugar coating',
    meal: ['dessert', 'merienda'], tags: ['budget', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [500, 'g', 'kamote (sweet potato), cut into chunks', 'p'], [1, 'cup', 'cooking oil for frying', 'k'], [4, 'tbsp', 'white sugar', 'k'],
      [1, 'tbsp', 'cooking oil for the syrup', 'k'], [1, 'tsp', 'black or white sesame seeds', 'k']
    ],
    steps: [
      'Soak the kamote chunks in water for 5 minutes, then drain and pat completely dry.',
      'Fry in the oil over medium heat for 10 to 12 minutes, turning, until golden and soft inside. Drain on a rack.',
      'In a clean pan, heat the sugar with 1 tablespoon of oil over medium-low heat without stirring until it melts into a light golden syrup.',
      'Add the fried kamote and toss fast to coat, then sprinkle with sesame seeds.',
      'Spread the pieces apart on an oiled plate so they do not stick together as the coating hardens.'
    ]
  }
];
