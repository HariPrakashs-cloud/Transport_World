(function(){
'use strict';

// === data.js ===
// Transport World - Game Data (Vehicles, Levels, Journeys, Quizzes, Badges)
const CATEGORIES = {
  land: {
    id: 'land',
    label: 'LAND',
    title: 'Land World',
    color: '#9BE8C3',
    darkColor: '#15803d',
    bg: 'Assets/Environments/LandWorld/land_bg.jpg?v=49',
    description: 'Roads, highways, busy streets and railway tracks!',
    hintWord: 'on roads',
    icon: '🛣️',
  },
  water: {
    id: 'water',
    label: 'WATER',
    title: 'Water World',
    color: '#85DCED',
    darkColor: '#1d4ed8',
    bg: 'Assets/Environments/WaterWorld/water_bg.jpg?v=49',
    description: 'Oceans, rivers, harbours and sparkling waves!',
    hintWord: 'on the water',
    icon: '🌊',
  },
  air: {
    id: 'air',
    label: 'AIR',
    title: 'Air World',
    color: '#0ea5e9',
    darkColor: '#0369a1',
    bg: 'Assets/Environments/AirWorld/air_bg.jpg?v=49',
    description: 'Blue sky, fluffy clouds, airports and runways!',
    hintWord: 'high up in the sky',
    icon: '☁️',
  },
};
const TOBY_SPRITES = {
  idle: 'Assets/Characters/Toby/Idle/toby_idle.png?v=51',
  happy: 'Assets/Characters/Toby/Happy/toby_happy.png?v=51',
  talking: 'Assets/Characters/Toby/Talking/toby_talking.png?v=51',
  pointingLeft: 'Assets/Characters/Toby/Pointing/toby_pointing_left.png?v=51',
  pointingRight: 'Assets/Characters/Toby/Pointing/toby_pointing_right.png?v=51',
  thinking: 'Assets/Characters/Toby/Thinking/toby_thinking.png?v=51',
  surprised: 'Assets/Characters/Toby/Surprised/toby_surprised.png?v=51',
  victory: 'Assets/Characters/Toby/Victory/toby_victory.png?v=51',
};
const VEHICLES = [
  // LAND (6)
  {
    id: 'car',
    name: 'Car',
    category: 'land',
    image: 'Assets/Vehicles/Land/car.png?v=33',
    anim: 'drive',
    sound: 'car',
    clue: 'I have four wheels and drive families safely on roads. Who am I?',
    fact: 'A car drives on roads and has four wheels!',
    travelText: 'on roads',
    hint: 'Cars have rubber tyres that roll on roads. Try Land!',
  },
  {
    id: 'bus',
    name: 'Bus',
    category: 'land',
    image: 'Assets/Vehicles/Land/bus.png?v=33',
    anim: 'drive',
    sound: 'bus',
    clue: 'I am a big vehicle that carries many children to school on roads. Who am I?',
    fact: 'A bus carries lots of passengers on city roads!',
    travelText: 'on roads',
    hint: 'A bus stops at bus stops on the road. Try Land!',
  },
  {
    id: 'bicycle',
    name: 'Bicycle',
    category: 'land',
    image: 'Assets/Vehicles/Land/bicycle.png?v=33',
    anim: 'drive',
    sound: 'bicycle',
    clue: 'I have two wheels and pedals. You ring my bell as you ride me! Who am I?',
    fact: 'A bicycle uses pedals and keeps our air clean!',
    travelText: 'on roads and park paths',
    hint: 'You pedal a bicycle on the street or park path. Try Land!',
  },
  {
    id: 'motorcycle',
    name: 'Motorcycle',
    category: 'land',
    image: 'Assets/Vehicles/Land/motorcycle.png?v=33',
    anim: 'drive',
    sound: 'motorcycle',
    clue: 'I have two wheels and a loud zoom-zoom engine. Always wear a helmet! Who am I?',
    fact: 'A motorcycle zooms fast on two wheels along roads!',
    travelText: 'on roads',
    hint: 'Motorcycles ride on roads. Try Land!',
  },
  {
    id: 'truck',
    name: 'Truck',
    category: 'land',
    image: 'Assets/Vehicles/Land/truck.png?v=33',
    anim: 'drive',
    sound: 'truck',
    clue: 'I am very strong and carry heavy boxes on highways. Who am I?',
    fact: 'A truck delivers heavy cargo across the city!',
    travelText: 'on highways and roads',
    hint: 'Big trucks roll on highways on land. Try Land!',
  },
  {
    id: 'train',
    name: 'Train',
    category: 'land',
    image: 'Assets/Vehicles/Land/train.png?v=35',
    anim: 'chug',
    sound: 'train',
    clue: 'I say choo-choo and run on long metal railway tracks! Who am I?',
    fact: 'A train runs on railway tracks and pulls many coaches!',
    travelText: 'on railway tracks',
    hint: 'Trains travel on railway tracks on land. Try Land!',
  },

  // WATER (5)
  {
    id: 'boat',
    name: 'Boat',
    category: 'water',
    image: 'Assets/Vehicles/Water/boat.png?v=33',
    anim: 'float',
    sound: 'boat',
    clue: 'I am a small friendly craft that floats gently on lakes and rivers. Who am I?',
    fact: 'A boat floats on lakes, rivers, and calm seas!',
    travelText: 'on lakes and rivers',
    hint: 'Boats splash and float on water. Try Water!',
  },
  {
    id: 'ship',
    name: 'Ship',
    category: 'water',
    image: 'Assets/Vehicles/Water/ship.png?v=33',
    anim: 'sail',
    sound: 'ship',
    clue: 'I am a giant ocean traveller with many decks and windows. Who am I?',
    fact: 'A ship sails across huge oceans carrying people or cargo!',
    travelText: 'on the ocean',
    hint: 'Ships sail on the big blue ocean. Try Water!',
  },
  {
    id: 'submarine',
    name: 'Submarine',
    category: 'water',
    image: 'Assets/Vehicles/Water/submarine.png?v=33',
    anim: 'dive',
    sound: 'submarine',
    clue: 'I can dive deep under the ocean waves with fish and coral! Who am I?',
    fact: 'A submarine travels underwater beneath the sea!',
    travelText: 'deep under the sea',
    hint: 'Submarines swim deep underwater. Try Water!',
  },
  {
    id: 'sailboat',
    name: 'Sailboat',
    category: 'water',
    image: 'Assets/Vehicles/Water/sailboat.png?v=33',
    anim: 'float',
    sound: 'sailboat',
    clue: 'I use tall white sails to catch the wind on the sea. Who am I?',
    fact: 'A sailboat glides across water pushed by the wind!',
    travelText: 'on the water',
    hint: 'Sailboats glide across the ocean. Try Water!',
  },
  {
    id: 'ferry',
    name: 'Ferry',
    category: 'water',
    image: 'Assets/Vehicles/Water/ferry.png?v=33',
    anim: 'sail',
    sound: 'ferry',
    clue: 'I carry people and even cars across rivers and harbours! Who am I?',
    fact: 'A ferry helps people cross water from dock to dock!',
    travelText: 'across rivers and harbours',
    hint: 'Ferries cross rivers and harbours on water. Try Water!',
  },

  // AIR (4)
  {
    id: 'aeroplane',
    name: 'Aeroplane',
    category: 'air',
    image: 'Assets/Vehicles/Air/aeroplane.png?v=33',
    anim: 'fly',
    sound: 'aeroplane',
    clue: 'I have big wings, take off from a runway, and fly above the clouds! Who am I?',
    fact: 'An aeroplane zooms high in the sky between countries!',
    travelText: 'high in the sky',
    hint: 'Aeroplanes fly high above the clouds. Try Air!',
  },
  {
    id: 'helicopter',
    name: 'Helicopter',
    category: 'air',
    image: 'Assets/Vehicles/Air/helicopter.png?v=33',
    anim: 'hover',
    sound: 'helicopter',
    clue: 'I have spinning blades on top and can hover in one spot in the sky! Who am I?',
    fact: 'A helicopter lifts straight up using spinning rotor blades!',
    travelText: 'in the sky',
    hint: 'Helicopters fly in the sky with spinning rotors. Try Air!',
  },
  {
    id: 'hot_air_balloon',
    name: 'Hot Air Balloon',
    category: 'air',
    image: 'Assets/Vehicles/Air/hot_air_balloon.png?v=33',
    anim: 'balloon',
    sound: 'hot_air_balloon',
    clue: 'I am colourful, carry a basket, and float peacefully up in the sky. Who am I?',
    fact: 'A hot air balloon floats gently upward filled with warm air!',
    travelText: 'high up in the sky',
    hint: 'Hot air balloons float high in the sky. Try Air!',
  },
  {
    id: 'glider',
    name: 'Glider',
    category: 'air',
    image: 'Assets/Vehicles/Air/glider.png?v=33',
    anim: 'glide',
    sound: 'glider',
    clue: 'I have long slender wings and soar silently on the wind in the sky! Who am I?',
    fact: 'A glider flies smoothly through the air with no loud engine!',
    travelText: 'smoothly in the sky',
    hint: 'Gliders soar quietly in the sky. Try Air!',
  },
];
const VEHICLE_MAP = Object.fromEntries(VEHICLES.map((v) => [v.id, v]));
const JOURNEYS = [
  {
    id: 'j1',
    fromLabel: 'HOME',
    fromIcon: '🏠',
    toLabel: 'AIRPORT',
    toIcon: '🛫',
    prompt: 'Toby wants to fly to another country! Which vehicle takes him high in the sky?',
    answer: 'aeroplane',
    options: ['car', 'bus', 'aeroplane'],
    successText: 'Zoom! An aeroplane flies high in the sky to faraway places!',
  },
  {
    id: 'j2',
    fromLabel: 'HOME',
    fromIcon: '🏠',
    toLabel: 'SCHOOL',
    toIcon: '🏫',
    prompt: 'Lots of friends want to go to school together on the road. Which vehicle should they take?',
    answer: 'bus',
    options: ['ship', 'bus', 'helicopter'],
    successText: 'Beep beep! The school bus carries children safely on land!',
  },
  {
    id: 'j3',
    fromLabel: 'HARBOUR',
    fromIcon: '⚓',
    toLabel: 'ISLAND',
    toIcon: '🏝️',
    prompt: 'Toby wants to cross the big blue ocean to visit an island! Which vehicle should he ride?',
    answer: 'ship',
    options: ['train', 'bicycle', 'ship'],
    successText: 'Ahoy! A big ship sails smoothly across the blue ocean!',
  },
  {
    id: 'j4',
    fromLabel: 'CITY',
    fromIcon: '🏙️',
    toLabel: 'MOUNTAINS',
    toIcon: '⛰️',
    prompt: 'Toby wants to ride along the metal railway tracks to the hills. Which vehicle fits the tracks?',
    answer: 'train',
    options: ['ferry', 'train', 'glider'],
    successText: 'Choo-choo! The train chugs along the railway tracks!',
  },
  {
    id: 'j5',
    fromLabel: 'DOCK',
    fromIcon: '🛶',
    toLabel: 'DEEP SEA',
    toIcon: '🐠',
    prompt: 'Toby wants to see colourful fish deep underwater! Which vehicle can dive under the sea?',
    answer: 'submarine',
    options: ['truck', 'sailboat', 'submarine'],
    successText: 'Splash! A submarine dives safely beneath the waves!',
  },
  {
    id: 'j6',
    fromLabel: 'HOUSE',
    fromIcon: '🏡',
    toLabel: 'PARK',
    toIcon: '🌳',
    prompt: 'Toby wants a healthy ride to the park with pedals and a bell. What should he ride?',
    answer: 'bicycle',
    options: ['hot_air_balloon', 'bicycle', 'boat'],
    successText: 'Ring-ring! Riding a bicycle is fun and healthy!',
  },
  {
    id: 'j7',
    fromLabel: 'HOSPITAL',
    fromIcon: '🏥',
    toLabel: 'HILLTOP',
    toIcon: '🚁',
    prompt: 'A rescue team needs to land on a tiny hilltop where there is no runway. Which vehicle helps?',
    answer: 'helicopter',
    options: ['aeroplane', 'car', 'helicopter'],
    successText: 'Whir-whir! A helicopter can hover and land straight down!',
  },
];
const QUIZZES = [
  {
    id: 'q1',
    question: 'Which vehicle runs on railway tracks?',
    answer: 'train',
    options: ['car', 'train', 'boat'],
    fact: 'Trains always travel on long metal railway tracks!',
  },
  {
    id: 'q2',
    question: 'Which vehicle dives deep under the water?',
    answer: 'submarine',
    options: ['bus', 'aeroplane', 'submarine'],
    fact: 'Submarines travel underwater in the ocean!',
  },
  {
    id: 'q3',
    question: 'Which vehicle has spinning blades on top to fly?',
    answer: 'helicopter',
    options: ['truck', 'ferry', 'helicopter'],
    fact: 'Helicopters use rotor blades on top to lift into the air!',
  },
  {
    id: 'q4',
    question: 'Which vehicle uses wind and tall sails on water?',
    answer: 'sailboat',
    options: ['motorcycle', 'sailboat', 'glider'],
    fact: 'Sailboats catch the wind with their big sails!',
  },
  {
    id: 'q5',
    question: 'Which vehicle has pedals and no engine?',
    answer: 'bicycle',
    options: ['car', 'bicycle', 'truck'],
    fact: 'You push the pedals to move a bicycle!',
  },
  {
    id: 'q6',
    question: 'Which colourful vehicle floats gently in the sky with a basket?',
    answer: 'hot_air_balloon',
    options: ['ship', 'train', 'hot_air_balloon'],
    fact: 'Hot air balloons float softly through the sky!',
  },
  {
    id: 'q7',
    question: 'Which vehicle carries cars and people across a river?',
    answer: 'ferry',
    options: ['bicycle', 'ferry', 'aeroplane'],
    fact: 'Ferries are flat-deck boats that cross rivers and harbours!',
  },
  {
    id: 'q8',
    question: 'Which big road vehicle carries heavy boxes and cargo?',
    answer: 'truck',
    options: ['glider', 'boat', 'truck'],
    fact: 'Trucks carry heavy goods on highways!',
  },
];

// 10 Progressive Levels
const LEVELS = [
  {
    id: 1,
    title: 'Meet the Vehicles',
    mode: 'identify',
    color: '#9BE8C3',
    bg: 'Assets/Environments/LandWorld/land_bg.jpg?v=49',
    intro: "Welcome to Transport World! Let's meet our friendly vehicles. Tap the right name for each vehicle!",
    vehicles: ['car', 'bus', 'boat', 'ship', 'aeroplane', 'helicopter'],
    targetStars: 3,
  },
  {
    id: 2,
    title: 'Land Vehicles',
    mode: 'classify',
    color: '#7CE0B5',
    bg: 'Assets/Environments/LandWorld/land_bg.jpg?v=49',
    intro: 'Zoom into Land World! Drag each vehicle to where it travels.',
    vehicles: ['car', 'bus', 'bicycle', 'motorcycle', 'truck', 'train'],
    targetStars: 3,
  },
  {
    id: 3,
    title: 'Water Vehicles',
    mode: 'classify',
    color: '#85DCED',
    bg: 'Assets/Environments/WaterWorld/water_bg.jpg?v=49',
    intro: 'Splash into Water World! Help these vehicles find their ocean home.',
    vehicles: ['boat', 'ship', 'submarine', 'sailboat', 'ferry', 'car'],
    targetStars: 3,
  },
  {
    id: 4,
    title: 'Air Vehicles',
    mode: 'classify',
    color: '#9EC8FF',
    bg: 'Assets/Environments/AirWorld/air_bg.jpg?v=49',
    intro: 'Up, up and away in Air World! Drag each sky traveller to the clouds.',
    vehicles: ['aeroplane', 'helicopter', 'hot_air_balloon', 'glider', 'ship', 'train'],
    targetStars: 3,
  },
  {
    id: 5,
    title: 'Sort the Vehicles',
    mode: 'classify',
    color: '#FFE07A',
    bg: 'Assets/Environments/splash_bg.jpg?v=57',
    intro: 'Now try a fun mix! Sort Land, Water, and Air vehicles by dragging them to the right spot.',
    vehicles: ['truck', 'submarine', 'hot_air_balloon', 'bicycle', 'ferry', 'glider', 'motorcycle', 'sailboat'],
    targetStars: 3,
  },
  {
    id: 6,
    title: 'Guess the Vehicle',
    mode: 'guess',
    color: '#FFB4A2',
    bg: 'Assets/Environments/AirWorld/air_bg.jpg?v=49',
    intro: 'Put on your detective hat! Read my clue and pick the matching vehicle.',
    vehicles: ['train', 'submarine', 'aeroplane', 'bicycle', 'hot_air_balloon', 'ship'],
    targetStars: 3,
  },
  {
    id: 7,
    title: 'Match the Vehicles',
    mode: 'match',
    color: '#CEC1FC',
    bg: 'Assets/Environments/WaterWorld/water_bg.jpg?v=49',
    intro: 'Tap a vehicle, then tap Land, Water, or Air to match them all!',
    rounds: [
      ['car', 'boat', 'aeroplane', 'train', 'submarine', 'helicopter'],
      ['bus', 'ship', 'hot_air_balloon', 'bicycle', 'ferry', 'glider'],
    ],
    targetStars: 3,
  },
  {
    id: 8,
    title: 'Complete the Journey',
    mode: 'journey',
    color: '#9BE8C3',
    bg: 'Assets/Environments/LandWorld/land_bg.jpg?v=49',
    intro: 'Help me pick the very best vehicle for each exciting journey!',
    journeyIds: ['j1', 'j2', 'j3', 'j4', 'j5', 'j6'],
    targetStars: 3,
  },
  {
    id: 9,
    title: 'Mixed Transport Challenge',
    mode: 'quiz',
    color: '#9EC8FF',
    bg: 'Assets/Environments/splash_bg.jpg?v=57',
    intro: 'Quiz time! Choose the best picture answer for each transport question.',
    quizIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'],
    targetStars: 3,
  },
  {
    id: 10,
    title: 'Transport World Champion',
    mode: 'champion',
    color: '#FFE07A',
    bg: 'Assets/Environments/splash_bg.jpg?v=57',
    intro: 'The grand finale! Classify, guess, and quiz your way to become the Transport World Champion!',
    tasks: [
      { type: 'classify', vehicleId: 'train' },
      { type: 'classify', vehicleId: 'ferry' },
      { type: 'classify', vehicleId: 'glider' },
      { type: 'guess', vehicleId: 'helicopter' },
      { type: 'journey', journeyId: 'j7' },
      { type: 'quiz', quizId: 'q7' },
      { type: 'classify', vehicleId: 'motorcycle' },
      { type: 'quiz', quizId: 'q8' },
    ],
    targetStars: 3,
  },
];
const BADGES = [
  { id: 'first_star', title: 'First Star', desc: 'Earn your very first star!', icon: '⭐', check: (s) => s.totalStars >= 1 },
  { id: 'land_explorer', title: 'Land Explorer', desc: 'Complete Land Vehicles (Level 2)', icon: '🚗', check: (s) => (s.levelStars[2] || 0) >= 1 },
  { id: 'water_captain', title: 'Water Captain', desc: 'Complete Water Vehicles (Level 3)', icon: '🚢', check: (s) => (s.levelStars[3] || 0) >= 1 },
  { id: 'sky_pilot', title: 'Sky Pilot', desc: 'Complete Air Vehicles (Level 4)', icon: '✈️', check: (s) => (s.levelStars[4] || 0) >= 1 },
  { id: 'collector_half', title: 'Vehicle Buddy', desc: 'Collect 8 different vehicles', icon: '📘', check: (s) => s.collected.length >= 8 },
  { id: 'collector_all', title: 'Master Collector', desc: 'Collect all 15 vehicles!', icon: '🏅', check: (s) => s.collected.length >= 15 },
  { id: 'champion', title: 'World Champion', desc: 'Complete all 10 levels!', icon: '🏆', check: (s) => (s.levelStars[10] || 0) >= 1 },
];

// === voice_map.js ===
// Expressive offline CARTOON BOY voice map (en-US-AndrewMultilingualNeural pitched +18..+36Hz)
const VOICE_MAP = {
  "where does the car travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_89eb00494dfb.mp3",
  "hooray! it's a car!": "Assets/Audio/VoiceBoy/b_5f13980bce43.mp3",
  "listen to the clue: i am a big vehicle that carries many children to school on roads. who am i?": "Assets/Audio/VoiceBoy/b_958aae84a9ee.mp3",
  "i have two wheels and a loud zoom-zoom engine. always wear a helmet! who am i?": "Assets/Audio/VoiceBoy/b_5dfbcfd31661.mp3",
  "listen to the clue: i have two wheels and a loud zoom-zoom engine. always wear a helmet! who am i?": "Assets/Audio/VoiceBoy/b_7536c7c0b679.mp3",
  "big trucks roll on highways on land. try land!": "Assets/Audio/VoiceBoy/b_1e11d0e924ef.mp3",
  "where does the truck travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_4c3dc3f0cf27.mp3",
  "listen to the clue: i say choo-choo and run on long metal railway tracks! who am i?": "Assets/Audio/VoiceBoy/b_968e0149a514.mp3",
  "boats splash and float on water. try water!": "Assets/Audio/VoiceBoy/b_04405d5df356.mp3",
  "where does the boat travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_c79b056e3a91.mp3",
  "hooray! it's a boat!": "Assets/Audio/VoiceBoy/b_8df1ffa26a87.mp3",
  "where does the submarine travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_c4b44dc042f9.mp3",
  "hooray! it's a submarine!": "Assets/Audio/VoiceBoy/b_a3cca3b52781.mp3",
  "listen to the clue: i use tall white sails to catch the wind on the sea. who am i?": "Assets/Audio/VoiceBoy/b_cb530482c741.mp3",
  "ferries cross rivers and harbours on water. try water!": "Assets/Audio/VoiceBoy/b_0745d001e984.mp3",
  "hooray! it's a ferry!": "Assets/Audio/VoiceBoy/b_6531e763542c.mp3",
  "listen to the clue: i have big wings, take off from a runway, and fly above the clouds! who am i?": "Assets/Audio/VoiceBoy/b_b7db3763eb88.mp3",
  "i am colourful, carry a basket, and float peacefully up in the sky. who am i?": "Assets/Audio/VoiceBoy/b_485d7e4c9984.mp3",
  "listen to the clue: i am colourful, carry a basket, and float peacefully up in the sky. who am i?": "Assets/Audio/VoiceBoy/b_9bd9b239b8e4.mp3",
  "toby wants to fly to another country! which vehicle takes him high in the sky?": "Assets/Audio/VoiceBoy/b_94a5f409f970.mp3",
  "lots of friends want to go to school together on the road. which vehicle should they take?": "Assets/Audio/VoiceBoy/b_0dc8fcbfba66.mp3",
  "toby wants to ride along the metal railway tracks to the hills. which vehicle fits the tracks?": "Assets/Audio/VoiceBoy/b_9273a4aed20c.mp3",
  "choo-choo! the train chugs along the railway tracks!": "Assets/Audio/VoiceBoy/b_3217368549b5.mp3",
  "toby wants to see colourful fish deep underwater! which vehicle can dive under the sea?": "Assets/Audio/VoiceBoy/b_9ae889587fc5.mp3",
  "toby wants a healthy ride to the park with pedals and a bell. what should he ride?": "Assets/Audio/VoiceBoy/b_918ebb8faeb9.mp3",
  "whir-whir! a helicopter can hover and land straight down!": "Assets/Audio/VoiceBoy/b_ed41aa8d3c08.mp3",
  "which vehicle runs on railway tracks?": "Assets/Audio/VoiceBoy/b_0ec8f30cfef1.mp3",
  "trains always travel on long metal railway tracks!": "Assets/Audio/VoiceBoy/b_e0635ffb2ca8.mp3",
  "which vehicle dives deep under the water?": "Assets/Audio/VoiceBoy/b_d150319ca2cb.mp3",
  "which vehicle has spinning blades on top to fly?": "Assets/Audio/VoiceBoy/b_3d223b096b0b.mp3",
  "helicopters use rotor blades on top to lift into the air!": "Assets/Audio/VoiceBoy/b_87871b73815c.mp3",
  "which vehicle uses wind and tall sails on water?": "Assets/Audio/VoiceBoy/b_0556fe592b0f.mp3",
  "sailboats catch the wind with their big sails!": "Assets/Audio/VoiceBoy/b_87ec1ff985d6.mp3",
  "which vehicle has pedals and no engine?": "Assets/Audio/VoiceBoy/b_65ff6f09e907.mp3",
  "which colourful vehicle floats gently in the sky with a basket?": "Assets/Audio/VoiceBoy/b_d8e3b41054f6.mp3",
  "which vehicle carries cars and people across a river?": "Assets/Audio/VoiceBoy/b_3a0f89a4b3b0.mp3",
  "ferries are flat-deck boats that cross rivers and harbours!": "Assets/Audio/VoiceBoy/b_2d90f11eced5.mp3",
  "which big road vehicle carries heavy boxes and cargo?": "Assets/Audio/VoiceBoy/b_50c83f4959c5.mp3",
  "trucks carry heavy goods on highways!": "Assets/Audio/VoiceBoy/b_75f9f1da53ad.mp3",
  "welcome to transport world! let": "Assets/Audio/VoiceBoy/b_29e2cc991bfe.mp3",
  "splash into water world! help these vehicles find their ocean home.": "Assets/Audio/VoiceBoy/b_9551134b64c4.mp3",
  "now try a fun mix! sort land, water, and air vehicles by dragging them to the right spot.": "Assets/Audio/VoiceBoy/b_b926b8edfa92.mp3",
  "put on your detective hat! read my clue and pick the matching vehicle.": "Assets/Audio/VoiceBoy/b_dd7581ea65ca.mp3",
  "tap a vehicle, then tap land, water, or air to match them all!": "Assets/Audio/VoiceBoy/b_b23fc68f5f78.mp3",
  "help me pick the very best vehicle for each exciting journey!": "Assets/Audio/VoiceBoy/b_0ba2c1452e50.mp3",
  "the grand finale! classify, guess, and quiz your way to become the transport world champion!": "Assets/Audio/VoiceBoy/b_7d3b3b67d863.mp3",
  "choose a world to explore! land world, water world, or air world.": "Assets/Audio/VoiceBoy/b_f8d12577f7a4.mp3",
  "pick a level to start playing! complete a level to unlock the next one.": "Assets/Audio/VoiceBoy/b_72d2ff803ca4.mp3",
  "pick a level to start playing!": "Assets/Audio/VoiceBoy/b_1c96671b1b7f.mp3",
  "what is this vehicle called?": "Assets/Audio/VoiceBoy/b_317176116a0a.mp3",
  "first tap a vehicle, then tap land, water, or air to match it!": "Assets/Audio/VoiceBoy/b_971181858ec6.mp3",
  "first tap a vehicle, then tap land, water, or air!": "Assets/Audio/VoiceBoy/b_ea34a7516c2d.mp3",
  "tap a vehicle picture first!": "Assets/Audio/VoiceBoy/b_362c256615d0.mp3",
  "let us learn together!": "Assets/Audio/VoiceBoy/b_94d05e2489b3.mp3",
  "every star makes you shine!": "Assets/Audio/VoiceBoy/b_dd2289de196a.mp3",
  "super smart!": "Assets/Audio/VoiceBoy/b_5e4a039cf8c9.mp3",
  "hooray! you are the transport world champion!": "Assets/Audio/VoiceBoy/b_0d8880c1b0b8.mp3",
  "level complete! you earned 1 stars!": "Assets/Audio/VoiceBoy/b_6c19680ee0cf.mp3",
  "level complete! you earned 2 stars!": "Assets/Audio/VoiceBoy/b_67d539a671f9.mp3",
  "level complete! you earned 3 stars!": "Assets/Audio/VoiceBoy/b_2a494b104226.mp3",
  "car! a car drives on roads and has four wheels!": "Assets/Audio/VoiceBoy/b_b2bd5bdc637b.mp3",
  "car. a car drives on roads and has four wheels!": "Assets/Audio/VoiceBoy/b_594b368f2a66.mp3",
  "cars have rubber tyres that roll on roads. try land!": "Assets/Audio/VoiceBoy/b_729e85f7e6f0.mp3",
  "i have four wheels and drive families safely on roads. who am i?": "Assets/Audio/VoiceBoy/b_b4f290011e7a.mp3",
  "yes! that is a car! a car drives on roads and has four wheels!": "Assets/Audio/VoiceBoy/b_0ba325602a50.mp3",
  "great job! car travels on roads!": "Assets/Audio/VoiceBoy/b_8691be5db89f.mp3",
  "listen to the clue: i have four wheels and drive families safely on roads. who am i?": "Assets/Audio/VoiceBoy/b_2042d9d19b62.mp3",
  "hint: this vehicle travels on roads!": "Assets/Audio/VoiceBoy/b_a4fd66b0aeb8.mp3",
  "bus! a bus carries lots of passengers on city roads!": "Assets/Audio/VoiceBoy/b_ede361c8d31a.mp3",
  "bus. a bus carries lots of passengers on city roads!": "Assets/Audio/VoiceBoy/b_341a266b2506.mp3",
  "a bus stops at bus stops on the road. try land!": "Assets/Audio/VoiceBoy/b_73436db82bc3.mp3",
  "i am a big vehicle that carries many children to school on roads. who am i?": "Assets/Audio/VoiceBoy/b_857472beff1e.mp3",
  "where does the bus travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_aa80898ca90f.mp3",
  "yes! that is a bus! a bus carries lots of passengers on city roads!": "Assets/Audio/VoiceBoy/b_a1b631c1b406.mp3",
  "hooray! it's a bus!": "Assets/Audio/VoiceBoy/b_1b30fcdaaf15.mp3",
  "great job! bus travels on roads!": "Assets/Audio/VoiceBoy/b_ef6ef302cc15.mp3",
  "bicycle! a bicycle uses pedals and keeps our air clean!": "Assets/Audio/VoiceBoy/b_4a352c5723f3.mp3",
  "bicycle. a bicycle uses pedals and keeps our air clean!": "Assets/Audio/VoiceBoy/b_ea5fffb1b44a.mp3",
  "you pedal a bicycle on the street or park path. try land!": "Assets/Audio/VoiceBoy/b_5cbb1e3b396b.mp3",
  "i have two wheels and pedals. you ring my bell as you ride me! who am i?": "Assets/Audio/VoiceBoy/b_463071723249.mp3",
  "where does the bicycle travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_03aae1faac87.mp3",
  "yes! that is a bicycle! a bicycle uses pedals and keeps our air clean!": "Assets/Audio/VoiceBoy/b_9d0d7afc856d.mp3",
  "hooray! it's a bicycle!": "Assets/Audio/VoiceBoy/b_77657766dfe1.mp3",
  "listen to the clue: i have two wheels and pedals. you ring my bell as you ride me! who am i?": "Assets/Audio/VoiceBoy/b_26653fe4c798.mp3",
  "great job! bicycle travels on roads and park paths!": "Assets/Audio/VoiceBoy/b_1dc1cbeba636.mp3",
  "hint: this vehicle travels on roads and park paths!": "Assets/Audio/VoiceBoy/b_5b2c4ae66630.mp3",
  "motorcycle! a motorcycle zooms fast on two wheels along roads!": "Assets/Audio/VoiceBoy/b_2a9e6eef377b.mp3",
  "motorcycle. a motorcycle zooms fast on two wheels along roads!": "Assets/Audio/VoiceBoy/b_158670c726dd.mp3",
  "motorcycles ride on roads. try land!": "Assets/Audio/VoiceBoy/b_cfabb06a7538.mp3",
  "where does the motorcycle travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_e42ffde1d724.mp3",
  "hooray! it's a motorcycle!": "Assets/Audio/VoiceBoy/b_0a93ea8246a2.mp3",
  "yes! that is a motorcycle! a motorcycle zooms fast on two wheels along roads!": "Assets/Audio/VoiceBoy/b_2ba84f0ceaf5.mp3",
  "great job! motorcycle travels on roads!": "Assets/Audio/VoiceBoy/b_1a776b5d2da4.mp3",
  "truck! a truck delivers heavy cargo across the city!": "Assets/Audio/VoiceBoy/b_3604fa3bb611.mp3",
  "i am very strong and carry heavy boxes on highways. who am i?": "Assets/Audio/VoiceBoy/b_d92a91e2021f.mp3",
  "truck. a truck delivers heavy cargo across the city!": "Assets/Audio/VoiceBoy/b_57ee05a30980.mp3",
  "hooray! it's a truck!": "Assets/Audio/VoiceBoy/b_1bf9d80f3a23.mp3",
  "yes! that is a truck! a truck delivers heavy cargo across the city!": "Assets/Audio/VoiceBoy/b_eed51b9cb196.mp3",
  "listen to the clue: i am very strong and carry heavy boxes on highways. who am i?": "Assets/Audio/VoiceBoy/b_bc40d0d2f079.mp3",
  "great job! truck travels on highways and roads!": "Assets/Audio/VoiceBoy/b_da22580fec05.mp3",
  "hint: this vehicle travels on highways and roads!": "Assets/Audio/VoiceBoy/b_7509f1a5453a.mp3",
  "train! a train runs on railway tracks and pulls many coaches!": "Assets/Audio/VoiceBoy/b_ff3b22cfceaa.mp3",
  "trains travel on railway tracks on land. try land!": "Assets/Audio/VoiceBoy/b_948240146dbf.mp3",
  "train. a train runs on railway tracks and pulls many coaches!": "Assets/Audio/VoiceBoy/b_885a59bc72be.mp3",
  "i say choo-choo and run on long metal railway tracks! who am i?": "Assets/Audio/VoiceBoy/b_0f05ac0ceb24.mp3",
  "where does the train travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_8dd959abf2d4.mp3",
  "hooray! it's a train!": "Assets/Audio/VoiceBoy/b_6f73a698e3d4.mp3",
  "yes! that is a train! a train runs on railway tracks and pulls many coaches!": "Assets/Audio/VoiceBoy/b_61d2859db807.mp3",
  "great job! train travels on railway tracks!": "Assets/Audio/VoiceBoy/b_ee8c6863ab6d.mp3",
  "hint: this vehicle travels on railway tracks!": "Assets/Audio/VoiceBoy/b_6e863d23e677.mp3",
  "boat! a boat floats on lakes, rivers, and calm seas!": "Assets/Audio/VoiceBoy/b_9f25b855f00d.mp3",
  "boat. a boat floats on lakes, rivers, and calm seas!": "Assets/Audio/VoiceBoy/b_dd3961d6733e.mp3",
  "i am a small friendly craft that floats gently on lakes and rivers. who am i?": "Assets/Audio/VoiceBoy/b_370c70f86704.mp3",
  "yes! that is a boat! a boat floats on lakes, rivers, and calm seas!": "Assets/Audio/VoiceBoy/b_2d888a4f95d2.mp3",
  "listen to the clue: i am a small friendly craft that floats gently on lakes and rivers. who am i?": "Assets/Audio/VoiceBoy/b_08a92198176e.mp3",
  "great job! boat travels on lakes and rivers!": "Assets/Audio/VoiceBoy/b_26220b1d865d.mp3",
  "hint: this vehicle travels on lakes and rivers!": "Assets/Audio/VoiceBoy/b_66675a38696d.mp3",
  "ship! a ship sails across huge oceans carrying people or cargo!": "Assets/Audio/VoiceBoy/b_b645d6e423e5.mp3",
  "ship. a ship sails across huge oceans carrying people or cargo!": "Assets/Audio/VoiceBoy/b_97f40227df82.mp3",
  "ships sail on the big blue ocean. try water!": "Assets/Audio/VoiceBoy/b_947222124e9c.mp3",
  "i am a giant ocean traveller with many decks and windows. who am i?": "Assets/Audio/VoiceBoy/b_9964aa059201.mp3",
  "where does the ship travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_8f2995b52596.mp3",
  "yes! that is a ship! a ship sails across huge oceans carrying people or cargo!": "Assets/Audio/VoiceBoy/b_1bb8e2134465.mp3",
  "hooray! it's a ship!": "Assets/Audio/VoiceBoy/b_059152637d8f.mp3",
  "listen to the clue: i am a giant ocean traveller with many decks and windows. who am i?": "Assets/Audio/VoiceBoy/b_3429e6a2fb95.mp3",
  "great job! ship travels on the ocean!": "Assets/Audio/VoiceBoy/b_84d1974ea3e6.mp3",
  "hint: this vehicle travels on the ocean!": "Assets/Audio/VoiceBoy/b_ad9f78092a98.mp3",
  "submarine! a submarine travels underwater beneath the sea!": "Assets/Audio/VoiceBoy/b_131f1eec0fd4.mp3",
  "submarine. a submarine travels underwater beneath the sea!": "Assets/Audio/VoiceBoy/b_493aded98879.mp3",
  "submarines swim deep underwater. try water!": "Assets/Audio/VoiceBoy/b_d32bb5acf985.mp3",
  "i can dive deep under the ocean waves with fish and coral! who am i?": "Assets/Audio/VoiceBoy/b_93e4b6757bac.mp3",
  "listen to the clue: i can dive deep under the ocean waves with fish and coral! who am i?": "Assets/Audio/VoiceBoy/b_8a4de6a3ff70.mp3",
  "great job! submarine travels deep under the sea!": "Assets/Audio/VoiceBoy/b_524104af3a76.mp3",
  "yes! that is a submarine! a submarine travels underwater beneath the sea!": "Assets/Audio/VoiceBoy/b_8410c9917042.mp3",
  "hint: this vehicle travels deep under the sea!": "Assets/Audio/VoiceBoy/b_a80c47486510.mp3",
  "sailboat! a sailboat glides across water pushed by the wind!": "Assets/Audio/VoiceBoy/b_311bb8831d84.mp3",
  "sailboats glide across the ocean. try water!": "Assets/Audio/VoiceBoy/b_ef6749f8d5f2.mp3",
  "sailboat. a sailboat glides across water pushed by the wind!": "Assets/Audio/VoiceBoy/b_ca1e61792351.mp3",
  "i use tall white sails to catch the wind on the sea. who am i?": "Assets/Audio/VoiceBoy/b_5be118bce827.mp3",
  "where does the sailboat travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_50d03a8314a5.mp3",
  "hooray! it's a sailboat!": "Assets/Audio/VoiceBoy/b_5511f866b8c7.mp3",
  "great job! sailboat travels on the water!": "Assets/Audio/VoiceBoy/b_5e921c9f1d4a.mp3",
  "yes! that is a sailboat! a sailboat glides across water pushed by the wind!": "Assets/Audio/VoiceBoy/b_fc9758557c6e.mp3",
  "ferry! a ferry helps people cross water from dock to dock!": "Assets/Audio/VoiceBoy/b_23119212817e.mp3",
  "hint: this vehicle travels on the water!": "Assets/Audio/VoiceBoy/b_7b3cae563f7d.mp3",
  "ferry. a ferry helps people cross water from dock to dock!": "Assets/Audio/VoiceBoy/b_9cbca0845fb6.mp3",
  "i carry people and even cars across rivers and harbours! who am i?": "Assets/Audio/VoiceBoy/b_ae4578ff76cc.mp3",
  "where does the ferry travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_2b084a4104e6.mp3",
  "yes! that is a ferry! a ferry helps people cross water from dock to dock!": "Assets/Audio/VoiceBoy/b_c8d0dc22ddff.mp3",
  "great job! ferry travels across rivers and harbours!": "Assets/Audio/VoiceBoy/b_e2313e35636e.mp3",
  "listen to the clue: i carry people and even cars across rivers and harbours! who am i?": "Assets/Audio/VoiceBoy/b_f177586af9fb.mp3",
  "aeroplane! an aeroplane zooms high in the sky between countries!": "Assets/Audio/VoiceBoy/b_add7bcab723c.mp3",
  "hint: this vehicle travels across rivers and harbours!": "Assets/Audio/VoiceBoy/b_ae54ab21a40e.mp3",
  "aeroplane. an aeroplane zooms high in the sky between countries!": "Assets/Audio/VoiceBoy/b_ad3a3676f5d2.mp3",
  "aeroplanes fly high above the clouds. try air!": "Assets/Audio/VoiceBoy/b_200e8945d6d3.mp3",
  "where does the aeroplane travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_0af172d88350.mp3",
  "i have big wings, take off from a runway, and fly above the clouds! who am i?": "Assets/Audio/VoiceBoy/b_09b8b08b7058.mp3",
  "yes! that is a aeroplane! an aeroplane zooms high in the sky between countries!": "Assets/Audio/VoiceBoy/b_0e9cf499bd18.mp3",
  "hooray! it's a aeroplane!": "Assets/Audio/VoiceBoy/b_0868fdf39b3f.mp3",
  "great job! aeroplane travels high in the sky!": "Assets/Audio/VoiceBoy/b_248cfb807861.mp3",
  "hint: this vehicle travels high in the sky!": "Assets/Audio/VoiceBoy/b_4fc5c3de7fb7.mp3",
  "helicopter! a helicopter lifts straight up using spinning rotor blades!": "Assets/Audio/VoiceBoy/b_620305368ba3.mp3",
  "helicopter. a helicopter lifts straight up using spinning rotor blades!": "Assets/Audio/VoiceBoy/b_8bd7325f49de.mp3",
  "helicopters fly in the sky with spinning rotors. try air!": "Assets/Audio/VoiceBoy/b_954ca4a33956.mp3",
  "i have spinning blades on top and can hover in one spot in the sky! who am i?": "Assets/Audio/VoiceBoy/b_15773fa288f8.mp3",
  "where does the helicopter travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_4b4883ab25a9.mp3",
  "yes! that is a helicopter! a helicopter lifts straight up using spinning rotor blades!": "Assets/Audio/VoiceBoy/b_2ab9f8621ce1.mp3",
  "hooray! it's a helicopter!": "Assets/Audio/VoiceBoy/b_d82a3b6a2706.mp3",
  "great job! helicopter travels in the sky!": "Assets/Audio/VoiceBoy/b_0036fc21a5fc.mp3",
  "hint: this vehicle travels in the sky!": "Assets/Audio/VoiceBoy/b_cfe8477777da.mp3",
  "listen to the clue: i have spinning blades on top and can hover in one spot in the sky! who am i?": "Assets/Audio/VoiceBoy/b_3cd85bacdad8.mp3",
  "hot air balloon! a hot air balloon floats gently upward filled with warm air!": "Assets/Audio/VoiceBoy/b_337b20f213fd.mp3",
  "hot air balloon. a hot air balloon floats gently upward filled with warm air!": "Assets/Audio/VoiceBoy/b_c55b7710fbf3.mp3",
  "hot air balloons float high in the sky. try air!": "Assets/Audio/VoiceBoy/b_49c12ed25bba.mp3",
  "where does the hot air balloon travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_3f68b319647a.mp3",
  "yes! that is a hot air balloon! a hot air balloon floats gently upward filled with warm air!": "Assets/Audio/VoiceBoy/b_1f5f38f017a8.mp3",
  "hooray! it's a hot air balloon!": "Assets/Audio/VoiceBoy/b_a44ee173eaec.mp3",
  "great job! hot air balloon travels high up in the sky!": "Assets/Audio/VoiceBoy/b_701f6c357207.mp3",
  "hint: this vehicle travels high up in the sky!": "Assets/Audio/VoiceBoy/b_b94716b35566.mp3",
  "glider! a glider flies smoothly through the air with no loud engine!": "Assets/Audio/VoiceBoy/b_89f24cf71ce9.mp3",
  "glider. a glider flies smoothly through the air with no loud engine!": "Assets/Audio/VoiceBoy/b_039c30513e50.mp3",
  "i have long slender wings and soar silently on the wind in the sky! who am i?": "Assets/Audio/VoiceBoy/b_30d4ac709128.mp3",
  "gliders soar quietly in the sky. try air!": "Assets/Audio/VoiceBoy/b_da1d1f48841e.mp3",
  "where does the glider travel? drag it to land, water, or air!": "Assets/Audio/VoiceBoy/b_6fd3fafbf85e.mp3",
  "yes! that is a glider! a glider flies smoothly through the air with no loud engine!": "Assets/Audio/VoiceBoy/b_308ca0159e22.mp3",
  "hooray! it's a glider!": "Assets/Audio/VoiceBoy/b_bc50bab166c0.mp3",
  "listen to the clue: i have long slender wings and soar silently on the wind in the sky! who am i?": "Assets/Audio/VoiceBoy/b_534fe7aa2514.mp3",
  "hint: this vehicle travels smoothly in the sky!": "Assets/Audio/VoiceBoy/b_ee420c656c83.mp3",
  "great job! glider travels smoothly in the sky!": "Assets/Audio/VoiceBoy/b_51d0c39fe990.mp3",
  "zoom! an aeroplane flies high in the sky to faraway places!": "Assets/Audio/VoiceBoy/b_0206c0b7e018.mp3",
  "beep beep! the school bus carries children safely on land!": "Assets/Audio/VoiceBoy/b_1c25a2d4201f.mp3",
  "toby wants to cross the big blue ocean to visit an island! which vehicle should he ride?": "Assets/Audio/VoiceBoy/b_922baf1d2171.mp3",
  "ahoy! a big ship sails smoothly across the blue ocean!": "Assets/Audio/VoiceBoy/b_9067c0d9fcc8.mp3",
  "splash! a submarine dives safely beneath the waves!": "Assets/Audio/VoiceBoy/b_f23adc878fea.mp3",
  "ring-ring! riding a bicycle is fun and healthy!": "Assets/Audio/VoiceBoy/b_2d6b9ff0b7f7.mp3",
  "submarines travel underwater in the ocean!": "Assets/Audio/VoiceBoy/b_437587361d86.mp3",
  "a rescue team needs to land on a tiny hilltop where there is no runway. which vehicle helps?": "Assets/Audio/VoiceBoy/b_9eb3ab213b95.mp3",
  "you push the pedals to move a bicycle!": "Assets/Audio/VoiceBoy/b_c23dd89c1fd2.mp3",
  "hot air balloons float softly through the sky!": "Assets/Audio/VoiceBoy/b_d8e4a98b228a.mp3",
  "zoom into land world! drag each vehicle to where it travels.": "Assets/Audio/VoiceBoy/b_50ccbb03f9e4.mp3",
  "quiz time! choose the best picture answer for each transport question.": "Assets/Audio/VoiceBoy/b_bdf35d4d4406.mp3",
  "up, up and away in air world! drag each sky traveller to the clouds.": "Assets/Audio/VoiceBoy/b_8856860086a6.mp3",
  "what is the name of this vehicle?": "Assets/Audio/VoiceBoy/b_01b099fa26ee.mp3",
  "welcome to transport world! i'm toby! let's play!": "Assets/Audio/VoiceBoy/b_a230bcf99ae3.mp3",
  "tap a vehicle to hear it!": "Assets/Audio/VoiceBoy/b_5dd1ca70b590.mp3",
  "you are doing awesome!": "Assets/Audio/VoiceBoy/b_93a72c9c11f8.mp3",
  "excellent!": "Assets/Audio/VoiceBoy/b_7bc94b4aac76.mp3",
  "keep exploring with me!": "Assets/Audio/VoiceBoy/b_d8faa64bd67f.mp3",
  "well done!": "Assets/Audio/VoiceBoy/b_882aaff63d4f.mp3",
  "awesome!": "Assets/Audio/VoiceBoy/b_a755a6cad18b.mp3",
  "you guessed it!": "Assets/Audio/VoiceBoy/b_69af35d6ef18.mp3",
  "great choice!": "Assets/Audio/VoiceBoy/b_ea987b3645f1.mp3",
  "finish the earlier level first to unlock this one!": "Assets/Audio/VoiceBoy/b_8791a7a855c7.mp3"
};

// === icons.js ===
// Transport World - Reference-Matched 2D Play Store PNG Sprite Icons (v17)

const spr = (path, cls = 'ui-btn-sprite-icon', alt = '') =>
  `<img class="${cls}" src="${path}?v=18" alt="${alt}" draggable="false" />`;
const ICONS = {
  // Primary Top HUD & Button Coin Sprites (Assets/UI/icons/)
  home: spr('Assets/UI/Icons/icon_home.png', 'ui-coin-sprite', 'Home'),
  back: spr('Assets/UI/Icons/icon_back.png', 'ui-coin-sprite', 'Back'),
  sound: spr('Assets/UI/Icons/icon_sound.png', 'ui-coin-sprite', 'Sound'),
  play: spr('Assets/UI/Icons/icon_play.png', 'ui-btn-sprite-icon', 'Play'),
  learn: spr('Assets/UI/Icons/icon_bulb.png', 'ui-btn-sprite-icon', 'Learn'),
  trophy: spr('Assets/UI/Icons/icon_trophy.png', 'ui-btn-sprite-icon', 'Rewards'),
  settings: spr('Assets/UI/Icons/icon_gear.png', 'ui-btn-sprite-icon', 'Settings'),
  replay: spr('Assets/UI/Icons/icon_replay.png', 'ui-btn-sprite-icon', 'Replay'),

  // Reference Action Coin Buttons (Assets/UI/buttons/)
  close: spr('Assets/UI/Buttons/btn_close.png', 'ui-coin-sprite', 'Close'),
  check: spr('Assets/UI/Buttons/btn_check.png', 'ui-state-sprite', 'Correct'),
  wrong: spr('Assets/UI/Buttons/btn_wrong.png', 'ui-state-sprite', 'Try again'),
  arrowLeft: spr('Assets/UI/Buttons/btn_arrow_left.png', 'ui-arrow-sprite', 'Previous'),
  arrowRight: spr('Assets/UI/Buttons/btn_arrow_right.png', 'ui-arrow-sprite', 'Next'),

  // Stars & Category Zone Coin Sprites (Assets/UI/rewards/ & icons/)
  star: spr('Assets/UI/rewards/star_gold.png', 'ui-star-sprite', 'Star'),
  starEmpty: spr('Assets/UI/rewards/star_empty.png', 'ui-star-sprite empty', 'Empty Star'),
  land: spr('Assets/UI/Icons/icon_road.png', 'ui-zone-sprite', 'Land'),
  water: spr('Assets/UI/Icons/icon_wave.png', 'ui-zone-sprite', 'Water'),
  air: spr('Assets/UI/Icons/icon_cloud.png', 'ui-zone-sprite', 'Air'),

  // Rewards & Rosette Medals (Assets/UI/rewards/)
  trophyGold: spr('Assets/UI/rewards/trophy_gold.png', 'ui-reward-sprite', 'Trophy'),
  medalGold: spr('Assets/UI/rewards/medal_gold.png', 'ui-medal-sprite', 'Gold Medal'),
  medalSilver: spr('Assets/UI/rewards/medal_silver.png', 'ui-medal-sprite', 'Silver Medal'),
  medalBronze: spr('Assets/UI/rewards/medal_bronze.png', 'ui-medal-sprite', 'Bronze Medal'),

  // Decorations (Assets/UI/decorations/)
  flag: spr('Assets/UI/decorations/deco_flag.png', 'ui-deco-flag', 'Finish Flag'),

  // Secondary Coin Sprites
  lock: spr('Assets/UI/Icons/icon_lock.png', 'ui-mini-sprite', 'Locked'),
  flame: spr('Assets/UI/Icons/icon_flame.png', 'ui-mini-sprite', 'Streak'),
  bulb: spr('Assets/UI/Icons/icon_bulb.png', 'ui-mini-sprite', 'Hint'),
  music: spr('Assets/UI/Icons/icon_music.png', 'ui-mini-sprite', 'Music'),
  sfx: spr('Assets/UI/Icons/icon_sound.png', 'ui-mini-sprite', 'Effects'),
  voice: spr('Assets/UI/Icons/icon_voice.png', 'ui-mini-sprite', 'Voice'),
  medal: spr('Assets/UI/rewards/medal_gold.png', 'ui-mini-sprite', 'Medal'),

  // Crisp inline arrow & drag hand
  next: `<svg viewBox="0 0 28 28" width="22" height="22"><path d="M4.5 14h17" stroke="currentColor" stroke-width="3.8" stroke-linecap="round"/><path d="M14.5 6.8l7.4 7.2-7.4 7.2" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  hand: spr('Assets/UI/Icons/icon_play.png', 'ui-mini-sprite', 'Tap'),
};
const PLACE_ICONS = {
  HOME: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="10" y="21" width="28" height="21" rx="3" fill="#FFFFFF" stroke="#0F2A52" stroke-width="2.8"/><path d="M5 22L24 6l19 16" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="20" y="28" width="8" height="14" rx="1.6" fill="#FFD142" stroke="#0F2A52" stroke-width="2.2"/><rect x="13" y="25" width="5" height="5" rx="1" fill="#2B84F0" stroke="#0F2A52" stroke-width="1.8"/><rect x="30" y="25" width="5" height="5" rx="1" fill="#2B84F0" stroke="#0F2A52" stroke-width="1.8"/></svg>`,
  HOUSE: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="10" y="21" width="28" height="21" rx="3" fill="#FFFFFF" stroke="#0F2A52" stroke-width="2.8"/><path d="M5 22L24 6l19 16" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="20" y="28" width="8" height="14" rx="1.6" fill="#16A364" stroke="#0F2A52" stroke-width="2.2"/></svg>`,
  AIRPORT: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="5" y="25" width="38" height="16" rx="3" fill="#2B84F0" stroke="#0F2A52" stroke-width="2.5"/><rect x="18.5" y="9" width="11" height="16" fill="#FFFFFF" stroke="#0F2A52" stroke-width="2.5"/><path d="M15 9h18l-2.2 6.5H17.2L15 9z" fill="#0E87B8" stroke="#0F2A52" stroke-width="2.3"/><rect x="9.5" y="30.5" width="29" height="6.5" rx="1.6" fill="#FFFFFF" stroke="#0F2A52" stroke-width="1.8"/></svg>`,
  SCHOOL: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="6.5" y="19" width="35" height="22.5" rx="3" fill="#FFD142" stroke="#0F2A52" stroke-width="2.5"/><path d="M14.5 19L24 8.5 33.5 19" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="14.8" r="3.2" fill="#FFFFFF" stroke="#0F2A52" stroke-width="1.9"/><rect x="19.5" y="29" width="9" height="12.5" rx="1.6" fill="#FFFFFF" stroke="#0F2A52" stroke-width="2.2"/></svg>`,
  HARBOUR: `<svg viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="11.5" r="4.5" fill="#FFD142" stroke="#0F2A52" stroke-width="2.8"/><path d="M24 16v22.5M15.5 22h17M10.5 30c0 7.4 6.2 11.5 13.5 11.5S37.5 37.4 37.5 30" fill="none" stroke="#0F2A52" stroke-width="3.6" stroke-linecap="round"/></svg>`,
  ISLAND: `<svg viewBox="0 0 48 48" width="48" height="48"><ellipse cx="24" cy="38.5" rx="19" ry="5.5" fill="#0E87B8" stroke="#0F2A52" stroke-width="2.2"/><path d="M10.5 37.5c4-6.5 23-6.5 27 0z" fill="#FFD142" stroke="#0F2A52" stroke-width="2.3"/><path d="M23 33.5c0-8.5 2-15.5 5-20.5" fill="none" stroke="#8B5A2B" stroke-width="3.6" stroke-linecap="round"/><path d="M28 13c-6.5-3.2-12.5 0-14.5 4.2 4.2-1 9.2 0 14.5-4.2zm0 0c6.2-3.2 12.2 0 13.5 5.2-4.2-2-8.2-2-13.5-5.2zm0 0c-2.2-6.2 4.2-9.5 9.2-7.2-3.2 2-6.2 4-9.2 7.2z" fill="#16A364" stroke="#0F2A52" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
  CITY: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="6" y="18" width="12.5" height="23.5" rx="2" fill="#2B84F0" stroke="#0F2A52" stroke-width="2.4"/><rect x="18.5" y="8" width="13.5" height="33.5" rx="2" fill="#6B4CE6" stroke="#0F2A52" stroke-width="2.4"/><rect x="31.5" y="21.5" width="10.5" height="20" rx="2" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.4"/></svg>`,
  MOUNTAINS: `<svg viewBox="0 0 48 48" width="48" height="48"><path d="M3.5 41L19 12l13.5 29h-29z" fill="#16A364" stroke="#0F2A52" stroke-width="2.5" stroke-linejoin="round"/><path d="M18.5 41L32 16.5l12.5 24.5h-26z" fill="#0E87B8" stroke="#0F2A52" stroke-width="2.5" stroke-linejoin="round"/><path d="M19 12l-4.8 9.6 4.8-2.2 4.8 2.2L19 12z" fill="#FFFFFF" stroke="#0F2A52" stroke-width="1.9"/></svg>`,
  DOCK: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="5" y="30" width="38" height="11.5" rx="3" fill="#0E87B8" stroke="#0F2A52" stroke-width="2.4"/><rect x="7" y="19.5" width="34" height="6.5" rx="2" fill="#FFD142" stroke="#0F2A52" stroke-width="2.4"/><rect x="11.5" y="14" width="4.5" height="18" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.1"/><rect x="32" y="14" width="4.5" height="18" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.1"/></svg>`,
  'DEEP SEA': `<svg viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="24" r="18.5" fill="#0E87B8" stroke="#0F2A52" stroke-width="2.5"/><path d="M14.5 24c4.2-6.4 12.5-6.4 17.5 0-5 6.4-13.3 6.4-17.5 0z" fill="#FF5A45" stroke="#0F2A52" stroke-width="2.2"/><path d="M32 24l6.5-5.4v10.8L32 24z" fill="#FFD142" stroke="#0F2A52" stroke-width="2" stroke-linejoin="round"/><circle cx="19" cy="22.8" r="1.8" fill="#FFFFFF"/></svg>`,
  PARK: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="20.5" y="27" width="7" height="14.5" rx="1.6" fill="#B45309" stroke="#0F2A52" stroke-width="2.3"/><circle cx="24" cy="17.5" r="11.5" fill="#16A364" stroke="#0F2A52" stroke-width="2.5"/><circle cx="16.5" cy="21" r="7.5" fill="#22C55E" stroke="#0F2A52" stroke-width="2.3"/><circle cx="31.5" cy="21" r="7.5" fill="#22C55E" stroke="#0F2A52" stroke-width="2.3"/></svg>`,
  HOSPITAL: `<svg viewBox="0 0 48 48" width="48" height="48"><rect x="8.5" y="9.5" width="31" height="32" rx="4" fill="#FFFFFF" stroke="#0F2A52" stroke-width="2.5"/><path d="M20.8 15.5h6.4v5.5h5.5v6.4h-5.5v5.5h-6.4v-5.5h-5.5V21h5.5v-5.5z" fill="#FF5A45" stroke="#0F2A52" stroke-width="2" stroke-linejoin="round"/></svg>`,
  HILLTOP: `<svg viewBox="0 0 48 48" width="48" height="48"><path d="M4 41c6.5-17 33.5-17 40 0H4z" fill="#16A364" stroke="#0F2A52" stroke-width="2.5"/><ellipse cx="24" cy="26" rx="11.5" ry="4.5" fill="#334155" stroke="#0F2A52" stroke-width="2.3"/><path d="M20 23.6v4.8M28 23.6v4.8M20 26h8" stroke="#FFD147" stroke-width="2.3" stroke-linecap="round"/></svg>`,
};
function starsMarkup(count, total = 3) {
  let out = '';
  for (let i = 0; i < total; i++) {
    out += `<span class="star-svg ${i < count ? 'filled' : 'empty'}">${i < count ? ICONS.star : ICONS.starEmpty}</span>`;
  }
  return out;
}

// === audio.js ===
// Transport World - Web Audio SFX, Music & Natural Human Male Voice Engine (v34)

function normVoiceKey(text) {
  return String(text || '').replace(/\s+/g, ' ').trim().toLowerCase();
}

const MALE_VOICE_HINTS = [
  'andrew', 'brian', 'guy', 'ryan', 'prabhat', 'mark', 'david',
  'daniel', 'james', 'alex', 'fred', 'george', 'matthew', 'tom',
  'google uk english male', 'en-us-x-iom', 'en-us-x-tpd', 'en-gb-x-gbd',
  'male',
];

const FEMALE_VOICE_HINTS = [
  'zira', 'hazel', 'aria', 'jenny', 'samantha', 'victoria', 'karen',
  'moira', 'tessa', 'fiona', 'google uk english female', 'google us english',
  'female', 'susan', 'linda', 'heera', 'neerja',
];

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.voiceEnabled = true;
    this.bgmTimer = null;
    this.bgmStep = 0;

    // Voice playback sync & real-time lip-sync analyser state
    this.currentAudio = null;
    this.currentSfx = null;
    this.voiceTimer = null;
    this.voiceToken = 0;
    this.preferredMaleVoice = null;
    this.onSpeakingChange = null;
    this._speaking = false;
    this._speakStartMs = 0;
    this.analyser = null;
    this._freqData = null;
    this._connectedMedia = new WeakSet();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const pick = () => { this.preferredMaleVoice = this._findBestMaleVoice(); };
      pick();
      window.speechSynthesis.addEventListener?.('voiceschanged', pick);
    }
  }

  _findBestMaleVoice() {
    try {
      const voices = window.speechSynthesis.getVoices() || [];
      const english = voices.filter((v) => /^en/i.test(v.lang));
      if (!english.length) return null;
      let best = null;
      let bestScore = -999;
      for (const v of english) {
        const nm = `${v.name} ${v.voiceURI}`.toLowerCase();
        let score = 0;
        if (/^en-us/i.test(v.lang)) score += 3;
        if (/^en-gb|^en-in/i.test(v.lang)) score += 2;
        if (nm.includes('natural') || nm.includes('neural') || nm.includes('online')) score += 10;
        for (const h of MALE_VOICE_HINTS) {
          if (nm.includes(h)) score += 25;
        }
        for (const h of FEMALE_VOICE_HINTS) {
          if (nm.includes(h)) score -= 40;
        }
        if (score > bestScore) {
          bestScore = score;
          best = v;
        }
      }
      return best;
    } catch {
      return null;
    }
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  configure(settings) {
    this.musicEnabled = settings.music;
    this.sfxEnabled = settings.sfx;
    this.voiceEnabled = settings.voice;
    if (this.musicEnabled) {
      this.startMusic();
    } else {
      this.stopMusic();
    }
    if (!this.voiceEnabled) {
      this.stopVoice();
    }
  }

  _setSpeaking(active) {
    this._speaking = !!active;
    if (active) this._speakStartMs = performance.now();
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('toby-speaking', !!active);
    }
    if (typeof this.onSpeakingChange === 'function') {
      try { this.onSpeakingChange(!!active); } catch { /* ignore */ }
    }
  }

  isSpeaking() {
    return this._speaking;
  }

  _attachLipAnalyser(audioEl) {
    if (!audioEl || this._connectedMedia.has(audioEl)) return;
    // Skip Web Audio MediaElementSource on file:// WebViews where CORS/security can silence audio
    if (typeof location !== 'undefined' && location.protocol === 'file:') return;
    try {
      this.init();
      if (!this.ctx) return;
      if (!this.analyser) {
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 256;
        this.analyser.smoothingTimeConstant = 0.55;
        this._freqData = new Uint8Array(this.analyser.frequencyBinCount);
        this.analyser.connect(this.ctx.destination);
      }
      const src = this.ctx.createMediaElementSource(audioEl);
      src.connect(this.analyser);
      this._connectedMedia.add(audioEl);
    } catch {
      // Fall back cleanly to syllable rhythm envelope if analyser unavailable
    }
  }

  /**
   * Returns real-time speech loudness [0..1] for Toby's lip-sync animator!
   */
  getVoiceLevel() {
    if (!this._speaking) return 0;
    if (this.analyser && this._freqData && this.currentAudio && !this.currentAudio.paused) {
      try {
        this.analyser.getByteTimeDomainData(this._freqData);
        let sumSq = 0;
        for (let i = 0; i < this._freqData.length; i++) {
          const v = (this._freqData[i] - 128) / 128;
          sumSq += v * v;
        }
        const rms = Math.sqrt(sumSq / this._freqData.length);
        // Scale nicely so normal speech hits 0.15..0.95 and pauses drop below 0.08
        return Math.min(1, Math.max(0, rms * 5.6));
      } catch { /* fall through to rhythmic fallback */ }
    }
    // Natural syllable envelope fallback (AndroidTTS / file:// / speechSynthesis)
    const t = (performance.now() - this._speakStartMs) * 0.001;
    const wave = Math.abs(Math.sin(t * 10.5)) * 0.65 + Math.abs(Math.sin(t * 17.3 + 1.1)) * 0.35;
    const pauseGate = Math.sin(t * 3.1) > -0.62 ? 1.0 : 0.12;
    return Math.min(1, wave * pauseGate);
  }

  stopVoice() {
    this.voiceToken += 1;
    if (this.voiceTimer) {
      clearTimeout(this.voiceTimer);
      this.voiceTimer = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.onended = null;
        this.currentAudio.onerror = null;
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch { /* ignore */ }
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    }
    if (window.AndroidTTS && typeof window.AndroidTTS.stop === 'function') {
      try { window.AndroidTTS.stop(); } catch { /* ignore */ }
    }
    this._setSpeaking(false);
  }

  playTone(freq, duration = 0.16, type = 'sine', volume = 0.14, delay = 0) {
    if (!this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  playClick() {
    this.playTone(540, 0.08, 'triangle', 0.11);
    this.playTone(720, 0.07, 'sine', 0.06, 0.04);
  }

  playPickup() {
    this.playTone(390, 0.09, 'sine', 0.09);
    this.playTone(520, 0.09, 'sine', 0.07, 0.04);
  }

  playCorrect() {
    this.playTone(523.25, 0.14, 'triangle', 0.13, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.13, 0.09);
    this.playTone(783.99, 0.22, 'triangle', 0.15, 0.18);
  }

  playStar() {
    this.playTone(987.77, 0.12, 'sine', 0.11, 0);
    this.playTone(1318.5, 0.26, 'sine', 0.12, 0.08);
  }

  playWrong() {
    this.playTone(250, 0.15, 'sine', 0.08, 0);
    this.playTone(215, 0.18, 'sine', 0.07, 0.11);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.1, 0.2, 0.3, 0.44, 0.56];
    notes.forEach((n, i) => {
      this.playTone(n, i === notes.length - 1 ? 0.42 : 0.16, 'triangle', 0.14, times[i]);
    });
  }

  playVehicleSound(kind, delayMs = 0) {
    if (!this.sfxEnabled || !kind) return;
    const VALID_SFX = new Set([
      'car', 'bus', 'bicycle', 'motorcycle', 'truck', 'train',
      'boat', 'ship', 'ferry', 'submarine', 'sailboat',
      'aeroplane', 'helicopter', 'hot_air_balloon', 'glider',
    ]);
    const go = () => {
      if (this.currentSfx) {
        try { this.currentSfx.pause(); this.currentSfx.currentTime = 0; } catch { /* ignore */ }
        this.currentSfx = null;
      }
      if (VALID_SFX.has(kind)) {
        try {
          const sfx = new Audio(`Assets/Audio/VehicleSounds/${kind}.wav`);
          sfx.volume = 0.92;
          this.currentSfx = sfx;
          sfx.onended = () => { if (this.currentSfx === sfx) this.currentSfx = null; };
          sfx.play().catch(() => { this._playVehicleToneFallback(kind); });
          return;
        } catch {
          // Fall through to Web Audio tone fallback
        }
      }
      this._playVehicleToneFallback(kind);
    };
    if (delayMs > 0) {
      setTimeout(go, delayMs);
    } else {
      go();
    }
  }

  _playVehicleToneFallback(kind) {
    this.init();
    if (!this.ctx) return;
    switch (kind) {
      case 'car':
      case 'bus':
      case 'truck':
        this.playTone(420, 0.11, 'sawtooth', 0.055);
        this.playTone(420, 0.13, 'sawtooth', 0.055, 0.16);
        break;
      case 'bicycle':
        this.playTone(1480, 0.12, 'sine', 0.11);
        this.playTone(1975, 0.16, 'sine', 0.08, 0.05);
        break;
      default:
        this.playClick();
    }
  }

  startMusic() {
    if (!this.musicEnabled || this.bgmTimer) return;
    this.init();
    if (!this.ctx) return;
    const notes = [
      523.25, 0, 659.25, 0, 783.99, 659.25, 587.33, 0,
      493.88, 0, 587.33, 0, 659.25, 523.25, 440, 0,
      392.0, 0, 440.0, 0, 523.25, 0, 659.25, 0,
      587.33, 523.25, 493.88, 0, 523.25, 0, 0, 0,
    ];
    this.bgmTimer = setInterval(() => {
      if (!this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const f = notes[this.bgmStep % notes.length];
      this.bgmStep++;
      if (f > 0) {
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        // Gently duck BGM while Toby is speaking so his warm male voice stays crystal clear!
        const vol = this.currentAudio ? 0.012 : 0.026;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(vol, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      }
    }, 280);
  }

  stopMusic() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  /**
   * Speaks text using our pre-generated studio neural MALE voice MP3s when available
   * (100% offline, identical natural human male voice on web & Android APK!),
   * with synced onStart / onEnd callbacks and optional delayMs so SFX never overlap.
   */
  speak(text, opts = {}) {
    const { delayMs = 0, onStart = null, onEnd = null } = opts;
    this.stopVoice();
    if (!this.voiceEnabled || !text) {
      if (onEnd) setTimeout(onEnd, 600);
      return;
    }
    const myToken = this.voiceToken;

    const finishOnce = (() => {
      let called = false;
      return () => {
        if (called || myToken !== this.voiceToken) return;
        called = true;
        this.currentAudio = null;
        this._setSpeaking(false);
        if (onEnd) onEnd();
      };
    })();

    const run = () => {
      if (myToken !== this.voiceToken || !this.voiceEnabled) return;
      const key = normVoiceKey(text);
      const mp3 = typeof VOICE_MAP !== 'undefined' ? VOICE_MAP[key] : null;

      if (mp3) {
        try {
          const audio = new Audio(mp3);
          audio.volume = 0.96;
          this.currentAudio = audio;
          this._attachLipAnalyser(audio);
          audio.onplay = () => {
            if (myToken !== this.voiceToken) { audio.pause(); return; }
            this._setSpeaking(true);
            if (onStart) onStart();
          };
          audio.onended = finishOnce;
          audio.onerror = () => {
            if (myToken === this.voiceToken) {
              this.currentAudio = null;
              this._speakFallback(text, myToken, onStart, finishOnce);
            }
          };
          audio.play().catch(() => {
            if (myToken === this.voiceToken) {
              this.currentAudio = null;
              this._speakFallback(text, myToken, onStart, finishOnce);
            }
          });
          return;
        } catch {
          // Fall through to fallback
        }
      }
      this._speakFallback(text, myToken, onStart, finishOnce);
    };

    if (delayMs > 0) {
      this.voiceTimer = setTimeout(() => {
        this.voiceTimer = null;
        run();
      }, delayMs);
    } else {
      run();
    }
  }

  _speakFallback(text, myToken, onStart, finishOnce) {
    if (window.AndroidTTS && typeof window.AndroidTTS.speak === 'function') {
      try {
        this._setSpeaking(true);
        if (onStart) onStart();
        window.AndroidTTS.speak(String(text));
        const estMs = Math.max(1400, Math.min(6000, text.length * 68));
        this.voiceTimer = setTimeout(finishOnce, estMs);
        return;
      } catch { /* fallback to speechSynthesis */ }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        if (!this.preferredMaleVoice) this.preferredMaleVoice = this._findBestMaleVoice();
        if (this.preferredMaleVoice) utter.voice = this.preferredMaleVoice;
        utter.lang = this.preferredMaleVoice?.lang || 'en-US';
        utter.rate = 1.04;
        utter.pitch = 1.28; // Playful cartoon boy pitch fallback!
        utter.volume = 0.95;
        utter.onstart = () => {
          if (myToken !== this.voiceToken) return;
          this._setSpeaking(true);
          if (onStart) onStart();
        };
        utter.onend = finishOnce;
        utter.onerror = finishOnce;
        window.speechSynthesis.speak(utter);
        return;
      } catch { /* ignore */ }
    }
    finishOnce();
  }
}
const sound = new SoundEngine();

// === particles.js ===
// Transport World - Particle Effects Canvas (Confetti, Stars, Sparkles)

class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.raf = null;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    this.canvas.width = Math.max(1, w);
    this.canvas.height = Math.max(1, h);
  }

  burst(x, y, count = 42, colors = ['#facc15', '#22c55e', '#38bdf8', '#f472b6', '#fb923c', '#ffffff']) {
    const rect = this.canvas.getBoundingClientRect();
    const lx = x - rect.left;
    const ly = y - rect.top;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 3 + Math.random() * 8.5;
      const shapes = ['circle', 'rect', 'star'];
      this.particles.push({
        x: lx,
        y: ly,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 6 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        alpha: 1,
        life: 0,
        maxLife: 48 + Math.random() * 34,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.28,
        gravity: 0.16,
      });
    }
    this.startLoop();
  }

  celebrationRain() {
    const w = this.canvas.width;
    const rect = this.canvas.getBoundingClientRect();
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        this.burst(rect.left + w * (0.2 + Math.random() * 0.6), rect.top + this.canvas.height * (0.18 + Math.random() * 0.25), 34);
      }, i * 240);
    }
  }

  drawStar(ctx, size) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const outer = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      const inner = outer + Math.PI / 5;
      ctx.lineTo(Math.cos(outer) * size, Math.sin(outer) * size);
      ctx.lineTo(Math.cos(inner) * (size * 0.45), Math.sin(inner) * (size * 0.45));
    }
    ctx.closePath();
    ctx.fill();
  }

  startLoop() {
    if (this.raf) return;
    const step = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.alpha = Math.max(0, 1 - p.life / p.maxLife);

        this.ctx.save();
        this.ctx.globalAlpha = p.alpha;
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rot);
        this.ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
          this.ctx.fill();
        } else if (p.shape === 'rect') {
          this.ctx.fillRect(-p.size * 0.5, -p.size * 0.35, p.size, p.size * 0.7);
        } else {
          this.drawStar(this.ctx, p.size * 0.65);
        }
        this.ctx.restore();

        if (p.life >= p.maxLife) this.particles.splice(i, 1);
      }

      if (this.particles.length > 0) {
        this.raf = requestAnimationFrame(step);
      } else {
        this.raf = null;
      }
    };
    this.raf = requestAnimationFrame(step);
  }
}

