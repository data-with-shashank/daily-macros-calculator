// Weekly meal plan — built Dec 21, 2026 from the template Shashank shared:
// Costco staples that keep you full (berries, veg, sweet potato, oats, dal,
// edamame, shrimp, eggs, Greek yogurt, chicken) in a 5-meal day
// (breakfast / lunch / snack / dinner / bedtime), rice & roti kept in.
// Base day ≈1,700–1,850 kcal, ≈125–150g protein. Portions are cooked weight
// unless marked dry. kcal/protein are estimates — labels vary by brand.
window.WEEKLY_MEALS = [
 {day:'Mon', theme:'Template day', meals:[
  ['Breakfast','Protein berry oats','40g oats (dry) cooked in water/milk + 170g Greek yogurt stirred in + 150g frozen mixed berries + cinnamon',340,25],
  ['Lunch','Chicken, rice & dal','120g cooked chicken breast (tikka spices) + 1 cup cooked rice + ¾ cup dal + 150g mixed veg, 1 tsp oil total',620,48],
  ['Snack','Greek yogurt + berries','170g Greek yogurt + 100g berries',150,18],
  ['Dinner','Egg bhurji + sweet potato','2 eggs + 3 egg whites scrambled with onion, tomato, chilli + 180g baked sweet potato + salad',430,27],
  ['Bedtime','Apple + cottage cheese','1 apple + 120g cottage cheese',180,14]]},
 {day:'Tue', theme:'Shrimp & tikka', meals:[
  ['Breakfast','Savoury oats upma + edamame','50g oats (dry) with frozen veg, mustard seeds, curry leaves + 100g shelled edamame + 1 boiled egg',430,26],
  ['Lunch','Garlic shrimp rice bowl','180g cooked shrimp + 1 cup cooked rice + 150g stir-fry veg, 1 tsp oil',500,40],
  ['Snack','Greek yogurt + berries','170g Greek yogurt + 100g berries',150,18],
  ['Dinner','Chicken tikka + roti + raita','120g cooked chicken tikka + 2 roti + 100g Greek-yogurt raita + cucumber salad',510,46],
  ['Bedtime','Cottage cheese + berries','150g cottage cheese + 80g berries',160,16]]},
 {day:'Wed', theme:'Dal & edamame (lighter meat day)', meals:[
  ['Breakfast','Protein berry oats','45g oats (dry) + 200g Greek yogurt + 150g frozen berries',360,27],
  ['Lunch','Dal tadka, rice & edamame','1¼ cups dal + ¾ cup cooked rice + 120g shelled edamame + 150g veg',610,34],
  ['Snack','Cottage cheese + apple','120g cottage cheese + 1 apple',180,14],
  ['Dinner','Egg bhurji + roti','3 eggs + 2 egg whites bhurji + 2 roti + 150g veg sabzi',540,32],
  ['Bedtime','Greek yogurt bowl','170g Greek yogurt + cinnamon / sweetener if you like',110,17]]},
 {day:'Thu', theme:'Chicken curry day', meals:[
  ['Breakfast','Egg & veg scramble + oats','2 eggs + 2 egg whites with frozen veg + 40g oats (dry) as porridge with berries',420,29],
  ['Lunch','Chicken curry + rice','130g cooked chicken in tomato-onion curry (1 tsp oil) + 1 cup cooked rice + salad',580,44],
  ['Snack','Edamame + fruit','150g shelled edamame, salted + 1 apple or orange',270,18],
  ['Dinner','Shrimp + sweet potato + veg','160g cooked shrimp, chilli-garlic + 200g sweet potato wedges + 150g veg',420,36],
  ['Bedtime','Greek yogurt + berries','150g Greek yogurt + 80g berries',140,16]]},
 {day:'Fri', theme:'Roti & rajma-style dal', meals:[
  ['Breakfast','Protein berry oats','40g oats (dry) + 170g Greek yogurt + 150g frozen berries',340,25],
  ['Lunch','Chicken, roti & dal','120g cooked chicken + 2 roti + ¾ cup dal + salad',600,50],
  ['Snack','Greek yogurt + berries','170g Greek yogurt + 100g berries',150,18],
  ['Dinner','Egg curry + rice','3 eggs in light tomato curry + ¾ cup cooked rice + 150g veg',500,26],
  ['Bedtime','Apple + cottage cheese','1 apple + 120g cottage cheese',180,14]]},
 {day:'Sat', theme:'Flexible — one meal out, guardrails on', meals:[
  ['Breakfast','Savoury oats upma + edamame','50g oats (dry) upma with veg + 100g edamame + 1 boiled egg',430,26],
  ['Lunch','Meal out (pick one)','Grilled chicken/shrimp + rice or roti + veg/salad; sauce on the side, skip sugary drinks. Or repeat Tue lunch at home.',600,42],
  ['Snack','Greek yogurt + berries','170g Greek yogurt + 100g berries',150,18],
  ['Dinner','Chicken tikka + sweet potato','120g cooked chicken + 200g sweet potato + 150g veg + 100g raita',500,46],
  ['Bedtime','Cottage cheese + berries','120g cottage cheese + 80g berries',140,14]]},
 {day:'Sun', theme:'Prep day — repeat favourites', meals:[
  ['Breakfast','Protein berry oats','45g oats (dry) + 200g Greek yogurt + 150g frozen berries',360,27],
  ['Lunch','Shrimp, rice & dal','160g cooked shrimp + ¾ cup cooked rice + ¾ cup dal + veg',560,42],
  ['Snack','Edamame + fruit','120g shelled edamame + 1 apple',230,15],
  ['Dinner','Egg bhurji + roti','2 eggs + 3 egg whites bhurji + 2 roti + sabzi',480,30],
  ['Bedtime','Greek yogurt bowl','170g Greek yogurt + 80g berries',150,18]]}
];

