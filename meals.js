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

// ---------- Diet preferences: cuisine + protein driven plan generator ----------
window.DIET_CUISINES=[
 ['indian','🇮🇳 Indian'],['american','🇺🇸 American'],['italian','🇮🇹 Italian'],
 ['asian','🥢 Asian'],['mexican','🇲🇽 Mexican'],['mediterranean','🫒 Mediterranean']];
window.DIET_PROTEINS=[
 ['chicken','🍗 Chicken'],['mutton','🐐 Mutton'],['shrimp','🍤 Shrimp'],['fish','🐟 Fish'],
 ['turkey','🦃 Turkey'],['eggs','🥚 Eggs'],['paneer','🧀 Paneer'],['tofu','⬜ Tofu'],
 ['dairy','🥛 Greek yogurt / cottage cheese'],['dal','🫘 Dal / lentils / edamame']];
// portion (cooked) that lands ~38-45g protein, with its kcal
window.PROTEIN_PORTIONS={
 chicken:{label:'chicken breast',portion:'130g cooked chicken breast',kcal:215,protein:41},
 mutton:{label:'mutton',portion:'120g cooked lean mutton',kcal:300,protein:38},
 shrimp:{label:'shrimp',portion:'190g cooked shrimp',kcal:190,protein:42},
 fish:{label:'fish',portion:'160g cooked fish',kcal:260,protein:38},
 turkey:{label:'turkey',portion:'130g cooked turkey',kcal:200,protein:40},
 eggs:{label:'eggs',portion:'3 eggs + 3 egg whites',kcal:280,protein:30},
 paneer:{label:'paneer',portion:'110g paneer',kcal:320,protein:22},
 tofu:{label:'tofu',portion:'200g extra-firm tofu',kcal:240,protein:30},
 dairy:{label:'Greek yogurt / cottage cheese',portion:'300g Greek yogurt (or 250g cottage cheese)',kcal:200,protein:32},
 dal:{label:'dal & edamame',portion:'1¼ cups dal + 100g edamame',kcal:380,protein:30}};