// === state.js ===
// Transport World - Persistent Game State

const STORAGE_KEY = 'transport_world_save_v1';

const DEFAULT_STATE = {
  totalStars: 0,
  unlockedLevel: 1,
  levelStars: {},      // { 1: 3, 2: 2, ... }
  collected: [],       // array of vehicle ids
  badges: [],          // array of badge ids
  settings: {
    music: true,
    sfx: true,
    voice: true,
  },
};
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}
function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
function resetState() {
  const fresh = structuredClone(DEFAULT_STATE);
  saveState(fresh);
  return fresh;
}

// === world_fx.js ===
// Transport World - Interactive Living World FX Canvas (v47)
// Drifting clouds, sweeping lighthouse beam, soaring birds, sparkling waves,
// warm sunlit motes, and interactive tap ripples/puffs anywhere on open background!
class WorldFX {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.mode = 'splash';
    this.raf = null;
    this.t = 0;
    this.birds = [];
    this.sparkles = [];
    this.clouds = [];
    this.waves = [];
    this.tapFX = [];
    this.motes = [];
    this.resize();
    this.initEntities();
    window.addEventListener('resize', () => this.resize());
    this.start();
  }

  resize() {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    this.canvas.width = Math.max(1, w);
    this.canvas.height = Math.max(1, h);
  }

  setMode(mode) {
    this.mode = mode;
  }

  initEntities() {
    const w = this.canvas.width || 1280;
    const h = this.canvas.height || 720;

    // Soft layered clouds drifting slowly across the upper sky
    this.clouds = Array.from({ length: 5 }, (_, i) => ({
      x: (i / 5) * w + Math.random() * 120,
      y: h * (0.06 + (i % 3) * 0.085),
      scale: 0.65 + Math.random() * 0.65,
      speed: 0.14 + Math.random() * 0.16,
      alpha: 0.22 + Math.random() * 0.16,
    }));

    // Flapping seagulls
    this.birds = Array.from({ length: 5 }, () => ({
      x: Math.random() * w,
      y: h * (0.08 + Math.random() * 0.2),
      speed: 0.45 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      size: 4.5 + Math.random() * 3.5,
    }));

    // Sparkling sunlit water glints (right harbour bay on splash, full ocean on water)
    this.sparkles = Array.from({ length: 28 }, () => ({
      rx: Math.random(),
      ry: Math.random(),
      phase: Math.random() * Math.PI * 2,
      size: 1.6 + Math.random() * 2.5,
    }));

    // Gentle sunlit floating motes
    this.motes = Array.from({ length: 14 }, () => ({
      rx: Math.random(),
      ry: Math.random(),
      vx: 0.08 + Math.random() * 0.12,
      vy: -0.05 - Math.random() * 0.08,
      phase: Math.random() * Math.PI * 2,
      r: 1.6 + Math.random() * 2.2,
    }));

    // Subtle moving horizontal wave streaks on right bay
    this.waves = Array.from({ length: 9 }, (_, i) => ({
      rx: Math.random(),
      ry: 0.56 + (i / 9) * 0.36,
      len: 28 + Math.random() * 44,
      speed: 0.2 + Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  /** Spawns joyful tap feedback (cloud puff in sky, ripple in sea, sun sparkle on road). */
  spawnTapFX(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const isSky = y < h * 0.44;
    const isWater = (this.mode === 'water' && y >= h * 0.42) || (this.mode === 'splash' && x > w * 0.52 && y > h * 0.46);

    if (isWater) {
      // Two expanding ocean ripple rings + splash droplets
      for (let i = 0; i < 2; i++) {
        this.tapFX.push({ kind: 'ripple', x, y, r: 6 + i * 6, maxR: 54 + i * 18, life: 0, maxLife: 48 + i * 10 });
      }
      for (let i = 0; i < 8; i++) {
        const ang = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
        this.tapFX.push({
          kind: 'dot', x, y,
          vx: Math.cos(ang) * (1.8 + Math.random() * 2.2),
          vy: Math.sin(ang) * (1.4 + Math.random() * 1.6) - 1.5,
          r: 3 + Math.random() * 2.5,
          color: i % 2 === 0 ? '#FFFFFF' : '#7CEEFF',
          life: 0, maxLife: 34,
        });
      }
    } else if (isSky) {
      // Soft cloud puff burst + golden star sparks
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6;
        this.tapFX.push({
          kind: 'puff', x: x + Math.cos(ang) * 8, y: y + Math.sin(ang) * 5,
          vx: Math.cos(ang) * 0.85, vy: Math.sin(ang) * 0.55 - 0.3,
          r: 9 + Math.random() * 7, life: 0, maxLife: 40,
        });
      }
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + 0.5;
        this.tapFX.push({
          kind: 'dot', x, y,
          vx: Math.cos(ang) * 2.4, vy: Math.sin(ang) * 2.0,
          r: 3.2, color: '#FFE066', life: 0, maxLife: 32,
        });
      }
    } else {
      // Cheerful golden road sparkles
      for (let i = 0; i < 10; i++) {
        const ang = (Math.PI * 2 * i) / 10;
        const spd = 1.6 + Math.random() * 2.2;
        this.tapFX.push({
          kind: 'dot', x, y,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 0.9,
          r: 2.8 + Math.random() * 2.2,
          color: i % 2 === 0 ? '#FFD43B' : '#FFFFFF',
          life: 0, maxLife: 34,
        });
      }
    }
  }

  drawCloud(c) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);
    ctx.globalAlpha = c.alpha;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.arc(26, -8, 32, 0, Math.PI * 2);
    ctx.arc(58, -2, 26, 0, Math.PI * 2);
    ctx.arc(30, 10, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawBird(b) {
    const ctx = this.ctx;
    const flap = Math.sin(this.t * 0.11 + b.phase) * b.size * 0.65;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.strokeStyle = 'rgba(20, 48, 86, 0.42)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-b.size * 1.4, -flap);
    ctx.quadraticCurveTo(-b.size * 0.5, -b.size * 0.7, 0, 0);
    ctx.quadraticCurveTo(b.size * 0.5, -b.size * 0.7, b.size * 1.4, -flap);
    ctx.stroke();
    ctx.restore();
  }

  drawLighthouseBeam(w, h) {
    const ctx = this.ctx;
    // Matches the red-and-cream striped lighthouse lantern on the right cliff of the new splash_bg.jpg!
    const lx = w * 0.903;
    const ly = h * 0.312;
    const sweep = Math.sin(this.t * 0.018);
    const angle = sweep * 0.42;
    ctx.save();
    ctx.translate(lx, ly);
    const glow = 0.22 + 0.14 * Math.abs(Math.cos(this.t * 0.018));
    // Warm lantern core glow
    const cg = ctx.createRadialGradient(0, 0, 1, 0, 0, Math.max(26, w * 0.03));
    cg.addColorStop(0, `rgba(255, 246, 178, ${glow + 0.25})`);
    cg.addColorStop(0.5, `rgba(255, 232, 132, ${glow * 0.6})`);
    cg.addColorStop(1, 'rgba(255, 232, 132, 0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(26, w * 0.03), 0, Math.PI * 2);
    ctx.fill();

    // Sweeping soft light cone across the sunny harbour sky
    const beamLen = w * 0.28;
    const grad = ctx.createLinearGradient(0, 0, -beamLen, 0);
    grad.addColorStop(0, `rgba(255, 248, 190, ${glow})`);
    grad.addColorStop(1, 'rgba(255, 248, 190, 0)');
    ctx.rotate(angle);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-beamLen, -h * 0.055);
    ctx.lineTo(-beamLen, h * 0.055);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  start() {
    if (this.raf) return;
    const tick = () => {
      this.t++;
      const w = this.canvas.width;
      const h = this.canvas.height;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, w, h);

      // 1. Soft sunlit drifting clouds (splash & air & land)
      if (this.mode !== 'water') {
        for (const c of this.clouds) {
          c.x += c.speed;
          if (c.x - 100 > w) c.x = -120;
          this.drawCloud(c);
        }
      }

      // 2. Warm rotating lighthouse glow & beam on coastal Home/Menu scene!
      if (this.mode === 'splash') {
        this.drawLighthouseBeam(w, h);
      }

      // 3. Cheerful soaring birds
      if (this.mode !== 'water') {
        for (const b of this.birds) {
          b.x += b.speed;
          b.y += Math.sin(this.t * 0.025 + b.phase) * 0.22;
          if (b.x > w + 40) b.x = -40;
          this.drawBird(b);
        }
      }

      // 4. Shimmering wave streaks & sparkling water glints
      if (this.mode === 'water' || this.mode === 'splash') {
        const minX = this.mode === 'splash' ? w * 0.54 : 0;
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        for (const wv of this.waves) {
          const x = minX + ((wv.rx * w + this.t * wv.speed) % Math.max(100, w - minX));
          const y = wv.ry * h + Math.sin(this.t * 0.03 + wv.phase) * 3;
          ctx.globalAlpha = 0.22 + 0.22 * Math.sin(this.t * 0.04 + wv.phase);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + wv.len * 0.5, y - 4, x + wv.len, y);
          ctx.stroke();
        }
        ctx.restore();

        for (const s of this.sparkles) {
          const sx = this.mode === 'splash' ? w * (0.56 + s.rx * 0.43) : s.rx * w;
          const sy = h * (0.5 + s.ry * 0.47);
          const glow = 0.14 + 0.65 * Math.abs(Math.sin(this.t * 0.045 + s.phase));
          ctx.save();
          ctx.globalAlpha = glow;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 5. Gentle sunlit floating motes
      for (const m of this.motes) {
        const mx = ((m.rx * w + this.t * m.vx * 2) % w + w) % w;
        const my = ((m.ry * h + this.t * m.vy * 1.4) % h + h) % h;
        const a = 0.16 + 0.22 * Math.abs(Math.sin(this.t * 0.02 + m.phase));
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = '#FFF9D6';
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 6. Interactive tap ripples, cloud puffs & golden sparkles!
      for (let i = this.tapFX.length - 1; i >= 0; i--) {
        const fx = this.tapFX[i];
        fx.life++;
        const p = fx.life / fx.maxLife;
        if (p >= 1) {
          this.tapFX.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = 1 - p;
        if (fx.kind === 'ripple') {
          fx.r += (fx.maxR - fx.r) * 0.12;
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2.6 * (1 - p);
          ctx.beginPath();
          ctx.ellipse(fx.x, fx.y, fx.r, fx.r * 0.42, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else if (fx.kind === 'puff') {
          fx.x += fx.vx;
          fx.y += fx.vy;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(fx.x, fx.y, fx.r * (0.8 + p * 0.5), 0, Math.PI * 2);
          ctx.fill();
        } else {
          fx.x += fx.vx;
          fx.y += fx.vy;
          fx.vy += 0.08;
          ctx.fillStyle = fx.color;
          ctx.beginPath();
          ctx.arc(fx.x, fx.y, fx.r * (1 - p * 0.35), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
}

// === toby_animator.js ===
// Transport World - Toby Alive Animator (v42)
// Simultaneous REAL eye blinking (3-stage Pixar blink) + REAL-TIME audio lip-sync!
// Renders tiny preloaded overlay <img> layers once and toggles ONLY CSS opacity:
// -> 0.0ms instant frame swaps, ZERO flicker, ZERO net::ERR_ABORTED!


const OV_BASE = 'Assets/Characters/Toby/Overlays';

// Exact percentage coordinates inside each 1024x1024 (1:1) Toby pose
const OVERLAY_META = {
  happy: {
    eyes:  { left: 39.84375, top: 21.875,   width: 18.1640625, height: 8.7890625 },
    mouth: { left: 43.5546875, top: 30.078125, width: 11.71875,   height: 6.640625 },
    mouthFiles: {
      closed: `${OV_BASE}/happy_mouth_closed.png`,
      mid:    `${OV_BASE}/happy_mouth_mid.png`,
      o:      `${OV_BASE}/happy_mouth_o.png`,
    },
    eyeFiles: {
      half:  `${OV_BASE}/happy_eyes_half.png`,
      blink: `${OV_BASE}/happy_eyes_blink.png`,
    },
  },
  pointing_right: {
    eyes:  { left: 36.9140625, top: 21.875,   width: 18.1640625, height: 8.7890625 },
    mouth: { left: 40.625,     top: 30.078125, width: 11.71875,   height: 6.640625 },
    mouthFiles: {
      closed: `${OV_BASE}/pointing_right_mouth_closed.png`,
      mid:    `${OV_BASE}/pointing_right_mouth_mid.png`,
      o:      `${OV_BASE}/pointing_right_mouth_o.png`,
    },
    eyeFiles: {
      half:  `${OV_BASE}/pointing_right_eyes_half.png`,
      blink: `${OV_BASE}/pointing_right_eyes_blink.png`,
    },
  },
  pointing_left: {
    eyes:  { left: 44.921875, top: 21.875,   width: 18.1640625, height: 8.7890625 },
    mouth: { left: 47.65625,  top: 30.078125, width: 11.71875,   height: 6.640625 },
    mouthFiles: {
      closed: `${OV_BASE}/pointing_left_mouth_closed.png`,
      mid:    `${OV_BASE}/pointing_left_mouth_mid.png`,
      o:      `${OV_BASE}/pointing_left_mouth_o.png`,
    },
    eyeFiles: {
      half:  `${OV_BASE}/pointing_left_eyes_half.png`,
      blink: `${OV_BASE}/pointing_left_eyes_blink.png`,
    },
  },
  thinking: {
    eyes:  { left: 41.6015625, top: 21.6796875, width: 18.1640625, height: 8.7890625 },
    mouth: { left: 45.703125,  top: 30.6640625, width: 9.375,      height: 4.4921875 },
    mouthFiles: {
      mid:  `${OV_BASE}/thinking_mouth_mid.png`,
      o:    `${OV_BASE}/thinking_mouth_o.png`,
      open: `${OV_BASE}/thinking_mouth_open.png`,
    },
    eyeFiles: {
      half:  `${OV_BASE}/thinking_eyes_half.png`,
      blink: `${OV_BASE}/thinking_eyes_blink.png`,
    },
  },
  victory: {
    eyes:  { left: 42.1875,   top: 19.3359375, width: 19.7265625, height: 9.375 },
    mouth: { left: 46.2890625, top: 28.125,    width: 13.0859375, height: 7.421875 },
    mouthFiles: {
      closed: `${OV_BASE}/victory_mouth_closed.png`,
      mid:    `${OV_BASE}/victory_mouth_mid.png`,
      o:      `${OV_BASE}/victory_mouth_o.png`,
    },
    eyeFiles: {
      half:  `${OV_BASE}/victory_eyes_half.png`,
      blink: `${OV_BASE}/victory_eyes_blink.png`,
    },
  },
};

function poseKeyFromSrc(src = '') {
  const s = String(src).toLowerCase();
  if (s.includes('thinking')) return 'thinking';
  if (s.includes('victory') || s.includes('surprised')) return 'victory';
  if (s.includes('pointing_left')) return 'pointing_left';
  if (s.includes('pointing_right') || s.includes('talking')) return 'pointing_right';
  return 'happy';
}

const POSE_SEQUENCES = {
  idle:         { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-idle' },
  walking:      { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-idle' },
  talking:      { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-idle' },
  explaining:   { frames: [TOBY_SPRITES.pointingRight], interval: 0, cls: 'toby-motion-idle' },
  pointing:     { frames: [TOBY_SPRITES.pointingRight], interval: 0, cls: 'toby-motion-idle' },
  thinking:     { frames: [TOBY_SPRITES.thinking], interval: 0, cls: 'toby-motion-think' },
  hint:         { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-encourage' },
  encourage:    { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-encourage' },
  happy:        { frames: [TOBY_SPRITES.happy],    interval: 0, cls: 'toby-motion-idle' },
  joy_jump:     { frames: [TOBY_SPRITES.victory],  interval: 0, cls: 'toby-motion-joy-jump' },
  victory:      { frames: [TOBY_SPRITES.victory],  interval: 0, cls: 'toby-motion-victory-jump' },
  surprised:    { frames: [TOBY_SPRITES.victory],  interval: 0, cls: 'toby-motion-joy-jump' },
};

// Keep strong JS references to all base poses & overlays so browser never garbage-collects decoded bitmaps
const _preloadCache = [];
Object.values(TOBY_SPRITES).forEach((src) => {
  const i = new Image();
  i.src = src;
  _preloadCache.push(i);
});
Object.values(OVERLAY_META).forEach((m) => {
  for (const url of [m.eyeFiles.half, m.eyeFiles.blink, ...Object.values(m.mouthFiles)]) {
    if (!url) continue;
    const i = new Image();
    i.src = url;
    _preloadCache.push(i);
  }
});

let animTimers = [];
let blinkTimeouts = [];
let lipRafId = null;
let lastVisemeChange = 0;
let lastViseme = 'rest';
let visemeStep = 0;
function clearTobyAnimations() {
  animTimers.forEach((id) => clearInterval(id));
  blinkTimeouts.forEach((id) => clearTimeout(id));
  animTimers = [];
  blinkTimeouts = [];
  if (lipRafId) {
    cancelAnimationFrame(lipRafId);
    lipRafId = null;
  }
}

function trackTimeout(fn, ms) {
  const id = setTimeout(() => {
    blinkTimeouts = blinkTimeouts.filter((t) => t !== id);
    fn();
  }, ms);
  blinkTimeouts.push(id);
  return id;
}

function overlayMarkup(pk) {
  const meta = OVERLAY_META[pk] || OVERLAY_META.happy;
  const eStyle = `left:${meta.eyes.left}%;top:${meta.eyes.top}%;width:${meta.eyes.width}%;height:${meta.eyes.height}%;opacity:0;`;
  const mStyle = `left:${meta.mouth.left}%;top:${meta.mouth.top}%;width:${meta.mouth.width}%;height:${meta.mouth.height}%;opacity:0;`;
  const eyes = [
    `<img class="toby-overlay toby-ov-eye" data-eye="half" src="${meta.eyeFiles.half}" alt="" aria-hidden="true" draggable="false" style="${eStyle}" />`,
    `<img class="toby-overlay toby-ov-eye" data-eye="blink" src="${meta.eyeFiles.blink}" alt="" aria-hidden="true" draggable="false" style="${eStyle}" />`,
  ].join('');
  const mouths = Object.entries(meta.mouthFiles)
    .map(([shape, url]) => `<img class="toby-overlay toby-ov-mouth" data-mouth="${shape}" src="${url}" alt="" aria-hidden="true" draggable="false" style="${mStyle}" />`)
    .join('');
  return `<div class="toby-ov-layer">${eyes}${mouths}</div>`;
}

function rebuildOverlays(actor, pk) {
  if (!actor || actor.dataset.poseKey === pk && actor.querySelector('.toby-ov-layer')) return;
  actor.dataset.poseKey = pk;
  const rig = actor.querySelector('.toby-rig');
  if (!rig) return;
  rig.querySelector('.toby-ov-layer')?.remove();
  rig.insertAdjacentHTML('beforeend', overlayMarkup(pk));
}

function showEyeShape(actor, shape) {
  actor.querySelectorAll('.toby-ov-eye').forEach((el) => {
    el.style.opacity = el.dataset.eye === shape ? '1' : '0';
  });
}

function showMouthShape(actor, shape) {
  actor.querySelectorAll('.toby-ov-mouth').forEach((el) => {
    el.style.opacity = (shape !== 'rest' && el.dataset.mouth === shape) ? '1' : '0';
  });
}

/**
 * External helper whenever app.js changes Toby's pose (hint, hover, tap, drag).
 */
function setTobyPoseSrc(imgOrActor, newSrc) {
  if (!imgOrActor || !newSrc) return;
  const actor = imgOrActor.classList?.contains('toby-actor')
    ? imgOrActor
    : imgOrActor.closest?.('.toby-actor');
  const img = actor ? actor.querySelector('.toby-frame') : imgOrActor;
  if (!img) return;
  const pk = poseKeyFromSrc(newSrc);
  if (img.getAttribute('src') !== newSrc) {
    img.setAttribute('src', newSrc);
  }
  if (actor) {
    rebuildOverlays(actor, pk);
    showEyeShape(actor, 'open');
    showMouthShape(actor, lastViseme);
  }
}

/**
 * Triggers a clean ONE-SHOT expressive action on Toby without any shaking:
 *   'joy_jump'  -> cheering arms-up Joy Jump with synced shrinking shadow!
 *   'encourage' -> warm smiling thumbs-up approving nod on wrong answers!
 *   'thinking'  -> calm thoughtful hand-on-chin pause!
 *   'idle'      -> calm standing smile with eye blinking!
 */
function triggerTobyAction(actorOrImg, action = 'encourage') {
  if (!actorOrImg) return;
  const actor = actorOrImg.classList?.contains('toby-actor')
    ? actorOrImg
    : actorOrImg.closest?.('.toby-actor');
  if (!actor) return;
  const rig = actor.querySelector('.toby-rig');
  const shadow = actor.querySelector('.toby-shadow');
  if (!rig) return;

  const seq = POSE_SEQUENCES[action] || POSE_SEQUENCES.idle;
  setTobyPoseSrc(actor, seq.frames[0]);

  // Clear previous motion classes and force reflow so one-shot actions replay cleanly
  const motionClasses = [
    'toby-motion-idle', 'toby-motion-think', 'toby-motion-joy-jump',
    'toby-motion-victory-jump', 'toby-motion-encourage',
  ];
  rig.classList.remove(...motionClasses);
  if (shadow) shadow.classList.remove('toby-shadow-jump', 'toby-shadow-victory');
  void rig.offsetWidth;
  rig.classList.add(seq.cls);
  if (shadow) {
    if (action === 'joy_jump' || action === 'surprised') shadow.classList.add('toby-shadow-jump');
    if (action === 'victory') shadow.classList.add('toby-shadow-victory');
  }

  // Smoothly return one-shot actions back to calm idle breathing once finished
  if (action === 'joy_jump' || action === 'encourage' || action === 'surprised') {
    trackTimeout(() => {
      if (!document.body.contains(rig)) return;
      rig.classList.remove('toby-motion-joy-jump', 'toby-motion-encourage');
      if (shadow) shadow.classList.remove('toby-shadow-jump');
      rig.classList.add('toby-motion-idle');
    }, action === 'encourage' ? 1050 : 1200);
  }
}

function performBlink(actor, isDoubleSecond = false, onDone = null) {
  if (!document.body.contains(actor)) return;
  showEyeShape(actor, 'half');
  trackTimeout(() => {
    if (!document.body.contains(actor)) return;
    showEyeShape(actor, 'blink');
    trackTimeout(() => {
      if (!document.body.contains(actor)) return;
      showEyeShape(actor, 'half');
      trackTimeout(() => {
        if (!document.body.contains(actor)) return;
        showEyeShape(actor, 'open');
        if (!isDoubleSecond && Math.random() < 0.24) {
          trackTimeout(() => performBlink(actor, true, onDone), 130);
        } else if (onDone) {
          onDone();
        }
      }, 50);
    }, isDoubleSecond ? 95 : 120);
  }, 50);
}

function startLipSyncLoop() {
  if (lipRafId) cancelAnimationFrame(lipRafId);

  const tick = (now) => {
    const actors = document.querySelectorAll('.toby-actor[data-pose-key]');
    if (!actors.length) {
      lipRafId = null;
      return;
    }

    const speaking = sound.isSpeaking ? sound.isSpeaking() : document.body.classList.contains('toby-speaking');
    if (now - lastVisemeChange >= 68) {
      lastVisemeChange = now;
      if (speaking) {
        const lvl = sound.getVoiceLevel ? sound.getVoiceLevel() : 0.45;
        visemeStep += 1;
        if (lvl < 0.085) {
          lastViseme = 'closed';
        } else if (lvl < 0.28) {
          lastViseme = visemeStep % 4 === 0 ? 'o' : 'mid';
        } else if (lvl < 0.52) {
          lastViseme = visemeStep % 5 === 0 ? 'o' : (visemeStep % 2 === 0 ? 'open' : 'mid');
        } else {
          lastViseme = visemeStep % 6 === 0 ? 'o' : 'open';
        }
      } else {
        lastViseme = 'rest';
      }
      actors.forEach((a) => {
        if (document.body.contains(a)) showMouthShape(a, lastViseme);
      });
    }

    lipRafId = requestAnimationFrame(tick);
  };
  lipRafId = requestAnimationFrame(tick);
}

/**
 * Renders Toby with a strictly 1:1 .toby-rig so eyes & mouth stay 0.0px locked!
 */
function renderToby(state = 'idle', sizeClass = 'toby-md', extraId = '') {
  const seq = POSE_SEQUENCES[state] || POSE_SEQUENCES.idle;
  const firstFrame = seq.frames[0];
  const pk = poseKeyFromSrc(firstFrame);
  const shCls = state === 'joy_jump' || state === 'surprised'
    ? 'toby-shadow-jump'
    : state === 'victory'
      ? 'toby-shadow-victory'
      : '';
  return `
    <div class="toby-actor ${sizeClass}" ${extraId ? `id="${extraId}"` : ''} data-toby-state="${state}" data-pose-key="${pk}">
      <div class="toby-platform" aria-hidden="true"></div>
      <div class="toby-shadow ${shCls}" aria-hidden="true"></div>
      <div class="toby-rig ${seq.cls}">
        <img class="toby-frame" src="${firstFrame}" alt="Toby" draggable="false" />
        ${overlayMarkup(pk)}
      </div>
    </div>
  `;
}

/**
 * Mounts pose cycling, simultaneous zero-abort eye blinking, AND real-time lip-sync!
 */
function mountTobyAnimations(root = document) {
  clearTobyAnimations();
  root.querySelectorAll('.toby-actor[data-toby-state]').forEach((actor) => {
    const state = actor.dataset.tobyState;
    const seq = POSE_SEQUENCES[state] || POSE_SEQUENCES.idle;
    const img = actor.querySelector('.toby-frame');
    if (!img) return;
    rebuildOverlays(actor, poseKeyFromSrc(img.getAttribute('src') || ''));

    // 1. Subtle pose cycling (when sequence has > 1 frame)
    if (seq.frames.length > 1) {
      let idx = 0;
      const timer = setInterval(() => {
        if (!document.body.contains(actor)) {
          clearInterval(timer);
          return;
        }
        idx = (idx + 1) % seq.frames.length;
        setTobyPoseSrc(actor, seq.frames[idx]);
      }, seq.interval);
      animTimers.push(timer);
    }

    // 2. Simultaneous independent eye blinking
    const scheduleBlink = (delayMs) => {
      trackTimeout(() => {
        if (!document.body.contains(actor)) return;
        performBlink(actor, false, () => scheduleBlink(2100 + Math.random() * 2100));
      }, delayMs);
    };
    scheduleBlink(850 + Math.random() * 650);
  });

  // 3. Real-time audio lip-sync loop
  startLipSyncLoop();
}

// === app.js ===
// Transport World - Main Game Application & Screen Controller







const bgLayer = document.getElementById('bg-layer');
const bgActorsLayer = document.getElementById('bg-actors-layer');
const screenRoot = document.getElementById('screen-root');
const dragGhost = document.getElementById('drag-ghost');
const feedbackOverlay = document.getElementById('feedback-overlay');
const settingsModal = document.getElementById('settings-modal');
const particles = new ParticleSystem(document.getElementById('particles-canvas'));
const worldFX = new WorldFX(document.getElementById('world-fx-canvas'));

let state = loadState();
sound.configure(state.settings);

// Session state
let currentLevel = null;
let sessionQueue = [];
let sessionIndex = 0;
let sessionMistakes = 0;
let currentStreak = 0;
let questionHadMistake = false;
let lastAnswerSlot = -1;
let answerSlotCounts = [0, 0, 0];
let lastLevelSignatures = {};
let lastQuestionSlot = {};
let activeHintText = '';
let activeSoundKey = '';
let matchSelectedVehicle = null;
let matchCompletedIds = new Set();
let activeExploreWorld = 'land';
let activeExploreVehicleId = 'car';
let dragState = null;
let taskLocked = false;
let clickedWrongIds = new Set();
let lastOptionTapAt = 0;

function canAcceptOptionTap(optionId = null) {
  const now = Date.now();
  if (taskLocked) return false;
  if (now - lastOptionTapAt < 360) return false;
  if (optionId && clickedWrongIds.has(optionId)) return false;
  lastOptionTapAt = now;
  return true;
}

function lockCurrentTaskOptions() {
  taskLocked = true;
  screenRoot.querySelectorAll('.options-row, .options-stack, .drop-zones, .match-board, #drag-vehicle').forEach((el) => {
    el.classList.add('options-locked');
  });
}

const TOBY_CHEERS = [
  'You are doing awesome!',
  'Keep exploring with me!',
  'Tap a vehicle to hear it!',
  'Every star makes you shine!',
  'Let us learn together!',
];

function getTobySrc(pose = 'idle') {
  return TOBY_SPRITES[pose] || TOBY_SPRITES.happy;
}

function tobyImg(pose = 'idle', anim = 'idle', cls = 'toby-sprite') {
  const size = cls.includes('hero') ? 'toby-lg'
    : cls.includes('complete') ? 'toby-lg'
    : cls.includes('fb-') ? 'toby-fb'
    : cls === '' ? 'toby-sm'
    : 'toby-md';
  return renderToby(anim || pose, size);
}

let bgActorsMounted = false;

function setMenuBgActorsVisible(visible) {
  if (!bgActorsLayer) return;
  if (visible && !bgActorsMounted) {
    bgActorsMounted = true;
    bgActorsLayer.innerHTML = '';

    // Tap ANYWHERE on open sky / ocean / road for joyful ripples, cloud puffs & sun sparkles!
    document.getElementById('app')?.addEventListener('pointerdown', (e) => {
      if (bgActorsLayer.classList.contains('hidden')) return;
      if (e.target.closest('button, .hero-vehicle-board, .world-card, .level-card, .toby-actor, .modal-card, .feedback-card, .home-status-bar, .top-bar, .rewards-board-frame, .level-board-frame, .logo-badge')) return;
      sound.init();
      sound.playTone(e.clientY < window.innerHeight * 0.45 ? 880 : 620, 0.07, 'sine', 0.045);
      worldFX.spawnTapFX(e.clientX, e.clientY);
    });

    // Calm 2.5D mouse parallax on desktop/laptops (gentle ±5px depth shift)
    document.getElementById('app')?.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (bgActorsLayer.classList.contains('hidden')) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * -10;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * -6;
      bgLayer.style.transform = `scale(1.03) translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
    });
  }
  bgActorsLayer.classList.toggle('hidden', !visible);
  if (!visible && bgLayer) {
    bgLayer.style.transform = '';
  }
}

function setBackground(url) {
  bgLayer.style.backgroundImage = '';
  const appEl = document.getElementById('app');
  appEl.classList.remove('world-land', 'world-water', 'world-air', 'world-splash', 'world-poster');
  if (url.includes('splash_poster_bg')) {
    worldFX.setMode('splash');
    appEl.classList.add('world-poster');
    setMenuBgActorsVisible(true);
  } else if (url.includes('LandWorld')) {
    worldFX.setMode('land');
    appEl.classList.add('world-land');
    setMenuBgActorsVisible(false);
  } else if (url.includes('WaterWorld')) {
    worldFX.setMode('water');
    appEl.classList.add('world-water');
    setMenuBgActorsVisible(false);
  } else if (url.includes('AirWorld')) {
    worldFX.setMode('air');
    appEl.classList.add('world-air');
    setMenuBgActorsVisible(false);
  } else {
    worldFX.setMode('splash');
    appEl.classList.add('world-splash');
    setMenuBgActorsVisible(true);
  }
}

function launchFloatingStar(originEl) {
  const target = document.querySelector('.star-pill');
  if (!target) return;
  const oRect = originEl ? originEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
  const tRect = target.getBoundingClientRect();
  const star = document.createElement('div');
  star.className = 'floating-star';
  star.innerHTML = ICONS.star;
  star.style.left = `${oRect.left + oRect.width / 2}px`;
  star.style.top = `${oRect.top + oRect.height / 2}px`;
  document.body.appendChild(star);
  requestAnimationFrame(() => {
    star.style.left = `${tRect.left + tRect.width / 2}px`;
    star.style.top = `${tRect.top + tRect.height / 2}px`;
    star.style.transform = 'translate(-50%, -50%) scale(0.55) rotate(220deg)';
    star.style.opacity = '0.2';
  });
  setTimeout(() => {
    star.remove();
    target.classList.remove('star-pop');
    void target.offsetWidth;
    target.classList.add('star-pop');
  }, 640);
}

function launchVehicleToZone(vehicle, fromEl, toEl, done) {
  if (!fromEl || !toEl) {
    done();
    return;
  }
  const fRect = fromEl.getBoundingClientRect();
  const tRect = toEl.getBoundingClientRect();
  const clone = document.createElement('img');
  clone.src = vehicle.image;
  clone.className = 'travelling-vehicle';
  clone.style.width = `${Math.min(200, fRect.width * 0.72)}px`;
  clone.style.height = 'auto';
  clone.style.left = `${fRect.left + fRect.width / 2 - Math.min(100, fRect.width * 0.36)}px`;
  clone.style.top = `${fRect.top + fRect.height * 0.15}px`;
  document.body.appendChild(clone);
  const dx = tRect.left + tRect.width / 2 - (fRect.left + fRect.width / 2);
  const dy = tRect.top + tRect.height / 2 - (fRect.top + fRect.height / 2);
  requestAnimationFrame(() => {
    clone.style.transform = `translate(${dx}px, ${dy}px) scale(0.52)`;
    clone.style.opacity = '0.25';
  });
  setTimeout(() => {
    clone.remove();
    done();
  }, 580);
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Shuffles 3 options so the correct answer is evenly distributed across
 * slots A (0), B (1), and C (2), NEVER repeats the same slot twice in a row,
 * and moves to a different slot when the player replays the same question.
 */
function shuffleOptionsBalanced(items, getId, correctId, questionKey = null) {
  const correctItem = items.find((item) => getId(item) === correctId);
  const others = shuffle(items.filter((item) => getId(item) !== correctId));
  if (!correctItem || items.length !== 3) return shuffle(items);

  const prevForQuestion = questionKey && questionKey in lastQuestionSlot ? lastQuestionSlot[questionKey] : -1;
  // Avoid both the previous question's slot AND the slot used last time this question appeared
  let candidates = [0, 1, 2].filter((slot) => slot !== lastAnswerSlot && slot !== prevForQuestion);
  if (!candidates.length) candidates = [0, 1, 2].filter((slot) => slot !== prevForQuestion);
  if (!candidates.length) candidates = [0, 1, 2];

  const minCount = Math.min(...candidates.map((s) => answerSlotCounts[s]));
  const bestSlots = candidates.filter((s) => answerSlotCounts[s] === minCount);
  const chosenSlot = bestSlots[Math.floor(Math.random() * bestSlots.length)];

  lastAnswerSlot = chosenSlot;
  if (questionKey) lastQuestionSlot[questionKey] = chosenSlot;
  answerSlotCounts[chosenSlot] += 1;

  const result = [];
  let oIdx = 0;
  for (let s = 0; s < 3; s++) {
    if (s === chosenSlot) result.push(correctItem);
    else result.push(others[oIdx++]);
  }
  return result;
}

function shuffleDifferentFrom(arr, key, sigFn) {
  if (arr.length <= 1) return [...arr];
  const prevSig = lastLevelSignatures[key];
  let candidate = shuffle(arr);
  for (let attempt = 0; attempt < 8; attempt++) {
    const sig = candidate.map(sigFn).join('|');
    if (sig !== prevSig) {
      lastLevelSignatures[key] = sig;
      return candidate;
    }
    candidate = shuffle(arr);
  }
  lastLevelSignatures[key] = candidate.map(sigFn).join('|');
  return candidate;
}

function renderLevelProgressBar() {
  if (!currentLevel || !sessionQueue.length) return '';
  const pct = Math.min(100, Math.round((sessionIndex / sessionQueue.length) * 100));
  const streakHtml = currentStreak >= 2
    ? `<span class="streak-pill">${ICONS.flame} ${currentStreak} Streak!</span>`
    : '';
  return `
    <div class="level-progress-wrap" aria-label="Level progress">
      <div class="level-progress-track">
        <div class="level-progress-fill" style="width:${pct}%"></div>
      </div>
      <span class="level-progress-label">${sessionIndex} / ${sessionQueue.length} Done</span>
      ${streakHtml}
    </div>
  `;
}

function renderQuestionFooter({ showHint = true } = {}) {
  if (!currentLevel || !sessionQueue.length) return '';
  const total = sessionQueue.length;
  const maxDots = Math.min(total, 8);
  const activeDot = total <= 8 ? sessionIndex : Math.min(maxDots - 1, Math.floor((sessionIndex / total) * maxDots));
  let dots = '';
  for (let i = 0; i < maxDots; i++) {
    dots += `<span class="q-dot ${i < activeDot ? 'done' : i === activeDot ? 'active' : ''}"></span>`;
  }
  return `
    <div class="q-footer-bar">
      ${showHint ? `<button type="button" class="ref-btn ref-btn-yellow q-hint-btn" id="btn-hint" title="Get a friendly hint">${ICONS.bulb} HINT</button>` : '<span></span>'}
      <div class="q-dots" aria-hidden="true">${dots}</div>
      <div class="q-pager" aria-label="Question ${sessionIndex + 1} of ${total}">
        <button type="button" class="arrow-coin-btn" disabled aria-label="Previous question">${ICONS.arrowLeft}</button>
        <span class="q-pager-text">${sessionIndex + 1} / ${total}</span>
        <button type="button" class="arrow-coin-btn" disabled aria-label="Next question">${ICONS.arrowRight}</button>
      </div>
    </div>
  `;
}

function showHintToast(hintText) {
  if (!hintText) return;
  let toast = document.getElementById('tw-hint-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'tw-hint-toast';
    toast.className = 'hint-toast';
    document.getElementById('app')?.appendChild(toast);
  }
  toast.textContent = hintText;
  toast.classList.remove('visible');
  void toast.offsetWidth;
  toast.classList.add('visible');
  clearTimeout(showHintToast._t);
  showHintToast._t = setTimeout(() => toast.classList.remove('visible'), 3600);
}

function triggerHint(hintText) {
  if (!hintText) return;
  sound.init();
  sound.playPickup();
  sound.speak(hintText);
  showHintToast(hintText);
  const liveFrame = screenRoot.querySelector('.toby-dock .toby-frame, .toby-strip .toby-frame');
  if (liveFrame) setTobyPoseSrc(liveFrame, TOBY_SPRITES.pointingRight);
}

let tobyTapCount = 0;

function wireInteractiveToby(root = screenRoot) {
  root.querySelectorAll('.toby-actor').forEach((actor) => {
    actor.style.cursor = 'pointer';
    actor.setAttribute('title', 'Toby');
    actor.addEventListener('click', () => {
      tobyTapCount += 1;
      sound.init();
      const reactions = [
        { pose: TOBY_SPRITES.happy, msg: TOBY_CHEERS[0], sfx: () => sound.playStar() },
        { pose: TOBY_SPRITES.victory, msg: TOBY_CHEERS[1], sfx: () => sound.playCorrect() },
        { pose: TOBY_SPRITES.surprised, msg: activeHintText || TOBY_CHEERS[2], sfx: () => sound.playPickup() },
        { pose: TOBY_SPRITES.pointingRight, msg: TOBY_CHEERS[3], sfx: () => sound.playStar() },
      ];
      const rx = reactions[(tobyTapCount - 1) % reactions.length];
      rx.sfx();
      const rect = actor.getBoundingClientRect();
      particles.burst(rect.left + rect.width / 2, rect.top + rect.height * 0.35, 22, ['#FFC93C', '#16A364', '#2B74E8', '#FF5A45', '#7C65E8']);
      const img = actor.querySelector('.toby-frame');
      if (img) {
        triggerTobyAction(actor, tobyTapCount % 2 === 1 ? 'joy_jump' : 'encourage');
      }
      sound.speak(rx.msg);
    });
  });

  // Live hover reactions: Toby looks & points when hovering over choices or drop zones!
  root.querySelectorAll('.drop-zone').forEach((zone) => {
    zone.addEventListener('mouseenter', () => {
      const img = root.querySelector('.toby-dock .toby-frame');
      if (img) setTobyPoseSrc(img, TOBY_SPRITES.pointingRight);
    });
    zone.addEventListener('mouseleave', () => {
      const img = root.querySelector('.toby-dock .toby-frame');
      if (img) setTobyPoseSrc(img, TOBY_SPRITES.thinking);
    });
  });

  root.querySelectorAll('.choice-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      const img = root.querySelector('.toby-dock .toby-frame, .toby-strip .toby-frame');
      if (img) setTobyPoseSrc(img, TOBY_SPRITES.pointingRight);
    });
    card.addEventListener('mouseleave', () => {
      const img = root.querySelector('.toby-dock .toby-frame, .toby-strip .toby-frame');
      if (img) setTobyPoseSrc(img, TOBY_SPRITES.thinking);
    });
  });
}

function wireHintButton(hintText) {
  activeHintText = hintText || '';
  const btn = document.getElementById('btn-hint');
  if (btn) {
    btn.addEventListener('click', () => triggerHint(hintText));
  }
}

function recordCorrectStreak() {
  if (!questionHadMistake) currentStreak += 1;
  questionHadMistake = false;
}

function recordMistakeStreak() {
  sessionMistakes += 1;
  questionHadMistake = true;
  currentStreak = 0;
}

function unlockVehicle(vehicleId) {
  if (!state.collected.includes(vehicleId)) {
    state.collected.push(vehicleId);
    checkBadges();
    saveState(state);
  }
}

function awardStar() {
  state.totalStars += 1;
  document.querySelectorAll('.star-pill span.star-num').forEach((el) => {
    el.textContent = String(state.totalStars);
  });
  checkBadges();
  saveState(state);
}

function checkBadges() {
  for (const badge of BADGES) {
    if (!state.badges.includes(badge.id) && badge.check(state)) {
      state.badges.push(badge.id);
    }
  }
}

function bindSoundClick(selector, fn) {
  screenRoot.querySelectorAll(selector).forEach((el) => {
    el.addEventListener('click', (e) => {
      sound.init();
      sound.playClick();
      fn(el, e);
    });
  });
}

function renderTopBar({ title, backAction, showProgress = null, alignTop = true, speakText = null }) {
  screenRoot.classList.toggle('align-top', alignTop);
  return `
    <header class="top-bar">
      <div class="top-bar-left">
        <button class="icon-btn" id="btn-home" title="Home">${ICONS.home}</button>
        ${backAction ? `<button class="icon-btn lavender" id="btn-back" title="Back">${ICONS.back}</button>` : ''}
        ${speakText ? `<button class="icon-btn sun" id="btn-speak" title="Listen">${ICONS.sound}</button>` : ''}
      </div>
      <div class="banner-title">${title}</div>
      <div class="top-bar-right">
        ${showProgress ? `<div class="progress-pill">${showProgress}</div>` : ''}
        <div class="star-pill" title="Total Stars">${ICONS.star} <span class="star-num">${state.totalStars}</span></div>
      </div>
    </header>
  `;
}

function wireTopBar({ backAction, speakText }) {
  mountTobyAnimations(screenRoot);
  wireInteractiveToby(screenRoot);
  const homeBtn = document.getElementById('btn-home');
  if (homeBtn) {
    homeBtn.addEventListener('click', () => {
      sound.init();
      sound.stopVoice();
      sound.playClick();
      showHome();
    });
  }
  const backBtn = document.getElementById('btn-back');
  if (backBtn && backAction) {
    backBtn.addEventListener('click', () => {
      sound.init();
      sound.stopVoice();
      sound.playClick();
      backAction();
    });
  }
  const speakBtn = document.getElementById('btn-speak');
  if (speakBtn && speakText) {
    speakBtn.addEventListener('click', () => {
      sound.init();
      sound.speak(speakText);
    });
  }
}

// ==================== 1. FIRST SCENE -> HOME SCREEN ====================
function showSplash() {
  showHome();
}

// ==================== 2. HOME SCREEN (CENTERED VEHICLES + STACKED BUTTONS) ====================
function showHome() {
  setBackground('Assets/Environments/splash_bg.jpg?v=57');
  screenRoot.classList.remove('align-top');
  const completedCount = Object.keys(state.levelStars).length;
  const pct = Math.min(100, Math.round((completedCount / 10) * 100));
  screenRoot.innerHTML = `
    <div class="splash-wrap home-wrap enter-stage">
      <div class="home-status-bar ref-hud-cream">
        <div class="home-status-left">
          <div class="star-pill">${ICONS.star} <span class="star-num">${state.totalStars}</span></div>
        </div>
        <div class="home-progress-group">
          <span class="home-progress-mini"><i style="width:${pct}%"></i></span>
          <span class="home-progress-text">Levels: ${completedCount}/10 &nbsp;•&nbsp; Vehicles: ${state.collected.length}/15</span>
        </div>
        <button type="button" class="icon-btn home-sound-btn" id="btn-home-sound" title="Toggle Sound">${ICONS.sound}</button>
      </div>

      <div class="logo-wrap">
        <div class="logo-glow" aria-hidden="true"></div>
        <div class="logo-badge ref-banner-title">
          <h1 class="logo-title">TRANSPORT <span>WORLD</span></h1>
          <div class="logo-sub">LEARN • PLAY • EXPLORE</div>
        </div>
      </div>

      <!-- Vehicles Centered Dead-Center of the Screen -->
      <div class="hero-stage home-vehicles-centered">
        <button type="button" class="hero-vehicle-board world-tile-land" data-world="land" data-sound="bus" title="Explore Land World">
          <img class="hero-vehicle anim-drive" src="${VEHICLE_MAP.bus.image}" alt="Bus" />
          <span class="hero-cat-pill land">LAND</span>
        </button>
        <button type="button" class="hero-vehicle-board world-tile-water" data-world="water" data-sound="ship" title="Explore Water World">
          <img class="hero-vehicle anim-sail" src="${VEHICLE_MAP.ship.image}" alt="Ship" />
          <span class="hero-cat-pill water">WATER</span>
        </button>
        <button type="button" class="hero-vehicle-board world-tile-air" data-world="air" data-sound="helicopter" title="Explore Air World">
          <img class="hero-vehicle anim-hover" src="${VEHICLE_MAP.helicopter.image}" alt="Helicopter" />
          <span class="hero-cat-pill air">AIR</span>
        </button>
      </div>

      <!-- 4 Buttons Stacked One-by-One Dead-Center -->
      <div class="home-btn-stack">
        <button class="big-btn btn-play btn-cta-shine home-stack-btn" id="btn-home-play">${ICONS.play} PLAY</button>
        <button class="big-btn btn-blue home-stack-btn" id="btn-home-learn">${ICONS.learn} LEARN</button>
        <button class="round-tile-btn btn-gold-tile home-stack-btn" id="btn-home-rewards">${ICONS.trophy} REWARDS</button>
        <button class="round-tile-btn btn-sky-tile home-stack-btn" id="btn-home-settings">${ICONS.settings} SETTINGS</button>
      </div>

    </div>

    <!-- Large Joyful Hero Toby Anchored Independently on #app's Left Foreground Road -->
    <div class="home-toby-anchor">
      ${tobyImg('happy', 'happy', 'hero-toby')}
    </div>
  `;

  const homeSoundBtn = document.getElementById('btn-home-sound');
  if (homeSoundBtn) {
    homeSoundBtn.classList.toggle('is-muted', !state.settings.music && !state.settings.sfx);
    homeSoundBtn.addEventListener('click', () => {
      sound.init();
      const turningOn = !state.settings.music && !state.settings.sfx;
      state.settings.music = turningOn;
      state.settings.sfx = turningOn;
      state.settings.voice = turningOn;
      saveState(state);
      sound.configure(state.settings);
      homeSoundBtn.classList.toggle('is-muted', !turningOn);
      if (turningOn) sound.playClick();
    });
  }

  mountTobyAnimations(screenRoot);
  wireInteractiveToby(screenRoot);
  bindSoundClick('.hero-vehicle-board', (el) => {
    sound.playVehicleSound(el.dataset.sound);
    showExploreWorld(el.dataset.world);
  });
  document.getElementById('btn-home-play').addEventListener('click', () => {
    sound.init();
    sound.playClick();
    showLevelSelect();
  });
  document.getElementById('btn-home-learn').addEventListener('click', () => {
    sound.init();
    sound.playClick();
    showWorldSelect();
  });
  document.getElementById('btn-home-rewards').addEventListener('click', () => {
    sound.init();
    sound.playClick();
    showRewards();
  });
  document.getElementById('btn-home-settings').addEventListener('click', () => {
    sound.init();
    sound.playClick();
    openSettings();
  });
}

// ==================== 3. WORLD SELECTION SCREEN ====================
function showWorldSelect() {
  setBackground('Assets/Environments/splash_bg.jpg?v=57');
  const landCount = VEHICLES.filter((v) => v.category === 'land' && state.collected.includes(v.id)).length;
  const waterCount = VEHICLES.filter((v) => v.category === 'water' && state.collected.includes(v.id)).length;
  const airCount = VEHICLES.filter((v) => v.category === 'air' && state.collected.includes(v.id)).length;

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: 'CHOOSE YOUR WORLD',
      backAction: showHome,
      speakText: 'Choose a world to explore! Land World, Water World, or Air World.',
    })}
    <div class="world-grid">
      <div class="world-card land" data-world="land">
        <div class="world-card-header">LAND WORLD</div>
        <div class="world-card-scene">
          <img class="anim-drive" src="${VEHICLE_MAP.car.image}" alt="Car" />
        </div>
        <div class="world-card-body">
          Roads, buses &amp; railway tracks!
          <div><span class="world-count-badge">${landCount} / 6 Discovered</span></div>
        </div>
      </div>

      <div class="world-card water" data-world="water">
        <div class="world-card-header">WATER WORLD</div>
        <div class="world-card-scene">
          <img class="anim-sail" src="${VEHICLE_MAP.ship.image}" alt="Ship" />
        </div>
        <div class="world-card-body">
          Oceans, boats &amp; submarines!
          <div><span class="world-count-badge">${waterCount} / 5 Discovered</span></div>
        </div>
      </div>

      <div class="world-card air" data-world="air">
        <div class="world-card-header">AIR WORLD</div>
        <div class="world-card-scene">
          <img class="anim-fly" src="${VEHICLE_MAP.aeroplane.image}" alt="Aeroplane" />
        </div>
        <div class="world-card-body">
          Sky, clouds &amp; airports!
          <div><span class="world-count-badge">${airCount} / 4 Discovered</span></div>
        </div>
      </div>
    </div>
  `;
  wireTopBar({
    backAction: showHome,
    speakText: 'Choose a world to explore! Land World, Water World, or Air World.',
  });

  bindSoundClick('.world-card', (el) => {
    showExploreWorld(el.dataset.world);
  });
}

// ==================== 5/6/7. LAND / WATER / AIR WORLD EXPLORE ====================
function showExploreWorld(worldId) {
  activeExploreWorld = worldId;
  const cat = CATEGORIES[worldId];
  const worldVehicles = VEHICLES.filter((v) => v.category === worldId);
  if (!worldVehicles.some((v) => v.id === activeExploreVehicleId)) {
    activeExploreVehicleId = worldVehicles[0].id;
  }
  const active = VEHICLE_MAP[activeExploreVehicleId];
  unlockVehicle(active.id);
  setBackground(cat.bg);

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `${cat.title.toUpperCase()}`,
      backAction: showWorldSelect,
      speakText: `${active.name}! ${active.fact}`,
    })}
    <div class="explore-stage explore-stage-centered">
      <div class="explore-showcase explore-showcase-centered">
        <div class="explore-vehicle-big ref-panel-blue">
          <img id="explore-hero-img" class="anim-${active.anim}" src="${active.image}" alt="${active.name}" />
          <h2>${active.name}</h2>
          <p>${active.fact}</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:6px;">
            <button class="big-btn btn-sun" style="font-size:18px;padding:10px 24px;" id="btn-veh-sound">${ICONS.sound} HEAR SOUND</button>
            <button class="big-btn btn-play" style="font-size:18px;padding:10px 24px;" id="btn-practice-world">${ICONS.play} PLAY QUIZ</button>
          </div>
        </div>
      </div>

      <div class="explore-strip">
        ${worldVehicles
          .map(
            (v) => `
          <div class="strip-thumb ${v.id === active.id ? 'active' : ''}" data-vid="${v.id}">
            <img src="${v.image}" alt="${v.name}" />
            <span>${v.name}</span>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
  wireTopBar({
    backAction: showWorldSelect,
    speakText: `${active.name}! ${active.fact}`,
  });

  const btn = document.getElementById('btn-veh-sound');
  btn.addEventListener('click', () => {
    sound.stopVoice();
    sound.playVehicleSound(active.sound);
  });
  document.getElementById('explore-hero-img').addEventListener('click', () => {
    sound.stopVoice();
    sound.playVehicleSound(active.sound);
    const rect = document.getElementById('explore-hero-img').getBoundingClientRect();
    particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
  });
  document.getElementById('btn-practice-world').addEventListener('click', () => {
    sound.playClick();
    const targetLevel = worldId === 'land' ? 2 : worldId === 'water' ? 3 : 4;
    startLevel(targetLevel);
  });

  bindSoundClick('.strip-thumb', (el) => {
    activeExploreVehicleId = el.dataset.vid;
    const v = VEHICLE_MAP[activeExploreVehicleId];
    sound.playVehicleSound(v.sound);
    showExploreWorld(worldId);
  });
}

// ==================== 4. LEVEL SELECTION SCREEN ====================
let levelSelectFocusRow = 0;

function showLevelSelect() {
  setBackground('Assets/Environments/splash_bg.jpg?v=57');
  const cardSprites = ['card_mint', 'card_mint', 'card_aqua', 'card_sky', 'card_gold', 'card_coral', 'card_violet', 'card_mint', 'card_sky', 'card_gold'];
  screenRoot.innerHTML = `
    ${renderTopBar({
      title: 'LEVELS',
      backAction: showHome,
      showProgress: `${Object.keys(state.levelStars).length} / 10 Done`,
      speakText: 'Pick a level to start playing! Complete a level to unlock the next one.',
    })}
    <div class="level-board-shell enter-stage">
      <div class="ref-tab-pill level-tab-pill">SELECT LEVEL</div>
      <div class="level-board-frame ref-panel-blue">
        <button type="button" class="arrow-coin-btn level-side-arrow" id="btn-lvl-prev" aria-label="Focus levels 1 to 5">${ICONS.arrowLeft}</button>
        <div class="level-grid" id="level-grid-list">
          ${LEVELS.map((lvl) => {
            const unlocked = lvl.id <= state.unlockedLevel;
            const stars = state.levelStars[lvl.id] || 0;
            const starIcons = unlocked ? starsMarkup(stars, 3) : ICONS.lock;
            const spriteName = unlocked ? cardSprites[lvl.id - 1] : 'card_locked';
            const rowIdx = lvl.id <= 5 ? 0 : 1;
            const rowCls = levelSelectFocusRow === rowIdx ? 'row-focus' : '';
            return `
              <button type="button" class="level-card ${unlocked ? '' : 'locked'} ${rowCls}"
                   style="background-image:url('Assets/UI/level_cards/${spriteName}.png?v=18');"
                   data-level="${lvl.id}" data-unlocked="${unlocked}" ${unlocked ? '' : 'aria-disabled="true"'}>
                <div class="level-num">${lvl.id}</div>
                <div class="level-name">${lvl.title}</div>
                <div class="level-stars">${starIcons}</div>
              </button>
            `;
          }).join('')}
        </div>
        <button type="button" class="arrow-coin-btn level-side-arrow" id="btn-lvl-next" aria-label="Focus levels 6 to 10">${ICONS.arrowRight}</button>
      </div>
    </div>
  `;
  wireTopBar({
    backAction: showHome,
    speakText: 'Pick a level to start playing!',
  });

  const prevArrow = document.getElementById('btn-lvl-prev');
  const nextArrow = document.getElementById('btn-lvl-next');
  const highlightRow = (row) => {
    levelSelectFocusRow = row;
    screenRoot.querySelectorAll('.level-card').forEach((card) => {
      const id = Number(card.dataset.level);
      card.classList.toggle('row-focus', row === (id <= 5 ? 0 : 1));
    });
  };
  prevArrow?.addEventListener('click', () => {
    sound.init();
    sound.playClick();
    highlightRow(0);
    screenRoot.querySelector('.level-card[data-level="1"]')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  nextArrow?.addEventListener('click', () => {
    sound.init();
    sound.playClick();
    highlightRow(1);
    screenRoot.querySelector('.level-card[data-level="6"]')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  bindSoundClick('.level-card', (el) => {
    if (el.dataset.unlocked !== 'true') {
      sound.playWrong();
      sound.speak('Finish the earlier level first to unlock this one!');
      return;
    }
    startLevel(Number(el.dataset.level));
  });
}

// ==================== LEVEL RUNNER ====================
function startLevel(levelId) {
  currentLevel = LEVELS.find((l) => l.id === levelId);
  if (!currentLevel) return;
  sessionIndex = 0;
  sessionMistakes = 0;
  currentStreak = 0;
  questionHadMistake = false;
  lastAnswerSlot = -1;
  answerSlotCounts = [0, 0, 0];
  matchSelectedVehicle = null;
  matchCompletedIds = new Set();

  if (currentLevel.mode === 'classify' || currentLevel.mode === 'identify' || currentLevel.mode === 'guess') {
    const ordered = shuffleDifferentFrom(currentLevel.vehicles, `lvl_${levelId}`, (id) => id);
    sessionQueue = ordered.map((id) => ({ type: currentLevel.mode, vehicleId: id }));
  } else if (currentLevel.mode === 'match') {
    sessionQueue = currentLevel.rounds.map((round, idx) => ({
      type: 'match',
      vehicleIds: shuffleDifferentFrom(round, `lvl_${levelId}_r${idx}`, (id) => id),
    }));
  } else if (currentLevel.mode === 'journey') {
    const ordered = shuffleDifferentFrom(currentLevel.journeyIds, `lvl_${levelId}`, (id) => id);
    sessionQueue = ordered.map((jid) => ({ type: 'journey', journeyId: jid }));
  } else if (currentLevel.mode === 'quiz') {
    const ordered = shuffleDifferentFrom(currentLevel.quizIds, `lvl_${levelId}`, (id) => id);
    sessionQueue = ordered.map((qid) => ({ type: 'quiz', quizId: qid }));
  } else if (currentLevel.mode === 'champion') {
    sessionQueue = shuffleDifferentFrom(currentLevel.tasks, `lvl_${levelId}`, (t) => `${t.type}:${t.vehicleId || t.journeyId || t.quizId}`);
  }

  sound.speak(currentLevel.intro, { delayMs: 260 });
  renderCurrentTask();
}

function renderCurrentTask() {
  if (sessionIndex >= sessionQueue.length) {
    finishLevel();
    return;
  }
  const task = sessionQueue[sessionIndex];
  questionHadMistake = false;
  taskLocked = false;
  clickedWrongIds = new Set();
  lastOptionTapAt = 0;
  activeHintText = '';
  activeSoundKey = '';
  setBackground(currentLevel.bg);
  if (task.type === 'classify') renderClassifyTask(task.vehicleId);
  else if (task.type === 'identify') renderIdentifyTask(task.vehicleId);
  else if (task.type === 'guess') renderGuessTask(task.vehicleId);
  else if (task.type === 'match') renderMatchTask(task.vehicleIds);
  else if (task.type === 'journey') renderJourneyTask(task.journeyId);
  else if (task.type === 'quiz') renderQuizTask(task.quizId);
}

// ==================== 8. VEHICLE CLASSIFICATION (DRAG & DROP + TAP) ====================
function renderClassifyTask(vehicleId) {
  const v = VEHICLE_MAP[vehicleId];
  const progress = `${sessionIndex + 1} / ${sessionQueue.length}`;

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `LEVEL ${currentLevel.id}: ${currentLevel.title.toUpperCase()}`,
      backAction: showLevelSelect,
      showProgress: progress,
      speakText: `Where does the ${v.name} travel? Drag it to Land, Water, or Air!`,
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="ref-panel-blue question-shell">
        <div class="question-bar-inline">
          <div class="question-text">Where does this vehicle travel?</div>
          <button type="button" class="icon-btn question-speaker-btn" id="btn-q-speak" title="Listen">${ICONS.sound}</button>
        </div>

        <div class="play-stage">
          <div class="toby-dock">
            ${tobyImg('thinking', 'thinking')}
          </div>
          <div class="vehicle-stage">
            <div class="draggable-vehicle ref-vehicle-well" id="drag-vehicle" data-category="${v.category}">
              <button type="button" class="board-sound-chip" id="btn-board-sfx" title="Hear vehicle">${ICONS.sound}</button>
              <img class="anim-${v.anim}" src="${v.image}" alt="${v.name}" />
              <div class="vehicle-label-chip">${v.name}</div>
            </div>
          </div>
        </div>

        <div class="drop-zones">
          <button class="drop-zone land" data-zone="land">
            <span class="dz-icon">${ICONS.land}</span>
            <span class="dz-label">LAND</span>
          </button>
          <button class="drop-zone water" data-zone="water">
            <span class="dz-icon">${ICONS.water}</span>
            <span class="dz-label">WATER</span>
          </button>
          <button class="drop-zone air" data-zone="air">
            <span class="dz-icon">${ICONS.air}</span>
            <span class="dz-label">AIR</span>
          </button>
        </div>
        ${renderQuestionFooter({ showHint: true })}
      </div>
    </div>
  `;

  wireTopBar({
    backAction: showLevelSelect,
    speakText: `Where does the ${v.name} travel? Drag it to Land, Water, or Air!`,
  });
  wireHintButton(v.hint);
  document.getElementById('btn-q-speak')?.addEventListener('click', () => {
    sound.init();
    sound.speak(`Where does the ${v.name} travel? Drag it to Land, Water, or Air!`);
  });
  activeSoundKey = v.sound;

  const handleAttempt = (chosenZone, zoneEl) => {
    if (!canAcceptOptionTap()) return;
    if (chosenZone === v.category) {
      lockCurrentTaskOptions();
      zoneEl?.classList.add('correct-flash');
      recordCorrectStreak();
      unlockVehicle(v.id);
      awardStar();
      sound.playCorrect();
      sound.playVehicleSound(v.sound);
      const cardEl = document.getElementById('drag-vehicle');
      cardEl?.classList.add('board-correct');
      const rect = zoneEl ? zoneEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
      particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, currentStreak >= 3 ? 68 : 48, ['#FFC93C', '#16A364', '#2B74E8', '#FF5A45', '#6B4CE6']);
      launchFloatingStar(cardEl);
      launchVehicleToZone(v, cardEl, zoneEl, () => {
        showFeedback({
          success: true,
          title: currentStreak >= 3 ? `${currentStreak} in a Row!` : (sessionIndex % 2 === 0 ? 'Excellent!' : 'Well Done!'),
          message: `Great job! ${v.name} travels ${v.travelText}!`,
          vehicle: v,
          pose: 'victory',
          anim: 'joy_jump',
          onNext: () => {
            sessionIndex++;
            renderCurrentTask();
          },
        });
      });
    } else {
      recordMistakeStreak();
      zoneEl?.classList.add('wrong-shake', 'wrong-answer');
      setTimeout(() => zoneEl?.classList.remove('wrong-shake'), 420);
      setTimeout(() => zoneEl?.classList.remove('wrong-answer'), 1200);
      sound.playWrong();
      showFeedback({
        success: false,
        title: 'You Can Do It!',
        message: v.hint,
        vehicle: v,
        pose: 'happy',
        anim: 'encourage',
      });
    }
  };

  screenRoot.querySelectorAll('.drop-zone').forEach((zone) => {
    zone.addEventListener('click', () => handleAttempt(zone.dataset.zone, zone));
  });

  const sfxChip = document.getElementById('btn-board-sfx');
  if (sfxChip) {
    sfxChip.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    sfxChip.addEventListener('click', (ev) => {
      ev.stopPropagation();
      sound.init();
      sound.playVehicleSound(v.sound);
    });
  }

  const card = document.getElementById('drag-vehicle');
  card.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    sound.init();
    sound.playPickup();
    dragState = { vehicle: v, card };
    card.classList.add('dragging');
    dragGhost.innerHTML = `<img src="${v.image}" alt="${v.name}" />`;
    dragGhost.classList.remove('hidden');
    const appEl = document.getElementById('app');
    const appRect = appEl ? appEl.getBoundingClientRect() : { left: 0, top: 0 };
    dragGhost.style.left = `${e.clientX - appRect.left}px`;
    dragGhost.style.top = `${e.clientY - appRect.top}px`;
    card.setPointerCapture(e.pointerId);
  });

  card.addEventListener('pointermove', (e) => {
    if (!dragState) return;
    const appEl = document.getElementById('app');
    const appRect = appEl ? appEl.getBoundingClientRect() : { left: 0, top: 0 };
    dragGhost.style.left = `${e.clientX - appRect.left}px`;
    dragGhost.style.top = `${e.clientY - appRect.top}px`;
    let hoveredZone = null;
    screenRoot.querySelectorAll('.drop-zone').forEach((zone) => {
      const r = zone.getBoundingClientRect();
      const over = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      zone.classList.toggle('drag-over', over);
      if (over) hoveredZone = zone.dataset.zone;
    });
    const tobyFrame = screenRoot.querySelector('.toby-dock .toby-frame');
    if (tobyFrame) {
      setTobyPoseSrc(tobyFrame, hoveredZone ? TOBY_SPRITES.pointingRight : TOBY_SPRITES.thinking);
    }
  });

  const endDrag = (e) => {
    if (!dragState) return;
    dragGhost.classList.add('hidden');
    card.classList.remove('dragging');
    let hitZone = null;
    screenRoot.querySelectorAll('.drop-zone').forEach((zone) => {
      zone.classList.remove('drag-over');
      const r = zone.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
        hitZone = zone;
      }
    });
    dragState = null;
    if (hitZone) {
      handleAttempt(hitZone.dataset.zone, hitZone);
    }
  };

  card.addEventListener('pointerup', endDrag);
  card.addEventListener('pointercancel', endDrag);
}

// ==================== ACTIVITY A: VEHICLE IDENTIFICATION ====================
function renderIdentifyTask(vehicleId) {
  const v = VEHICLE_MAP[vehicleId];
  const distractors = shuffle(VEHICLES.filter((x) => x.id !== v.id)).slice(0, 2);
  const options = shuffleOptionsBalanced([v, ...distractors], (x) => x.id, v.id, `identify:${v.id}`);

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `LEVEL ${currentLevel.id}: MEET THE VEHICLES`,
      backAction: showLevelSelect,
      showProgress: `${sessionIndex + 1} / ${sessionQueue.length}`,
      speakText: 'What is the name of this vehicle?',
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="identify-row-layout">
        <div class="toby-dock identify-toby-left">
          ${tobyImg('thinking', 'thinking', 'toby-sprite')}
        </div>
        <div class="ref-panel-blue question-shell identify-shell identify-shell-compact">
          <button type="button" class="icon-btn question-speaker-btn corner-speaker" id="btn-q-speak" title="Listen">${ICONS.sound}</button>
          <div class="identify-grid">
            <div class="ref-vehicle-well identify-vehicle-well" style="cursor:pointer;" id="id-veh-pic">
              <img class="anim-${v.anim}" src="${v.image}" alt="Mystery vehicle" />
              <span class="tap-sound-hint">Tap to hear!</span>
            </div>
            <div class="identify-right-col">
              <div class="question-text identify-q">What is this vehicle called?</div>
              <div class="options-stack">
                ${options
                  .map((opt) => `
                    <button class="choice-card name-only ref-pill-choice" data-id="${opt.id}">
                      <span class="choice-label">${opt.name}</span>
                      <span class="choice-state-slot" aria-hidden="true"></span>
                    </button>`)
                  .join('')}
              </div>
            </div>
          </div>
          ${renderQuestionFooter({ showHint: true })}
        </div>
      </div>
    </div>
  `;

  wireTopBar({ backAction: showLevelSelect, speakText: 'What is the name of this vehicle?' });
  wireHintButton(v.clue);
  document.getElementById('btn-q-speak')?.addEventListener('click', () => {
    sound.init();
    sound.speak('What is this vehicle called?');
  });
  activeSoundKey = v.sound;
  document.getElementById('id-veh-pic').addEventListener('click', (e) => {
    sound.playVehicleSound(v.sound);
    e.currentTarget.classList.remove('board-pop');
    void e.currentTarget.offsetWidth;
    e.currentTarget.classList.add('board-pop');
    const r = e.currentTarget.getBoundingClientRect();
    particles.burst(r.left + r.width / 2, r.top + r.height / 2, 14, ['#FFC93C', '#2B74E8', '#FFFFFF']);
  });

  bindSoundClick('.choice-card', (el) => {
    if (!canAcceptOptionTap(el.dataset.id)) return;
    const slot = el.querySelector('.choice-state-slot');
    if (el.dataset.id === v.id) {
      lockCurrentTaskOptions();
      recordCorrectStreak();
      el.classList.remove('wrong-shake', 'wrong-answer');
      el.classList.add('correct-flash', 'selected');
      if (slot) slot.innerHTML = ICONS.check;
      launchFloatingStar(el);
      unlockVehicle(v.id);
      awardStar();
      sound.playCorrect();
      sound.playVehicleSound(v.sound);
      particles.burst(window.innerWidth / 2, window.innerHeight * 0.45, currentStreak >= 3 ? 64 : 42, ['#FFC93C', '#16A364', '#2B74E8', '#FF5A45']);
      showFeedback({
        success: true,
        title: currentStreak >= 3 ? `${currentStreak} in a Row!` : 'Awesome!',
        message: `Yes! That is a ${v.name}! ${v.fact}`,
        vehicle: v,
        pose: 'victory',
        anim: 'joy_jump',
        onNext: () => {
          sessionIndex++;
          renderCurrentTask();
        },
      });
    } else {
      clickedWrongIds.add(el.dataset.id);
      recordMistakeStreak();
      el.classList.add('wrong-shake', 'wrong-answer');
      if (slot) slot.innerHTML = ICONS.wrong;
      setTimeout(() => {
        el.classList.remove('wrong-shake');
      }, 420);
      sound.playWrong();
      showFeedback({
        success: false,
        title: 'Nice Try!',
        message: `Listen to the clue: ${v.clue}`,
        vehicle: v,
        pose: 'happy',
        anim: 'encourage',
      });
    }
  });
}

// ==================== ACTIVITY C: GUESS THE VEHICLE ====================
function renderGuessTask(vehicleId) {
  const v = VEHICLE_MAP[vehicleId];
  const distractors = shuffle(VEHICLES.filter((x) => x.id !== v.id)).slice(0, 2);
  const options = shuffleOptionsBalanced([v, ...distractors], (x) => x.id, v.id, `guess:${v.id}`);

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `LEVEL ${currentLevel.id}: GUESS THE VEHICLE`,
      backAction: showLevelSelect,
      showProgress: `${sessionIndex + 1} / ${sessionQueue.length}`,
      speakText: v.clue,
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="ref-panel-blue question-shell">
        <div class="question-bar-inline">
          <div class="question-text">Guess the Vehicle!</div>
          <button type="button" class="icon-btn question-speaker-btn" id="btn-q-speak" title="Listen">${ICONS.sound}</button>
        </div>
        <div class="play-stage">
          <div class="toby-dock">
            ${tobyImg('thinking', 'thinking')}
          </div>
          <div class="clue-card">“${v.clue}”</div>
        </div>
        <div class="options-row">
          ${options
            .map(
              (opt) => `
            <button class="choice-card" data-id="${opt.id}">
              <img src="${opt.image}" alt="${opt.name}" />
              <span>${opt.name}</span>
            </button>`
            )
            .join('')}
        </div>
        ${renderQuestionFooter({ showHint: true })}
      </div>
    </div>
  `;

  wireTopBar({ backAction: showLevelSelect, speakText: v.clue });
  wireHintButton(`Hint: This vehicle travels ${v.travelText}!`);
  document.getElementById('btn-q-speak')?.addEventListener('click', () => {
    sound.init();
    sound.speak(v.clue);
  });
  activeSoundKey = v.sound;
  bindSoundClick('.choice-card', (el) => {
    if (!canAcceptOptionTap(el.dataset.id)) return;
    if (el.dataset.id === v.id) {
      lockCurrentTaskOptions();
      recordCorrectStreak();
      el.classList.add('correct-flash');
      launchFloatingStar(el);
      unlockVehicle(v.id);
      awardStar();
      sound.playCorrect();
      sound.playVehicleSound(v.sound);
      particles.burst(window.innerWidth / 2, window.innerHeight * 0.5, currentStreak >= 3 ? 64 : 42, ['#FFC93C', '#16A364', '#2B74E8', '#6B4CE6']);
      showFeedback({
        success: true,
        title: currentStreak >= 3 ? `${currentStreak} in a Row!` : 'You Guessed It!',
        message: `Hooray! It's a ${v.name}!`,
        vehicle: v,
        pose: 'victory',
        anim: 'joy_jump',
        onNext: () => {
          sessionIndex++;
          renderCurrentTask();
        },
      });
    } else {
      clickedWrongIds.add(el.dataset.id);
      recordMistakeStreak();
      el.classList.add('wrong-shake', 'wrong-answer');
      setTimeout(() => el.classList.remove('wrong-shake'), 420);
      sound.playWrong();
      showFeedback({
        success: false,
        title: 'Nice Try!',
        message: `Hint: This vehicle travels ${v.travelText}!`,
        pose: 'happy',
        anim: 'encourage',
      });
    }
  });
}

// ==================== ACTIVITY B: MATCH THE VEHICLES ====================
function renderMatchTask(vehicleIds) {
  const remaining = vehicleIds.filter((id) => !matchCompletedIds.has(id));
  if (remaining.length === 0) {
    awardStar();
    matchCompletedIds = new Set();
    matchSelectedVehicle = null;
    sessionIndex++;
    renderCurrentTask();
    return;
  }

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `LEVEL ${currentLevel.id}: MATCH THE VEHICLES`,
      backAction: showLevelSelect,
      showProgress: `Round ${sessionIndex + 1} / ${sessionQueue.length}`,
      speakText: 'First tap a vehicle, then tap Land, Water, or Air to match it!',
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="ref-panel-blue question-shell">
        <div class="question-bar-inline">
          <div class="question-text">1. Tap a vehicle &nbsp;→&nbsp; 2. Tap LAND, WATER or AIR!</div>
        </div>
        <div class="match-board">
          ${vehicleIds
            .map((id) => {
              const v = VEHICLE_MAP[id];
              const isMatched = matchCompletedIds.has(id);
              const isSel = matchSelectedVehicle === id;
              return `
                <button class="match-vehicle ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''}" data-vid="${v.id}" ${isMatched ? 'disabled' : ''}>
                  <img src="${v.image}" alt="${v.name}" />
                  <span>${v.name}</span>
                </button>`;
            })
            .join('')}
        </div>
        <div class="drop-zones">
          <button class="drop-zone land" data-zone="land"><span class="dz-icon">${ICONS.land}</span><span class="dz-label">LAND</span></button>
          <button class="drop-zone water" data-zone="water"><span class="dz-icon">${ICONS.water}</span><span class="dz-label">WATER</span></button>
          <button class="drop-zone air" data-zone="air"><span class="dz-icon">${ICONS.air}</span><span class="dz-label">AIR</span></button>
        </div>
        ${renderQuestionFooter({ showHint: false })}
      </div>
    </div>
  `;

  wireTopBar({ backAction: showLevelSelect, speakText: 'First tap a vehicle, then tap Land, Water, or Air!' });

  bindSoundClick('.match-vehicle', (el) => {
    const id = el.dataset.vid;
    if (matchCompletedIds.has(id)) return;
    matchSelectedVehicle = id;
    sound.playPickup();
    renderMatchTask(vehicleIds);
  });

  bindSoundClick('.drop-zone', (el) => {
    if (!matchSelectedVehicle) {
      if (!canAcceptOptionTap()) return;
      sound.speak('Tap a vehicle picture first!');
      return;
    }
    if (!canAcceptOptionTap()) return;
    const v = VEHICLE_MAP[matchSelectedVehicle];
    if (el.dataset.zone === v.category) {
      matchCompletedIds.add(v.id);
      unlockVehicle(v.id);
      matchSelectedVehicle = null;
      sound.playCorrect();
      const r = el.getBoundingClientRect();
      particles.burst(r.left + r.width / 2, r.top + r.height / 2, 26);
      renderMatchTask(vehicleIds);
    } else {
      sessionMistakes++;
      el.classList.add('wrong-shake', 'wrong-answer');
      setTimeout(() => el.classList.remove('wrong-shake'), 420);
      setTimeout(() => el.classList.remove('wrong-answer'), 1200);
      sound.playWrong();
      sound.speak(v.hint, { delayMs: 220 });
    }
  });
}

// ==================== ACTIVITY D: COMPLETE THE JOURNEY ====================
function renderJourneyTask(journeyId) {
  const j = JOURNEYS.find((x) => x.id === journeyId);
  const options = shuffleOptionsBalanced(j.options.map((id) => VEHICLE_MAP[id]), (x) => x.id, j.answer, `journey:${j.id}`);
  const ansVehicle = VEHICLE_MAP[j.answer];

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `COMPLETE THE JOURNEY`,
      backAction: showLevelSelect,
      showProgress: `${sessionIndex + 1} / ${sessionQueue.length}`,
      speakText: j.prompt,
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="ref-panel-blue question-shell">
        <div class="journey-route-wrap">
          <div class="journey-route">
            <div class="route-stop"><span class="r-icon">${PLACE_ICONS[j.fromLabel] || ICONS.home}</span><span>${j.fromLabel}</span></div>
            <div class="route-arrow">${ICONS.next}</div>
            <div class="route-stop"><span class="r-icon">${PLACE_ICONS[j.toLabel] || ICONS.learn}</span><span>${j.toLabel}</span></div>
          </div>
          <button type="button" class="icon-btn question-speaker-btn" id="btn-q-speak" title="Listen">${ICONS.sound}</button>
        </div>
        <div class="play-stage">
          <div class="toby-dock">
            ${tobyImg('thinking', 'thinking')}
          </div>
          <div class="clue-card" style="border-color:var(--emerald);">${j.prompt}</div>
        </div>
        <div class="options-row">
          ${options
            .map(
              (opt) => `
            <button class="choice-card" data-id="${opt.id}">
              <img src="${opt.image}" alt="${opt.name}" />
              <span>${opt.name}</span>
            </button>`
            )
            .join('')}
        </div>
        ${renderQuestionFooter({ showHint: true })}
      </div>
    </div>
  `;

  wireTopBar({ backAction: showLevelSelect, speakText: j.prompt });
  wireHintButton(ansVehicle.hint);
  document.getElementById('btn-q-speak')?.addEventListener('click', () => {
    sound.init();
    sound.speak(j.prompt);
  });
  activeSoundKey = ansVehicle.sound;

  bindSoundClick('.choice-card', (el) => {
    if (!canAcceptOptionTap(el.dataset.id)) return;
    const v = VEHICLE_MAP[j.answer];
    if (el.dataset.id === j.answer) {
      lockCurrentTaskOptions();
      recordCorrectStreak();
      el.classList.add('correct-flash');
      launchFloatingStar(el);
      unlockVehicle(v.id);
      awardStar();
      sound.playCorrect();
      sound.playVehicleSound(v.sound);
      particles.burst(window.innerWidth / 2, window.innerHeight * 0.48, currentStreak >= 3 ? 64 : 44, ['#FFC93C', '#16A364', '#2B74E8', '#FF5A45']);
      showFeedback({
        success: true,
        title: currentStreak >= 3 ? `${currentStreak} in a Row!` : 'Great Choice!',
        message: j.successText,
        vehicle: v,
        pose: 'victory',
        anim: 'joy_jump',
        onNext: () => {
          sessionIndex++;
          renderCurrentTask();
        },
      });
    } else {
      clickedWrongIds.add(el.dataset.id);
      recordMistakeStreak();
      el.classList.add('wrong-shake', 'wrong-answer');
      setTimeout(() => el.classList.remove('wrong-shake'), 420);
      sound.playWrong();
      showFeedback({
        success: false,
        title: 'You Can Do It!',
        message: v.hint,
        pose: 'happy',
        anim: 'encourage',
      });
    }
  });
}

// ==================== ACTIVITY E: TRANSPORT QUIZ ====================
function renderQuizTask(quizId) {
  const q = QUIZZES.find((x) => x.id === quizId);
  const options = shuffleOptionsBalanced(q.options.map((id) => VEHICLE_MAP[id]), (x) => x.id, q.answer, `quiz:${q.id}`);
  const ansVehicle = VEHICLE_MAP[q.answer];

  screenRoot.innerHTML = `
    ${renderTopBar({
      title: `TRANSPORT QUIZ`,
      backAction: showLevelSelect,
      showProgress: `${sessionIndex + 1} / ${sessionQueue.length}`,
      speakText: q.question,
    })}
    <div class="game-panel enter-stage">
      ${renderLevelProgressBar()}
      <div class="ref-panel-blue question-shell">
        <div class="question-bar-inline">
          <div class="question-text">Quiz Time! Pick the best answer</div>
          <button type="button" class="icon-btn question-speaker-btn" id="btn-q-speak" title="Listen">${ICONS.sound}</button>
        </div>
        <div class="play-stage">
          <div class="toby-dock">
            ${tobyImg('thinking', 'thinking')}
          </div>
          <div class="clue-card" style="border-color:var(--violet);">${q.question}</div>
        </div>
        <div class="options-row">
          ${options
            .map(
              (opt) => `
            <button class="choice-card" data-id="${opt.id}">
              <img src="${opt.image}" alt="${opt.name}" />
              <span>${opt.name}</span>
            </button>`
            )
            .join('')}
        </div>
        ${renderQuestionFooter({ showHint: true })}
      </div>
    </div>
  `;

  wireTopBar({ backAction: showLevelSelect, speakText: q.question });
  wireHintButton(ansVehicle.hint);
  document.getElementById('btn-q-speak')?.addEventListener('click', () => {
    sound.init();
    sound.speak(q.question);
  });
  activeSoundKey = ansVehicle.sound;

  bindSoundClick('.choice-card', (el) => {
    if (!canAcceptOptionTap(el.dataset.id)) return;
    const v = VEHICLE_MAP[q.answer];
    if (el.dataset.id === q.answer) {
      lockCurrentTaskOptions();
      recordCorrectStreak();
      el.classList.add('correct-flash');
      launchFloatingStar(el);
      unlockVehicle(v.id);
      awardStar();
      sound.playCorrect();
      sound.playVehicleSound(v.sound);
      particles.burst(window.innerWidth / 2, window.innerHeight * 0.48, currentStreak >= 3 ? 64 : 42, ['#FFC93C', '#16A364', '#2B74E8', '#6B4CE6']);
      showFeedback({
        success: true,
        title: currentStreak >= 3 ? `${currentStreak} in a Row!` : 'Super Smart!',
        message: q.fact,
        vehicle: v,
        pose: 'victory',
        anim: 'joy_jump',
        onNext: () => {
          sessionIndex++;
          renderCurrentTask();
        },
      });
    } else {
      clickedWrongIds.add(el.dataset.id);
      recordMistakeStreak();
      el.classList.add('wrong-shake', 'wrong-answer');
      setTimeout(() => el.classList.remove('wrong-shake'), 420);
      sound.playWrong();
      showFeedback({
        success: false,
        title: 'You Can Do It!',
        message: v.hint,
        pose: 'happy',
        anim: 'encourage',
      });
    }
  });
}

// ==================== STREAMLINED FEEDBACK MECHANISM ====================
// Wrong answers show an instant inline hint right in Toby's speech bubble (zero annoying full-screen popup!).
// Correct answers show a compact celebration card on a vehicle board and auto-advance smoothly!
let feedbackAutoTimer = null;

function showFeedback({ success, title, message, vehicle = null, pose = 'happy', anim = 'happy', onNext = null }) {
  if (feedbackAutoTimer) {
    clearTimeout(feedbackAutoTimer);
    feedbackAutoTimer = null;
  }

  if (!success) {
    sound.speak(message, { delayMs: 240 });
    showHintToast(message);
    const liveActor = screenRoot.querySelector('.toby-dock .toby-actor, .toby-strip .toby-actor');
    if (liveActor) triggerTobyAction(liveActor, 'encourage');
    return;
  }

  feedbackOverlay.classList.remove('hidden');
  feedbackOverlay.innerHTML = `
    <div class="feedback-card ${success ? 'success ref-panel-gold' : 'hint ref-panel-blue'}">
      <button type="button" class="icon-btn fb-close-btn" id="btn-fb-close" aria-label="Close">${ICONS.close}</button>
      <div class="feedback-title">${success ? ICONS.star : ICONS.bulb} ${title}</div>
      <div class="feedback-body">
        ${vehicle ? `<div class="fb-vehicle-board ref-vehicle-well"><img class="fb-vehicle anim-${vehicle.anim}" src="${vehicle.image}" alt="${vehicle.name}" /></div>` : ''}
        ${tobyImg(pose, anim, 'fb-toby')}
      </div>
      <div class="feedback-msg">${message}</div>
      <button class="big-btn ${success ? 'btn-play' : 'btn-sun'}" id="btn-fb-continue">
        ${success ? `NEXT ${ICONS.next}` : 'TRY AGAIN'}
      </button>
    </div>
  `;
  mountTobyAnimations(feedbackOverlay);

  const proceed = () => {
    if (feedbackAutoTimer) {
      clearTimeout(feedbackAutoTimer);
      feedbackAutoTimer = null;
    }
    sound.stopVoice();
    feedbackOverlay.classList.add('hidden');
    if (onNext) onNext();
  };

  document.getElementById('btn-fb-continue').addEventListener('click', () => {
    sound.playClick();
    proceed();
  });
  document.getElementById('btn-fb-close')?.addEventListener('click', () => {
    sound.playClick();
    proceed();
  });

  // Sync voice AFTER celebration chime finishes, and auto-advance ONLY AFTER Toby finishes speaking + 750ms pause!
  const fbTobyFrame = feedbackOverlay.querySelector('.toby-frame');
  const originalPose = fbTobyFrame ? fbTobyFrame.src : null;
  const speakLine = message;
  if (success && onNext) {
    // Hold the correct panel cleanly until Toby finishes speaking + 850ms pause (safety cap 15s)
    // Keep Toby's joyful cheering arms-up pose while his real-time lip-sync mouth talks!
    feedbackAutoTimer = setTimeout(proceed, 15000);
    sound.speak(speakLine, {
      delayMs: 280,
      onEnd: () => {
        if (feedbackAutoTimer) clearTimeout(feedbackAutoTimer);
        feedbackAutoTimer = setTimeout(proceed, 850);
      },
    });
  } else {
    sound.speak(speakLine, { delayMs: 240 });
  }
}

// ==================== 9 & 10. LEVEL COMPLETE & FINAL CHAMPION ====================
function finishLevel() {
  const earnedStars = sessionMistakes === 0 ? 3 : sessionMistakes <= 2 ? 2 : 1;
  const prevBest = state.levelStars[currentLevel.id] || 0;
  if (earnedStars > prevBest) {
    state.totalStars += earnedStars - prevBest;
    state.levelStars[currentLevel.id] = earnedStars;
  }
  if (currentLevel.id < LEVELS.length && state.unlockedLevel < currentLevel.id + 1) {
    state.unlockedLevel = currentLevel.id + 1;
  }
  checkBadges();
  saveState(state);

  const isChampion = currentLevel.id === 10;
  sound.playVictory();
  sound.playStar();
  particles.celebrationRain();
  sound.speak(
    isChampion
      ? 'Hooray! You are the Transport World Champion!'
      : `Level complete! You earned ${earnedStars} stars!`,
    { delayMs: 620 }
  );

  setBackground(currentLevel.bg);
  screenRoot.classList.remove('align-top');
  screenRoot.innerHTML = `
    <div class="complete-card ref-panel-gold">
      <div class="complete-title">${isChampion ? 'WORLD CHAMPION!' : 'Level Complete!'}</div>
      <div class="complete-stars">${starsMarkup(earnedStars, 3)}</div>
      ${tobyImg('victory', 'victory', 'complete-toby')}
      <div class="feedback-msg">
        ${
          isChampion
            ? 'Amazing job! You explored Land, Water and Air and mastered Transport World!'
            : `You finished Level ${currentLevel.id}: ${currentLevel.title}!`
        }
      </div>
      <div class="complete-actions">
        <button class="big-btn btn-blue" id="btn-cmp-home">${ICONS.home} HOME</button>
        <button class="big-btn btn-sun" id="btn-cmp-replay">${ICONS.replay} REPLAY</button>
        ${
          !isChampion
            ? `<button class="big-btn btn-play" id="btn-cmp-next">NEXT ${ICONS.next}</button>`
            : `<button class="big-btn btn-lavender" id="btn-cmp-rewards">${ICONS.trophy} REWARDS</button>`
        }
      </div>
    </div>
  `;

  mountTobyAnimations(screenRoot);
  document.getElementById('btn-cmp-home').addEventListener('click', () => { sound.playClick(); showHome(); });
  document.getElementById('btn-cmp-replay').addEventListener('click', () => { sound.playClick(); startLevel(currentLevel.id); });
  const nextBtn = document.getElementById('btn-cmp-next');
  if (nextBtn) nextBtn.addEventListener('click', () => { sound.playClick(); startLevel(currentLevel.id + 1); });
  const rewBtn = document.getElementById('btn-cmp-rewards');
  if (rewBtn) rewBtn.addEventListener('click', () => { sound.playClick(); showRewards(); });
}

// ==================== REWARDS / VEHICLE COLLECTION BOOK ====================
function showRewards() {
  setBackground('Assets/Environments/splash_bg.jpg?v=57');
  const groups = ['land', 'water', 'air'];
  const medalIconForBadge = (idx, earned) => {
    if (!earned) return ICONS.lock;
    if (idx === 6 || idx === 5) return ICONS.trophyGold;
    if (idx === 0 || idx === 1) return ICONS.medalGold;
    if (idx === 2 || idx === 3) return ICONS.medalSilver;
    return ICONS.medalBronze;
  };
  screenRoot.innerHTML = `
    ${renderTopBar({
      title: 'REWARDS',
      backAction: showHome,
      showProgress: `${state.collected.length} / ${VEHICLES.length} Collected`,
      speakText: `You have collected ${state.collected.length} vehicles and ${state.totalStars} stars! You are doing amazing!`,
    })}
    <div class="rewards-board-shell enter-stage">
      <div class="ref-tab-pill level-tab-pill">MY VEHICLE COLLECTION</div>
      <div class="rewards-board-frame ref-panel-blue">
        <div class="rewards-hero-strip">
          <div class="rewards-hero-item">${ICONS.trophyGold}<span><strong>${state.totalStars}</strong> Total Stars</span></div>
          <div class="rewards-hero-item">${ICONS.medalGold}<span><strong>${state.badges.length} / ${BADGES.length}</strong> Medals</span></div>
          <div class="rewards-hero-item">${ICONS.flag}<span><strong>${Object.keys(state.levelStars).length} / 10</strong> Levels</span></div>
        </div>
        <div class="rewards-grid">
          ${groups
            .map((catId) => {
              const cat = CATEGORIES[catId];
              const list = VEHICLES.filter((v) => v.category === catId);
              const got = list.filter((v) => state.collected.includes(v.id)).length;
              return `
                <div class="collection-col ${catId}">
                  <div class="collection-col-head">${cat.title.toUpperCase()} (${got}/${list.length})</div>
                  <div class="collection-items">
                    ${list
                      .map((v) => {
                        const unlocked = state.collected.includes(v.id);
                        return `
                          <button type="button" class="coll-tile ${unlocked ? 'unlocked' : 'locked'}" data-vid="${v.id}" data-unlocked="${unlocked}" ${unlocked ? '' : 'disabled'}>
                            <img src="${v.image}" alt="${v.name}" />
                            <span>${unlocked ? v.name : '???'}</span>
                          </button>`;
                      })
                      .join('')}
                  </div>
                </div>`;
            })
            .join('')}
        </div>
        <div class="badges-row">
          ${BADGES.map((b, idx) => {
            const earned = state.badges.includes(b.id);
            return `
              <div class="badge-chip ${earned ? 'earned' : ''}" title="${b.desc}">
                <span class="b-icon">${medalIconForBadge(idx, earned)}</span>
                <div>
                  <div class="badge-title-txt">${b.title}</div>
                  <div class="badge-desc-txt">${b.desc}</div>
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>
    </div>
  `;

  wireTopBar({
    backAction: showHome,
    speakText: `You have collected ${state.collected.length} vehicles and ${state.totalStars} stars!`,
  });

  // When a child taps a vehicle card in the collection book, play its REAL vehicle sound cleanly first, then Toby reads the fact!
  bindSoundClick('.coll-tile', (el) => {
    if (el.dataset.unlocked !== 'true') return;
    const v = VEHICLE_MAP[el.dataset.vid];
    sound.stopVoice();
    sound.playVehicleSound(v.sound);
    sound.speak(`${v.name}. ${v.fact}`, { delayMs: 950 });
  });
}

// ==================== SETTINGS MODAL (IN-PLACE TOGGLES — ZERO PANEL BLINK!) ====================
function syncSettingsToggleButtons() {
  const m = document.getElementById('tog-music');
  const s = document.getElementById('tog-sfx');
  const v = document.getElementById('tog-voice');
  if (m) {
    m.classList.toggle('on', state.settings.music);
    m.classList.toggle('off', !state.settings.music);
    m.textContent = state.settings.music ? 'ON' : 'OFF';
  }
  if (s) {
    s.classList.toggle('on', state.settings.sfx);
    s.classList.toggle('off', !state.settings.sfx);
    s.textContent = state.settings.sfx ? 'ON' : 'OFF';
  }
  if (v) {
    v.classList.toggle('on', state.settings.voice);
    v.classList.toggle('off', !state.settings.voice);
    v.textContent = state.settings.voice ? 'ON' : 'OFF';
  }
  const homeSoundBtn = document.getElementById('btn-home-sound');
  if (homeSoundBtn) {
    homeSoundBtn.classList.toggle('is-muted', !state.settings.music && !state.settings.sfx);
  }
}

function openSettings() {
  if (!settingsModal.querySelector('.modal-card')) {
    settingsModal.innerHTML = `
      <div class="modal-card ref-panel-blue">
        <button type="button" class="icon-btn fb-close-btn" id="btn-settings-x" aria-label="Close">${ICONS.close}</button>
        <div class="ref-tab-pill" style="margin-bottom:6px;">SETTINGS</div>
        <div class="setting-row">
          <span class="setting-label">${ICONS.music} Background Music</span>
          <button type="button" class="toggle-btn" id="tog-music">ON</button>
        </div>
        <div class="setting-row">
          <span class="setting-label">${ICONS.sfx} Sound Effects</span>
          <button type="button" class="toggle-btn" id="tog-sfx">ON</button>
        </div>
        <div class="setting-row">
          <span class="setting-label">${ICONS.voice} Toby's Voice</span>
          <button type="button" class="toggle-btn" id="tog-voice">ON</button>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:6px;">
          <button type="button" class="big-btn btn-coral" style="font-size:18px;padding:10px 24px;" id="btn-reset-save">Reset Progress</button>
          <button type="button" class="big-btn btn-play" style="font-size:18px;padding:10px 28px;" id="btn-close-settings">DONE</button>
        </div>
      </div>
    `;

    document.getElementById('tog-music').addEventListener('click', () => {
      state.settings.music = !state.settings.music;
      saveState(state);
      sound.configure(state.settings);
      sound.playClick();
      syncSettingsToggleButtons();
    });
    document.getElementById('tog-sfx').addEventListener('click', () => {
      state.settings.sfx = !state.settings.sfx;
      saveState(state);
      sound.configure(state.settings);
      sound.playClick();
      syncSettingsToggleButtons();
    });
    document.getElementById('tog-voice').addEventListener('click', () => {
      state.settings.voice = !state.settings.voice;
      saveState(state);
      sound.configure(state.settings);
      sound.playClick();
      syncSettingsToggleButtons();
    });
    document.getElementById('btn-reset-save').addEventListener('click', () => {
      sound.stopVoice();
      state = resetState();
      sound.configure(state.settings);
      sound.playWrong();
      settingsModal.classList.add('hidden');
      showHome();
    });
    document.getElementById('btn-close-settings').addEventListener('click', () => {
      sound.playClick();
      settingsModal.classList.add('hidden');
    });
    document.getElementById('btn-settings-x')?.addEventListener('click', () => {
      sound.playClick();
      settingsModal.classList.add('hidden');
    });
  }

  syncSettingsToggleButtons();
  settingsModal.classList.remove('hidden');
}

// Keyboard shortcuts for desktop/laptop play (1/2/3 select, H hint, S sound, Enter/Space next)
document.addEventListener('keydown', (e) => {
  if (!settingsModal.classList.contains('hidden')) return;
  if (!feedbackOverlay.classList.contains('hidden')) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      document.getElementById('btn-fb-continue')?.click();
    }
    return;
  }
  if (['1', '2', '3'].includes(e.key)) {
    const idx = Number(e.key) - 1;
    const btns = screenRoot.querySelectorAll('.choice-card, .drop-zone');
    if (btns[idx]) btns[idx].click();
  } else if (e.key.toLowerCase() === 'h' && activeHintText) {
    triggerHint(activeHintText);
  } else if (e.key.toLowerCase() === 's' && activeSoundKey) {
    sound.init();
    sound.playVehicleSound(activeSoundKey);
  }
});

function tryLockLandscape() {
  try {
    if (screen.orientation && typeof screen.orientation.lock === 'function') {
      screen.orientation.lock('landscape').catch(() => {});
    }
  } catch (_) {
    // Orientation lock is only allowed in fullscreen/PWA on supported Android browsers
  }
}

function onFirstUserGesture() {
  tryLockLandscape();
  sound.init();
  sound.startMusic();
  sound.speak("Welcome to Transport World! I'm Toby! Let's play!", { delayMs: 180 });
}

document.addEventListener('click', onFirstUserGesture, { once: true });

// Start the game directly on the Home Screen!
showHome();

})();