window.MEAL_GROCERY = [
 ['Costco core (the template staples)','Chicken breast ~1.6kg raw · shrimp ~700g · eggs 30 · Greek yogurt ~1.5kg · cottage cheese ~750g · frozen mixed berries ~1kg · frozen mixed veg ~1.5kg · shelled edamame ~800g · sweet potatoes ~1.2kg · oats'],
 ['Pantry / Indian store','Rice · dal/lentils ~500g dry · atta for roti (or whole-wheat tortillas) · onions, tomatoes, cucumber, salad leaves · apples/fruit ×7 · tikka/garam masala, turmeric, chilli, cumin, mustard seeds, curry leaves · oil/ghee (measure the tsp — it is where calories hide)']
];

window.MEAL_PREP = [
 'Batch twice a week (Sun + Wed): grill/air-fry chicken, cook a pot of dal, rice, and sweet potatoes. Fridge portions keep 3–4 days; freeze the rest — do not stretch cooked chicken/shrimp past that.',
 'Shrimp and eggs cook in minutes, so keep them fresh on the day; thaw shrimp the night before.',
 'Oats + yogurt + frozen berries need zero prep — that is the point on busy mornings.',
 'Weigh cooked portions for the first 1–2 weeks until your eye is calibrated, then eyeball it.'
];

window.MEAL_SWAPS = [
 'Protein: 120g cooked chicken ≈ 160–180g shrimp ≈ 3 eggs + 2 whites ≈ 150g edamame + 170g Greek yogurt.',
 'Carb: 1 cup cooked rice ≈ 2 roti ≈ 200g sweet potato ≈ 60g oats (dry). Swap freely, keep the portion.',
 'Dairy: Greek yogurt ↔ cottage cheese, similar protein. Paneer works but is far more calorie-dense — halve the portion.',
 'Veg: any frozen veg / salad, 150g+, basically free — fill the plate with it when hungry.'
];