// dish templates per cuisine: [name, sides description, sides kcal, sides protein]
window.CUISINE_DISHES={
 indian:[['Curry + rice','tomato-onion curry (1 tsp oil) + 1 cup cooked rice + salad',360,9],
  ['Tikka-style + roti + raita','tikka spices, grilled + 2 roti + 100g yogurt raita + cucumber salad',340,12],
  ['Masala + rice & dal','garam-masala style + ¾ cup cooked rice + ¾ cup dal + veg',430,16],
  ['Bhurji-style + sweet potato','scrambled/stirred with onion, tomato, chilli + 180g sweet potato + salad',240,5],
  ['Kebab plate','seekh-style kebabs + 2 roti + mint chutney + onion salad',300,10],
  ['Biryani-style bowl','spiced rice bowl (¾ cup cooked rice) + raita + salad',380,11]],
 american:[['Grilled plate + sweet potato','grilled, BBQ rub + 200g sweet potato wedges + 150g green beans',280,6],
  ['Burger bowl','burger-style (no bun, or 1 bun) + roasted potato wedges + slaw',380,10],
  ['Sheet-pan dinner','sheet-pan with 180g potato + broccoli, 1 tsp olive oil',300,7],
  ['Chili bowl','chili-style with beans + ½ cup cooked rice + salad',420,16],
  ['BBQ plate','BBQ sauce (2 tbsp) + corn on the cob + coleslaw (light)',340,8],
  ['Breakfast-for-dinner plate','with 2 slices whole-grain toast + sautéed veg',320,10]],
 italian:[['Pasta bowl','tomato-garlic sauce + 1½ cups cooked pasta + 150g veg + 1 tbsp parmesan',470,16],
  ['Parm-style plate','parm-style (light cheese) + ¾ cup cooked pasta + salad',420,15],
  ['Minestrone-style bowl','in minestrone-style soup with beans + 1 slice bread',400,17],
  ['Pesto plate','1 tbsp pesto + 1 cup cooked pasta + roasted veg',450,13],
  ['Cacciatore-style + polenta','tomato-pepper cacciatore + 1 cup polenta',390,11],
  ['Pizza-night plate','on 1 flatbread pizza base, light mozzarella + big salad',480,18]],
 asian:[['Stir-fry + rice','stir-fried with 200g frozen veg, soy-garlic-ginger + 1 cup cooked rice',370,10],
  ['Teriyaki bowl','teriyaki glaze (2 tbsp) + ¾ cup cooked rice + edamame 80g + cucumber',400,15],
  ['Noodle bowl','with 1½ cups cooked noodles + stir-fry veg + chilli crisp 1 tsp',460,14],
  ['Curry (Thai-style)','light coconut curry + ¾ cup cooked rice + veg',450,10],
  ['Dumpling-style plate','with steamed veg + ¾ cup cooked rice + dipping sauce',360,9],
  ['Bibimbap-style bowl','gochujang-style bowl + ¾ cup cooked rice + pickled veg + sesame 1 tsp',400,11]],
 mexican:[['Burrito bowl','burrito bowl: ¾ cup cooked rice + ½ cup black beans + salsa + salad + 2 tbsp light sour cream',460,16],
  ['Tacos plate','2 corn/wheat tacos + cabbage slaw + salsa + ¼ avocado',420,12],
  ['Fajita plate','fajita peppers/onions + 2 tortillas + ½ cup beans',470,15],
  ['Enchilada-style plate','enchilada sauce + 2 tortillas + light cheese + salad',450,16],
  ['Taco salad','taco-seasoned + big salad + ½ cup beans + salsa dressing',380,14],
  ['Quesadilla plate','quesadilla (light cheese) + salsa + salad',470,18]],
 mediterranean:[['Souvlaki plate','souvlaki-style skewers + 1 pita + tzatziki 100g + Greek salad',430,15],
  ['Shawarma bowl','shawarma spices + ¾ cup cooked rice + chopped salad + garlic yogurt sauce',430,14],
  ['Greek plate','Greek-style with lemon-oregano + 180g roasted potato + salad + 30g feta',420,12],
  ['Tagine-style bowl','tagine-style with chickpeas + ¾ cup couscous',470,17],
  ['Falafel-style plate','with hummus 3 tbsp + 1 pita + salad (protein adds up with chickpeas)',480,16],
  ['Mediterranean grain bowl','grain bowl: ¾ cup quinoa/bulgur + roasted veg + olives + yogurt sauce',440,14]]};
window.BREAKFAST_POOL=[
 {needs:'eggs',meal:['Breakfast','Egg & veg scramble + oats','2 eggs + 2 egg whites with frozen veg + 40g oats (dry) porridge with berries',420,29]},
 {needs:'dairy',meal:['Breakfast','Protein berry oats','40g oats (dry) + 170g Greek yogurt + 150g frozen berries + cinnamon',340,25]},
 {needs:'tofu',meal:['Breakfast','Tofu scramble + toast','150g tofu scramble with turmeric/veg + 1 slice whole-grain toast',360,24]},
 {needs:'paneer',meal:['Breakfast','Paneer bhurji + toast','80g paneer bhurji + 1 slice toast + fruit',400,20]},
 {needs:'dal',meal:['Breakfast','Savoury oats upma + edamame','50g oats (dry) upma with veg + 100g edamame',400,20]},
 {needs:null,meal:['Breakfast','Oats + berries + milk','50g oats (dry) cooked in milk + 150g berries + 1 tbsp peanut butter',430,18]}];
window.SNACK_POOL=[
 {needs:'dairy',meal:['Snack','Greek yogurt + berries','170g Greek yogurt + 100g berries',150,18]},
 {needs:'dal',meal:['Snack','Edamame + fruit','150g shelled edamame, salted + 1 apple',270,18]},
 {needs:'eggs',meal:['Snack','Boiled eggs + fruit','2 boiled eggs + 1 apple/orange',220,13]},
 {needs:'tofu',meal:['Snack','Crispy tofu bites','120g air-fried tofu + chilli sauce',180,16]},
 {needs:null,meal:['Snack','Fruit + nuts','1 apple + 20g mixed nuts',220,5]}];
