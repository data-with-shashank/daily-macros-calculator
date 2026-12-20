// Structured exercise database — AI Personal Trainer PWA (148 exercises)
// Muscle, pattern, equipment and limitation vocabularies are controlled lists; validated by acceptance tests.
window.EXERCISE_DB = [
 {
  "id": "machine-chest-press",
  "name": "Machine Chest Press",
  "primary": [
   "chest-mid"
  ],
  "secondary": [
   "chest-upper",
   "front-delts",
   "triceps"
  ],
  "pattern": "horizontal-push",
  "equipment": [
   "chest-press-machine"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Sit tall with back on pad, handles at mid-chest height, feet planted.",
  "movement": "Press handles forward until arms are nearly straight, then return slowly until elbows are just behind torso.",
  "end": "Arms extended in front of chest without locking elbows.",
  "breathing": "Exhale as you press, inhale as handles return.",
  "mistakes": [
   "Seat too low or high",
   "Bouncing handles off chest",
   "Shrugging shoulders to ears"
  ],
  "safety": "Stop the return before shoulder pain or excessive stretch.",
  "cues": [
   "Chest tall, ribs down",
   "Press through whole palm",
   "Control the return"
  ]
 },
 {
  "id": "dumbbell-chest-press",
  "name": "Dumbbell Chest Press",
  "primary": [
   "chest-mid"
  ],
  "secondary": [
   "chest-upper",
   "front-delts",
   "triceps"
  ],
  "pattern": "horizontal-push",
  "equipment": [
   "dumbbells",
   "bench"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "wrist"
  ],
  "begin": "Lie on bench holding dumbbells beside chest, elbows about 45 degrees from torso.",
  "movement": "Press dumbbells up and slightly together, then lower under control to chest level.",
  "end": "Dumbbells above chest with soft elbows.",
  "breathing": "Exhale pressing up, inhale lowering.",
  "mistakes": [
   "Elbows flared to 90 degrees",
   "Dumbbells clashing at top",
   "Feet dancing on floor"
  ],
  "safety": "Use a spotter or drop weights safely away from body if failing.",
  "cues": [
   "Wrists stacked over elbows",
   "Squeeze chest at top",
   "Slow eccentric"
  ]
 },
 {
  "id": "barbell-bench-press",
  "name": "Barbell Bench Press",
  "primary": [
   "chest-mid"
  ],
  "secondary": [
   "chest-upper",
   "front-delts",
   "triceps"
  ],
  "pattern": "horizontal-push",
  "equipment": [
   "barbell",
   "bench"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "shoulder",
   "wrist",
   "elbow"
  ],
  "begin": "Lie on bench, eyes under bar, grip just outside shoulders, shoulder blades pinched.",
  "movement": "Lower bar to mid-chest, then press up and slightly back toward rack.",
  "end": "Bar over shoulders with arms extended.",
  "breathing": "Inhale and brace before lowering, exhale through sticking point.",
  "mistakes": [
   "Bouncing bar off chest",
   "Butt lifting off bench",
   "Uneven grip width"
  ],
  "safety": "Always use safeties or a spotter for heavy sets.",
  "cues": [
   "Bend the bar apart",
   "Drive feet into floor",
   "Touch same spot each rep"
  ]
 },
 {
  "id": "cable-chest-press",
  "name": "Cable Chest Press",
  "primary": [
   "chest-mid"
  ],
  "secondary": [
   "front-delts",
   "triceps"
  ],
  "pattern": "horizontal-push",
  "equipment": [
   "cable"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Stand staggered facing away from cable station, handles at chest height.",
  "movement": "Press handles forward until arms extend, resisting cable pull on return.",
  "end": "Hands in front of chest, torso braced.",
  "breathing": "Exhale pressing, inhale returning.",
  "mistakes": [
   "Leaning whole body forward",
   "Letting cables yank arms back",
   "Twisting torso"
  ],
  "safety": "Start light until balance and cable path feel stable.",
  "cues": [
   "Ribs down, glutes tight",
   "Punch forward, not down",
   "Own the return"
  ]
 },
 {
  "id": "push-ups",
  "name": "Push-ups",
  "primary": [
   "chest-mid"
  ],
  "secondary": [
   "chest-lower",
   "front-delts",
   "triceps",
   "deep-core"
  ],
  "pattern": "horizontal-push",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "wrist",
   "shoulder",
   "lower-back"
  ],
  "begin": "Hands under shoulders, body in one straight line from head to heels.",
  "movement": "Lower chest toward floor keeping elbows 30-45 degrees, then press floor away.",
  "end": "Arms extended, body still in straight line.",
  "breathing": "Inhale lowering, exhale pressing up.",
  "mistakes": [
   "Hips sagging",
   "Half reps",
   "Head jutting forward"
  ],
  "safety": "Elevate hands on a bench if wrists or shoulders complain.",
  "cues": [
   "Screw hands into floor",
   "Glutes squeezed",
   "Chest to fist-height"
  ]
 },
 {
  "id": "band-chest-press",
  "name": "Resistance Band Chest Press",
  "primary": [
   "chest-mid"
  ],
  "secondary": [
   "front-delts",
   "triceps"
  ],
  "pattern": "horizontal-push",
  "equipment": [
   "bands"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Anchor band behind you at chest height, handles beside ribs, staggered stance.",
  "movement": "Press hands forward against band tension, then return slowly.",
  "end": "Arms extended in front of chest.",
  "breathing": "Exhale pressing out, inhale returning.",
  "mistakes": [
   "Band anchored too high",
   "Shrugging",
   "Rushing return as band snaps back"
  ],
  "safety": "Check band for tears and anchor it securely before each set.",
  "cues": [
   "Step out for tension",
   "Keep wrists straight",
   "Pause at full reach"
  ]
 },
 {
  "id": "incline-machine-press",
  "name": "Incline Machine Press",
  "primary": [
   "chest-upper"
  ],
  "secondary": [
   "chest-mid",
   "front-delts",
   "triceps"
  ],
  "pattern": "incline-push",
  "equipment": [
   "incline-press-machine"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Sit with handles aligned to upper chest, back firmly on pad.",
  "movement": "Press up and forward along machine path, then lower with control.",
  "end": "Arms extended above upper chest.",
  "breathing": "Exhale pressing, inhale lowering.",
  "mistakes": [
   "Seat set so handles start at neck",
   "Locking elbows hard",
   "Losing back contact"
  ],
  "safety": "Adjust seat so stretch feels in chest, not front shoulder.",
  "cues": [
   "Upper chest to ceiling",
   "Smooth press",
   "Full but pain-free range"
  ]
 },
 {
  "id": "incline-dumbbell-press",
  "name": "Incline Dumbbell Press",
  "primary": [
   "chest-upper"
  ],
  "secondary": [
   "chest-mid",
   "front-delts",
   "triceps"
  ],
  "pattern": "incline-push",
  "equipment": [
   "dumbbells",
   "bench"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "shoulder",
   "wrist"
  ],
  "begin": "Bench at 30-45 degrees, dumbbells beside upper chest, palms forward.",
  "movement": "Press dumbbells up over upper chest, lower slowly to a gentle stretch.",
  "end": "Dumbbells above upper chest, elbows soft.",
  "breathing": "Exhale up, inhale down.",
  "mistakes": [
   "Bench too steep, turning it into shoulder press",
   "Elbows flaring wide",
   "Dropping weights to sides"
  ],
  "safety": "Kick dumbbells up carefully or have them handed to you.",
  "cues": [
   "30 degrees is enough",
   "Elbows under wrists",
   "Stretch, then squeeze"
  ]
 },
 {
  "id": "incline-push-up",
  "name": "Incline Push-up",
  "primary": [
   "chest-upper"
  ],
  "secondary": [
   "chest-mid",
   "triceps",
   "front-delts"
  ],
  "pattern": "incline-push",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "wrist",
   "shoulder"
  ],
  "begin": "Hands on a sturdy bench, counter or wall, body in one straight line, hands under shoulders.",
  "movement": "Lower your chest toward the surface with elbows ~45 degrees from your torso, then press away until arms are straight.",
  "end": "Arms extended, ribs down, glutes lightly squeezed, straight line head to heels.",
  "breathing": "Inhale as you lower, exhale as you press.",
  "mistakes": [
   "Sagging hips",
   "Flaring elbows to 90 degrees",
   "Half reps"
  ],
  "safety": "Use a surface that cannot slide; raise the height to make it easier, lower it to progress.",
  "cues": [
   "Chest to the edge",
   "Push the surface away",
   "Straight line, no sag"
  ]
 },
 {
  "id": "pec-deck-fly",
  "name": "Pec Deck Fly",
  "primary": [
   "chest-mid"
  ],
  "secondary": [
   "chest-upper",
   "front-delts"
  ],
  "pattern": "chest-fly",
  "equipment": [
   "pec-deck"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Sit with back on pad, forearms or hands on pads at chest height.",
  "movement": "Bring pads together in front of chest in an arc, squeeze, return slowly.",
  "end": "Pads nearly touching in front of sternum.",
  "breathing": "Exhale bringing pads together, inhale opening.",
  "mistakes": [
   "Using momentum",
   "Going too deep into stretch",
   "Shrugging"
  ],
  "safety": "Limit opening range if front shoulder pinches.",
  "cues": [
   "Hug a big tree",
   "Lead with elbows",
   "Pause in the squeeze"
  ]
 },
 {
  "id": "cable-fly",
  "name": "Cable Fly",
  "primary": [
   "chest-mid"
  ],
  "secondary": [
   "chest-upper",
   "chest-lower",
   "front-delts"
  ],
  "pattern": "chest-fly",
  "equipment": [
   "cable"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Stand between high pulleys, handles in hands, slight elbow bend, staggered stance.",
  "movement": "Sweep hands down and together in wide arc, then open slowly.",
  "end": "Hands meeting in front of lower chest.",
  "breathing": "Exhale sweeping together, inhale opening.",
  "mistakes": [
   "Turning fly into press",
   "Elbows bending more each rep",
   "Torso rocking"
  ],
  "safety": "Keep loads moderate to protect shoulders.",
  "cues": [
   "Fixed elbow angle",
   "Chest leads, hands follow",
   "Control the stretch"
  ]
 },
 {
  "id": "assisted-dip",
  "name": "Assisted Dip",
  "primary": [
   "chest-lower"
  ],
  "secondary": [
   "triceps",
   "front-delts"
  ],
  "pattern": "decline-push",
  "equipment": [
   "assisted-pullup-dip"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "elbow"
  ],
  "begin": "Kneel or stand on assist pad, grip bars, torso slightly leaned forward.",
  "movement": "Lower until upper arms are near parallel, then press up through palms.",
  "end": "Arms extended, shoulders down away from ears.",
  "breathing": "Inhale lowering, exhale pressing up.",
  "mistakes": [
   "Dropping too deep",
   "Shrugging at top",
   "Swinging legs"
  ],
  "safety": "Reduce depth if shoulder feels pinched at bottom.",
  "cues": [
   "Lean for chest, upright for triceps",
   "Elbows track back",
   "Lock out tall"
  ]
 },
 {
  "id": "decline-push-up",
  "name": "Decline Push-up",
  "primary": [
   "chest-lower"
  ],
  "secondary": [
   "chest-mid",
   "triceps",
   "front-delts"
  ],
  "pattern": "decline-push",
  "equipment": [
   "bodyweight",
   "bench"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "wrist",
   "shoulder"
  ],
  "begin": "Feet elevated on a bench or step, hands on floor under shoulders, body straight.",
  "movement": "Lower chest toward the floor under control, then press up to straight arms.",
  "end": "Arms extended, core braced, hips level.",
  "breathing": "Inhale down, exhale up.",
  "mistakes": [
   "Piking hips",
   "Dropping head",
   "Bouncing at the bottom"
  ],
  "safety": "Only elevate feet as high as you can keep perfect plank form.",
  "cues": [
   "Body like a plank",
   "Chest between hands",
   "Full lockout, no shrug"
  ]
 },
 {
  "id": "lat-pulldown",
  "name": "Lat Pulldown",
  "primary": [
   "lats"
  ],
  "secondary": [
   "mid-back",
   "biceps",
   "rear-delts"
  ],
  "pattern": "vertical-pull",
  "equipment": [
   "lat-pulldown"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "elbow"
  ],
  "begin": "Sit tall, thighs under pad, grip bar wider than shoulders.",
  "movement": "Pull bar to upper chest driving elbows down, then let bar rise with control.",
  "end": "Bar at upper chest, chest lifted.",
  "breathing": "Exhale pulling down, inhale returning.",
  "mistakes": [
   "Leaning far back",
   "Pulling bar behind neck",
   "Using momentum"
  ],
  "safety": "Keep bar in front of face to spare shoulders.",
  "cues": [
   "Elbows to ribs",
   "Chest up to bar",
   "Stretch lats at top"
  ]
 },
 {
  "id": "assisted-pull-up",
  "name": "Assisted Pull-up",
  "primary": [
   "lats"
  ],
  "secondary": [
   "mid-back",
   "biceps",
   "forearms"
  ],
  "pattern": "vertical-pull",
  "equipment": [
   "assisted-pullup-dip"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "elbow"
  ],
  "begin": "Kneel on assist pad, grip handles overhead, body tall.",
  "movement": "Pull chest toward handles, then lower to straight arms slowly.",
  "end": "Chin near handle height, elbows down.",
  "breathing": "Exhale pulling up, inhale lowering.",
  "mistakes": [
   "Kicking off pad",
   "Half lowering",
   "Shrugging to ears"
  ],
  "safety": "Choose assistance that allows full range without swinging.",
  "cues": [
   "Start from dead hang",
   "Elbows down and back",
   "Control the negative"
  ]
 },
 {
  "id": "pull-up",
  "name": "Pull-up",
  "primary": [
   "lats"
  ],
  "secondary": [
   "mid-back",
   "biceps",
   "forearms",
   "deep-core"
  ],
  "pattern": "vertical-pull",
  "equipment": [
   "pullup-bar"
  ],
  "difficulty": "advanced",
  "category": "strength",
  "contra": [
   "shoulder",
   "elbow"
  ],
  "begin": "Hang from bar with overhand grip, ribs down, legs still.",
  "movement": "Pull chest to bar, then lower under control to straight arms.",
  "end": "Chin over bar, body quiet.",
  "breathing": "Exhale pulling up, inhale lowering.",
  "mistakes": [
   "Kipping unintentionally",
   "Chin poking over bar",
   "Dropping from top"
  ],
  "safety": "Use assistance or negatives if you cannot control descent.",
  "cues": [
   "Squeeze bar hard",
   "Elbows to pockets",
   "Full hang each rep"
  ]
 },
 {
  "id": "band-lat-pulldown",
  "name": "Band Lat Pulldown",
  "primary": [
   "lats"
  ],
  "secondary": [
   "mid-back",
   "biceps"
  ],
  "pattern": "vertical-pull",
  "equipment": [
   "bands"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Anchor band overhead, kneel tall holding band ends above head.",
  "movement": "Pull elbows down to ribs, then reach up slowly against band.",
  "end": "Hands beside shoulders, lats squeezed.",
  "breathing": "Exhale pulling down, inhale reaching up.",
  "mistakes": [
   "Anchor slipping",
   "Leaning back excessively",
   "Bending wrists"
  ],
  "safety": "Anchor band to a fixed point that cannot move.",
  "cues": [
   "Elbows drive down",
   "Tall kneeling posture",
   "Slow return"
  ]
 },
 {
  "id": "seated-row",
  "name": "Seated Row Machine",
  "primary": [
   "mid-back"
  ],
  "secondary": [
   "lats",
   "rear-delts",
   "biceps"
  ],
  "pattern": "horizontal-pull",
  "equipment": [
   "seated-row"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "lower-back",
   "elbow"
  ],
  "begin": "Sit with chest tall, feet braced, handles at arm's length.",
  "movement": "Pull handles to ribs squeezing shoulder blades, return slowly.",
  "end": "Handles at lower ribs, back flat.",
  "breathing": "Exhale rowing in, inhale extending.",
  "mistakes": [
   "Rounding lower back",
   "Jerking torso",
   "Shrugging"
  ],
  "safety": "Keep torso still; let back muscles move handles.",
  "cues": [
   "Shoulder blades together",
   "Elbows skim ribs",
   "Stretch without rounding"
  ]
 },
 {
  "id": "chest-supported-row",
  "name": "Chest-Supported Row",
  "primary": [
   "mid-back"
  ],
  "secondary": [
   "lats",
   "rear-delts",
   "biceps",
   "traps"
  ],
  "pattern": "horizontal-pull",
  "equipment": [
   "chest-supported-row"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "elbow"
  ],
  "begin": "Lie chest against pad, arms hanging toward floor holding handles.",
  "movement": "Row handles toward ribs, squeeze mid-back, lower slowly.",
  "end": "Elbows behind torso, chest still on pad.",
  "breathing": "Exhale rowing, inhale lowering.",
  "mistakes": [
   "Lifting chest off pad",
   "Pulling with arms only",
   "Short range at bottom"
  ],
  "safety": "Pad support protects lower back; keep contact throughout.",
  "cues": [
   "Chest glued down",
   "Elbows back, not up",
   "Pause at squeeze"
  ]
 },
 {
  "id": "dumbbell-row",
  "name": "One-Arm Dumbbell Row",
  "primary": [
   "lats"
  ],
  "secondary": [
   "mid-back",
   "rear-delts",
   "biceps",
   "forearms"
  ],
  "pattern": "horizontal-pull",
  "equipment": [
   "dumbbells",
   "bench"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "lower-back",
   "elbow"
  ],
  "begin": "One knee and hand on bench, back flat, dumbbell hanging below shoulder.",
  "movement": "Row dumbbell to hip pocket, lower slowly to full stretch.",
  "end": "Dumbbell beside ribs, torso still.",
  "breathing": "Exhale rowing up, inhale lowering.",
  "mistakes": [
   "Twisting torso open",
   "Shrugging to ear",
   "Jerking weight up"
  ],
  "safety": "Keep hips square to floor to protect lower back.",
  "cues": [
   "Pull to pocket",
   "Long arm at bottom",
   "Quiet torso"
  ]
 },
 {
  "id": "barbell-row",
  "name": "Barbell Bent-Over Row",
  "primary": [
   "mid-back"
  ],
  "secondary": [
   "lats",
   "traps",
   "rear-delts",
   "biceps",
   "lower-back"
  ],
  "pattern": "horizontal-pull",
  "equipment": [
   "barbell"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "lower-back",
   "elbow"
  ],
  "begin": "Hinge to about 45 degrees holding bar below knees, back flat.",
  "movement": "Row bar to lower ribs, lower under control without standing up.",
  "end": "Bar touching torso, hinge held.",
  "breathing": "Inhale brace, exhale rowing.",
  "mistakes": [
   "Standing up each rep",
   "Rounding back",
   "Bar drifting far from legs"
  ],
  "safety": "Master hinge pattern with light load before going heavy.",
  "cues": [
   "Hips back, chest proud",
   "Bar drags up thighs",
   "Brace like a plank"
  ]
 },
 {
  "id": "cable-row",
  "name": "Cable Row (Functional Trainer)",
  "primary": [
   "mid-back"
  ],
  "secondary": [
   "lats",
   "biceps",
   "rear-delts"
  ],
  "pattern": "horizontal-pull",
  "equipment": [
   "functional-trainer"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "lower-back"
  ],
  "begin": "Sit or stand facing low pulley, handle in both hands, spine tall.",
  "movement": "Pull handle to navel squeezing shoulder blades, extend arms slowly.",
  "end": "Handle at abdomen, elbows behind body.",
  "breathing": "Exhale pulling in, inhale extending.",
  "mistakes": [
   "Rocking torso",
   "Rounding at stretch",
   "Elbows flaring high"
  ],
  "safety": "Set pulley at navel height for a natural row path.",
  "cues": [
   "Tall spine",
   "Squeeze mid-back",
   "Reach long, stay tall"
  ]
 },
 {
  "id": "superman",
  "name": "Superman Hold",
  "primary": [
   "lower-back"
  ],
  "secondary": [
   "glutes",
   "mid-back",
   "traps"
  ],
  "pattern": "core-stability",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "lower-back",
   "neck"
  ],
  "begin": "Lie face down, arms extended overhead, legs straight.",
  "movement": "Lift arms, chest and thighs slightly off floor, hold, then lower.",
  "end": "Body gently arched with limbs hovering.",
  "breathing": "Breathe steadily; exhale as you lift.",
  "mistakes": [
   "Cranking neck up",
   "Lifting too high",
   "Holding breath"
  ],
  "safety": "Keep lift small if lower back feels compressed.",
  "cues": [
   "Long body, small lift",
   "Eyes down",
   "Glutes gently on"
  ]
 },
 {
  "id": "prone-ytw",
  "name": "Prone Y-T-W Raises",
  "primary": [
   "traps"
  ],
  "secondary": [
   "rear-delts",
   "mid-back"
  ],
  "pattern": "rear-delt",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "neck"
  ],
  "begin": "Lie face down, forehead resting, arms in Y position thumbs up.",
  "movement": "Lift arms slightly in Y, then T, then W shapes, lowering between each.",
  "end": "Arms hovering with shoulder blades squeezed.",
  "breathing": "Exhale lifting, inhale lowering.",
  "mistakes": [
   "Using momentum",
   "Shrugging traps to ears",
   "Lifting chest high"
  ],
  "safety": "Use no weight or very light plates only.",
  "cues": [
   "Thumbs up",
   "Shoulder blades down",
   "Slow and small"
  ]
 },
 {
  "id": "back-extension",
  "name": "Back Extension",
  "primary": [
   "lower-back"
  ],
  "secondary": [
   "glutes",
   "hamstrings"
  ],
  "pattern": "hinge",
  "equipment": [
   "back-extension"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "lower-back",
   "hip"
  ],
  "begin": "Hips on pad, heels secured, body straight in line with legs.",
  "movement": "Hinge down from hips, then extend back to straight line using glutes.",
  "end": "Body straight, not hyperextended.",
  "breathing": "Inhale hinging down, exhale extending up.",
  "mistakes": [
   "Hyperextending at top",
   "Rounding spine",
   "Swinging up"
  ],
  "safety": "Stop at straight line; more range is not better.",
  "cues": [
   "Hinge at hips",
   "Glutes finish the rep",
   "Straight line at top"
  ]
 },
 {
  "id": "romanian-deadlift",
  "name": "Barbell Romanian Deadlift",
  "primary": [
   "hamstrings"
  ],
  "secondary": [
   "glutes",
   "lower-back",
   "forearms",
   "traps"
  ],
  "pattern": "hinge",
  "equipment": [
   "barbell"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "lower-back",
   "hip"
  ],
  "begin": "Stand holding bar at thighs, soft knees, lats engaged.",
  "movement": "Push hips back sliding bar down thighs until hamstrings stretch, then stand tall.",
  "end": "Hips extended, glutes squeezed, bar at thighs.",
  "breathing": "Inhale bracing before hinge, exhale standing.",
  "mistakes": [
   "Squatting instead of hinging",
   "Bar drifting away",
   "Rounding back"
  ],
  "safety": "Keep bar close and stop where back stays flat.",
  "cues": [
   "Hips back to wall",
   "Bar paints legs",
   "Stretch, then snap hips"
  ]
 },
 {
  "id": "conventional-deadlift",
  "name": "Conventional Deadlift",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "hamstrings",
   "lower-back",
   "traps",
   "forearms",
   "quads"
  ],
  "pattern": "hinge",
  "equipment": [
   "barbell"
  ],
  "difficulty": "advanced",
  "category": "strength",
  "contra": [
   "lower-back",
   "hip",
   "knee"
  ],
  "begin": "Bar over mid-foot, hinge and grip outside knees, back flat, lats tight.",
  "movement": "Push floor away keeping bar close, lock out hips and knees together.",
  "end": "Standing tall holding bar at thighs.",
  "breathing": "Big inhale and brace, exhale after passing knees.",
  "mistakes": [
   "Hips shooting up first",
   "Bar looping around knees",
   "Rounding lower back"
  ],
  "safety": "Build technique submaximally; never yank the bar.",
  "cues": [
   "Push floor away",
   "Lats pull bar in",
   "Lock glutes, not back"
  ]
 },
 {
  "id": "dumbbell-shrug",
  "name": "Dumbbell Shrug",
  "primary": [
   "traps"
  ],
  "secondary": [
   "forearms"
  ],
  "pattern": "shrug",
  "equipment": [
   "dumbbells"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "neck",
   "shoulder"
  ],
  "begin": "Stand tall holding dumbbells at sides, arms straight.",
  "movement": "Shrug shoulders straight up toward ears, pause, lower slowly.",
  "end": "Shoulders elevated without rolling.",
  "breathing": "Exhale shrugging up, inhale lowering.",
  "mistakes": [
   "Rolling shoulders in circles",
   "Bending elbows",
   "Using leg bounce"
  ],
  "safety": "Keep neck neutral and movement vertical.",
  "cues": [
   "Up, pause, down",
   "Straight arms",
   "No rolling"
  ]
 },
 {
  "id": "shoulder-press-machine",
  "name": "Shoulder Press Machine",
  "primary": [
   "front-delts"
  ],
  "secondary": [
   "side-delts",
   "triceps",
   "traps"
  ],
  "pattern": "vertical-push",
  "equipment": [
   "shoulder-press-machine"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "elbow"
  ],
  "begin": "Sit with handles at shoulder height, back on pad, feet planted.",
  "movement": "Press handles overhead, lower to ear height with control.",
  "end": "Arms extended overhead, ribs down.",
  "breathing": "Exhale pressing, inhale lowering.",
  "mistakes": [
   "Arching lower back",
   "Handles starting too low",
   "Locking elbows aggressively"
  ],
  "safety": "Set seat so start position is pain-free for shoulders.",
  "cues": [
   "Ribs down",
   "Press tall",
   "Control descent"
  ]
 },
 {
  "id": "dumbbell-shoulder-press",
  "name": "Dumbbell Shoulder Press",
  "primary": [
   "front-delts"
  ],
  "secondary": [
   "side-delts",
   "triceps"
  ],
  "pattern": "vertical-push",
  "equipment": [
   "dumbbells",
   "bench"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "lower-back"
  ],
  "begin": "Sit tall holding dumbbells at shoulders, palms forward or neutral.",
  "movement": "Press dumbbells overhead until arms extend, lower to ear level.",
  "end": "Dumbbells above head, biceps near ears.",
  "breathing": "Exhale pressing, inhale lowering.",
  "mistakes": [
   "Leaning back excessively",
   "Dumbbells drifting forward",
   "Half reps"
  ],
  "safety": "Use back support if lower back arches.",
  "cues": [
   "Glutes tight",
   "Forearms vertical",
   "Full but comfortable range"
  ]
 },
 {
  "id": "pike-push-up",
  "name": "Pike Push-up",
  "primary": [
   "front-delts"
  ],
  "secondary": [
   "side-delts",
   "triceps",
   "traps"
  ],
  "pattern": "vertical-push",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "shoulder",
   "wrist",
   "neck"
  ],
  "begin": "Hips high in inverted V, hands under shoulders, head between arms.",
  "movement": "Lower top of head toward floor between hands, press back up.",
  "end": "Arms extended, hips still high.",
  "breathing": "Inhale lowering, exhale pressing.",
  "mistakes": [
   "Turning into regular push-up",
   "Elbows flaring wide",
   "Neck straining"
  ],
  "safety": "Elevate hands or reduce depth if shoulders pinch.",
  "cues": [
   "Hips to ceiling",
   "Head to triangle",
   "Press through palms"
  ]
 },
 {
  "id": "lateral-raise-machine",
  "name": "Lateral Raise Machine",
  "primary": [
   "side-delts"
  ],
  "secondary": [
   "traps",
   "front-delts"
  ],
  "pattern": "lateral-raise",
  "equipment": [
   "lateral-raise-machine"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Sit with pads against outer arms, torso tall.",
  "movement": "Raise pads out to shoulder height leading with elbows, lower slowly.",
  "end": "Arms out to sides at shoulder level.",
  "breathing": "Exhale raising, inhale lowering.",
  "mistakes": [
   "Shrugging traps",
   "Swinging torso",
   "Raising above shoulder height"
  ],
  "safety": "Keep range at or below shoulder height if pinching.",
  "cues": [
   "Lead with elbows",
   "Soft elbows",
   "Slow negative"
  ]
 },
 {
  "id": "dumbbell-lateral-raise",
  "name": "Dumbbell Lateral Raise",
  "primary": [
   "side-delts"
  ],
  "secondary": [
   "front-delts",
   "traps"
  ],
  "pattern": "lateral-raise",
  "equipment": [
   "dumbbells"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Stand holding light dumbbells at sides, slight elbow bend, lean forward slightly.",
  "movement": "Raise dumbbells out to shoulder height, lower slowly.",
  "end": "Arms out like a T, pinkies slightly up.",
  "breathing": "Exhale raising, inhale lowering.",
  "mistakes": [
   "Weights too heavy, swinging",
   "Shrugging",
   "Thumbs leading up"
  ],
  "safety": "Use lighter weight than ego wants for strict form.",
  "cues": [
   "Pour the jug slightly",
   "Elbows lead",
   "Stop at shoulder height"
  ]
 },
 {
  "id": "band-lateral-raise",
  "name": "Band Lateral Raise",
  "primary": [
   "side-delts"
  ],
  "secondary": [
   "traps"
  ],
  "pattern": "lateral-raise",
  "equipment": [
   "bands"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Stand on band center, handles at sides, core braced.",
  "movement": "Raise arms out to shoulder height against band, return slowly.",
  "end": "Arms out to sides, band taut.",
  "breathing": "Exhale raising, inhale lowering.",
  "mistakes": [
   "Band too heavy at top",
   "Leaning away",
   "Bending elbows more each rep"
  ],
  "safety": "Adjust foot width to change band tension.",
  "cues": [
   "Constant tension",
   "Tall posture",
   "Control return"
  ]
 },
 {
  "id": "reverse-pec-deck",
  "name": "Reverse Pec Deck",
  "primary": [
   "rear-delts"
  ],
  "secondary": [
   "mid-back",
   "traps"
  ],
  "pattern": "rear-delt",
  "equipment": [
   "reverse-pec-deck"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Sit facing pad, chest supported, hands on handles in front.",
  "movement": "Open arms back squeezing rear delts, return slowly.",
  "end": "Arms out to sides, shoulder blades together.",
  "breathing": "Exhale opening, inhale returning.",
  "mistakes": [
   "Using momentum",
   "Shrugging",
   "Bending elbows excessively"
  ],
  "safety": "Keep chest on pad to isolate rear delts.",
  "cues": [
   "Chest glued",
   "Lead with elbows",
   "Pause squeezed"
  ]
 },
 {
  "id": "dumbbell-rear-delt-fly",
  "name": "Dumbbell Rear Delt Fly",
  "primary": [
   "rear-delts"
  ],
  "secondary": [
   "mid-back",
   "traps"
  ],
  "pattern": "rear-delt",
  "equipment": [
   "dumbbells"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "shoulder",
   "lower-back"
  ],
  "begin": "Hinge forward with flat back, dumbbells hanging below chest.",
  "movement": "Raise dumbbells out to sides squeezing rear delts, lower slowly.",
  "end": "Arms out wide, torso still hinged.",
  "breathing": "Exhale raising, inhale lowering.",
  "mistakes": [
   "Standing up during rep",
   "Swinging weights",
   "Weights too heavy"
  ],
  "safety": "Chest-supported version spares lower back if needed.",
  "cues": [
   "Hinge and freeze",
   "Pinkies up slightly",
   "Light and strict"
  ]
 },
 {
  "id": "face-pull",
  "name": "Cable Face Pull",
  "primary": [
   "rear-delts"
  ],
  "secondary": [
   "traps",
   "mid-back",
   "biceps"
  ],
  "pattern": "rear-delt",
  "equipment": [
   "cable"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "elbow"
  ],
  "begin": "Rope at face height, grip ends thumbs toward you, step back.",
  "movement": "Pull rope to forehead splitting hands apart, elbows high, return slowly.",
  "end": "Hands beside ears, elbows behind shoulders.",
  "breathing": "Exhale pulling, inhale extending.",
  "mistakes": [
   "Pulling to chest instead of face",
   "Elbows dropping",
   "Leaning back"
  ],
  "safety": "Keep load light enough to externally rotate at end.",
  "cues": [
   "Rope to forehead",
   "Knuckles to ceiling",
   "Squeeze rear delts"
  ]
 },
 {
  "id": "dumbbell-curl",
  "name": "Dumbbell Biceps Curl",
  "primary": [
   "biceps"
  ],
  "secondary": [
   "forearms"
  ],
  "pattern": "elbow-flexion",
  "equipment": [
   "dumbbells"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "elbow",
   "wrist"
  ],
  "begin": "Stand holding dumbbells at sides, elbows pinned to ribs.",
  "movement": "Curl dumbbells to shoulders rotating palms up, lower slowly.",
  "end": "Dumbbells at shoulder height, elbows still.",
  "breathing": "Exhale curling up, inhale lowering.",
  "mistakes": [
   "Swinging torso",
   "Elbows drifting forward",
   "Dropping weights down"
  ],
  "safety": "Keep upper arms still to load biceps.",
  "cues": [
   "Elbows glued",
   "Squeeze at top",
   "Full stretch bottom"
  ]
 },
 {
  "id": "barbell-curl",
  "name": "Barbell Curl",
  "primary": [
   "biceps"
  ],
  "secondary": [
   "forearms"
  ],
  "pattern": "elbow-flexion",
  "equipment": [
   "barbell"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "elbow",
   "wrist",
   "lower-back"
  ],
  "begin": "Stand holding bar shoulder-width, elbows at sides, glutes tight.",
  "movement": "Curl bar to chest without leaning back, lower under control.",
  "end": "Bar near chest, elbows pinned.",
  "breathing": "Exhale curling, inhale lowering.",
  "mistakes": [
   "Hip thrusting weight up",
   "Elbows swinging forward",
   "Partial lowering"
  ],
  "safety": "Use EZ-bar if straight bar hurts wrists.",
  "cues": [
   "Strict torso",
   "Wrists straight",
   "Slow negative"
  ]
 },
 {
  "id": "cable-curl",
  "name": "Cable Curl",
  "primary": [
   "biceps"
  ],
  "secondary": [
   "forearms"
  ],
  "pattern": "elbow-flexion",
  "equipment": [
   "cable"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "elbow"
  ],
  "begin": "Face low pulley holding bar or rope, elbows at sides.",
  "movement": "Curl handle to shoulders against constant tension, return slowly.",
  "end": "Hands at shoulder height, cable taut.",
  "breathing": "Exhale curling, inhale extending.",
  "mistakes": [
   "Stepping too close, losing tension",
   "Elbows flaring",
   "Shrugging"
  ],
  "safety": "Step back so cable stays taut at bottom.",
  "cues": [
   "Constant tension",
   "Elbows fixed",
   "Pause squeezed"
  ]
 },
 {
  "id": "band-curl",
  "name": "Resistance Band Curl",
  "primary": [
   "biceps"
  ],
  "secondary": [
   "forearms"
  ],
  "pattern": "elbow-flexion",
  "equipment": [
   "bands"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "elbow"
  ],
  "begin": "Stand on band, handles at sides, elbows pinned.",
  "movement": "Curl handles to shoulders, lower slowly against band pull.",
  "end": "Hands at shoulders, band stretched.",
  "breathing": "Exhale curling, inhale lowering.",
  "mistakes": [
   "Band snapping arms down",
   "Leaning back",
   "Elbows drifting"
  ],
  "safety": "Widen stance for more tension.",
  "cues": [
   "Fight the return",
   "Tall posture",
   "Squeeze hard at top"
  ]
 },
 {
  "id": "hammer-curl",
  "name": "Hammer Curl",
  "primary": [
   "biceps"
  ],
  "secondary": [
   "forearms"
  ],
  "pattern": "elbow-flexion",
  "equipment": [
   "dumbbells"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "elbow",
   "wrist"
  ],
  "begin": "Hold dumbbells neutral grip thumbs forward at sides.",
  "movement": "Curl keeping palms facing each other, lower slowly.",
  "end": "Dumbbells at shoulders, thumbs up.",
  "breathing": "Exhale curling, inhale lowering.",
  "mistakes": [
   "Rotating wrists",
   "Swinging",
   "Elbows moving forward"
  ],
  "safety": "Neutral grip is often friendlier for elbows.",
  "cues": [
   "Thumbs to shoulders",
   "Strict elbows",
   "Control down"
  ]
 },
 {
  "id": "triceps-pushdown",
  "name": "Cable Triceps Pushdown",
  "primary": [
   "triceps"
  ],
  "secondary": [
   "forearms"
  ],
  "pattern": "elbow-extension",
  "equipment": [
   "cable"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "elbow",
   "shoulder"
  ],
  "begin": "Face high pulley, rope at chest, elbows pinned to ribs, slight hinge.",
  "movement": "Push rope down splitting ends apart until arms straight, return slowly.",
  "end": "Arms extended, triceps squeezed.",
  "breathing": "Exhale pushing down, inhale returning.",
  "mistakes": [
   "Elbows flaring out",
   "Using body weight to push",
   "Shoulders rolling forward"
  ],
  "safety": "Keep upper arms vertical and still.",
  "cues": [
   "Elbows glued",
   "Split rope at bottom",
   "Full lockout"
  ]
 },
 {
  "id": "overhead-dumbbell-extension",
  "name": "Overhead Dumbbell Extension",
  "primary": [
   "triceps"
  ],
  "secondary": [
   "front-delts"
  ],
  "pattern": "elbow-extension",
  "equipment": [
   "dumbbells"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "elbow",
   "shoulder"
  ],
  "begin": "Hold one dumbbell overhead with both hands, elbows pointing forward.",
  "movement": "Lower dumbbell behind head bending elbows, extend back up.",
  "end": "Arms extended overhead, ribs down.",
  "breathing": "Inhale lowering, exhale extending.",
  "mistakes": [
   "Elbows flaring wide",
   "Arching lower back",
   "Dropping weight behind neck"
  ],
  "safety": "Use one arm at a time if shoulders feel crowded.",
  "cues": [
   "Elbows narrow",
   "Biceps by ears",
   "Stretch then squeeze"
  ]
 },
 {
  "id": "bench-dips",
  "name": "Bench Dips",
  "primary": [
   "triceps"
  ],
  "secondary": [
   "chest-lower",
   "front-delts"
  ],
  "pattern": "elbow-extension",
  "equipment": [
   "bodyweight",
   "bench"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "elbow",
   "wrist"
  ],
  "begin": "Hands on bench behind you, legs extended, hips close to bench.",
  "movement": "Lower hips toward floor bending elbows, press back up.",
  "end": "Arms extended, shoulders down.",
  "breathing": "Inhale lowering, exhale pressing.",
  "mistakes": [
   "Dropping too deep",
   "Hips drifting far from bench",
   "Shrugging"
  ],
  "safety": "Bend knees to make easier; stop before shoulder pinch.",
  "cues": [
   "Hips close",
   "Elbows back",
   "Chest tall"
  ]
 },
 {
  "id": "close-grip-push-up",
  "name": "Close-Grip Push-up",
  "primary": [
   "triceps"
  ],
  "secondary": [
   "chest-mid",
   "front-delts",
   "deep-core"
  ],
  "pattern": "horizontal-push",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "wrist",
   "elbow",
   "shoulder"
  ],
  "begin": "Hands under sternum narrower than shoulders, body straight.",
  "movement": "Lower keeping elbows grazing ribs, press up to lockout.",
  "end": "Arms extended, body in line.",
  "breathing": "Inhale down, exhale up.",
  "mistakes": [
   "Hands too narrow, wrist pain",
   "Hips sagging",
   "Elbows flaring"
  ],
  "safety": "Widen slightly if wrists hurt.",
  "cues": [
   "Elbows brush ribs",
   "Squeeze triceps top",
   "Plank body"
  ]
 },
 {
  "id": "wrist-curl",
  "name": "Dumbbell Wrist Curl",
  "primary": [
   "forearms"
  ],
  "secondary": [
   "biceps"
  ],
  "pattern": "elbow-flexion",
  "equipment": [
   "dumbbells",
   "bench"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "wrist",
   "elbow"
  ],
  "begin": "Forearms supported on bench or thighs, wrists free holding light dumbbells palms up.",
  "movement": "Curl wrists up lifting dumbbells, lower slowly into stretch.",
  "end": "Wrists flexed, forearms still supported.",
  "breathing": "Exhale curling up, inhale lowering.",
  "mistakes": [
   "Using whole arm",
   "Weights too heavy",
   "Bouncing at bottom"
  ],
  "safety": "Keep loads light; forearm tendons adapt slowly.",
  "cues": [
   "Only wrists move",
   "Full stretch",
   "Slow tempo"
  ]
 },
 {
  "id": "leg-press",
  "name": "Leg Press",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves"
  ],
  "pattern": "squat",
  "equipment": [
   "leg-press"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "knee",
   "hip",
   "lower-back"
  ],
  "begin": "Sit with back on pad, feet shoulder-width on platform, knees bent.",
  "movement": "Press platform away until legs nearly straight, lower with control.",
  "end": "Legs extended without locking knees.",
  "breathing": "Exhale pressing, inhale lowering.",
  "mistakes": [
   "Knees caving in",
   "Lower back rounding off pad",
   "Locking knees hard"
  ],
  "safety": "Stop depth before pelvis tucks under.",
  "cues": [
   "Whole foot pressure",
   "Knees track toes",
   "Control depth"
  ]
 },
 {
  "id": "barbell-squat",
  "name": "Barbell Back Squat",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "lower-back",
   "deep-core"
  ],
  "pattern": "squat",
  "equipment": [
   "barbell"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "knee",
   "hip",
   "lower-back"
  ],
  "begin": "Bar on upper back, feet shoulder-width, brace core.",
  "movement": "Sit hips down between heels keeping chest up, drive up through whole foot.",
  "end": "Standing tall, glutes squeezed.",
  "breathing": "Inhale brace at top, exhale through ascent.",
  "mistakes": [
   "Knees collapsing inward",
   "Heels lifting",
   "Rounding back at bottom"
  ],
  "safety": "Use rack safeties and master bodyweight squat first.",
  "cues": [
   "Brace like a punch",
   "Knees out",
   "Drive floor apart"
  ]
 },
 {
  "id": "smith-machine-squat",
  "name": "Smith Machine Squat",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings"
  ],
  "pattern": "squat",
  "equipment": [
   "smith"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "knee",
   "lower-back"
  ],
  "begin": "Bar on upper back in Smith machine, feet slightly forward of bar path.",
  "movement": "Squat down keeping torso upright, press up through heels and mid-foot.",
  "end": "Standing tall under bar.",
  "breathing": "Inhale down, exhale up.",
  "mistakes": [
   "Feet too far forward",
   "Knees caving",
   "Relying on machine to balance"
  ],
  "safety": "Set safety stops just below squat depth.",
  "cues": [
   "Upright torso",
   "Whole foot",
   "Controlled depth"
  ]
 },
 {
  "id": "goblet-squat",
  "name": "Goblet Squat",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "deep-core",
   "upper-abs"
  ],
  "pattern": "squat",
  "equipment": [
   "dumbbells"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "knee",
   "hip"
  ],
  "begin": "Hold dumbbell at chest, feet shoulder-width, elbows under weight.",
  "movement": "Squat between heels keeping chest tall, stand squeezing glutes.",
  "end": "Standing tall holding weight at chest.",
  "breathing": "Inhale down, exhale standing.",
  "mistakes": [
   "Chest collapsing forward",
   "Heels lifting",
   "Knees caving"
  ],
  "safety": "Weight at chest acts as counterbalance for depth.",
  "cues": [
   "Elbows inside knees",
   "Chest proud",
   "Sit between heels"
  ]
 },
 {
  "id": "bodyweight-squat",
  "name": "Bodyweight Squat",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves"
  ],
  "pattern": "squat",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "knee",
   "hip"
  ],
  "begin": "Feet shoulder-width, arms forward for balance.",
  "movement": "Sit hips back and down to comfortable depth, stand tall.",
  "end": "Standing with glutes squeezed.",
  "breathing": "Inhale down, exhale up.",
  "mistakes": [
   "Knees caving in",
   "Weight only on toes",
   "Rounding back"
  ],
  "safety": "Squat to a chair if depth or balance is limited.",
  "cues": [
   "Hips back and down",
   "Knees track toes",
   "Stand tall"
  ]
 },
 {
  "id": "leg-extension",
  "name": "Leg Extension",
  "primary": [
   "quads"
  ],
  "secondary": [],
  "pattern": "knee-extension",
  "equipment": [
   "leg-extension"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "knee"
  ],
  "begin": "Sit with pad above ankles, knees aligned with machine pivot.",
  "movement": "Extend knees lifting pad until legs straight, lower slowly.",
  "end": "Legs extended, quads squeezed.",
  "breathing": "Exhale extending, inhale lowering.",
  "mistakes": [
   "Swinging weight up",
   "Hips lifting off seat",
   "Dropping pad down"
  ],
  "safety": "Use pain-free range if knees are sensitive.",
  "cues": [
   "Pause at top",
   "Slow lowering",
   "Toes up slightly"
  ]
 },
 {
  "id": "seated-leg-curl",
  "name": "Seated Leg Curl",
  "primary": [
   "hamstrings"
  ],
  "secondary": [
   "calves"
  ],
  "pattern": "knee-flexion",
  "equipment": [
   "leg-curl"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "knee"
  ],
  "begin": "Sit with pad behind ankles, thigh pad snug, knees at pivot.",
  "movement": "Curl heels under seat squeezing hamstrings, return slowly.",
  "end": "Knees bent fully, hamstrings contracted.",
  "breathing": "Exhale curling, inhale extending.",
  "mistakes": [
   "Hips lifting",
   "Using momentum",
   "Partial range"
  ],
  "safety": "Align knee joint with machine axis.",
  "cues": [
   "Curl heels to glutes",
   "Pause squeezed",
   "Control return"
  ]
 },
 {
  "id": "dumbbell-romanian-deadlift",
  "name": "Dumbbell Romanian Deadlift",
  "primary": [
   "hamstrings"
  ],
  "secondary": [
   "glutes",
   "lower-back",
   "forearms"
  ],
  "pattern": "hinge",
  "equipment": [
   "dumbbells"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "lower-back",
   "hip"
  ],
  "begin": "Hold dumbbells at thighs, soft knees, shoulders back.",
  "movement": "Hinge hips back sliding dumbbells down legs, stand squeezing glutes.",
  "end": "Standing tall, dumbbells at thighs.",
  "breathing": "Inhale hinging, exhale standing.",
  "mistakes": [
   "Squatting down",
   "Weights drifting forward",
   "Rounding back"
  ],
  "safety": "Stop when hips stop moving back.",
  "cues": [
   "Hips back",
   "Weights close",
   "Hamstring stretch"
  ]
 },
 {
  "id": "slider-leg-curl",
  "name": "Slider Leg Curl",
  "primary": [
   "hamstrings"
  ],
  "secondary": [
   "glutes",
   "deep-core"
  ],
  "pattern": "knee-flexion",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "knee",
   "lower-back"
  ],
  "begin": "Lie on back, heels on sliders or socks on smooth floor, hips lifted.",
  "movement": "Slide heels out keeping hips up, pull them back in with hamstrings.",
  "end": "Heels near glutes, hips still lifted.",
  "breathing": "Exhale pulling in, inhale sliding out.",
  "mistakes": [
   "Hips dropping",
   "Arching lower back",
   "Sliding too far too soon"
  ],
  "safety": "Start with small range or one leg assisted.",
  "cues": [
   "Hips high",
   "Ribs down",
   "Slow slide out"
  ]
 },
 {
  "id": "glute-bridge",
  "name": "Glute Bridge",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "hamstrings",
   "deep-core"
  ],
  "pattern": "hinge",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "lower-back",
   "hip"
  ],
  "begin": "Lie on back knees bent, feet flat hip-width, arms by sides.",
  "movement": "Drive through heels lifting hips until knees-hips-shoulders align, lower slowly.",
  "end": "Hips extended, glutes squeezed hard.",
  "breathing": "Exhale lifting, inhale lowering.",
  "mistakes": [
   "Arching lower back at top",
   "Knees falling out",
   "Pushing through toes only"
  ],
  "safety": "Posteriorly tilt pelvis slightly to feel glutes.",
  "cues": [
   "Heels drive down",
   "Ribs down",
   "Squeeze two seconds"
  ]
 },
 {
  "id": "hip-thrust",
  "name": "Barbell Hip Thrust",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "hamstrings",
   "quads"
  ],
  "pattern": "hinge",
  "equipment": [
   "barbell",
   "bench"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "hip",
   "lower-back"
  ],
  "begin": "Upper back on bench, bar padded across hips, feet flat, chin tucked.",
  "movement": "Thrust hips up until thighs parallel to floor, lower with control.",
  "end": "Hips fully extended, glutes squeezed, shins vertical.",
  "breathing": "Exhale thrusting up, inhale lowering.",
  "mistakes": [
   "Hyperextending lower back",
   "Feet too far or close",
   "Neck straining"
  ],
  "safety": "Use pad on bar and keep ribs down at top.",
  "cues": [
   "Chin tucked",
   "Shins vertical top",
   "Glutes finish"
  ]
 },
 {
  "id": "bulgarian-split-squat",
  "name": "Bulgarian Split Squat",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves"
  ],
  "pattern": "lunge",
  "equipment": [
   "bodyweight",
   "bench"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "knee",
   "hip",
   "balance"
  ],
  "begin": "Rear foot on bench, front foot forward, torso tall.",
  "movement": "Lower straight down until front thigh near parallel, drive up through front foot.",
  "end": "Standing on front leg, rear foot still elevated.",
  "breathing": "Inhale down, exhale up.",
  "mistakes": [
   "Front knee caving",
   "Pushing off rear leg",
   "Torso collapsing"
  ],
  "safety": "Hold support for balance while learning.",
  "cues": [
   "Front foot rooted",
   "Hips square",
   "Control descent"
  ]
 },
 {
  "id": "reverse-lunge",
  "name": "Reverse Lunge",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves"
  ],
  "pattern": "lunge",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "knee",
   "hip",
   "balance"
  ],
  "begin": "Stand tall feet hip-width, hands on hips or holding weights.",
  "movement": "Step back lowering both knees, drive through front foot to stand.",
  "end": "Feet together standing tall.",
  "breathing": "Inhale stepping back, exhale standing.",
  "mistakes": [
   "Front knee caving in",
   "Torso leaning excessively",
   "Pushing off back foot"
  ],
  "safety": "Reverse lunges are often knee-friendlier than forward.",
  "cues": [
   "Long step back",
   "Front shin vertical",
   "Drive front heel"
  ]
 },
 {
  "id": "step-up",
  "name": "Step-up",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves"
  ],
  "pattern": "lunge",
  "equipment": [
   "bodyweight",
   "bench"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "knee",
   "balance"
  ],
  "begin": "Face sturdy bench or box, one foot fully on top.",
  "movement": "Drive through top foot to stand tall on box, lower slowly same leg.",
  "end": "Standing tall on box on one leg.",
  "breathing": "Exhale stepping up, inhale lowering.",
  "mistakes": [
   "Pushing off bottom foot",
   "Knee caving inward",
   "Box too high"
  ],
  "safety": "Choose height where pelvis stays level.",
  "cues": [
   "Top leg does work",
   "Slow lower",
   "Tall posture"
  ]
 },
 {
  "id": "cable-hip-abduction",
  "name": "Cable Hip Abduction",
  "primary": [
   "hip-abductors"
  ],
  "secondary": [
   "glutes"
  ],
  "pattern": "hip-abduction",
  "equipment": [
   "cable"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "hip",
   "balance"
  ],
  "begin": "Ankle strap on low cable, stand sideways holding support, leg across body slightly.",
  "movement": "Sweep leg out to side keeping toes forward, return slowly.",
  "end": "Leg abducted, pelvis level.",
  "breathing": "Exhale sweeping out, inhale returning.",
  "mistakes": [
   "Leaning trunk away",
   "Rotating toes up",
   "Swinging leg"
  ],
  "safety": "Keep pelvis still; movement comes from hip.",
  "cues": [
   "Toes forward",
   "Small controlled arc",
   "Stand tall"
  ]
 },
 {
  "id": "band-hip-adduction",
  "name": "Band Hip Adduction",
  "primary": [
   "hip-adductors"
  ],
  "secondary": [
   "quads"
  ],
  "pattern": "hip-adduction",
  "equipment": [
   "bands"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "hip",
   "balance"
  ],
  "begin": "Band anchored low to side, strap or loop around ankle, hold support.",
  "movement": "Pull leg across body against band, return slowly.",
  "end": "Leg crossed slightly in front, pelvis level.",
  "breathing": "Exhale pulling across, inhale returning.",
  "mistakes": [
   "Rotating pelvis",
   "Swinging leg",
   "Band too heavy"
  ],
  "safety": "Start light; adductors strain easily.",
  "cues": [
   "Pelvis square",
   "Slow return",
   "Controlled arc"
  ]
 },
 {
  "id": "standing-calf-raise",
  "name": "Standing Calf Raise",
  "primary": [
   "calves"
  ],
  "secondary": [],
  "pattern": "calf-raise",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "balance"
  ],
  "begin": "Stand on step edge heels hanging, hold support for balance.",
  "movement": "Rise onto toes as high as possible, lower heels below step slowly.",
  "end": "On tiptoes, calves fully contracted.",
  "breathing": "Exhale rising, inhale lowering.",
  "mistakes": [
   "Bouncing reps",
   "Bending knees",
   "Partial range"
  ],
  "safety": "Pause at top and bottom to remove bounce.",
  "cues": [
   "Full stretch",
   "Pause top",
   "Straight knees"
  ]
 },
 {
  "id": "single-leg-calf-raise",
  "name": "Single-Leg Calf Raise",
  "primary": [
   "calves"
  ],
  "secondary": [
   "hip-abductors"
  ],
  "pattern": "calf-raise",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "balance"
  ],
  "begin": "Stand on one foot on step, other foot hooked behind, hold support.",
  "movement": "Rise onto toes of standing leg, lower heel slowly below step.",
  "end": "Balanced on tiptoes of one leg.",
  "breathing": "Exhale rising, inhale lowering.",
  "mistakes": [
   "Hip dropping sideways",
   "Bouncing",
   "Pushing off other foot"
  ],
  "safety": "Use wall support until balance improves.",
  "cues": [
   "Tall through ankle",
   "Slow eccentric",
   "Even pressure big toe"
  ]
 },
 {
  "id": "kettlebell-swing",
  "name": "Kettlebell Swing",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "hamstrings",
   "lower-back",
   "forearms",
   "deep-core"
  ],
  "pattern": "hinge",
  "equipment": [
   "kettlebell"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "lower-back",
   "shoulder",
   "hip"
  ],
  "begin": "Kettlebell on floor ahead, hinge and hike it back between legs.",
  "movement": "Snap hips forward swinging bell to chest height, let it fall into hinge.",
  "end": "Standing plank, bell floating at chest height.",
  "breathing": "Sharp exhale on hip snap, inhale on backswing.",
  "mistakes": [
   "Squatting the swing",
   "Lifting with arms",
   "Rounding back"
  ],
  "safety": "Master deadlift hinge before swinging heavy.",
  "cues": [
   "Hike, snap, plank",
   "Arms are ropes",
   "Bell floats, you stand"
  ]
 },
 {
  "id": "cable-crunch",
  "name": "Cable Crunch",
  "primary": [
   "upper-abs"
  ],
  "secondary": [
   "deep-core",
   "obliques"
  ],
  "pattern": "core-flexion",
  "equipment": [
   "cable"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "neck",
   "lower-back"
  ],
  "begin": "Kneel facing high pulley, rope behind head, hips tall.",
  "movement": "Curl ribs toward pelvis rounding spine, return slowly keeping hips still.",
  "end": "Torso curled, abs squeezed.",
  "breathing": "Exhale curling down, inhale returning.",
  "mistakes": [
   "Pulling with arms",
   "Hips sitting back",
   "Neck yanking rope"
  ],
  "safety": "Move spine, not hips, to target abs.",
  "cues": [
   "Ribs to pelvis",
   "Hips fixed",
   "Slow return"
  ]
 },
 {
  "id": "ab-crunch-machine",
  "name": "Ab Crunch Machine",
  "primary": [
   "upper-abs"
  ],
  "secondary": [
   "deep-core"
  ],
  "pattern": "core-flexion",
  "equipment": [
   "ab-crunch-machine"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "neck",
   "lower-back"
  ],
  "begin": "Sit with pad or handles positioned, feet secured, spine tall.",
  "movement": "Curl torso forward against resistance, return slowly.",
  "end": "Torso flexed, abs contracted.",
  "breathing": "Exhale crunching, inhale returning.",
  "mistakes": [
   "Using hip flexors only",
   "Jerking weight",
   "Holding breath"
  ],
  "safety": "Adjust seat so pivot aligns near waist.",
  "cues": [
   "Curl, don't fold at hips",
   "Pause squeezed",
   "Control return"
  ]
 },
 {
  "id": "crunch",
  "name": "Crunch",
  "primary": [
   "upper-abs"
  ],
  "secondary": [
   "deep-core"
  ],
  "pattern": "core-flexion",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "neck",
   "lower-back"
  ],
  "begin": "Lie on back knees bent, hands lightly behind head or crossed on chest.",
  "movement": "Curl head and shoulders off floor toward ribs, lower slowly.",
  "end": "Shoulder blades lifted, lower back down.",
  "breathing": "Exhale curling up, inhale lowering.",
  "mistakes": [
   "Pulling neck with hands",
   "Feet lifting",
   "Using momentum"
  ],
  "safety": "Keep chin slightly tucked and movement small.",
  "cues": [
   "Ribs down",
   "Elbows wide",
   "Slow lower"
  ]
 },
 {
  "id": "reverse-crunch",
  "name": "Reverse Crunch",
  "primary": [
   "lower-abs"
  ],
  "secondary": [
   "deep-core",
   "hip-adductors"
  ],
  "pattern": "core-flexion",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "lower-back",
   "neck"
  ],
  "begin": "Lie on back, knees bent 90 degrees over hips, arms by sides.",
  "movement": "Curl pelvis off floor bringing knees toward chest, lower slowly.",
  "end": "Hips lifted slightly, lower abs squeezed.",
  "breathing": "Exhale curling pelvis, inhale lowering.",
  "mistakes": [
   "Swinging legs",
   "Arching back on lowering",
   "Pushing with arms"
  ],
  "safety": "Small pelvic curl beats big leg swing.",
  "cues": [
   "Pelvis curls",
   "Knees to chest",
   "Slow unroll"
  ]
 },
 {
  "id": "hanging-knee-raise",
  "name": "Hanging Knee Raise",
  "primary": [
   "lower-abs"
  ],
  "secondary": [
   "upper-abs",
   "forearms",
   "deep-core"
  ],
  "pattern": "core-flexion",
  "equipment": [
   "pullup-bar"
  ],
  "difficulty": "intermediate",
  "category": "core",
  "contra": [
   "shoulder",
   "hip"
  ],
  "begin": "Hang from bar, body still, ribs down.",
  "movement": "Raise knees toward chest curling pelvis, lower without swinging.",
  "end": "Knees tucked, pelvis curled.",
  "breathing": "Exhale raising, inhale lowering.",
  "mistakes": [
   "Swinging body",
   "Using hip flexors only",
   "Dropping legs down"
  ],
  "safety": "Bend knees more or use captain's chair if grip fails.",
  "cues": [
   "Curl pelvis up",
   "No swing",
   "Control descent"
  ]
 },
 {
  "id": "dead-bug",
  "name": "Dead Bug",
  "primary": [
   "deep-core"
  ],
  "secondary": [
   "upper-abs",
   "lower-abs"
  ],
  "pattern": "core-anti-extension",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "lower-back"
  ],
  "begin": "Lie on back arms up, hips and knees at 90 degrees, lower back pressed down.",
  "movement": "Lower opposite arm and leg toward floor keeping back pressed, return and switch.",
  "end": "Arm and leg extended hovering, back still flat.",
  "breathing": "Exhale extending, inhale returning.",
  "mistakes": [
   "Lower back arching off floor",
   "Moving too fast",
   "Holding breath"
  ],
  "safety": "Shorten lever if back lifts.",
  "cues": [
   "Back glued down",
   "Slow reach",
   "Ribs down"
  ]
 },
 {
  "id": "plank",
  "name": "Plank",
  "primary": [
   "deep-core"
  ],
  "secondary": [
   "upper-abs",
   "glutes",
   "front-delts"
  ],
  "pattern": "core-stability",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "shoulder",
   "lower-back",
   "wrist"
  ],
  "begin": "Forearms on floor elbows under shoulders, body straight head to heels.",
  "movement": "Hold position bracing abs and glutes without hips sagging or piking.",
  "end": "Straight line held, breathing steady.",
  "breathing": "Breathe steadily behind brace; short exhales.",
  "mistakes": [
   "Hips sagging",
   "Butt piked high",
   "Holding breath"
  ],
  "safety": "Drop knees down if lower back takes over.",
  "cues": [
   "Glutes squeezed",
   "Ribs down",
   "Push floor away"
  ]
 },
 {
  "id": "side-plank",
  "name": "Side Plank",
  "primary": [
   "obliques"
  ],
  "secondary": [
   "deep-core",
   "hip-abductors",
   "side-delts"
  ],
  "pattern": "core-lateral",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "shoulder",
   "wrist",
   "hip"
  ],
  "begin": "On side forearm under shoulder, feet stacked, body straight.",
  "movement": "Lift hips forming straight line, hold, lower with control.",
  "end": "Hips lifted, top arm reaching up or on hip.",
  "breathing": "Breathe steadily throughout hold.",
  "mistakes": [
   "Hips rolling forward",
   "Shoulder shrugging to ear",
   "Sagging waist"
  ],
  "safety": "Bend knees for easier version.",
  "cues": [
   "Hips forward",
   "Long body",
   "Push floor away"
  ]
 },
 {
  "id": "pallof-press",
  "name": "Pallof Press",
  "primary": [
   "deep-core"
  ],
  "secondary": [
   "obliques",
   "upper-abs"
  ],
  "pattern": "core-rotation",
  "equipment": [
   "cable"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "lower-back",
   "shoulder"
  ],
  "begin": "Stand sideways to cable at chest height, handle held at sternum.",
  "movement": "Press handle straight out resisting rotation, return to chest slowly.",
  "end": "Arms extended, torso facing forward unrotated.",
  "breathing": "Exhale pressing out, inhale returning.",
  "mistakes": [
   "Rotating toward cable",
   "Leaning away",
   "Holding breath"
  ],
  "safety": "Band anchored at chest height works as alternative.",
  "cues": [
   "Ribs down",
   "Don't rotate",
   "Glutes tight"
  ]
 },
 {
  "id": "cable-woodchopper",
  "name": "Cable Woodchopper",
  "primary": [
   "obliques"
  ],
  "secondary": [
   "deep-core",
   "upper-abs",
   "glutes"
  ],
  "pattern": "core-rotation",
  "equipment": [
   "cable"
  ],
  "difficulty": "intermediate",
  "category": "core",
  "contra": [
   "lower-back",
   "shoulder"
  ],
  "begin": "Stand sideways to high pulley holding handle with both hands overhead to side.",
  "movement": "Rotate torso pulling handle diagonally down across body, return slowly.",
  "end": "Handle near opposite hip, hips turned slightly.",
  "breathing": "Exhale chopping down, inhale returning.",
  "mistakes": [
   "Using arms only",
   "Rounding back",
   "Twisting knees"
  ],
  "safety": "Rotate through trunk and hips together, not lower back alone.",
  "cues": [
   "Turn belt buckle",
   "Arms long",
   "Control return"
  ]
 },
 {
  "id": "russian-twist",
  "name": "Russian Twist",
  "primary": [
   "obliques"
  ],
  "secondary": [
   "upper-abs",
   "deep-core"
  ],
  "pattern": "core-rotation",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "lower-back",
   "hip"
  ],
  "begin": "Sit leaning back slightly, knees bent, hands clasped at chest.",
  "movement": "Rotate torso side to side moving hands toward floor each side.",
  "end": "Torso rotated, chest lifted.",
  "breathing": "Exhale rotating each side, inhale center.",
  "mistakes": [
   "Rounding back",
   "Moving arms only",
   "Going too fast"
  ],
  "safety": "Keep feet down and range small if back complains.",
  "cues": [
   "Chest tall",
   "Rotate ribs",
   "Slow control"
  ]
 },
 {
  "id": "suitcase-carry",
  "name": "Suitcase Carry",
  "primary": [
   "obliques"
  ],
  "secondary": [
   "deep-core",
   "forearms",
   "traps",
   "hip-abductors"
  ],
  "pattern": "carry",
  "equipment": [
   "dumbbells"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "lower-back",
   "shoulder",
   "wrist"
  ],
  "begin": "Hold heavy dumbbell in one hand at side, stand tall.",
  "movement": "Walk slowly keeping torso upright without leaning away from weight.",
  "end": "Standing tall after walk, weight still at side.",
  "breathing": "Breathe steadily behind brace.",
  "mistakes": [
   "Leaning away from weight",
   "Shrugging shoulder",
   "Rushing steps"
  ],
  "safety": "Switch sides evenly; stop if grip fails.",
  "cues": [
   "Tall and level",
   "Ribs over pelvis",
   "Slow steps"
  ]
 },
 {
  "id": "bird-dog",
  "name": "Bird Dog",
  "primary": [
   "deep-core"
  ],
  "secondary": [
   "glutes",
   "lower-back",
   "mid-back"
  ],
  "pattern": "core-stability",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [
   "lower-back",
   "wrist",
   "balance"
  ],
  "begin": "Hands and knees, spine neutral, gaze down.",
  "movement": "Extend opposite arm and leg level with torso, return and switch sides.",
  "end": "Arm and leg extended, hips level.",
  "breathing": "Exhale extending, inhale returning.",
  "mistakes": [
   "Arching back to lift leg",
   "Hips rotating open",
   "Moving fast"
  ],
  "safety": "Imagine balancing cup on lower back.",
  "cues": [
   "Long, not high",
   "Hips square",
   "Slow switch"
  ]
 },
 {
  "id": "vacuum-hold",
  "name": "Vacuum Hold",
  "primary": [
   "deep-core"
  ],
  "secondary": [
   "upper-abs"
  ],
  "pattern": "core-stability",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "core",
  "contra": [],
  "begin": "Stand or kneel tall, hands on thighs, spine neutral.",
  "movement": "Exhale fully then draw navel in and up under ribs, hold, release and breathe.",
  "end": "Abdomen hollowed, chest still, breathing paused briefly.",
  "breathing": "Exhale completely, hold, then inhale to release.",
  "mistakes": [
   "Holding breath too long",
   "Rounding spine",
   "Bearing down instead of drawing in"
  ],
  "safety": "Stop if dizzy; practice on empty stomach.",
  "cues": [
   "Navel to spine",
   "Ribs narrow",
   "Relax face and neck"
  ]
 },
 {
  "id": "mountain-climbers",
  "name": "Mountain Climbers",
  "primary": [
   "deep-core"
  ],
  "secondary": [
   "upper-abs",
   "quads",
   "front-delts",
   "hip-abductors"
  ],
  "pattern": "core-stability",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "core",
  "contra": [
   "wrist",
   "shoulder",
   "hip"
  ],
  "begin": "High plank hands under shoulders, body straight.",
  "movement": "Drive knees alternately toward chest quickly keeping hips level.",
  "end": "Plank position between knee drives.",
  "breathing": "Breathe rhythmically, exhale on each drive.",
  "mistakes": [
   "Hips bouncing high",
   "Hands too far forward",
   "Losing plank line"
  ],
  "safety": "Slow tempo version still trains core well.",
  "cues": [
   "Hips level",
   "Light feet",
   "Shoulders over hands"
  ]
 },
 {
  "id": "lying-leg-raise",
  "name": "Lying Leg Raise",
  "primary": [
   "lower-abs"
  ],
  "secondary": [
   "deep-core",
   "hip-adductors"
  ],
  "pattern": "core-flexion",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "intermediate",
  "category": "core",
  "contra": [
   "lower-back",
   "hip"
  ],
  "begin": "Lie on back legs extended up, hands under glutes lightly, back pressed down.",
  "movement": "Lower legs toward floor keeping back down, raise back up.",
  "end": "Legs vertical, pelvis still.",
  "breathing": "Exhale raising, inhale lowering.",
  "mistakes": [
   "Lower back arching",
   "Swinging legs",
   "Neck straining"
  ],
  "safety": "Bend knees or shorten range if back lifts.",
  "cues": [
   "Back pressed down",
   "Slow lower",
   "Pelvis still"
  ]
 },
 {
  "id": "incline-treadmill-walk",
  "name": "Incline Treadmill Walk",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "quads",
   "hamstrings",
   "calves"
  ],
  "pattern": "cardio",
  "equipment": [
   "treadmill"
  ],
  "difficulty": "beginner",
  "category": "cardio",
  "contra": [
   "knee",
   "hip",
   "balance"
  ],
  "begin": "Treadmill at 8-15% incline, speed brisk but controlled, hold rails lightly only for balance.",
  "movement": "Walk uphill driving through whole foot, posture tall, arms swinging.",
  "end": "Still walking tall at set incline.",
  "breathing": "Breathe rhythmically; talk in short phrases.",
  "mistakes": [
   "Holding rails and leaning back",
   "Incline too steep for calves",
   "Staring at feet"
  ],
  "safety": "Reduce incline if Achilles or lower back complains.",
  "cues": [
   "Tall posture",
   "Let go of rails",
   "Steady rhythm"
  ]
 },
 {
  "id": "treadmill-run",
  "name": "Treadmill Run",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "treadmill"
  ],
  "difficulty": "intermediate",
  "category": "cardio",
  "contra": [
   "knee",
   "hip",
   "balance"
  ],
  "begin": "Start walking, build to run speed, safety clip attached.",
  "movement": "Run with quick light steps landing under hips, arms driving.",
  "end": "Running tall at target pace.",
  "breathing": "Rhythmic breathing, exhale every few steps.",
  "mistakes": [
   "Overstriding and heel braking",
   "Holding rails",
   "Starting too fast"
  ],
  "safety": "Increase speed gradually week to week.",
  "cues": [
   "Quick cadence",
   "Land under hips",
   "Relaxed shoulders"
  ]
 },
 {
  "id": "elliptical",
  "name": "Elliptical Trainer",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves"
  ],
  "pattern": "cardio",
  "equipment": [
   "elliptical"
  ],
  "difficulty": "beginner",
  "category": "cardio",
  "contra": [
   "knee",
   "hip"
  ],
  "begin": "Feet flat on pedals, hands on moving handles, posture tall.",
  "movement": "Glide pedals in oval path pushing and pulling handles evenly.",
  "end": "Continuous smooth stride.",
  "breathing": "Steady rhythmic breathing.",
  "mistakes": [
   "Leaning on handles",
   "Heels lifting excessively",
   "Resistance too low, bouncing"
  ],
  "safety": "Low impact option when joints need kindness.",
  "cues": [
   "Whole foot pressure",
   "Tall chest",
   "Even push-pull"
  ]
 },
 {
  "id": "stair-climber",
  "name": "Stair Climber",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "quads",
   "calves",
   "hamstrings"
  ],
  "pattern": "cardio",
  "equipment": [
   "stair-climber"
  ],
  "difficulty": "intermediate",
  "category": "cardio",
  "contra": [
   "knee",
   "hip",
   "balance"
  ],
  "begin": "Stand tall on moving steps, light fingertip support only.",
  "movement": "Climb each step fully extending hip, avoid leaning on rails.",
  "end": "Continuous climbing with tall posture.",
  "breathing": "Breathe rhythmically; short phrases only at high intensity.",
  "mistakes": [
   "Leaning heavily on rails",
   "Taking tiny partial steps",
   "Speed too fast to control"
  ],
  "safety": "Slow down rather than hanging on rails.",
  "cues": [
   "Full step",
   "Tall posture",
   "Light hands"
  ]
 },
 {
  "id": "stationary-bike",
  "name": "Stationary Bike",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves"
  ],
  "pattern": "cardio",
  "equipment": [
   "bike"
  ],
  "difficulty": "beginner",
  "category": "cardio",
  "contra": [
   "knee",
   "hip"
  ],
  "begin": "Seat height with slight knee bend at bottom, feet secured, torso relaxed.",
  "movement": "Pedal smooth circles at steady cadence and resistance.",
  "end": "Continuous pedaling, knees tracking forward.",
  "breathing": "Steady breathing matched to effort.",
  "mistakes": [
   "Seat too low, knees ache",
   "Rocking hips side to side",
   "Resistance so high cadence grinds"
  ],
  "safety": "Adjust seat before every ride.",
  "cues": [
   "Smooth circles",
   "Knees forward",
   "Cadence steady"
  ]
 },
 {
  "id": "rowing-machine",
  "name": "Rowing Machine",
  "primary": [
   "lats"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "quads",
   "mid-back",
   "biceps"
  ],
  "pattern": "cardio",
  "equipment": [
   "rower"
  ],
  "difficulty": "intermediate",
  "category": "cardio",
  "contra": [
   "lower-back",
   "knee",
   "shoulder"
  ],
  "begin": "Catch position: shins vertical, arms long, torso hinged forward.",
  "movement": "Drive legs, swing hips back, pull handle to ribs, reverse sequence to return.",
  "end": "Finish leaned back slightly, handle at lower ribs.",
  "breathing": "Exhale on drive, inhale on recovery.",
  "mistakes": [
   "Pulling with arms first",
   "Rounding back at catch",
   "Rushing slide forward"
  ],
  "safety": "Legs-hips-arms on drive; arms-hips-legs returning.",
  "cues": [
   "Legs first",
   "Flat back",
   "Slow recovery"
  ]
 },
 {
  "id": "brisk-walking",
  "name": "Brisk Walking",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "quads",
   "calves",
   "hamstrings"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "cardio",
  "contra": [
   "knee",
   "hip"
  ],
  "begin": "Comfortable shoes, tall posture, arms free to swing.",
  "movement": "Walk at pace where breathing quickens but speech remains possible.",
  "end": "Continuous brisk stride.",
  "breathing": "Rhythmic breathing through nose or mouth as needed.",
  "mistakes": [
   "Shuffling short steps",
   "Looking at phone, posture collapsed",
   "Same slow pace daily without progression"
  ],
  "safety": "Add hills or intervals to progress.",
  "cues": [
   "Arm swing",
   "Heel to toe",
   "Purposeful pace"
  ]
 },
 {
  "id": "burpees",
  "name": "Burpees",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "chest-mid",
   "deep-core",
   "calves"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "advanced",
  "category": "cardio",
  "contra": [
   "knee",
   "wrist",
   "shoulder",
   "lower-back"
  ],
  "begin": "Stand tall feet shoulder-width.",
  "movement": "Drop to plank, optional push-up, jump feet in and explode upward, land soft.",
  "end": "Standing after jump, ready to repeat.",
  "breathing": "Exhale on jump, inhale resetting.",
  "mistakes": [
   "Sagging plank",
   "Landing stiff-legged",
   "Pacing too hot early"
  ],
  "safety": "Step back instead of jumping to scale down.",
  "cues": [
   "Chest tall landing",
   "Soft knees",
   "Steady rhythm"
  ]
 },
 {
  "id": "jumping-jacks",
  "name": "Jumping Jacks",
  "primary": [
   "calves"
  ],
  "secondary": [
   "hip-abductors",
   "side-delts",
   "quads"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "cardio",
  "contra": [
   "knee",
   "balance",
   "shoulder"
  ],
  "begin": "Stand feet together arms at sides.",
  "movement": "Jump feet wide raising arms overhead, jump back together.",
  "end": "Feet together arms down, ready to repeat.",
  "breathing": "Breathe rhythmically with jumps.",
  "mistakes": [
   "Landing heavy on heels",
   "Arms only half raised",
   "Knees caving on landing"
  ],
  "safety": "Step side to side as low-impact version.",
  "cues": [
   "Light feet",
   "Full arm reach",
   "Knees track toes"
  ]
 },
 {
  "id": "cycling-intervals",
  "name": "Cycling Intervals",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "calves",
   "hamstrings"
  ],
  "pattern": "cardio",
  "equipment": [
   "bike"
  ],
  "difficulty": "intermediate",
  "category": "cardio",
  "contra": [
   "knee",
   "hip"
  ],
  "begin": "Bike set up correctly, warm up easy spinning first.",
  "movement": "Alternate hard efforts at high resistance/cadence with easy recovery pedaling.",
  "end": "Easy spinning during recovery interval.",
  "breathing": "Hard breathing on efforts, recover breathing between.",
  "mistakes": [
   "All-out first interval",
   "Grinding huge gear slowly",
   "Skipping warm-up"
  ],
  "safety": "Keep hard intervals repeatable, not maximal.",
  "cues": [
   "Hard but controlled",
   "Recover fully",
   "Smooth cadence"
  ]
 },
 {
  "id": "cat-cow",
  "name": "Cat-Cow",
  "primary": [
   "lower-back"
  ],
  "secondary": [
   "deep-core",
   "upper-abs",
   "mid-back"
  ],
  "pattern": "yoga",
  "equipment": [
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "yoga",
  "contra": [
   "wrist",
   "neck",
   "knee"
  ],
  "begin": "Hands and knees, wrists under shoulders, spine neutral.",
  "movement": "Inhale arching back lifting chest and tailbone, exhale rounding spine tucking chin.",
  "end": "Spine rounded in cat or arched in cow at each end.",
  "breathing": "Inhale cow, exhale cat.",
  "mistakes": [
   "Moving only neck",
   "Rushing transitions",
   "Holding breath"
  ],
  "safety": "Pad knees or use fists if wrists hurt.",
  "cues": [
   "Move segment by segment",
   "Breath leads",
   "Gentle range"
  ]
 },
 {
  "id": "downward-dog",
  "name": "Downward Facing Dog",
  "primary": [
   "calves"
  ],
  "secondary": [
   "hamstrings",
   "front-delts",
   "lats",
   "deep-core"
  ],
  "pattern": "yoga",
  "equipment": [
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "yoga",
  "contra": [
   "wrist",
   "shoulder"
  ],
  "begin": "Hands and knees, tuck toes, lift hips up and back.",
  "movement": "Press floor away lengthening spine, heels reaching toward floor, pedal feet if needed.",
  "end": "Inverted V with long spine and arms.",
  "breathing": "Slow nasal breathing, exhale softening heels.",
  "mistakes": [
   "Rounding upper back",
   "Weight dumped in wrists",
   "Forcing heels down"
  ],
  "safety": "Bend knees generously to lengthen spine.",
  "cues": [
   "Hips up and back",
   "Fingers spread wide",
   "Long spine first"
  ]
 },
 {
  "id": "warrior-ii",
  "name": "Warrior II",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hip-abductors",
   "side-delts",
   "deep-core"
  ],
  "pattern": "yoga",
  "equipment": [
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "yoga",
  "contra": [
   "knee",
   "hip",
   "shoulder"
  ],
  "begin": "Wide stance, front foot forward, back foot parallel-ish, arms extended sideways.",
  "movement": "Bend front knee over ankle gazing over front hand, hold and breathe.",
  "end": "Front thigh working, arms reaching opposite directions.",
  "breathing": "Steady breathing, exhale sinking slightly deeper.",
  "mistakes": [
   "Front knee caving inward",
   "Torso leaning over front leg",
   "Shoulders shrugging"
  ],
  "safety": "Shorten stance if hips or knees strain.",
  "cues": [
   "Knee tracks toes",
   "Torso centered",
   "Arms strong, neck soft"
  ]
 },
 {
  "id": "chair-pose",
  "name": "Chair Pose (Utkatasana)",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "deep-core",
   "front-delts"
  ],
  "pattern": "yoga",
  "equipment": [
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "yoga",
  "contra": [
   "knee",
   "lower-back",
   "shoulder"
  ],
  "begin": "Feet together standing tall, arms overhead.",
  "movement": "Sit hips back and down as if into chair, chest lifted, hold.",
  "end": "Hips low, arms reaching up, weight in heels.",
  "breathing": "Inhale lengthening, exhale sinking.",
  "mistakes": [
   "Knees far past toes with heels lifting",
   "Arching lower back",
   "Holding breath"
  ],
  "safety": "Raise heels slightly or widen feet for balance.",
  "cues": [
   "Weight in heels",
   "Ribs down",
   "Sit back"
  ]
 },
 {
  "id": "pigeon-pose",
  "name": "Pigeon Pose",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "hip-abductors",
   "hip-adductors",
   "lower-back"
  ],
  "pattern": "yoga",
  "equipment": [
   "yoga-mat"
  ],
  "difficulty": "intermediate",
  "category": "yoga",
  "contra": [
   "knee",
   "hip"
  ],
  "begin": "Front shin angled on mat, back leg extended behind, hips square.",
  "movement": "Fold torso forward over front leg breathing into outer hip stretch.",
  "end": "Folded over front shin, hips level.",
  "breathing": "Slow exhales deepening fold gradually.",
  "mistakes": [
   "Forcing knee angle",
   "Hips tilting sideways",
   "Bouncing into stretch"
  ],
  "safety": "Use figure-four on back if knee complains.",
  "cues": [
   "Square hips",
   "Support with pillow",
   "Breathe into hip"
  ]
 },
 {
  "id": "childs-pose",
  "name": "Child's Pose",
  "primary": [
   "lower-back"
  ],
  "secondary": [
   "lats",
   "glutes",
   "front-delts"
  ],
  "pattern": "yoga",
  "equipment": [
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "yoga",
  "contra": [
   "knee",
   "hip",
   "shoulder"
  ],
  "begin": "Kneel, big toes touching, knees wide or together.",
  "movement": "Sit hips to heels walking hands forward, forehead down, breathe into back.",
  "end": "Folded resting pose arms extended.",
  "breathing": "Slow deep breathing into back ribs.",
  "mistakes": [
   "Forcing hips to heels",
   "Neck straining",
   "Holding breath"
  ],
  "safety": "Place pillow between calves and thighs if needed.",
  "cues": [
   "Let spine lengthen",
   "Relax shoulders",
   "Breathe wide"
  ]
 },
 {
  "id": "sphinx-pose",
  "name": "Sphinx Pose",
  "primary": [
   "lower-back"
  ],
  "secondary": [
   "deep-core",
   "glutes"
  ],
  "pattern": "yoga",
  "equipment": [
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "yoga",
  "contra": [
   "lower-back",
   "shoulder",
   "neck"
  ],
  "begin": "Lie face down forearms on mat elbows under shoulders.",
  "movement": "Press forearms down lifting chest gently, legs relaxed behind.",
  "end": "Gentle backbend supported on forearms.",
  "breathing": "Slow breathing, exhale softening lower back.",
  "mistakes": [
   "Shrugging shoulders",
   "Cranking neck up",
   "Pushing into pain"
  ],
  "safety": "Come down if back pain sharpens or radiates.",
  "cues": [
   "Elbows under shoulders",
   "Long neck",
   "Gentle lift"
  ]
 },
 {
  "id": "bridge-pose",
  "name": "Bridge Pose",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "hamstrings",
   "lower-back",
   "deep-core"
  ],
  "pattern": "yoga",
  "equipment": [
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "yoga",
  "contra": [
   "neck",
   "lower-back",
   "knee"
  ],
  "begin": "Lie on back knees bent feet hip-width arms by sides.",
  "movement": "Press feet down lifting hips, roll spine up, hold breathing, roll down slowly.",
  "end": "Hips lifted chest open toward chin.",
  "breathing": "Inhale lifting, exhale holding or lowering.",
  "mistakes": [
   "Turning head while up",
   "Knees splaying wide",
   "Pushing through toes only"
  ],
  "safety": "Keep neck still while hips are lifted.",
  "cues": [
   "Feet parallel",
   "Glutes lift",
   "Roll down slowly"
  ]
 },
 {
  "id": "tree-pose",
  "name": "Tree Pose",
  "primary": [
   "hip-abductors"
  ],
  "secondary": [
   "glutes",
   "calves",
   "deep-core"
  ],
  "pattern": "yoga",
  "equipment": [
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "yoga",
  "contra": [
   "balance",
   "hip",
   "knee"
  ],
  "begin": "Stand tall weight on one leg, other foot to calf or inner thigh.",
  "movement": "Press foot and leg into each other, hands at heart or overhead, balance.",
  "end": "Balanced on one leg, gaze fixed.",
  "breathing": "Steady calm breathing.",
  "mistakes": [
   "Foot pressing into knee joint",
   "Holding breath",
   "Staring around room"
  ],
  "safety": "Use wall support; never place foot on knee.",
  "cues": [
   "Fix gaze",
   "Root down to rise",
   "Foot to calf or thigh"
  ]
 },
 {
  "id": "ninety-ninety-hip-rotations",
  "name": "90/90 Hip Rotations",
  "primary": [
   "hip-abductors"
  ],
  "secondary": [
   "glutes",
   "hip-adductors"
  ],
  "pattern": "mobility",
  "equipment": [
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "mobility",
  "contra": [
   "hip",
   "knee",
   "lower-back"
  ],
  "begin": "Sit with both knees bent 90 degrees, one leg front one back, torso tall.",
  "movement": "Rotate both knees to opposite side keeping chest tall, repeat side to side.",
  "end": "Legs in 90/90 on opposite side.",
  "breathing": "Exhale rotating, inhale center.",
  "mistakes": [
   "Using hands to force knees down",
   "Rounding back",
   "Moving too fast"
  ],
  "safety": "Sit on cushion if hips feel pinched.",
  "cues": [
   "Tall torso",
   "Knees move together",
   "Own end range"
  ]
 },
 {
  "id": "thoracic-open-book",
  "name": "Thoracic Open Book",
  "primary": [
   "mid-back"
  ],
  "secondary": [
   "obliques",
   "rear-delts",
   "chest-mid"
  ],
  "pattern": "mobility",
  "equipment": [
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "mobility",
  "contra": [
   "shoulder",
   "neck",
   "lower-back"
  ],
  "begin": "Lie on side knees bent stacked, arms extended forward together.",
  "movement": "Open top arm across body rotating chest toward ceiling, follow hand with eyes, return.",
  "end": "Chest open, top arm reaching behind.",
  "breathing": "Exhale opening, inhale closing.",
  "mistakes": [
   "Hips rolling with chest",
   "Forcing arm to floor",
   "Holding breath"
  ],
  "safety": "Keep knees stacked to isolate upper back.",
  "cues": [
   "Hips stay stacked",
   "Eyes follow hand",
   "Breathe into ribs"
  ]
 },
 {
  "id": "worlds-greatest-stretch",
  "name": "World's Greatest Stretch",
  "primary": [
   "hip-adductors"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "mid-back",
   "quads"
  ],
  "pattern": "mobility",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "mobility",
  "contra": [
   "hip",
   "knee",
   "shoulder",
   "wrist"
  ],
  "begin": "Deep lunge front foot flat, back leg straight, hands inside front foot.",
  "movement": "Drop elbow toward instep, rotate chest open reaching arm up, return and switch.",
  "end": "Lunge with chest rotated open, arm to ceiling.",
  "breathing": "Exhale rotating open, inhale returning.",
  "mistakes": [
   "Front knee caving",
   "Rushing positions",
   "Holding breath"
  ],
  "safety": "Elevate hands on block if floor is far.",
  "cues": [
   "Long lunge",
   "Rotate ribs",
   "Slow transitions"
  ]
 },
 {
  "id": "deep-squat-hold",
  "name": "Deep Squat Hold",
  "primary": [
   "hip-adductors"
  ],
  "secondary": [
   "glutes",
   "quads",
   "calves",
   "lower-back"
  ],
  "pattern": "mobility",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "mobility",
  "contra": [
   "knee",
   "hip",
   "balance"
  ],
  "begin": "Feet wider than shoulders toes turned out, hold support if needed.",
  "movement": "Sink into deepest comfortable squat, elbows pressing knees out, chest tall, breathe.",
  "end": "Bottom squat held with heels down if possible.",
  "breathing": "Slow breathing, exhale sinking deeper.",
  "mistakes": [
   "Heels lifting unnoticed",
   "Rounding back fully",
   "Forcing depth through pain"
  ],
  "safety": "Elevate heels on book while mobility builds.",
  "cues": [
   "Elbows push knees out",
   "Chest tall",
   "Breathe and settle"
  ]
 },
 {
  "id": "neck-shoulder-mobility",
  "name": "Neck and Shoulder Mobility",
  "primary": [
   "traps"
  ],
  "secondary": [
   "rear-delts",
   "side-delts",
   "mid-back"
  ],
  "pattern": "mobility",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "mobility",
  "contra": [
   "neck",
   "shoulder"
  ],
  "begin": "Sit or stand tall shoulders relaxed, gaze forward.",
  "movement": "Slowly tilt ear to shoulder, rotate chin to shoulder, roll shoulders, each direction.",
  "end": "Head returned to neutral, shoulders down.",
  "breathing": "Slow breathing, exhale into each gentle stretch.",
  "mistakes": [
   "Forcing range",
   "Shrugging while stretching",
   "Fast circles"
  ],
  "safety": "Stop if dizzy or pain radiates into arm.",
  "cues": [
   "Gentle range",
   "Slow tempo",
   "Shoulders heavy"
  ]
 },
 {
  "id": "doorframe-row",
  "name": "Doorframe Row",
  "primary": [
   "lats"
  ],
  "secondary": [
   "mid-back",
   "biceps",
   "rear-delts"
  ],
  "pattern": "horizontal-pull",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Hold both sides of a sturdy doorframe, feet close to the frame, lean back with straight arms.",
  "movement": "Pull your chest toward the frame by driving elbows back, then return slowly to straight arms.",
  "end": "Chest near frame, shoulder blades squeezed, body straight.",
  "breathing": "Exhale as you pull, inhale as you return.",
  "mistakes": [
   "Bending at hips",
   "Shrugging to ears",
   "Using momentum"
  ],
  "safety": "Test the frame holds your weight first; keep feet planted to avoid slipping.",
  "cues": [
   "Elbows to ribs",
   "Chest tall",
   "Slow return"
  ]
 },
 {
  "id": "superman-pull",
  "name": "Superman Pull",
  "primary": [
   "mid-back"
  ],
  "secondary": [
   "lats",
   "lower-back",
   "rear-delts"
  ],
  "pattern": "horizontal-pull",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "lower-back",
   "neck"
  ],
  "begin": "Face down on a mat, arms extended overhead, forehead resting lightly down.",
  "movement": "Lift chest and arms slightly, pull elbows down toward ribs squeezing shoulder blades, then extend arms again and lower.",
  "end": "Arms overhead, body lowered with control.",
  "breathing": "Exhale as you pull, inhale as you extend.",
  "mistakes": [
   "Cranking neck up",
   "Lifting too high",
   "Holding breath"
  ],
  "safety": "Keep the lift small and pain-free; skip if prone extension bothers your back.",
  "cues": [
   "Long neck",
   "Elbows to pockets",
   "Small lift, big squeeze"
  ]
 },
 {
  "id": "prone-lateral-raise",
  "name": "Prone Lateral Raise",
  "primary": [
   "side-delts"
  ],
  "secondary": [
   "rear-delts",
   "traps"
  ],
  "pattern": "lateral-raise",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "neck"
  ],
  "begin": "Face down, forehead on a towel, arms out to the sides with thumbs up.",
  "movement": "Lift arms a few inches by squeezing side/rear delts, pause, lower slowly.",
  "end": "Arms hovering or lightly touching down, neck relaxed.",
  "breathing": "Exhale to lift, inhale to lower.",
  "mistakes": [
   "Shrugging",
   "Swinging arms",
   "Lifting with lower back"
  ],
  "safety": "Tiny range is correct; stop with any shoulder pinch.",
  "cues": [
   "Thumbs up",
   "Reach wide, not high",
   "Pause at top"
  ]
 },
 {
  "id": "wall-angels",
  "name": "Wall Angels",
  "primary": [
   "rear-delts"
  ],
  "secondary": [
   "mid-back",
   "traps"
  ],
  "pattern": "rear-delt",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder"
  ],
  "begin": "Back against a wall, ribs down, arms in a goalpost shape touching the wall if possible.",
  "movement": "Slide arms up overhead and back down slowly, keeping contact with the wall as able.",
  "end": "Goalpost position, shoulder blades down and back.",
  "breathing": "Slow nasal breathing throughout.",
  "mistakes": [
   "Arching lower back off wall",
   "Shrugging",
   "Forcing range"
  ],
  "safety": "Work only in the range you can keep ribs down and pain-free.",
  "cues": [
   "Ribs down",
   "Slide, don't force",
   "Slow and smooth"
  ]
 },
 {
  "id": "chair-dips",
  "name": "Chair Dips",
  "primary": [
   "triceps"
  ],
  "secondary": [
   "chest-lower",
   "front-delts"
  ],
  "pattern": "elbow-extension",
  "equipment": [
   "bodyweight",
   "bench"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "wrist",
   "elbow"
  ],
  "begin": "Hands on edge of a sturdy chair/bench behind you, legs extended or bent, hips close to the edge.",
  "movement": "Lower by bending elbows to ~90 degrees, then press through palms to straighten arms.",
  "end": "Arms straight, shoulders down away from ears.",
  "breathing": "Inhale down, exhale up.",
  "mistakes": [
   "Dropping too deep",
   "Shoulders rolling forward",
   "Hips drifting away"
  ],
  "safety": "Skip or shorten range if shoulders pinch; secure the chair against a wall.",
  "cues": [
   "Elbows point back",
   "Hips close",
   "Press the edge away"
  ]
 },
 {
  "id": "wall-sit",
  "name": "Wall Sit",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "calves"
  ],
  "pattern": "squat",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "knee"
  ],
  "begin": "Back flat against a wall, feet shoulder-width, walk feet out and slide down to ~90 degrees at knees.",
  "movement": "Hold the position with even pressure through both feet, breathing steadily.",
  "end": "Slide back up the wall to standing.",
  "breathing": "Slow, steady breathing; never hold your breath.",
  "mistakes": [
   "Knees caving in",
   "Hands pushing on thighs",
   "Holding breath"
  ],
  "safety": "Higher position if knees complain; stop with sharp knee pain.",
  "cues": [
   "Back glued to wall",
   "Knees over ankles",
   "Breathe and endure"
  ]
 },
 {
  "id": "single-leg-glute-bridge",
  "name": "Single-Leg Glute Bridge",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "hamstrings",
   "deep-core"
  ],
  "pattern": "hinge",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "contra": [
   "lower-back",
   "hip"
  ],
  "begin": "On your back, one foot flat, other leg extended or knee tucked, arms by sides.",
  "movement": "Drive through the planted heel to lift hips level, pause squeezing glute, lower slowly.",
  "end": "Hips down, ribs down, pelvis level throughout.",
  "breathing": "Exhale to lift, inhale to lower.",
  "mistakes": [
   "Hips rotating",
   "Pushing through toes",
   "Arching lower back"
  ],
  "safety": "Keep range where pelvis stays level; regress to two legs if needed.",
  "cues": [
   "Heel drive",
   "Level hips",
   "Squeeze at top"
  ]
 },
 {
  "id": "nordic-curl-eccentric",
  "name": "Nordic Curl Eccentric",
  "primary": [
   "hamstrings"
  ],
  "secondary": [
   "glutes",
   "calves"
  ],
  "pattern": "knee-flexion",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "advanced",
  "category": "strength",
  "contra": [
   "knee",
   "hip"
  ],
  "begin": "Kneeling on padding, ankles anchored under sturdy furniture or held by a partner, body straight from knees to head.",
  "movement": "Lower toward the floor as slowly as possible resisting with hamstrings, catch with hands, push back up.",
  "end": "Hands on floor, then return to tall kneeling with arm assistance.",
  "breathing": "Exhale during the slow lowering.",
  "mistakes": [
   "Breaking at hips",
   "Dropping fast",
   "Too much range too soon"
  ],
  "safety": "Very demanding \u2014 start with partial range and few reps; anchor must be immovable.",
  "cues": [
   "Straight line knees-to-head",
   "Brake with hamstrings",
   "Own every inch"
  ]
 },
 {
  "id": "towel-curl-isometric",
  "name": "Towel Curl Isometric",
  "primary": [
   "biceps"
  ],
  "secondary": [
   "forearms"
  ],
  "pattern": "elbow-flexion",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "elbow",
   "wrist"
  ],
  "begin": "Stand on a towel with one foot, hold ends with elbows tucked at sides, knees soft.",
  "movement": "Curl up against the towel with maximal effort for 5-10 seconds without letting elbows drift, then relax.",
  "end": "Arms lowered, shake out between efforts.",
  "breathing": "Breathe out during effort; do not hold breath maximally.",
  "mistakes": [
   "Elbows swinging forward",
   "Shrugging",
   "Holding breath"
  ],
  "safety": "Ramp effort gradually; stop with elbow or biceps tendon pain.",
  "cues": [
   "Elbows pinned",
   "Pull hard, breathe",
   "Quality over quantity"
  ]
 },
 {
  "id": "prone-y-raise",
  "name": "Prone Y Raise",
  "primary": [
   "rear-delts"
  ],
  "secondary": [
   "traps",
   "mid-back"
  ],
  "pattern": "rear-delt",
  "equipment": [
   "bodyweight",
   "yoga-mat"
  ],
  "difficulty": "beginner",
  "category": "strength",
  "contra": [
   "shoulder",
   "neck"
  ],
  "begin": "Face down, forehead supported, arms overhead in a Y shape, thumbs up.",
  "movement": "Lift arms a few inches squeezing lower traps/rear delts, pause, lower slowly.",
  "end": "Arms down, neck relaxed.",
  "breathing": "Exhale to lift, inhale to lower.",
  "mistakes": [
   "Shrugging",
   "Lifting head",
   "Using momentum"
  ],
  "safety": "Small, pain-free range only.",
  "cues": [
   "Thumbs to ceiling",
   "Long arms",
   "Pause and squeeze"
  ]
 },
 {
  "id": "outdoor-cycling",
  "name": "Outdoor Cycling",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves"
  ],
  "pattern": "cardio",
  "equipment": [
   "bicycle"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "knee",
   "lower-back",
   "neck"
  ],
  "begin": "Helmet on, bike checked (brakes, tyres, chain), saddle height set so knee is slightly bent at the bottom of the pedal stroke. Start on a flat, low-traffic route.",
  "movement": "Pedal at a steady cadence (70\u201390 rpm) in a gear you can sustain. Zone 2: you can speak in short sentences. Build duration before speed; add gentle hills or 1-minute faster efforts only after 2\u20133 comfortable weeks.",
  "end": "Cool down with 5 minutes easy spinning, then stretch calves, quads and hip flexors.",
  "breathing": "Rhythmic nasal/mouth breathing matched to effort; exhale longer on climbs.",
  "mistakes": [
   "Gear too heavy, grinding slowly",
   "Saddle too low (knee pain)",
   "No helmet or lights"
  ],
  "safety": "Helmet always. Ride with traffic, use lights/reflectors, carry water, phone and a spare tube or repair kit. Tell someone your route on longer rides.",
  "cues": [
   "Smooth circles, not stomps",
   "Easy gear, fast legs",
   "Look ahead, relax shoulders"
  ]
 },
 {
  "id": "mountain-biking",
  "name": "Mountain Biking",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves",
   "deep-core",
   "forearms"
  ],
  "pattern": "cardio",
  "equipment": [
   "mountain-bike"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "knee",
   "lower-back",
   "wrist",
   "shoulder",
   "balance"
  ],
  "begin": "Helmet (and gloves/eye protection), trail-appropriate bike checked, tyres and suspension set for your weight. Start on green/easy singletrack within your skill level.",
  "movement": "Ride standing with level pedals on descents, weight centred, eyes looking where you want to go \u2014 not at obstacles. Climb seated in an easy gear; walk any section beyond your skill. Progress trail difficulty gradually, one grade at a time.",
  "end": "Finish with easy flat riding, then mobility for hips, calves and forearms. Check bike for damage after rough rides.",
  "breathing": "Breathe steadily; exhale through technical sections \u2014 do not hold your breath.",
  "mistakes": [
   "Sitting on descents",
   "Staring at the obstacle",
   "Riding trails above skill level",
   "Braking hard with front brake only"
  ],
  "safety": "Helmet mandatory; knee/elbow pads recommended on technical trails. Ride within your ability, carry water, tools, phone; tell someone your trail and expected return. Check weather and trail conditions before starting.",
  "cues": [
   "Level pedals, heavy feet",
   "Eyes up, look through turns",
   "Brake before corners, not in them"
  ]
 },
 {
  "id": "trekking-hiking",
  "name": "Trekking / Hiking",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "knee",
   "hip",
   "balance"
  ],
  "begin": "Supportive footwear with grip, weather-appropriate layers, water (at least 500ml per hour), sun protection, and a route matched to your fitness. Start with 45\u201360 minutes on gentle terrain.",
  "movement": "Walk at a pace where you can talk in short sentences. Shorten stride uphill, use poles if available to spare knees. Progress by adding 10\u201315 minutes or modest elevation each week, not both at once. For multi-hour treks, eat small snacks hourly.",
  "end": "Finish with gentle calf/quad stretching and rehydrate. Check feet for blisters after longer treks.",
  "breathing": "Steady rhythmic breathing; slow down if you cannot speak a short sentence.",
  "mistakes": [
   "Too much distance/elevation too soon",
   "Inadequate water or footwear",
   "Ignoring weather changes"
  ],
  "safety": "Tell someone your route and return time, carry phone/power bank, water, snacks, basic first aid and a light. Turn back early in bad weather or if pain alters your gait. Downhill is hardest on knees \u2014 slow down and zigzag steep sections.",
  "cues": [
   "Talk-test pace",
   "Short steps uphill",
   "Poles save knees downhill"
  ]
 },
 {
  "id": "trail-running",
  "name": "Trail Running",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "knee",
   "hip",
   "balance"
  ],
  "begin": "Trail shoes with grip, easy familiar trail first. Warm up with 5 minutes brisk walking and leg swings.",
  "movement": "Run easy on flats, hike steep climbs, stay controlled downhill with short quick steps. Keep most running conversational (Zone 2); add strides on soft flat ground once a week if joints tolerate it.",
  "end": "Cool down walking 5 minutes, calf and hip mobility.",
  "breathing": "Relaxed rhythmic breathing; walk whenever you cannot speak in phrases.",
  "mistakes": [
   "Racing downhills",
   "Too much elevation too soon",
   "Road shoes on muddy trails"
  ],
  "safety": "Watch footing, carry water/phone on longer runs, tell someone your route. Stop with sharp joint pain; build weekly volume by no more than ~10%.",
  "cues": [
   "Quick light steps",
   "Hike the steep, run the flat",
   "Eyes 3\u20135 metres ahead"
  ]
 },
 {
  "id": "rucking",
  "name": "Rucking (Weighted Walking)",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves",
   "traps",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "knee",
   "lower-back",
   "shoulder"
  ],
  "begin": "Backpack with weight secured high and close to your back. Start with 5\u201310% of body weight on flat ground for 30 minutes.",
  "movement": "Walk tall at a brisk but conversational pace. Progress duration first, then load in small steps (1\u20132 kg), keeping total load under ~20% of body weight for general fitness.",
  "end": "Remove pack, stretch calves/hip flexors, rehydrate.",
  "breathing": "Steady nasal breathing where possible; slow if breathing becomes ragged.",
  "mistakes": [
   "Too much load too soon",
   "Pack hanging low/loose",
   "Leaning far forward"
  ],
  "safety": "Use hip belt if available, good footwear, and stop with back, shoulder or knee pain. Progress gradually \u2014 joints and feet adapt slower than fitness.",
  "cues": [
   "Tall posture, ribs down",
   "Weight high and tight",
   "Brisk, not rushed"
  ]
 },
 {
  "id": "easy-walking",
  "name": "Easy Walking / Daily Steps",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "calves"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "knee",
   "hip"
  ],
  "begin": "Comfortable shoes, flat familiar route. Start with 15\u201320 minutes.",
  "movement": "Walk at an easy conversational pace. Build toward your daily step target in chunks \u2014 after meals is ideal for glucose control. Add 5 minutes per week.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Stop with chest pain, dizziness or sharp joint pain. Reflective clothing and lights after dark.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "swimming",
  "name": "Swimming",
  "primary": [
   "lats"
  ],
  "secondary": [
   "chest-mid",
   "front-delts",
   "triceps",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "shoulder",
   "neck"
  ],
  "begin": "Pool with lifeguard or supervised open water. Warm up with easy lengths and shoulder mobility.",
  "movement": "Swim relaxed continuous lengths (freestyle, breaststroke or backstroke), resting at the wall as needed. Build distance gradually; technique drills beat thrashing. Mix strokes to balance shoulders.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Never swim alone in open water. Exit with shoulder pain, cramp, or feeling cold/shivery. Follow pool rules and lane etiquette.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "kayaking",
  "name": "Kayaking",
  "primary": [
   "lats"
  ],
  "secondary": [
   "mid-back",
   "biceps",
   "deep-core",
   "forearms"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "shoulder",
   "lower-back",
   "wrist"
  ],
  "begin": "Life jacket fitted, paddle and boat checked, calm water and weather checked first.",
  "movement": "Paddle with torso rotation, not just arms: plant blade near feet, rotate trunk, exit at hips. Start 30\u201345 minutes easy, progress duration before intensity.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Life jacket always on water. Check weather/wind, tell someone your route, carry phone in waterproof pouch. Learn wet-exit/rescue basics before open water.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "stand-up-paddleboarding",
  "name": "Stand-Up Paddleboarding (SUP)",
  "primary": [
   "deep-core"
  ],
  "secondary": [
   "lats",
   "glutes",
   "calves",
   "front-delts"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "balance",
   "shoulder",
   "lower-back"
  ],
  "begin": "Life jacket/leash, calm flat water, board and paddle sized for you. Start kneeling.",
  "movement": "Stand with feet hip-width, soft knees, paddle with torso rotation switching sides every few strokes. Start 20\u201330 minutes; balance improves fast.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Leash + life jacket, check wind (offshore wind is dangerous), stay within swimming distance of shore as a beginner.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "rock-climbing",
  "name": "Rock Climbing",
  "primary": [
   "lats"
  ],
  "secondary": [
   "biceps",
   "forearms",
   "deep-core",
   "glutes"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "shoulder",
   "elbow",
   "wrist",
   "balance"
  ],
  "begin": "Indoor wall or guided outdoor crag, harness/shoes fitted, safety briefing and partner checks done.",
  "movement": "Climb routes well within your grade, focusing on footwork and straight arms. Rest fully between routes; 60\u201390 minutes with plenty of rest beats grinding to failure. Down-climb easy routes for volume.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Never climb without proper belay training/checks. Warm up fingers gradually \u2014 pulley injuries come from rushing grades. Outdoor: helmet, check anchors, weather.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "bouldering",
  "name": "Bouldering",
  "primary": [
   "lats"
  ],
  "secondary": [
   "biceps",
   "forearms",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "shoulder",
   "elbow",
   "wrist",
   "balance"
  ],
  "begin": "Indoor bouldering wall, mats clear, climbing shoes. Warm up on easy problems and traverses.",
  "movement": "Attempt problems near your limit with full rests (2\u20133 min) between tries. Technique first: precise feet, hips close to wall. Stop while fingers/skin still feel good.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Learn to fall safely (roll, don't stiff-arm). Keep landing zone clear, no climbing above others. Finger pain = stop.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "tennis",
  "name": "Tennis",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "calves",
   "front-delts",
   "forearms",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "knee",
   "shoulder",
   "elbow",
   "balance"
  ],
  "begin": "Court shoes, racket, balls, water. Warm up with mini-tennis and dynamic movement.",
  "movement": "Rally and play points/games at an intensity you can sustain 45\u201375 minutes. Mix in footwork drills (split-step, recovery steps). Serve volume gradually to protect shoulder/elbow.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Hydrate and use sun protection outdoors. Stop with elbow/shoulder pain; string tension and grip size affect elbow load.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "pickleball",
  "name": "Pickleball",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "calves",
   "forearms",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "knee",
   "balance",
   "shoulder"
  ],
  "begin": "Court shoes (not running shoes), paddle, balls. Warm up with dinking and gentle volleys.",
  "movement": "Play games with emphasis on soft game at the kitchen line and controlled drives. 45\u201390 minutes is typical; rotate partners and rest between games.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Court shoes prevent ankle rolls. Hydrate, sun protection, watch for balls from adjacent courts.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "badminton",
  "name": "Badminton",
  "primary": [
   "quads"
  ],
  "secondary": [
   "calves",
   "glutes",
   "front-delts",
   "forearms"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "knee",
   "shoulder",
   "balance"
  ],
  "begin": "Court shoes, racket, shuttles. Warm up footwork patterns and clears.",
  "movement": "Rally and play games; badminton is explosive \u2014 build court time gradually (30\u201360 min) and emphasise split-step and recovery to base.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Non-marking court shoes, hydrate. Shoulder pain with smashing = reduce overhead volume.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "table-tennis",
  "name": "Table Tennis",
  "primary": [
   "forearms"
  ],
  "secondary": [
   "quads",
   "calves",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "wrist",
   "elbow"
  ],
  "begin": "Bat, balls, table, comfortable shoes. Warm up with forehand/backhand drives.",
  "movement": "Rally and play games 30\u201360 minutes. Add footwork drills (side-to-side, in-out) for conditioning. Great low-impact option on recovery days.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Clear space around table, hydrate. Wrist/elbow ache = check grip and reduce spin-heavy sessions.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "basketball",
  "name": "Basketball",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "calves",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "knee",
   "balance",
   "hip"
  ],
  "begin": "Court shoes, ball, water. Warm up with layups, dynamic stretches, gradual jumps.",
  "movement": "Shootaround, drills and pickup games. Build jumping/landing volume gradually \u2014 land softly with knees tracking over toes. Cap high-intensity games when fatigued.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Ankle support/footwear matters. Stop with joint pain; hydrate and rest between games.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "soccer",
  "name": "Soccer / Football",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "calves",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "knee",
   "hip",
   "balance"
  ],
  "begin": "Boots/cleats for surface, shin guards for matches, water. Warm up passing and progressive running.",
  "movement": "Training drills, small-sided games or matches. Soccer is repeated sprinting \u2014 build minutes gradually and include hamstring strength work in your gym plan to reduce injury risk.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Warm up thoroughly before sprinting/kicking hard. Hydrate, sun protection, stop with hamstring tightness.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "volleyball",
  "name": "Volleyball",
  "primary": [
   "quads"
  ],
  "secondary": [
   "calves",
   "glutes",
   "front-delts",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "knee",
   "shoulder",
   "balance"
  ],
  "begin": "Court/beach shoes as appropriate, ball, net. Warm up passing/setting and approach footwork without maximal jumps.",
  "movement": "Drills and games 45\u201390 minutes. Progress jump volume gradually; land balanced on both feet. Shoulder care: warm up hitting progressively.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Watch net/landing zone (ankles). Hydrate; shoulder pain = reduce hitting volume.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "cricket",
  "name": "Cricket",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "front-delts",
   "forearms",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "shoulder",
   "lower-back",
   "knee"
  ],
  "begin": "Bat, ball, pads/helmet for hard-ball, appropriate footwear. Warm up throwing, catching, progressive bowling/ batting.",
  "movement": "Nets, fielding drills or matches. Bowlers: build overs gradually and manage workload spikes. Batters/fielders: sprint and throwing volume progress week to week.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Helmet and pads for hard-ball batting/keeping. Hydrate in heat, sun protection. Shoulder/back pain in bowlers needs workload review.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "golf",
  "name": "Golf",
  "primary": [
   "deep-core"
  ],
  "secondary": [
   "glutes",
   "mid-back",
   "forearms",
   "quads"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "lower-back",
   "shoulder",
   "elbow"
  ],
  "begin": "Clubs, balls, golf shoes, water and sun protection. Warm up with short swings building to full.",
  "movement": "Walk the course when possible (9 holes \u2248 4\u20135k steps, 18 \u2248 8\u201310k). Range sessions: quality over quantity, rest between shots, stop before form breaks down.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Hydrate, sun protection, lightning = leave course immediately. Back pain = check swing mechanics and volume.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "disc-golf",
  "name": "Disc Golf",
  "primary": [
   "deep-core"
  ],
  "secondary": [
   "glutes",
   "front-delts",
   "quads"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "shoulder",
   "elbow",
   "knee"
  ],
  "begin": "2\u20133 discs (putter/mid/driver), comfortable walking shoes, water.",
  "movement": "Play 9\u201318 holes walking the course. Throw with smooth form rather than max power; progress distance gradually. Excellent low-impact step builder.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Watch for other players before throwing. Hydrate, sun protection, mind terrain/ankles.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "roller-skating",
  "name": "Roller Skating / Inline Skating",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "quads",
   "hip-abductors",
   "calves",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "balance",
   "knee",
   "wrist"
  ],
  "begin": "Helmet, wrist guards, knee/elbow pads, skates fitted. Smooth flat surface away from traffic to start.",
  "movement": "Skate easy laps building balance and stopping skills first. 20\u201345 minutes, progress speed/distance gradually. Learn T-stop/heel brake before hills.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Protective gear always while learning. Avoid wet surfaces, traffic and steep descents until skilled.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "ice-skating",
  "name": "Ice Skating",
  "primary": [
   "glutes"
  ],
  "secondary": [
   "quads",
   "hip-abductors",
   "calves",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "balance",
   "knee",
   "wrist"
  ],
  "begin": "Skates fitted (snug ankles), gloves, warm layers. Start holding barrier if new.",
  "movement": "Skate laps at comfortable pace, practise stopping and crossovers gradually. 30\u201360 minutes with rests. Bend knees, lean slightly forward.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Follow rink direction/rules, watch for fallen skaters. Wrist guards help beginners.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "skiing",
  "name": "Skiing",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "hamstrings",
   "deep-core",
   "calves"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "knee",
   "balance",
   "hip"
  ],
  "begin": "Fitted boots/bindings checked by shop, helmet, layers, sunscreen. Lessons strongly recommended for beginners; start on green runs.",
  "movement": "Ski within your ability, building vertical/time gradually. Legs fatigue fast \u2014 rest, hydrate, and stop before form collapses (most injuries happen tired, late day).",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Helmet always. Follow piste rules, check avalanche/weather reports off-piste (only with training/gear/guide). Knee pain = stop and get bindings checked.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "snowboarding",
  "name": "Snowboarding",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "deep-core",
   "calves"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "balance",
   "wrist",
   "knee",
   "shoulder"
  ],
  "begin": "Board/bindings/boots fitted, helmet, wrist guards, padded shorts help beginners. Lesson + green runs first.",
  "movement": "Build edge control and linked turns gradually; short sessions early (falls are tiring). Progress terrain one step at a time.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Helmet + wrist guards. Learn falling safely (don't stiff-arm). Off-piste only with avalanche training/gear.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "surfing",
  "name": "Surfing",
  "primary": [
   "lats"
  ],
  "secondary": [
   "chest-mid",
   "triceps",
   "deep-core",
   "glutes"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "shoulder",
   "lower-back",
   "balance"
  ],
  "begin": "Board sized for beginner (long/foam), leash, wetsuit as needed, lifeguarded beach with gentle waves. Lesson first time.",
  "movement": "Practise pop-ups on sand, then whitewater rides before green waves. Paddling builds back/shoulder endurance; sessions 45\u201390 minutes with rests.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Never surf alone as beginner; check rip currents, tides, weather. Leash on, know local etiquette, exit if exhausted or cold.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "martial-arts",
  "name": "Martial Arts (Karate / Taekwondo / Judo / BJJ)",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "deep-core",
   "hip-abductors",
   "forearms"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "knee",
   "shoulder",
   "neck",
   "balance"
  ],
  "begin": "Qualified instructor/dojo, appropriate uniform/protective gear, trimmed nails, warm-up and breakfalls taught first.",
  "movement": "Technique drills, forms/kata, pad work and controlled sparring/rolling scaled to your level. Progress intensity and contact gradually; tap early in grappling.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Train under qualified supervision, use mouthguard/protective gear for sparring, stop with head-impact symptoms and seek medical advice.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "boxing",
  "name": "Boxing / Kickboxing Training",
  "primary": [
   "quads"
  ],
  "secondary": [
   "calves",
   "front-delts",
   "deep-core",
   "forearms"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "shoulder",
   "wrist",
   "neck"
  ],
  "begin": "Hand wraps, gloves, heavy bag/pads, coach-led class preferred. Warm up shadowboxing and skipping.",
  "movement": "Rounds of bag/pad work (e.g. 6\u201310 \u00d7 2\u20133 min) with full rests, footwork and defence drills. Technique before power; sparring only supervised with protective gear.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Wraps + proper gloves protect hands/wrists. No hard sparring without coach/medical clearance; stop with head-impact symptoms.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "dance-fitness",
  "name": "Dance / Zumba / Aerobics Class",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "calves",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "knee",
   "balance"
  ],
  "begin": "Supportive trainers, water, space to move. Follow instructor modifications.",
  "movement": "45\u201360 minute class at a pace where you can smile and speak in phrases. Low-impact options (no jumping) whenever joints complain.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Hydrate, land softly, choose low-impact variations with knee/ankle issues.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "jump-rope",
  "name": "Jump Rope",
  "primary": [
   "calves"
  ],
  "secondary": [
   "quads",
   "glutes",
   "forearms",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "knee",
   "balance"
  ],
  "begin": "Rope length to armpits when stood on, cushioned surface, supportive trainers. Warm up ankles/calves.",
  "movement": "Intervals: 30\u201360s skipping / 30\u201360s rest, building total time gradually. Stay on balls of feet, small jumps, wrists turn rope.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Build volume slowly (calves/Achilles). Stop with Achilles/shin pain; avoid concrete.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "stair-climbing-outdoor",
  "name": "Outdoor Stair Climbing",
  "primary": [
   "quads"
  ],
  "secondary": [
   "glutes",
   "calves"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "beginner",
  "category": "outdoor",
  "contra": [
   "knee",
   "balance"
  ],
  "begin": "Sturdy stairs with handrail, supportive shoes. Warm up walking flat 5 minutes.",
  "movement": "Climb at steady pace, walk down slowly for recovery. Start 5\u201310 minutes total, add a flight or minute weekly. Use rail for balance, not pulling.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Mind footing, especially wet stairs. Knee pain = reduce height/volume, strengthen quads/glutes.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 },
 {
  "id": "beach-volleyball",
  "name": "Beach Volleyball",
  "primary": [
   "quads"
  ],
  "secondary": [
   "calves",
   "glutes",
   "front-delts",
   "deep-core"
  ],
  "pattern": "cardio",
  "equipment": [
   "bodyweight"
  ],
  "difficulty": "intermediate",
  "category": "outdoor",
  "contra": [
   "knee",
   "shoulder",
   "balance"
  ],
  "begin": "Ball, net, sunscreen, water, sand-appropriate warm-up.",
  "movement": "Games/drills on sand \u2014 softer landing but higher energy cost. Build time gradually, hydrate aggressively in heat.",
  "end": "Cool down 5 minutes easy movement, gentle stretching for worked muscles, rehydrate.",
  "breathing": "Rhythmic breathing matched to effort; conversational pace for base-building sessions.",
  "mistakes": [
   "Too much, too soon",
   "Skipping warm-up",
   "Ignoring pain signals"
  ],
  "safety": "Sun/heat management, hydrate, watch net posts/landing zone.",
  "cues": [
   "Warm up first",
   "Progress gradually",
   "Technique before intensity"
  ]
 }
];
window.EQUIPMENT_CATALOG = [
 {
  "id": "bodyweight",
  "label": "Bodyweight (No Equipment)",
  "group": "both"
 },
 {
  "id": "dumbbells",
  "label": "Dumbbells",
  "group": "both"
 },
 {
  "id": "barbell",
  "label": "Barbell",
  "group": "gym"
 },
 {
  "id": "kettlebell",
  "label": "Kettlebell",
  "group": "both"
 },
 {
  "id": "bands",
  "label": "Resistance Bands",
  "group": "both"
 },
 {
  "id": "bench",
  "label": "Bench",
  "group": "both"
 },
 {
  "id": "pullup-bar",
  "label": "Pull-up Bar",
  "group": "both"
 },
 {
  "id": "yoga-mat",
  "label": "Yoga Mat",
  "group": "both"
 },
 {
  "id": "cable",
  "label": "Cable Machine",
  "group": "gym"
 },
 {
  "id": "smith",
  "label": "Smith Machine",
  "group": "gym"
 },
 {
  "id": "chest-press-machine",
  "label": "Chest Press Machine",
  "group": "gym"
 },
 {
  "id": "incline-press-machine",
  "label": "Incline Chest Press Machine",
  "group": "gym"
 },
 {
  "id": "pec-deck",
  "label": "Pec Deck",
  "group": "gym"
 },
 {
  "id": "lat-pulldown",
  "label": "Lat Pulldown",
  "group": "gym"
 },
 {
  "id": "seated-row",
  "label": "Seated Row Machine",
  "group": "gym"
 },
 {
  "id": "chest-supported-row",
  "label": "Chest-Supported Row",
  "group": "gym"
 },
 {
  "id": "leg-press",
  "label": "Leg Press",
  "group": "gym"
 },
 {
  "id": "leg-extension",
  "label": "Leg Extension",
  "group": "gym"
 },
 {
  "id": "leg-curl",
  "label": "Seated Leg Curl",
  "group": "gym"
 },
 {
  "id": "shoulder-press-machine",
  "label": "Shoulder Press Machine",
  "group": "gym"
 },
 {
  "id": "lateral-raise-machine",
  "label": "Lateral Raise Machine",
  "group": "gym"
 },
 {
  "id": "reverse-pec-deck",
  "label": "Reverse Pec Deck",
  "group": "gym"
 },
 {
  "id": "assisted-pullup-dip",
  "label": "Assisted Pull-up / Dip Machine",
  "group": "gym"
 },
 {
  "id": "functional-trainer",
  "label": "Functional Trainer",
  "group": "gym"
 },
 {
  "id": "treadmill",
  "label": "Treadmill",
  "group": "both"
 },
 {
  "id": "elliptical",
  "label": "Elliptical",
  "group": "gym"
 },
 {
  "id": "stair-climber",
  "label": "Stair Climber",
  "group": "gym"
 },
 {
  "id": "bike",
  "label": "Stationary Bike",
  "group": "both"
 },
 {
  "id": "rower",
  "label": "Rowing Machine",
  "group": "both"
 },
 {
  "id": "ab-crunch-machine",
  "label": "Ab Crunch Machine",
  "group": "gym"
 },
 {
  "id": "back-extension",
  "label": "Back Extension Machine / Bench",
  "group": "gym"
 },
 {
  "id": "bicycle",
  "label": "Bicycle (Outdoor)",
  "group": "home"
 },
 {
  "id": "mountain-bike",
  "label": "Mountain Bike",
  "group": "home"
 }
];
