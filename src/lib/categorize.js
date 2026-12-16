// Guess a shopping-list category for a free-text ingredient name
const RULES = [
  ['s', /\b(fish|shrimp|prawn|squid|pusit|tilapia|bangus|milkfish|galunggong|crab|mussel|tahong|clam|tuna|salmon|sardine|tuyo|dilis|hipon)\b/],
  ['m', /\b(pork|beef|chicken|liver|sausage|longganisa|hotdog|bacon|ham|oxtail|tripe|ground meat|baboy|manok|baka|liempo|chorizo|blood|tocino|tapa)\b/],
  ['d', /\b(eggs?|milk|cheese|butter|yogurt|itlog)\b/],
  ['p', /\b(onions?|garlic|tomato(es)?|ginger|potato(es)?|carrots?|cabbage|leaves|lettuce|banana|saba|eggplant|talong|beans?|sitaw|chili|sili|calamansi|lemon|lime|bell pepper|squash|kalabasa|ampalaya|okra|kangkong|pechay|bok choy|malunggay|spinach|papaya|sayote|radish|labanos|corn|celery|green onion|scallion|lemongrass|tofu|tokwa|jackfruit|langka|mango|pineapple|taro|gabi|ube|sweet potato|camote|mushroom|parsley|cilantro|peas)\b/]
];

export function guessCategory(name) {
  const n = name.toLowerCase();
  if (/coconut (milk|cream)|evaporated|condensed/.test(n)) return n.includes('coconut') ? 'k' : 'd';
  for (const [cat, re] of RULES) if (re.test(n)) return cat;
  return 'k';
}