window.BEDTIME_POOL=[
 {needs:'dairy',meal:['Bedtime','Cottage cheese + berries','150g cottage cheese + 80g berries',160,16]},
 {needs:'dairy',meal:['Bedtime','Greek yogurt bowl','170g Greek yogurt + cinnamon',110,17]},
 {needs:'eggs',meal:['Bedtime','Egg whites + fruit','3 egg whites (boiled/scrambled) + ½ apple',110,12]},
 {needs:null,meal:['Bedtime','Warm milk / herbal tea','250ml warm milk or herbal tea + cinnamon',130,8]}];
// Build a 7-day plan from diet preferences. Deterministic rotation.
window.buildMealPlan=function(diet){
  const cuisines=(diet&&diet.cuisines&&diet.cuisines.length)?diet.cuisines:['indian'];
  const proteins=(diet&&diet.proteins&&diet.proteins.length)?diet.proteins:['chicken','shrimp','eggs','dairy','dal'];
  const mainProteins=proteins.filter(p=>!['dairy'].includes(p));
  const mains=mainProteins.length?mainProteins:proteins;
  const pick=(pool,i)=>{const ok=pool.filter(x=>!x.needs||proteins.includes(x.needs));return ok[i%ok.length].meal;};
  const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  return days.map((day,di)=>{
    const cuisine=cuisines[di%cuisines.length];
    const cuisine2=cuisines[(di+1)%cuisines.length];
    const dishes=window.CUISINE_DISHES[cuisine],dishes2=window.CUISINE_DISHES[cuisine2];
    const mk=(slot,cuis,dish,protId)=>{
      const pp=window.PROTEIN_PORTIONS[protId];
      const name=(protId==='eggs'&&/bhurji|scramble/i.test(dish[0]))?dish[0]
        :pp.label.split(' (')[0].replace(/^./,c=>c.toUpperCase())+' '+dish[0].toLowerCase();
      return [slot,name,pp.portion+' — '+dish[1],Math.round((pp.kcal+dish[2])*0.87/10)*10,Math.round((pp.protein+dish[3])*0.92)];};
    const lunch=mk('Lunch',cuisine,dishes[di%dishes.length],mains[di%mains.length]);
    const dinner=mk('Dinner',cuisine2,dishes2[(di+2)%dishes2.length],mains[(di+1)%mains.length]);
    const cname=id=>(window.DIET_CUISINES.find(c=>c[0]===id)||[])[1]||id;
    return {day,theme:cname(cuisine)+(cuisine2!==cuisine?' lunch · '+cname(cuisine2)+' dinner':''),
      meals:[pick(window.BREAKFAST_POOL,di),lunch,pick(window.SNACK_POOL,di),dinner,pick(window.BEDTIME_POOL,di)]};
  });
};
window.buildGroceryList=function(diet){
  const cuisines=(diet&&diet.cuisines&&diet.cuisines.length)?diet.cuisines:['indian'];
  const proteins=(diet&&diet.proteins&&diet.proteins.length)?diet.proteins:['chicken'];
  const prot=proteins.map(p=>window.PROTEIN_PORTIONS[p].label).join(' · ');
  const staples={indian:'rice, dal/lentils, atta/roti, onions/tomatoes, tikka & garam masala, turmeric, cumin',
    american:'sweet potatoes, potatoes, whole-grain bread/buns, BBQ sauce/rub, green beans, slaw mix',
    italian:'pasta, canned tomatoes, parmesan, pesto, flatbread/pizza bases, Italian herbs',
    asian:'rice, noodles, frozen stir-fry veg, soy sauce, ginger, garlic, chilli crisp, teriyaki sauce',
    mexican:'tortillas, black beans, salsa, taco seasoning, avocado, cabbage, corn',
    mediterranean:'pita, couscous/quinoa, chickpeas, hummus, feta, olives, cucumber, lemon, oregano'};
  return [['Proteins (your picks)',prot+' — roughly 150–200g raw per main meal × 14 meals; buy ~2–2.5kg total across your picks'],
   ['Cuisine staples',cuisines.map(c=>staples[c]).join(' · ')],
   ['Every-week core','oats · frozen mixed berries ~1kg · frozen mixed veg ~1.5kg · sweet potatoes · apples/fruit ×7 · salad leaves · oil (measure the tsp — it is where calories hide)']];
};
