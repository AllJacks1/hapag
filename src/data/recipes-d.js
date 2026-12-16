// Recipe dataset, part D. Same format and rules as parts A to C.
// Ingredient format: [quantity, unit, name, category]
// Categories: m meat, s seafood, p produce, d eggs and dairy, k pantry, o other
// Tags: easy, lazy, budget, onepot, veggie   Meals: breakfast, main, merienda, dessert

export const recipesD = [
  {
    id: 'beef-pares', name: 'Beef pares', desc: 'Sweet braised beef brisket with garlic rice and broth',
    meal: ['main'], tags: ['onepot', 'lazy'], prep: 10, cook: 120, serves: 5,
    ingredients: [
      [1, 'kg', 'beef brisket, cubed', 'm'], [0.5, 'cup', 'soy sauce', 'k'], [0.33, 'cup', 'brown sugar', 'k'], [3, 'pcs', 'star anise', 'k'],
      [1, 'head', 'garlic, minced', 'p'], [1, 'pc', 'onion, chopped', 'p'], [1, 'thumb', 'ginger, sliced', 'p'], [8, 'cups', 'water', 'o'],
      [2, 'tbsp', 'cornstarch', 'k'], [null, '', 'green onions and fried garlic', 'p']
    ],
    steps: [
      'Boil the beef in the water for 5 minutes, skim the scum, then lower to a simmer for about 90 minutes until tender. Keep the broth.',
      'In another pot, saute the garlic, onion and ginger. Add the beef, soy sauce, sugar, star anise and 2 cups of the broth.',
      'Simmer for 20 minutes. Thicken with the cornstarch mixed in a little water.',
      'Season the remaining broth with salt and green onions and serve it in a cup on the side, with the beef over garlic rice.'
    ]
  },
  {
    id: 'beef-broccoli', name: 'Beef with broccoli', desc: 'Tender beef and broccoli in oyster sauce',
    meal: ['main'], tags: ['easy'], prep: 20, cook: 15, serves: 4,
    ingredients: [
      [400, 'g', 'beef sirloin, thinly sliced', 'm'], [1, 'head', 'broccoli, cut into florets', 'p'], [3, 'tbsp', 'oyster sauce', 'k'],
      [1, 'tbsp', 'soy sauce', 'k'], [1, 'tbsp', 'cornstarch', 'k'], [1, 'tsp', 'sugar', 'k'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'thumb', 'ginger, minced', 'p'], [0.5, 'cup', 'water', 'o'], [2, 'tbsp', 'cooking oil', 'k']
    ],
    steps: [
      'Toss the beef with the soy sauce and cornstarch and let it sit for 15 minutes.',
      'Blanch the broccoli in boiling salted water for 1 minute and drain.',
      'Sear the beef in hot oil in batches until browned. Set aside.',
      'Saute the garlic and ginger, add the oyster sauce, sugar and water, and bring to a simmer.',
      'Return the beef and broccoli and toss until glossy.'
    ]
  },
  {
    id: 'pritong-galunggong', name: 'Pritong galunggong', desc: 'Crispy fried round scad with spiced vinegar',
    meal: ['main', 'breakfast'], tags: ['easy', 'lazy', 'budget'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [8, 'pcs', 'galunggong (round scad), cleaned', 's'], [1, 'tbsp', 'salt', 'k'], [1, 'cup', 'cooking oil', 'k'],
      [0.5, 'cup', 'cane vinegar', 'k'], [3, 'cloves', 'garlic, crushed', 'p'], [2, 'pcs', 'siling labuyo (bird chilies)', 'p']
    ],
    steps: [
      'Pat the fish completely dry and rub inside and out with salt.',
      'Heat the oil until shimmering. Fry the fish without moving them for 4 to 5 minutes per side, until crisp.',
      'Mix the vinegar, garlic, chilies and a pinch of salt for dipping.',
      'Serve with rice, spiced vinegar and sliced tomatoes.'
    ]
  },
  {
    id: 'sweet-and-sour-pork', name: 'Sweet and sour pork', desc: 'Crispy pork in pineapple sweet and sour sauce',
    meal: ['main'], tags: [], prep: 20, cook: 25, serves: 4,
    ingredients: [
      [500, 'g', 'pork shoulder, cubed', 'm'], [1, 'pc', 'egg', 'd'], [0.5, 'cup', 'cornstarch', 'k'], [1, 'pc', 'onion, cubed', 'p'],
      [1, 'pc', 'bell pepper, cubed', 'p'], [1, 'pc', 'carrot, sliced', 'p'], [1, 'cup', 'pineapple chunks with juice', 'k'],
      [0.33, 'cup', 'ketchup', 'k'], [3, 'tbsp', 'vinegar', 'k'], [3, 'tbsp', 'sugar', 'k'], [2, 'cups', 'cooking oil', 'k'], [null, '', 'salt and pepper', 'k']
    ],
    steps: [
      'Season the pork with salt and pepper, coat it in beaten egg, then toss it in cornstarch.',
      'Deep-fry in batches until golden and crisp. Drain.',
      'In a pan, mix the pineapple juice, ketchup, vinegar and sugar and bring to a boil. Thicken with a teaspoon of cornstarch mixed in water.',
      'Add the carrot, onion, bell pepper and pineapple and cook for 2 minutes.',
      'Toss in the pork just before serving so it stays crunchy.'
    ]
  },
  {
    id: 'gambas', name: 'Gambas', desc: 'Shrimp sizzled in garlic, chili and oil',
    meal: ['main'], tags: ['easy', 'onepot'], prep: 10, cook: 10, serves: 3,
    ingredients: [
      [500, 'g', 'shrimp, peeled, tails on', 's'], [1, 'head', 'garlic, sliced', 'p'], [0.33, 'cup', 'olive oil', 'k'], [2, 'tbsp', 'butter', 'd'],
      [1, 'tsp', 'chili flakes', 'k'], [1, 'tsp', 'paprika', 'k'], [1, 'pc', 'red bell pepper, diced', 'p'], [1, 'tbsp', 'calamansi or lemon juice', 'p'],
      [null, '', 'salt, pepper and parsley', 'k']
    ],
    steps: [
      'Warm the oil and butter over medium heat and cook the garlic slowly until just golden.',
      'Add the chili flakes, paprika and bell pepper and cook for a minute.',
      'Add the shrimp and cook, turning, until pink, about 3 minutes.',
      'Season with salt, pepper and calamansi, scatter parsley, and serve with rice or bread for the oil.'
    ]
  },
  {
    id: 'sizzling-tofu', name: 'Sizzling tofu', desc: 'Crispy tofu in creamy mayo and onion sauce',
    meal: ['main'], tags: ['easy', 'budget', 'veggie'], prep: 10, cook: 20, serves: 4,
    ingredients: [
      [2, 'blocks', 'firm tofu, cubed', 'p'], [0.25, 'cup', 'cornstarch', 'k'], [1, 'pc', 'onion, chopped', 'p'], [4, 'cloves', 'garlic, minced', 'p'],
      [1, 'pc', 'bell pepper, diced', 'p'], [3, 'pcs', 'siling labuyo (bird chilies), chopped', 'p'], [3, 'tbsp', 'mayonnaise', 'k'],
      [2, 'tbsp', 'soy sauce', 'k'], [2, 'tbsp', 'oyster sauce', 'k'], [1, 'pc', 'egg (optional)', 'd'], [1, 'cup', 'cooking oil', 'k']
    ],
    steps: [
      'Pat the tofu dry, toss it in cornstarch, and fry until golden and crisp. Drain.',
      'Saute the garlic, onion, bell pepper and chilies in a little oil.',
      'Stir in the soy sauce, oyster sauce and a splash of water, then the tofu. Toss to coat.',
      'Turn off the heat and fold in the mayonnaise. Serve on a hot sizzling plate with an egg cracked on top if you like.'
    ]
  },
  {
    id: 'ginataang-langka', name: 'Ginataang langka', desc: 'Young jackfruit in coconut milk',
    meal: ['main'], tags: ['easy', 'budget', 'veggie', 'onepot'], prep: 15, cook: 30, serves: 4,
    ingredients: [
      [500, 'g', 'young jackfruit (langka), sliced, fresh or canned', 'p'], [150, 'g', 'pork belly or shrimp, diced', 'm'],
      [1, 'can', 'coconut milk (400 ml)', 'k'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, chopped', 'p'], [1, 'thumb', 'ginger, sliced', 'p'],
      [2, 'pcs', 'siling haba (finger chilies)', 'p'], [1, 'tbsp', 'shrimp paste (bagoong)', 's'], [null, '', 'fish sauce, to taste', 'k']
    ],
    steps: [
      'If using fresh jackfruit, boil the slices in salted water for 10 minutes and drain. Canned only needs rinsing.',
      'Brown the pork in a pot, then add the garlic, onion and ginger and cook until soft. Stir in the shrimp paste.',
      'Add the coconut milk and jackfruit. Simmer uncovered for 15 to 20 minutes until the sauce thickens.',
      'Add the chilies and season with fish sauce.'
    ]
  },
  {
    id: 'okoy', name: 'Okoy', desc: 'Crispy shrimp and vegetable fritters',
    meal: ['merienda'], tags: ['budget'], prep: 15, cook: 20, serves: 4,
    ingredients: [
      [200, 'g', 'small shrimp, heads on', 's'], [1, 'pc', 'sweet potato (camote), cut into thin strips', 'p'], [1, 'cup', 'togue (bean sprouts)', 'p'],
      [1, 'cup', 'flour', 'k'], [0.25, 'cup', 'cornstarch', 'k'], [1, 'pc', 'egg', 'd'], [0.75, 'cup', 'cold water', 'o'], [1, 'pc', 'onion, sliced thin', 'p'],
      [2, 'cups', 'cooking oil', 'k'], [null, '', 'vinegar with garlic and chili, for dipping', 'k']
    ],
    steps: [
      'Whisk the flour, cornstarch, egg, water and a teaspoon of salt into a thin batter.',
      'Fold in the camote, sprouts and onion.',
      'Spoon a thin layer onto a flat ladle or straight into hot oil, press a few shrimp on top, and fry until golden and crisp, about 3 minutes per side.',
      'Drain on a rack and serve hot with spiced vinegar.'
    ]
  },
  {
    id: 'lumpiang-togue', name: 'Lumpiang togue', desc: 'Fried spring rolls with bean sprouts and tofu',
    meal: ['merienda'], tags: ['budget', 'veggie'], prep: 25, cook: 25, serves: 6,
    ingredients: [
      [400, 'g', 'togue (bean sprouts)', 'p'], [1, 'block', 'firm tofu, diced and fried', 'p'], [1, 'pc', 'carrot, cut into strips', 'p'],
      [1, 'bundle', 'green beans, sliced', 'p'], [4, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, sliced', 'p'], [1, 'tbsp', 'soy sauce', 'k'],
      [20, 'pcs', 'lumpia wrappers', 'k'], [2, 'cups', 'cooking oil', 'k'], [null, '', 'vinegar with garlic, for dipping', 'k']
    ],
    steps: [
      'Saute the garlic and onion, add the carrot and green beans and cook for 2 minutes. Add the sprouts, tofu and soy sauce and cook 1 more minute.',
      'Drain the filling in a colander and let it cool completely; wet filling tears the wrapper.',
      'Put 2 tablespoons on each wrapper, roll tightly, and seal the edge with a dab of water.',
      'Fry in hot oil until golden. Drain and serve with garlic vinegar.'
    ]
  },
  {
    id: 'kamote-cue', name: 'Kamote cue', desc: 'Fried sweet potato coated in caramelized sugar',
    meal: ['merienda'], tags: ['easy', 'budget'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [4, 'pcs', 'camote (sweet potatoes), peeled and cut into wedges', 'p'], [0.75, 'cup', 'brown sugar', 'k'], [2, 'cups', 'cooking oil', 'k'],
      [8, 'pcs', 'bamboo skewers', 'o']
    ],
    steps: [
      'Heat the oil over medium heat and fry the camote for about 5 minutes until almost cooked through.',
      'Sprinkle the brown sugar into the oil around the camote.',
      'Keep turning until every piece is coated in caramel and tender inside.',
      'Lift out, skewer, and let the caramel set before eating.'
    ]
  },
  {
    id: 'maruya', name: 'Maruya', desc: 'Banana fritters dusted with sugar',
    meal: ['merienda'], tags: ['easy', 'budget'], prep: 10, cook: 15, serves: 4,
    ingredients: [
      [6, 'pcs', 'saba bananas, ripe', 'p'], [1, 'cup', 'flour', 'k'], [1, 'tsp', 'baking powder', 'k'], [1, 'pc', 'egg', 'd'],
      [0.75, 'cup', 'milk', 'd'], [3, 'tbsp', 'sugar, plus more for dusting', 'k'], [2, 'cups', 'cooking oil', 'k']
    ],
    steps: [
      'Whisk the flour, baking powder, sugar, egg and milk into a thick batter.',
      'Slice each banana lengthwise into a fan, keeping the stem end attached, or simply slice into thirds.',
      'Dip into the batter and fry in hot oil until golden on both sides.',
      'Drain and roll in sugar while still warm.'
    ]
  },
  {
    id: 'palitaw', name: 'Palitaw', desc: 'Sweet rice cakes with coconut and sesame sugar',
    meal: ['merienda', 'dessert'], tags: ['easy', 'budget'], prep: 15, cook: 15, serves: 6,
    ingredients: [
      [2, 'cups', 'glutinous rice flour', 'k'], [1, 'cup', 'water', 'o'], [1, 'cup', 'grated coconut', 'p'], [0.5, 'cup', 'sugar', 'k'],
      [3, 'tbsp', 'toasted sesame seeds', 'k']
    ],
    steps: [
      'Mix the flour and water into a smooth dough. Roll into balls and flatten into ovals.',
      'Drop them into a pot of boiling water. When they float, they are done; let them bob for another 30 seconds.',
      'Lift out and roll in grated coconut.',
      'Mix the sugar and sesame seeds and sprinkle generously on top.'
    ]
  },
  {
    id: 'puto', name: 'Puto', desc: 'Steamed rice cakes',
    meal: ['merienda'], tags: ['easy', 'budget'], prep: 10, cook: 20, serves: 8,
    ingredients: [
      [2, 'cups', 'rice flour or all-purpose flour', 'k'], [0.75, 'cup', 'sugar', 'k'], [1, 'tbsp', 'baking powder', 'k'], [1, 'pc', 'egg', 'd'],
      [1.5, 'cups', 'coconut milk or evaporated milk', 'k'], [2, 'tbsp', 'melted butter', 'd'], [null, '', 'cheese slices, for topping', 'd']
    ],
    steps: [
      'Whisk the flour, sugar and baking powder together, then whisk in the milk, egg and butter until smooth.',
      'Fill greased puto molds or small cups three quarters full.',
      'Steam over medium heat for 12 to 15 minutes, adding a small slice of cheese on top for the last 2 minutes.',
      'They are done when a toothpick comes out clean. Let cool a little before unmolding.'
    ]
  },
  {
    id: 'kutsinta', name: 'Kutsinta', desc: 'Chewy brown rice cakes with grated coconut',
    meal: ['merienda'], tags: ['budget'], prep: 10, cook: 40, serves: 8,
    ingredients: [
      [1, 'cup', 'all-purpose flour', 'k'], [0.5, 'cup', 'tapioca starch', 'k'], [1, 'cup', 'brown sugar', 'k'], [2.5, 'cups', 'water', 'o'],
      [1, 'tsp', 'lye water (lihia)', 'k'], [1, 'tsp', 'annatto powder', 'k'], [1, 'cup', 'grated coconut, to serve', 'p']
    ],
    steps: [
      'Dissolve the sugar and annatto in the water.',
      'Whisk in the flour and tapioca starch until smooth, then stir in the lye water. Strain the batter.',
      'Pour into greased molds and steam for 35 to 40 minutes until firm and slightly translucent.',
      'Cool completely before unmolding. Serve topped with grated coconut.'
    ]
  },
  {
    id: 'ginataang-mais', name: 'Ginataang mais', desc: 'Sweet corn and sticky rice porridge in coconut milk',
    meal: ['merienda', 'breakfast'], tags: ['easy', 'budget', 'onepot'], prep: 5, cook: 30, serves: 5,
    ingredients: [
      [0.5, 'cup', 'glutinous rice', 'k'], [1, 'can', 'cream-style or whole kernel corn (425 g)', 'k'], [1, 'can', 'coconut milk (400 ml)', 'k'],
      [3, 'cups', 'water', 'o'], [0.5, 'cup', 'sugar', 'k'], [null, '', 'pinch of salt', 'k']
    ],
    steps: [
      'Simmer the rinsed glutinous rice in the water for about 15 minutes, stirring often.',
      'Add the coconut milk and corn and keep simmering until the rice is soft and the porridge is thick.',
      'Stir in the sugar and salt.',
      'Serve warm, or chilled if you prefer.'
    ]
  },
  {
    id: 'pichi-pichi', name: 'Pichi-pichi', desc: 'Steamed cassava jellies rolled in coconut',
    meal: ['merienda', 'dessert'], tags: ['budget'], prep: 15, cook: 45, serves: 8,
    ingredients: [
      [2, 'cups', 'grated cassava', 'p'], [1, 'cup', 'sugar', 'k'], [1.5, 'cups', 'water', 'o'], [1, 'tsp', 'lye water (lihia)', 'k'],
      [1, 'tsp', 'pandan or ube flavoring (optional)', 'k'], [1, 'cup', 'grated coconut or grated cheese', 'p']
    ],
    steps: [
      'Dissolve the sugar in the water, then mix in the cassava, lye water and flavoring.',
      'Pour into greased small molds or a pan.',
      'Steam for 40 to 45 minutes until translucent.',
      'Cool completely, then unmold and roll each piece in grated coconut or cheese.'
    ]
  },
  {
    id: 'calamares', name: 'Calamares', desc: 'Crispy fried squid rings with spiced vinegar',
    meal: ['merienda', 'main'], tags: ['easy'], prep: 15, cook: 15, serves: 4,
    ingredients: [
      [500, 'g', 'squid, cleaned and cut into rings', 's'], [1, 'cup', 'flour', 'k'], [0.5, 'cup', 'cornstarch', 'k'], [1, 'pc', 'egg', 'd'],
      [1, 'cup', 'breadcrumbs (optional)', 'k'], [2, 'cups', 'cooking oil', 'k'], [null, '', 'salt and pepper', 'k'],
      [null, '', 'spiced vinegar or mayo dip', 'k']
    ],
    steps: [
      'Pat the squid dry and season with salt and pepper.',
      'Dredge in the flour and cornstarch mixed together, dip in beaten egg, then coat again in flour or breadcrumbs.',
      'Fry in very hot oil for 1 to 2 minutes only, until golden. Longer turns squid rubbery.',
      'Drain and serve right away with spiced vinegar.'
    ]
  },
  {
    id: 'fishball-sauce', name: 'Fishballs with sweet sauce', desc: 'Street-style fried fishballs with sweet and spicy dip',
    meal: ['merienda'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 15, serves: 4,
    ingredients: [
      [500, 'g', 'frozen fishballs', 's'], [2, 'cups', 'cooking oil', 'k'], [0.5, 'cup', 'brown sugar', 'k'], [3, 'tbsp', 'soy sauce', 'k'],
      [1, 'tbsp', 'cornstarch', 'k'], [1, 'cup', 'water', 'o'], [3, 'cloves', 'garlic, minced', 'p'], [1, 'pc', 'onion, minced', 'p'],
      [2, 'pcs', 'siling labuyo (bird chilies), chopped', 'p'], [null, '', 'bamboo skewers', 'o']
    ],
    steps: [
      'For the sauce, simmer the water, sugar, soy sauce, garlic, onion and chilies for 5 minutes.',
      'Thicken with the cornstarch mixed in a little water. Let it cool; it thickens more.',
      'Deep-fry the fishballs until they puff up and turn golden.',
      'Skewer and dip, or pour the sauce over. A splash of vinegar in the sauce is also good.'
    ]
  },
  {
    id: 'sago-gulaman', name: "Sago't gulaman", desc: 'Brown sugar drink with tapioca pearls and jelly',
    meal: ['merienda', 'dessert'], tags: ['easy', 'budget'], prep: 10, cook: 30, serves: 6,
    ingredients: [
      [1, 'cup', 'small tapioca pearls (sago)', 'k'], [1, 'pack', 'gulaman (agar) bar or powder, unflavored', 'k'], [1, 'cup', 'brown sugar', 'k'],
      [1, 'tsp', 'vanilla or pandan extract', 'k'], [6, 'cups', 'water', 'o'], [null, '', 'ice', 'o']
    ],
    steps: [
      'Boil the sago in plenty of water for 20 to 25 minutes until translucent. Rinse in cold water.',
      'Cook the gulaman following the package, pour into a tray, and let it set. Cut into small cubes.',
      'Melt the brown sugar in a cup of water over low heat until it turns into a dark syrup. Add the vanilla.',
      'In a pitcher, combine the syrup with 4 cups of cold water, the sago and the gulaman. Serve over ice.'
    ]
  },
  {
    id: 'buko-pandan', name: 'Buko pandan', desc: 'Young coconut and pandan jelly in sweet cream',
    meal: ['dessert'], tags: ['easy'], prep: 20, cook: 10, serves: 8,
    ingredients: [
      [2, 'cups', 'young coconut (buko) strips', 'p'], [1, 'pack', 'green gulaman (agar), pandan flavored', 'k'], [1, 'pack', 'all-purpose cream (250 ml)', 'd'],
      [0.5, 'can', 'condensed milk', 'd'], [0.5, 'cup', 'small tapioca pearls, cooked (optional)', 'k'], [1, 'tsp', 'pandan extract', 'k']
    ],
    steps: [
      'Cook the gulaman following the package, adding the pandan extract. Let it set, then cut into cubes.',
      'Mix the cream and condensed milk in a bowl.',
      'Fold in the buko, gulaman and tapioca pearls.',
      'Chill for at least 2 hours before serving.'
    ]
  },
  {
    id: 'fruit-salad', name: 'Filipino fruit salad', desc: 'Fruit cocktail with nata de coco in sweet cream',
    meal: ['dessert'], tags: ['easy', 'lazy'], prep: 15, cook: 0, serves: 8,
    ingredients: [
      [1, 'can', 'fruit cocktail (836 g), drained', 'k'], [1, 'jar', 'nata de coco, drained', 'k'], [1, 'jar', 'kaong (sugar palm fruit), drained', 'k'],
      [1, 'cup', 'young coconut (buko) strips', 'p'], [1, 'pack', 'all-purpose cream (250 ml)', 'd'], [0.5, 'can', 'condensed milk', 'd'],
      [0.5, 'cup', 'cheddar cheese, cubed (optional)', 'd']
    ],
    steps: [
      'Drain all the canned and jarred fruit very well so the cream does not get watery.',
      'Mix the cream and condensed milk.',
      'Fold in the fruit, buko and cheese.',
      'Chill for at least 2 hours, or freeze for an hour for a semi-frozen version.'
    ]
  },
  {
    id: 'halo-halo', name: 'Halo-halo', desc: 'Shaved ice with sweet beans, fruits, leche flan and ube',
    meal: ['dessert', 'merienda'], tags: ['easy', 'lazy'], prep: 15, cook: 0, serves: 4,
    ingredients: [
      [4, 'cups', 'shaved ice', 'o'], [0.5, 'cup', 'sweetened red beans', 'k'], [0.5, 'cup', 'sweetened saba bananas', 'p'],
      [0.5, 'cup', 'nata de coco', 'k'], [0.5, 'cup', 'macapuno or sweetened coconut', 'k'], [0.5, 'cup', 'sweetened jackfruit (langka)', 'p'],
      [4, 'tbsp', 'ube halaya', 'k'], [4, 'slices', 'leche flan', 'd'], [1, 'cup', 'evaporated milk', 'd'], [4, 'scoops', 'ube ice cream (optional)', 'd'],
      [4, 'tbsp', 'pinipig (toasted rice flakes)', 'k']
    ],
    steps: [
      'Put a spoonful each of beans, banana, nata de coco, macapuno and langka into tall glasses.',
      'Pack shaved ice on top.',
      'Pour evaporated milk over the ice.',
      'Top with ube halaya, a slice of leche flan, ice cream and pinipig. Mix everything together before eating.'
    ]
  },
  {
    id: 'mango-float', name: 'Mango float', desc: 'No-bake layers of graham, cream and ripe mango',
    meal: ['dessert'], tags: ['easy', 'lazy'], prep: 25, cook: 0, serves: 10,
    ingredients: [
      [3, 'pcs', 'ripe mangoes, sliced', 'p'], [2, 'packs', 'all-purpose cream (250 ml each), chilled', 'd'], [1, 'can', 'condensed milk (390 g)', 'd'],
      [1, 'pack', 'graham crackers (200 g)', 'k'], [0.5, 'cup', 'crushed graham, for topping', 'k']
    ],
    steps: [
      'Whip the chilled cream until fluffy, then fold in the condensed milk.',
      'Line a dish with a layer of graham crackers. Spread a layer of cream, then a layer of mango slices.',
      'Repeat the layers two or three times, ending with cream and mango.',
      'Sprinkle with crushed graham and chill at least 4 hours, or freeze for a firmer slice.'
    ]
  },
  {
    id: 'ube-halaya', name: 'Ube halaya', desc: 'Purple yam jam cooked with milk and butter',
    meal: ['dessert'], tags: [], prep: 15, cook: 50, serves: 8,
    ingredients: [
      [1, 'kg', 'ube (purple yam), boiled, peeled and grated', 'p'], [1, 'can', 'condensed milk (390 g)', 'd'], [1, 'can', 'evaporated milk (370 ml)', 'd'],
      [1, 'cup', 'coconut milk', 'k'], [0.5, 'cup', 'butter', 'd'], [0.5, 'cup', 'sugar', 'k'], [1, 'tsp', 'ube extract (optional)', 'k']
    ],
    steps: [
      'Melt the butter in a large nonstick pan over low heat.',
      'Add the grated ube, both milks, coconut milk and sugar. Stir until smooth.',
      'Cook over low heat, stirring constantly, for 40 to 50 minutes until very thick and it pulls away from the pan.',
      'Transfer to buttered molds, smooth the top, and let it cool before slicing.'
    ]
  },
  {
    id: 'biko', name: 'Biko', desc: 'Sticky rice cake with coconut caramel topping',
    meal: ['dessert', 'merienda'], tags: ['budget'], prep: 10, cook: 60, serves: 10,
    ingredients: [
      [3, 'cups', 'glutinous rice', 'k'], [3, 'cups', 'water', 'o'], [2, 'cans', 'coconut milk (400 ml each)', 'k'], [2, 'cups', 'brown sugar', 'k'],
      [0.5, 'tsp', 'salt', 'k'], [null, '', 'banana leaves, for lining (optional)', 'p']
    ],
    steps: [
      'Cook the glutinous rice in the water as you would regular rice until just done.',
      'Simmer the coconut milk in a wide pan, stirring, until it thickens. Set aside a cup for the topping.',
      'Add the brown sugar and salt to the pan, stir until dissolved, then add the rice. Cook, stirring hard, for about 20 minutes until very thick and sticky.',
      'Press into a pan lined with greased banana leaves.',
      'Simmer the reserved coconut milk with 2 tablespoons sugar until it becomes a thick caramel and spread it on top. Let it set before slicing.'
    ]
  },
  {
    id: 'cassava-cake', name: 'Cassava cake', desc: 'Baked cassava pudding with custard topping',
    meal: ['dessert', 'merienda'], tags: [], prep: 15, cook: 60, serves: 12,
    ingredients: [
      [1, 'kg', 'grated cassava, squeezed of excess liquid', 'p'], [1, 'can', 'coconut milk (400 ml)', 'k'], [1, 'can', 'condensed milk (390 g)', 'd'],
      [1, 'can', 'evaporated milk (370 ml)', 'd'], [3, 'pcs', 'eggs', 'd'], [0.5, 'cup', 'sugar', 'k'], [0.25, 'cup', 'melted butter', 'd'],
      [0.5, 'cup', 'grated cheese, for topping', 'd']
    ],
    steps: [
      'Heat the oven to 180 C and grease a 9 by 13 inch pan.',
      'Mix the cassava, coconut milk, half the condensed milk, half the evaporated milk, two eggs, the sugar and butter. Pour into the pan.',
      'Bake for 45 minutes until set.',
      'Whisk the remaining condensed and evaporated milk with the last egg, pour over the top, and sprinkle with cheese.',
      'Broil for a few minutes until the top is golden in spots. Cool before slicing.'
    ]
  },
  {
    id: 'mais-con-yelo', name: 'Mais con yelo', desc: 'Sweet corn over shaved ice with milk',
    meal: ['dessert', 'merienda'], tags: ['easy', 'lazy', 'budget'], prep: 5, cook: 0, serves: 4,
    ingredients: [
      [1, 'can', 'whole kernel or cream-style corn (425 g)', 'k'], [4, 'cups', 'shaved ice', 'o'], [1, 'cup', 'evaporated milk', 'd'],
      [4, 'tbsp', 'sugar', 'k'], [null, '', 'cornflakes or pinipig, for topping', 'k']
    ],
    steps: [
      'Spoon corn into the bottom of four glasses and add a tablespoon of sugar to each.',
      'Fill with shaved ice.',
      'Pour evaporated milk over the ice.',
      'Top with cornflakes or pinipig and stir before eating.'
    ]
  },
  {
    id: 'yema', name: 'Yema', desc: 'Soft egg yolk and condensed milk candies',
    meal: ['dessert'], tags: ['easy'], prep: 20, cook: 20, serves: 10,
    ingredients: [
      [6, 'pcs', 'egg yolks', 'd'], [1, 'can', 'condensed milk (390 g)', 'd'], [2, 'tbsp', 'butter', 'd'], [0.25, 'cup', 'chopped peanuts (optional)', 'k'],
      [0.5, 'cup', 'white sugar, for coating', 'k'], [null, '', 'cellophane, for wrapping', 'o']
    ],
    steps: [
      'Melt the butter in a nonstick pan over low heat.',
      'Add the condensed milk and yolks and stir constantly for 15 to 20 minutes until it forms a thick dough that pulls away from the pan.',
      'Stir in the peanuts and let it cool until you can handle it.',
      'Shape into small balls or pyramids, roll in sugar, and wrap each in cellophane.'
    ]
  }
];
