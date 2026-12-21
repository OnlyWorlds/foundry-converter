// @onlyworlds/sdk 4.270.2 (MIT, https://github.com/OnlyWorlds/sdk), bundled by scripts/build-module-sdk.js. Do not edit.

// node_modules/@onlyworlds/sdk/dist/chunk-JH7WR35C.js
var ELEMENT_TYPES = ["ability", "character", "collective", "construct", "creature", "event", "family", "institution", "language", "law", "location", "map", "marker", "narrative", "object", "phenomenon", "pin", "relation", "species", "title", "trait", "zone"];
var ELEMENT_GROUPS = {
  ability: "amber",
  character: "blue",
  collective: "blue",
  construct: "pink",
  creature: "blue",
  event: "amber",
  family: "blue",
  institution: "blue",
  language: "pink",
  law: "pink",
  location: "green",
  map: "green",
  marker: "green",
  narrative: "amber",
  object: "green",
  phenomenon: "amber",
  pin: "green",
  relation: "amber",
  species: "blue",
  title: "pink",
  trait: "pink",
  zone: "green"
};
var GROUP_ORDER = ["blue", "green", "pink", "amber"];
var GROUP_COLORS = {
  blue: { light: "#2a78d6", dark: "#3987e5" },
  green: { light: "#008300", dark: "#008300" },
  pink: { light: "#e87ba4", dark: "#d55181" },
  amber: { light: "#eda100", dark: "#c98500" }
};
var ROOM_PAIRS = [
  { type: "narrative", supertype: "Message" },
  { type: "narrative", supertype: "Board" },
  { type: "narrative", supertype: "Report" },
  { type: "relation", supertype: "Work item" },
  { type: "construct", supertype: "Spec" },
  { type: "relation", supertype: "Heart" },
  { type: "relation", supertype: "Take" },
  { type: "relation", supertype: "Vote" },
  { type: "event", supertype: "Sitting" },
  { type: "character", supertype: "Member" }
];
var READING_AID_PAIRS = [
  { type: "law", supertype: "charter" },
  { type: "construct", supertype: "guide" },
  { type: "construct", supertype: "domain" }
];
var CHARTER_PAIRS = [
  { type: "law", supertype: "Charter", aid: "charter" },
  { type: "construct", supertype: "Guide", aid: "guide" },
  { type: "construct", supertype: "Domain", aid: "domain" }
];
var FIELD_SCHEMA = {
  ability: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Mechanics
    activation: { type: "text" },
    duration: { type: "integer" },
    potency: { type: "integer" },
    range: { type: "integer" },
    effects: { type: "multi_link", target: "phenomenon" },
    challenges: { type: "text" },
    talents: { type: "multi_link", target: "trait" },
    requisites: { type: "multi_link", target: "construct" },
    // World
    prevalence: { type: "text" },
    tradition: { type: "single_link", target: "construct" },
    source: { type: "single_link", target: "phenomenon" },
    locus: { type: "single_link", target: "location" },
    instruments: { type: "multi_link", target: "object" },
    systems: { type: "multi_link", target: "construct" }
  },
  character: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Constitution
    physicality: { type: "text" },
    mentality: { type: "text" },
    height: { type: "integer" },
    weight: { type: "integer" },
    species: { type: "multi_link", target: "species" },
    traits: { type: "multi_link", target: "trait" },
    abilities: { type: "multi_link", target: "ability" },
    // Origins
    background: { type: "text" },
    motivations: { type: "text" },
    birth_date: { type: "integer" },
    birthplace: { type: "single_link", target: "location" },
    languages: { type: "multi_link", target: "language" },
    // World
    reputation: { type: "text" },
    location: { type: "single_link", target: "location" },
    objects: { type: "multi_link", target: "object" },
    institutions: { type: "multi_link", target: "institution" },
    // Personality
    charisma: { type: "integer" },
    coercion: { type: "integer" },
    competence: { type: "integer" },
    compassion: { type: "integer" },
    creativity: { type: "integer" },
    courage: { type: "integer" },
    // Social
    family: { type: "multi_link", target: "family" },
    friends: { type: "multi_link", target: "character" },
    rivals: { type: "multi_link", target: "character" },
    // TTRPG
    level: { type: "integer" },
    hit_points: { type: "integer" },
    STR: { type: "integer" },
    DEX: { type: "integer" },
    CON: { type: "integer" },
    INT: { type: "integer" },
    WIS: { type: "integer" },
    CHA: { type: "integer" }
  },
  collective: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Formation
    composition: { type: "text" },
    count: { type: "integer" },
    formation_date: { type: "integer" },
    operator: { type: "single_link", target: "institution" },
    equipment: { type: "multi_link", target: "object" },
    // Dynamics
    activity: { type: "text" },
    disposition: { type: "text" },
    state: { type: "text" },
    abilities: { type: "multi_link", target: "ability" },
    symbolism: { type: "multi_link", target: "construct" },
    // World
    species: { type: "multi_link", target: "species" },
    characters: { type: "multi_link", target: "character" },
    creatures: { type: "multi_link", target: "creature" },
    phenomena: { type: "multi_link", target: "phenomenon" }
  },
  construct: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Nature
    rationale: { type: "text" },
    history: { type: "text" },
    status: { type: "text" },
    reach: { type: "text" },
    start_date: { type: "integer" },
    end_date: { type: "integer" },
    founder: { type: "single_link", target: "character" },
    custodian: { type: "single_link", target: "institution" },
    // Involves
    characters: { type: "multi_link", target: "character" },
    objects: { type: "multi_link", target: "object" },
    locations: { type: "multi_link", target: "location" },
    species: { type: "multi_link", target: "species" },
    creatures: { type: "multi_link", target: "creature" },
    institutions: { type: "multi_link", target: "institution" },
    traits: { type: "multi_link", target: "trait" },
    collectives: { type: "multi_link", target: "collective" },
    zones: { type: "multi_link", target: "zone" },
    abilities: { type: "multi_link", target: "ability" },
    phenomena: { type: "multi_link", target: "phenomenon" },
    languages: { type: "multi_link", target: "language" },
    families: { type: "multi_link", target: "family" },
    relations: { type: "multi_link", target: "relation" },
    titles: { type: "multi_link", target: "title" },
    constructs: { type: "multi_link", target: "construct" },
    events: { type: "multi_link", target: "event" },
    narratives: { type: "multi_link", target: "narrative" }
  },
  creature: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Biology
    appearance: { type: "text" },
    weight: { type: "integer" },
    height: { type: "integer" },
    species: { type: "multi_link", target: "species" },
    // Behavior
    habits: { type: "text" },
    demeanor: { type: "text" },
    traits: { type: "multi_link", target: "trait" },
    abilities: { type: "multi_link", target: "ability" },
    languages: { type: "multi_link", target: "language" },
    // World
    status: { type: "text" },
    birth_date: { type: "integer" },
    location: { type: "single_link", target: "location" },
    zone: { type: "single_link", target: "zone" },
    // TTRPG
    challenge_rating: { type: "integer" },
    hit_points: { type: "integer" },
    armor_class: { type: "integer" },
    speed: { type: "integer" },
    actions: { type: "multi_link", target: "ability" }
  },
  event: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Nature
    history: { type: "text" },
    challenges: { type: "text" },
    consequences: { type: "text" },
    start_date: { type: "integer" },
    end_date: { type: "integer" },
    triggers: { type: "multi_link", target: "event" },
    // Involves
    characters: { type: "multi_link", target: "character" },
    objects: { type: "multi_link", target: "object" },
    locations: { type: "multi_link", target: "location" },
    species: { type: "multi_link", target: "species" },
    creatures: { type: "multi_link", target: "creature" },
    institutions: { type: "multi_link", target: "institution" },
    traits: { type: "multi_link", target: "trait" },
    collectives: { type: "multi_link", target: "collective" },
    zones: { type: "multi_link", target: "zone" },
    abilities: { type: "multi_link", target: "ability" },
    phenomena: { type: "multi_link", target: "phenomenon" },
    languages: { type: "multi_link", target: "language" },
    families: { type: "multi_link", target: "family" },
    relations: { type: "multi_link", target: "relation" },
    titles: { type: "multi_link", target: "title" },
    constructs: { type: "multi_link", target: "construct" }
  },
  family: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Identity
    spirit: { type: "text" },
    history: { type: "text" },
    traditions: { type: "multi_link", target: "construct" },
    traits: { type: "multi_link", target: "trait" },
    abilities: { type: "multi_link", target: "ability" },
    languages: { type: "multi_link", target: "language" },
    ancestors: { type: "multi_link", target: "character" },
    // World
    reputation: { type: "text" },
    estates: { type: "multi_link", target: "location" },
    governs: { type: "multi_link", target: "institution" },
    heirlooms: { type: "multi_link", target: "object" },
    creatures: { type: "multi_link", target: "creature" }
  },
  institution: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Foundation
    doctrine: { type: "text" },
    founding_date: { type: "integer" },
    parent_institution: { type: "single_link", target: "institution" },
    // Claims
    zones: { type: "multi_link", target: "zone" },
    objects: { type: "multi_link", target: "object" },
    creatures: { type: "multi_link", target: "creature" },
    // World
    status: { type: "text" },
    allies: { type: "multi_link", target: "institution" },
    adversaries: { type: "multi_link", target: "institution" },
    constructs: { type: "multi_link", target: "construct" }
  },
  language: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Structure
    phonology: { type: "text" },
    grammar: { type: "text" },
    lexicon: { type: "text" },
    writing: { type: "text" },
    classification: { type: "single_link", target: "construct" },
    // World
    status: { type: "text" },
    spread: { type: "multi_link", target: "location" },
    dialects: { type: "multi_link", target: "language" }
  },
  law: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Code
    declaration: { type: "text" },
    purpose: { type: "text" },
    date: { type: "integer" },
    parent_law: { type: "single_link", target: "law" },
    penalties: { type: "multi_link", target: "construct" },
    // World
    author: { type: "single_link", target: "institution" },
    locations: { type: "multi_link", target: "location" },
    zones: { type: "multi_link", target: "zone" },
    prohibitions: { type: "multi_link", target: "construct" },
    adjudicators: { type: "multi_link", target: "title" },
    enforcers: { type: "multi_link", target: "title" }
  },
  location: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Setting
    form: { type: "text" },
    function: { type: "text" },
    founding_date: { type: "integer" },
    parent_location: { type: "single_link", target: "location" },
    vehicle: { type: "single_link", target: "object" },
    populations: { type: "multi_link", target: "collective" },
    // Politics
    political_climate: { type: "text" },
    primary_power: { type: "single_link", target: "institution" },
    governing_title: { type: "single_link", target: "title" },
    secondary_powers: { type: "multi_link", target: "institution" },
    zone: { type: "single_link", target: "zone" },
    rival: { type: "single_link", target: "location" },
    partner: { type: "single_link", target: "location" },
    // World
    customs: { type: "text" },
    founders: { type: "multi_link", target: "character" },
    cults: { type: "multi_link", target: "construct" },
    delicacies: { type: "multi_link", target: "species" },
    // Production
    extraction_methods: { type: "multi_link", target: "construct" },
    extraction_goods: { type: "multi_link", target: "construct" },
    industry_methods: { type: "multi_link", target: "construct" },
    industry_goods: { type: "multi_link", target: "construct" },
    // Commerce
    infrastructure: { type: "text" },
    extraction_markets: { type: "multi_link", target: "location" },
    industry_markets: { type: "multi_link", target: "location" },
    currencies: { type: "multi_link", target: "construct" },
    // Construction
    architecture: { type: "text" },
    buildings: { type: "multi_link", target: "object" },
    building_methods: { type: "multi_link", target: "construct" },
    // Defense
    defensibility: { type: "text" },
    elevation: { type: "integer" },
    fighters: { type: "multi_link", target: "construct" },
    defensive_objects: { type: "multi_link", target: "object" }
  },
  map: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Details
    background_color: { type: "text" },
    hierarchy: { type: "integer" },
    width: { type: "integer" },
    height: { type: "integer" },
    depth: { type: "integer" },
    parent_map: { type: "single_link", target: "map" },
    location: { type: "single_link", target: "location" }
  },
  marker: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Details
    map: { type: "single_link", target: "map" },
    zone: { type: "single_link", target: "zone" },
    x: { type: "integer" },
    y: { type: "integer" },
    z: { type: "integer" },
    order: { type: "integer" }
  },
  narrative: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Context
    story: { type: "text" },
    consequences: { type: "text" },
    start_date: { type: "integer" },
    end_date: { type: "integer" },
    order: { type: "integer" },
    parent_narrative: { type: "single_link", target: "narrative" },
    protagonist: { type: "single_link", target: "character" },
    antagonist: { type: "single_link", target: "character" },
    narrator: { type: "single_link", target: "character" },
    conservator: { type: "single_link", target: "institution" },
    // Involves
    events: { type: "multi_link", target: "event" },
    characters: { type: "multi_link", target: "character" },
    objects: { type: "multi_link", target: "object" },
    locations: { type: "multi_link", target: "location" },
    species: { type: "multi_link", target: "species" },
    creatures: { type: "multi_link", target: "creature" },
    institutions: { type: "multi_link", target: "institution" },
    traits: { type: "multi_link", target: "trait" },
    collectives: { type: "multi_link", target: "collective" },
    zones: { type: "multi_link", target: "zone" },
    abilities: { type: "multi_link", target: "ability" },
    phenomena: { type: "multi_link", target: "phenomenon" },
    languages: { type: "multi_link", target: "language" },
    families: { type: "multi_link", target: "family" },
    relations: { type: "multi_link", target: "relation" },
    titles: { type: "multi_link", target: "title" },
    constructs: { type: "multi_link", target: "construct" },
    laws: { type: "multi_link", target: "law" }
  },
  object: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Form
    aesthetics: { type: "text" },
    weight: { type: "integer" },
    amount: { type: "integer" },
    parent_object: { type: "single_link", target: "object" },
    materials: { type: "multi_link", target: "construct" },
    technology: { type: "multi_link", target: "construct" },
    // Function
    utility: { type: "text" },
    effects: { type: "multi_link", target: "phenomenon" },
    abilities: { type: "multi_link", target: "ability" },
    consumes: { type: "multi_link", target: "construct" },
    // World
    origins: { type: "text" },
    location: { type: "single_link", target: "location" },
    language: { type: "single_link", target: "language" },
    affinities: { type: "multi_link", target: "trait" }
  },
  phenomenon: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Mechanics
    expression: { type: "text" },
    effects: { type: "text" },
    duration: { type: "integer" },
    catalysts: { type: "multi_link", target: "object" },
    empowerments: { type: "multi_link", target: "ability" },
    // World
    mythology: { type: "text" },
    system: { type: "single_link", target: "phenomenon" },
    triggers: { type: "multi_link", target: "construct" },
    wielders: { type: "multi_link", target: "character" },
    environments: { type: "multi_link", target: "location" }
  },
  pin: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Details
    map: { type: "single_link", target: "map" },
    element_type: { type: "text" },
    element_id: { type: "single_link", target: "any" },
    x: { type: "integer" },
    y: { type: "integer" },
    z: { type: "integer" }
  },
  relation: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Nature
    background: { type: "text" },
    start_date: { type: "integer" },
    end_date: { type: "integer" },
    intensity: { type: "integer" },
    actor: { type: "single_link", target: "character" },
    events: { type: "multi_link", target: "event" },
    // Involves
    characters: { type: "multi_link", target: "character" },
    objects: { type: "multi_link", target: "object" },
    locations: { type: "multi_link", target: "location" },
    species: { type: "multi_link", target: "species" },
    creatures: { type: "multi_link", target: "creature" },
    institutions: { type: "multi_link", target: "institution" },
    traits: { type: "multi_link", target: "trait" },
    collectives: { type: "multi_link", target: "collective" },
    zones: { type: "multi_link", target: "zone" },
    abilities: { type: "multi_link", target: "ability" },
    phenomena: { type: "multi_link", target: "phenomenon" },
    languages: { type: "multi_link", target: "language" },
    families: { type: "multi_link", target: "family" },
    titles: { type: "multi_link", target: "title" },
    constructs: { type: "multi_link", target: "construct" },
    narratives: { type: "multi_link", target: "narrative" }
  },
  species: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Biology
    appearance: { type: "text" },
    life_span: { type: "integer" },
    weight: { type: "integer" },
    nourishment: { type: "multi_link", target: "species" },
    reproduction: { type: "multi_link", target: "construct" },
    adaptations: { type: "multi_link", target: "ability" },
    // Psychology
    instincts: { type: "text" },
    sociality: { type: "text" },
    temperament: { type: "text" },
    communication: { type: "text" },
    aggression: { type: "integer" },
    traits: { type: "multi_link", target: "trait" },
    // World
    role: { type: "text" },
    parent_species: { type: "single_link", target: "species" },
    locations: { type: "multi_link", target: "location" },
    zones: { type: "multi_link", target: "zone" },
    affinities: { type: "multi_link", target: "phenomenon" }
  },
  title: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Mandate
    authority: { type: "text" },
    eligibility: { type: "text" },
    grant_date: { type: "integer" },
    revoke_date: { type: "integer" },
    issuer: { type: "single_link", target: "institution" },
    body: { type: "single_link", target: "institution" },
    superior_title: { type: "single_link", target: "title" },
    holders: { type: "multi_link", target: "character" },
    symbols: { type: "multi_link", target: "object" },
    // World
    status: { type: "text" },
    history: { type: "text" },
    characters: { type: "multi_link", target: "character" },
    institutions: { type: "multi_link", target: "institution" },
    families: { type: "multi_link", target: "family" },
    zones: { type: "multi_link", target: "zone" },
    locations: { type: "multi_link", target: "location" },
    objects: { type: "multi_link", target: "object" },
    constructs: { type: "multi_link", target: "construct" },
    laws: { type: "multi_link", target: "law" },
    collectives: { type: "multi_link", target: "collective" },
    creatures: { type: "multi_link", target: "creature" },
    phenomena: { type: "multi_link", target: "phenomenon" },
    species: { type: "multi_link", target: "species" },
    languages: { type: "multi_link", target: "language" }
  },
  trait: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Qualitative
    social_effects: { type: "text" },
    physical_effects: { type: "text" },
    functional_effects: { type: "text" },
    personality_effects: { type: "text" },
    behaviour_effects: { type: "text" },
    // Quantitative
    charisma: { type: "integer" },
    coercion: { type: "integer" },
    competence: { type: "integer" },
    compassion: { type: "integer" },
    creativity: { type: "integer" },
    courage: { type: "integer" },
    // World
    significance: { type: "text" },
    anti_trait: { type: "single_link", target: "trait" },
    empowered_abilities: { type: "multi_link", target: "ability" }
  },
  zone: {
    // Base fields (shared by all elements)
    name: { type: "text", required: true },
    description: { type: "text", required: false },
    supertype: { type: "text", required: false },
    subtype: { type: "text", required: false },
    image_url: { type: "text", required: false },
    // Scope
    role: { type: "text" },
    shape: { type: "text" },
    start_date: { type: "integer" },
    end_date: { type: "integer" },
    phenomena: { type: "multi_link", target: "phenomenon" },
    linked_zones: { type: "multi_link", target: "zone" },
    // World
    context: { type: "text" },
    populations: { type: "multi_link", target: "collective" },
    titles: { type: "multi_link", target: "title" },
    principles: { type: "multi_link", target: "construct" }
  }
};
function unknownKey(opts, keys) {
  if (!opts || typeof opts !== "object") return void 0;
  for (const k of Object.keys(opts)) if (!keys.includes(k)) return k;
  return void 0;
}
function refuseUnknownOptions(fn, opts, keys, after = "") {
  const k = unknownKey(opts, keys);
  if (k !== void 0) {
    throw new TypeError(`${fn}: unknown option '${k}'. The keys are ${keys.join(", ")}.${after ? ` ${after}` : ""}`);
  }
}
var FOLD_RUNS = "1t.q..w,51...lj,5c.n..w,60.7..w,74.o.2.1,8i.3.2.1,8p.8.2.1,96.n.2.1,ag...-3d,ah.3.2.1,an...-7g,ap...5u,aq.2.2.1,au...5q,av...1,ax.2..5p,az...1,b2...27,b3...5m,b4...5n,b5...1,b7...5p,b8...5r,ba...5v,bb...5t,bc...1,bg...5v,bh...5x,bj...5y,bk.3.2.1,bq...62,br...1,bt...62,bw...1,by...62,bz...1,c1.2..61,c3.2.2.1,c7...63,c8...1,cc...1,ck...2,cl...1,cn...2,co...1,cq...2,cr.9.2.1,da.9.2.1,dt...2,du.2.2.1,dy...-2p,dz...-1k,e0.k.2.1,f4...-3m,f6.9.2.1,fu...8bv,fv...1,fx...-4j,fy...8bs,g1...1,g3...-5f,g4...1x,g5...1z,g6.5.2.1,n9...38,og.2.2.1,om...1,ov...38,p2...12,p4.3..11,p8...1s,pa.2..1r,pd.h..w,pv.9..w,qq...1,r3...8,r4...-u,r5...-p,r9...-f,ra...-m,rc.c.2.1,s0...-1i,s1...-1c,s4...-1o,s5...-1s,s7...1,s9...-7,sa...1,sd.3..-3m,sg.g..28,sw.w..w,v4.h.2.1,wa.r.2.1,xs...f,xt.7.2.1,y8.1c.2.1,10x.12..1c,3a8.12..5ls,3bb...5ls,3bh...5ls,3y0.6..-8,5mo...-4su,5mp...-4st,5mq...-4sk,5mr.2..-4si,5mt...-4sj,5mu...-4sc,5mv...-4ro,5mw...r7n,5n4.17..-2bk,5od.3..-2bk,5xc.23.2.1,61n...-1m,61q...-5vj,61s.1c.2.1,64o.8..-8,654.6..-8,65k.8..-8,660.8..-8,66g.6..-8,66x.4.2.-8,67c.8..-8,688.8..-8,68o.8..-8,694.8..-8,69k.2..-8,69m.2..-22,69o...-9,69q...-5j9,6a0.4..-2e,6a4...-9,6ab...-5kz,6ag.2..-8,6ai.2..-2s,6ar...-5kj,6aw.2..-8,6ay.2..-34,6b0...-7,6bc.2..-3k,6be.2..-3i,6bg...-9,6jq...-5st,6ju...-6gv,6jv...-6di,6k2...s,6lc.g..g,6mb...1,792.q..q,8ow.1c..1c,8rk...1,8rm...-8af,8rn...-2xy,8ro...-89z,8rr.3.2.1,8rx...-8bg,8ry...-8al,8rz...-8bj,8s0...-8bi,8s2...1,8s5...1,8se.2..-8cf,8sg.1e.2.1,8vf.2.2.1,8vm...1,wu8.n.2.1,ww0.e.2.1,x0i.7.2.1,x0y.v.2.1,x2x.2.2.1,x31...-r9g,x32.5.2.1,x3f...1,x3h...-wmg,x3k.2.2.1,x3q.a.2.1,x4a...-wn8,x4b...-wnj,x4c...-wnf,x4d...-wn5,x4e...-wn8,x4g...-wlu,x4h...-wmi,x4i...-wlx,x4j...ps,x4k.8.2.1,x50...-1c,x51...-wn7,x52...-raw,x53.2.2.1,x5c...1,x5i.2.2.1,x6d...1,xv4.28..-tzk,1dl1...1,1ee9.q..w,1fcw.14..14,1fhs.10..14,1fn4.b..13,1fng.f..13,1fnw.7..13,1fo4.2..13,1h1c.1f..1s,1jfk.w..w,20cg.w..w,2olc.y..y";
var foldTable = null;
function simpleCaseFold(text) {
  const table = folds();
  let out = "";
  for (const c of text) {
    const to = table.get(c.codePointAt(0));
    out += to === void 0 ? c : String.fromCodePoint(to);
  }
  return out;
}
function folds() {
  if (!foldTable) {
    foldTable = /* @__PURE__ */ new Map();
    for (const run of FOLD_RUNS.split(",")) {
      const [start, count, stride, delta] = run.split(".");
      const s = parseInt(start, 36);
      const n = count ? parseInt(count, 36) : 1;
      const step = stride ? parseInt(stride, 36) : 1;
      const d = parseInt(delta, 36);
      for (let k = 0; k < n; k++) foldTable.set(s + k * step, s + k * step + d);
    }
  }
  return foldTable;
}
var WHITE_SPACE = /* @__PURE__ */ new Set([
  9,
  10,
  11,
  12,
  13,
  32,
  133,
  160,
  5760,
  8192,
  8193,
  8194,
  8195,
  8196,
  8197,
  8198,
  8199,
  8200,
  8201,
  8202,
  8232,
  8233,
  8239,
  8287,
  12288
]);
function trimWhiteSpace(text) {
  let start = 0;
  let end = text.length;
  while (start < end && WHITE_SPACE.has(text.charCodeAt(start))) start++;
  while (end > start && WHITE_SPACE.has(text.charCodeAt(end - 1))) end--;
  return text.slice(start, end);
}
var fold = (text) => simpleCaseFold(trimWhiteSpace(text));
var READING_AID_KEYS = new Set(READING_AID_PAIRS.map((p) => `${fold(p.type)}/${fold(p.supertype)}`));
var AID_BY_KEY = new Map(
  CHARTER_PAIRS.map((p) => [`${fold(p.type)}/${fold(p.supertype)}`, p.aid])
);

// node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flm = /* @__PURE__ */ hMap(flt, 9, 0);
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i2 = 1; i2 < a.length; ++i2) {
    if (a[i2] > m)
      m = a[i2];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  // determined by unknown compression method
  "comment too long"
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
  var noBuf = !buf, fst = st.i;
  var resize = noBuf || fst != 2;
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  if (!sl || final && !lm)
    return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i2 = 0; i2 < hcLen; ++i2) {
          clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i2 = 0; i2 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i2++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i2++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i2 = sym - 257, b = fleb[i2];
          add = bits(dat, pos, (1 << b) - 1) + fl[i2];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final && (resize || bt < buf.length));
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var wbits = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
};
var wbits16 = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
  d[o + 2] |= v >> 16;
};
var hTree = function(d, mb) {
  var t = [];
  for (var i2 = 0; i2 < d.length; ++i2) {
    if (d[i2])
      t.push({ s: i2, f: d[i2] });
  }
  var s = t.length;
  var t2 = t.slice();
  if (s <= 1) {
    var c = s && t[0].s;
    var v = new u8(c + 1);
    v[c] = 1;
    return { t: v, l: 1 };
  }
  t.sort(function(a, b) {
    return a.f - b.f;
  });
  t.push({ s: -1, f: 25001 });
  var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
  t[0] = { s: -1, f: l.f + r.f, l, r };
  while (i1 != s - 1) {
    l = t[t[i0].f < t[i22].f ? i0++ : i22++];
    r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
    t[i1++] = { s: -1, f: l.f + r.f, l, r };
  }
  var maxSym = t2[0].s;
  for (var i2 = 1; i2 < s; ++i2) {
    if (t2[i2].s > maxSym)
      maxSym = t2[i2].s;
  }
  var tr = new u16(maxSym + 1);
  var mbt = ln(t[i1 - 1], tr, 0);
  if (mbt > mb) {
    var i2 = 0, dt = 0;
    var lft = mbt - mb, cst = 1 << lft;
    t2.sort(function(a, b) {
      return tr[b.s] - tr[a.s] || a.f - b.f;
    });
    for (; i2 < s; ++i2) {
      var i2_1 = t2[i2].s;
      if (tr[i2_1] > mb) {
        dt += cst - (1 << mbt - tr[i2_1]);
        tr[i2_1] = mb;
      } else
        break;
    }
    dt >>= lft;
    while (dt > 0) {
      var i2_2 = t2[i2].s;
      if (tr[i2_2] < mb)
        dt -= 1 << mb - tr[i2_2]++ - 1;
      else
        ++i2;
    }
    for (; i2 >= 0 && dt; --i2) {
      var i2_3 = t2[i2].s;
      if (tr[i2_3] == mb) {
        --tr[i2_3];
        ++dt;
      }
    }
    mbt = mb;
  }
  return { t: new u8(tr), l: mbt };
};
var ln = function(n, l, d) {
  return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function(c) {
  var s = c.length;
  while (s && !c[--s])
    ;
  var cl = new u16(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w = function(v) {
    cl[cli++] = v;
  };
  for (var i2 = 1; i2 <= s; ++i2) {
    if (c[i2] == cln && i2 != s)
      ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138)
          w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6)
          w(8304);
        if (cls > 2)
          w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--)
        w(cln);
      cls = 1;
      cln = c[i2];
    }
  }
  return { c: cl.subarray(0, cli), n: s };
};
var clen = function(cf, cl) {
  var l = 0;
  for (var i2 = 0; i2 < cl.length; ++i2)
    l += cf[i2] * cl[i2];
  return l;
};
var wfblk = function(out, pos, dat) {
  var s = dat.length;
  var o = shft(pos + 2);
  out[o] = s;
  out[o + 1] = s >> 8;
  out[o + 2] = out[o] ^ 255;
  out[o + 3] = out[o + 1] ^ 255;
  for (var i2 = 0; i2 < s; ++i2)
    out[o + i2 + 4] = dat[i2];
  return (o + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
  wbits(out, p++, final);
  ++lf[256];
  var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
  var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
  var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u16(19);
  for (var i2 = 0; i2 < lclt.length; ++i2)
    ++lcfreq[lclt[i2] & 31];
  for (var i2 = 0; i2 < lcdt.length; ++i2)
    ++lcfreq[lcdt[i2] & 31];
  var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
    ;
  var flen = bl + 5 << 3;
  var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
  var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen)
    return wfblk(out, p, dat.subarray(bs, bs + bl));
  var lm, ll, dm, dl;
  wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
  if (dtlen < ftlen) {
    lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
    var llm = hMap(lct, mlcb, 0);
    wbits(out, p, nlc - 257);
    wbits(out, p + 5, ndc - 1);
    wbits(out, p + 10, nlcc - 4);
    p += 14;
    for (var i2 = 0; i2 < nlcc; ++i2)
      wbits(out, p + 3 * i2, lct[clim[i2]]);
    p += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it = 0; it < 2; ++it) {
      var clct = lcts[it];
      for (var i2 = 0; i2 < clct.length; ++i2) {
        var len = clct[i2] & 31;
        wbits(out, p, llm[len]), p += lct[len];
        if (len > 15)
          wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
      }
    }
  } else {
    lm = flm, ll = flt, dm = fdm, dl = fdt;
  }
  for (var i2 = 0; i2 < li; ++i2) {
    var sym = syms[i2];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits16(out, p, lm[len + 257]), p += ll[len + 257];
      if (len > 7)
        wbits(out, p, sym >> 23 & 31), p += fleb[len];
      var dst = sym & 31;
      wbits16(out, p, dm[dst]), p += dl[dst];
      if (dst > 3)
        wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
    } else {
      wbits16(out, p, lm[sym]), p += ll[sym];
    }
  }
  wbits16(out, p, lm[256]);
  return p + ll[256];
};
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et = /* @__PURE__ */ new u8(0);
var dflt = function(dat, lvl, plvl, pre, post, st) {
  var s = st.z == null ? dat.length : st.z;
  var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w = o.subarray(pre, o.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7, wi = st.w || 0;
  if (lvl) {
    if (pos)
      w[0] = st.r >> 3;
    var opt = deo[lvl - 1];
    var n = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = function(i3) {
      return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
    };
    var syms = new i32(25e3);
    var lf = new u16(288), df = new u16(32);
    var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, bs = wi;
    for (; i2 + 2 < s; ++i2) {
      var hv = hsh(i2);
      var imod = i2 & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi <= i2) {
        var rem = s - i2;
        if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
          pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
          li = lc_1 = eb = 0, bs = i2;
          for (var j = 0; j < 286; ++j)
            lf[j] = 0;
          for (var j = 0; j < 30; ++j)
            df[j] = 0;
        }
        var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i2 - dif)) {
          var maxn = Math.min(n, rem) - 1;
          var maxd = Math.min(32767, i2);
          var ml = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i2 + l] == dat[i2 + l - dif]) {
              var nl = 0;
              for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                ;
              if (nl > l) {
                l = nl, d = dif;
                if (nl > maxn)
                  break;
                var mmd = Math.min(dif, nl - 2);
                var md = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti = i2 - dif + j & 32767;
                  var pti = prev[ti];
                  var cd = ti - pti & 32767;
                  if (cd > md)
                    md = cd, pimod = ti;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d) {
          syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
          var lin = revfl[l] & 31, din = revfd[d] & 31;
          eb += fleb[lin] + fdeb[din];
          ++lf[257 + lin];
          ++df[din];
          wi = i2 + l;
          ++lc_1;
        } else {
          syms[li++] = dat[i2];
          ++lf[dat[i2]];
        }
      }
    }
    for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
      syms[li++] = dat[i2];
      ++lf[dat[i2]];
    }
    pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i2;
    }
  } else {
    var z = Math.max(s, wi + lst);
    for (var i2 = wi; i2 < z; i2 += 65535) {
      var e = i2 + 65535;
      if (e >= s) {
        w[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk(w, pos + 1, dat.subarray(i2, e));
    }
    st.i = s;
  }
  return slc(o, 0, pre + shft(pos) + post);
};
var crct = /* @__PURE__ */ (function() {
  var t = new Int32Array(256);
  for (var i2 = 0; i2 < 256; ++i2) {
    var c = i2, k = 9;
    while (--k)
      c = (c & 1 && -306674912) ^ c >>> 1;
    t[i2] = c;
  }
  return t;
})();
var crc = function() {
  var c = -1;
  return {
    p: function(d) {
      var cr = c;
      for (var i2 = 0; i2 < d.length; ++i2)
        cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
      c = cr;
    },
    d: function() {
      return ~c;
    }
  };
};
var dopt = function(dat, opt, pre, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u8(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var mrg = function(a, b) {
  var o = {};
  for (var k in a)
    o[k] = a[k];
  for (var k in b)
    o[k] = b[k];
  return o;
};
var wbytes = function(d, b, v) {
  for (; v; ++b)
    d[b] = v, v >>>= 8;
};
var wbytes8 = function(d, b, v) {
  for (; v; ++b)
    v -= d[b] = v % 256, v /= 256;
};
function deflateSync(data, opts) {
  return dopt(data, opts || {}, 0, 0);
}
var Inflate = /* @__PURE__ */ (function() {
  function Inflate2(opts, cb) {
    if (typeof opts == "function")
      cb = opts, opts = {};
    this.ondata = cb;
    var dict = opts && opts.dictionary && opts.dictionary.subarray(-32768);
    this.s = { i: 0, b: dict ? dict.length : 0 };
    this.o = new u8(32768);
    this.p = new u8(0);
    if (dict)
      this.o.set(dict);
  }
  Inflate2.prototype.e = function(c) {
    if (!this.ondata)
      err(5);
    if (this.d)
      err(4);
    if (!this.p.length)
      this.p = c;
    else if (c.length) {
      var n = new u8(this.p.length + c.length);
      n.set(this.p), n.set(c, this.p.length), this.p = n;
    }
  };
  Inflate2.prototype.c = function(final) {
    this.s.i = +(this.d = final || false);
    var bts = this.s.b;
    var dt = inflt(this.p, this.s, this.o);
    this.ondata(slc(dt, bts, this.s.b), this.d);
    this.o = new u8(dt.buffer, dt.byteOffset);
    if (this.s.b > 262144) {
      var w = this.o.subarray(this.s.b - 32768, this.s.b);
      if (this.o.length > 1048575)
        this.o = new u8(524288);
      this.o.set(w), this.s.b = 32768;
    }
    this.p = slc(this.p, this.s.p / 8 | 0), this.s.p &= 7;
  };
  Inflate2.prototype.push = function(chunk, final) {
    this.e(chunk), this.c(final);
  };
  return Inflate2;
})();
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var fltn = function(d, p, t, o) {
  for (var k in d) {
    var val = d[k], n = p + k, op = o;
    if (Array.isArray(val))
      op = mrg(o, val[1]), val = val[0];
    if (ArrayBuffer.isView(val))
      t[n] = [val, op];
    else {
      t[n += "/"] = [new u8(0), op];
      fltn(val, n, t, o);
    }
  }
};
var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
function strToU8(str2, latin12) {
  if (latin12) {
    var ar_1 = new u8(str2.length);
    for (var i2 = 0; i2 < str2.length; ++i2)
      ar_1[i2] = str2.charCodeAt(i2);
    return ar_1;
  }
  if (te)
    return te.encode(str2);
  var l = str2.length;
  var ar = new u8(str2.length + (str2.length >> 1));
  var ai = 0;
  var w = function(v) {
    ar[ai++] = v;
  };
  for (var i2 = 0; i2 < l; ++i2) {
    if (ai + 5 > ar.length) {
      var n = new u8(ai + 8 + (l - i2 << 1));
      n.set(ar);
      ar = n;
    }
    var c = str2.charCodeAt(i2);
    if (c < 128 || latin12)
      w(c);
    else if (c < 2048)
      w(192 | c >> 6), w(128 | c & 63);
    else if (c > 55295 && c < 57344)
      c = 65536 + ((c & 1023) << 10) | str2.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
    else
      w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
  }
  return slc(ar, 0, ai);
}
var exfl = function(ex) {
  var le = 0;
  if (ex) {
    for (var k in ex) {
      var l = ex[k].length;
      le += l + 4;
    }
  }
  if (le > 65535)
    err(9);
  return le;
};
var z64es = function(su, sc, lh) {
  return Math.max(su, sc, lh) > 4294967295 ? lh < 0 ? 20 : 28 : 0;
};
var wzh = function(d, b, f, fn, u, c, ce, co) {
  var fl2 = fn.length, col = co && co.length;
  var ex = f.extra, su = f.size;
  if (ex && ex[1])
    err(9);
  wbytes(d, b, ce >= 0 ? 33639248 : 67324752), b += 4;
  if (ce >= 0)
    d[b++] = 20, d[b++] = f.os;
  d[b] = 20, b += 2;
  d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
  d[b++] = f.compression, d[b++] = f.compression >> 8;
  var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
  if (y < 0 || y > 119)
    err(10);
  wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
  if (c >= 0) {
    var z64s = z64es(su, c, ce);
    if (z64s) {
      var z64e = new u8(z64s - 4);
      ex = mrg(ex || {}, { 1: z64e });
      wbytes8(z64e, 0, su);
      wbytes8(z64e, 8, c);
      if (ce >= 0) {
        wbytes8(z64e, 16, ce);
        ce = 4294967295;
      }
      su = c = 4294967295;
    }
    wbytes(d, b, f.crc);
    wbytes(d, b + 4, c);
    wbytes(d, b + 8, su);
  }
  wbytes(d, b + 12, fl2);
  wbytes(d, b + 14, exfl(ex)), b += 16;
  if (ce >= 0) {
    wbytes(d, b, col);
    wbytes(d, b + 6, f.attrs);
    wbytes(d, b + 10, ce), b += 14;
  }
  d.set(fn, b);
  b += fl2;
  for (var k in ex) {
    var exf = ex[k], l = exf.length;
    wbytes(d, b, +k);
    wbytes(d, b + 2, l);
    d.set(exf, b + 4), b += 4 + l;
  }
  if (col)
    d.set(co, b), b += col;
  return b;
};
var zfl = function(c, e) {
  return c > 65535 || e > 4294967295 ? 98 : 22;
};
var wzf = function(o, b, p, c, d, e) {
  if (c > 65535 || e > 4294967295) {
    wbytes(o, b, 101075792);
    o[b + 4] = 44;
    o[b + 12] = o[b + 14] = 45;
    wbytes8(o, b + 24, c);
    wbytes8(o, b + 32, c);
    wbytes8(o, b + 40, d);
    wbytes8(o, b + 48, e);
    wbytes(o, b + 56, 117853008);
    wbytes8(o, b + 64, b + p);
    o[b + 72] = 1;
    c = 65535, d = e = 4294967295, b += 76;
  }
  wbytes(o, b, 101010256);
  wbytes(o, b + 8, c);
  wbytes(o, b + 10, c);
  wbytes(o, b + 12, d);
  wbytes(o, b + 16, e);
};
function zipSync(data, opts) {
  if (!opts)
    opts = {};
  var r = /* @__PURE__ */ Object.create(null);
  var files = [];
  fltn(data, "", r, opts);
  var o = 0;
  var tot = 0;
  for (var fn in r) {
    var _a2 = r[fn], file = _a2[0], p = _a2[1];
    var compression = p.level == 0 ? 0 : 8;
    var f = strToU8(fn), s = f.length;
    var com = p.comment, m = com && strToU8(com), ms = m ? m.length : 0;
    var exl = exfl(p.extra);
    if (s > 65535)
      err(11);
    if (ms > 65535)
      err(15);
    var d = compression ? deflateSync(file, p) : file, l = d.length;
    var c = crc();
    c.p(file);
    files.push(mrg(p, {
      size: file.length,
      crc: c.d(),
      c: d,
      f,
      m,
      u: s != fn.length || m && com.length != ms,
      o,
      compression
    }));
    var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
    tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms;
    o += linc;
  }
  var out = new u8(tot + zfl(files.length, o)), oe = o, cdl = tot - o;
  for (var i2 = 0; i2 < files.length; ++i2) {
    var f = files[i2];
    out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
    o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
  }
  wzf(out, o, 0, files.length, cdl, oe);
  return out;
}

// node_modules/@onlyworlds/sdk/dist/chunk-LYQY447X.js
var NFC_CLASS_RUNS = "lc.l.6e,lx..6g,ly.4.64,m2..6g,m3..60,m4.5.64,m9.2.5m,mb.4.64,mf.2.5m,mh.b.64,ms.5.1,mx.4.64,n1.8.6e,n9..6o,na..6e,nb.3.64,ne.3.6e,nh.2.64,nk.3.6e,nn.4.64,nr..6e,ns..6g,nt.2.64,nv..6e,nw..6h,nx.2.6i,nz..6h,o0.2.6i,o2..6h,o3.d.6e,w3.5.6e,13l..64,13m.4.6e,13q..64,13r.3.6e,13u..66,13v..64,13w.6.6e,142.6.64,148.2.6e,14a..64,14b.2.6e,14d..66,14e..6c,14f..6e,14g..a,14h..b,14i..c,14j..d,14k..e,14l..f,14m..g,14n..h,14o..i,14p.2.j,14r..k,14s..l,14t..m,14v..n,14x..o,14y..p,150..6e,151..64,153..i,174.8.6e,17c..u,17d..v,17e..w,18r..r,18s..s,18t..t,18u..u,18v..v,18w..w,18x..x,18y..y,18z.2.6e,191.2.64,193.5.6e,198..64,199.2.6e,19b..64,19s..z,1cm.7.6e,1cv.4.6e,1cz..64,1d0..6e,1d3.2.6e,1d6..64,1d7.2.6e,1d9..64,1e9..10,1f4..6e,1f5..64,1f6.2.6e,1f8..64,1f9.2.6e,1fb.3.64,1fe..6e,1ff.2.64,1fh..6e,1fi..64,1fj.3.6e,1fm..64,1fn..6e,1fo..64,1fp..6e,1fq..64,1fr..6e,1fs..64,1ft.2.6e,1kb.7.6e,1ki..64,1kj..6e,1kt..64,1li.4.6e,1ln.9.6e,1lx.3.6e,1m1.5.6e,1nd.3.64,1p4..6e,1p5.3.64,1p8.4.6e,1qi.5.6e,1qn.5.64,1qs.e.6e,1r7..64,1r8.2.6e,1ra..64,1rb.2.6e,1rd..64,1re.3.6e,1rh.3.64,1rk..r,1rl..s,1rm..t,1rn.3.6e,1rq..64,1rr.2.6e,1rt.2.64,1rv.5.6e,1to..7,1u5..9,1u9..6e,1ua..64,1ub.2.6e,1x8..7,1xp..9,1z2..6e,20s..7,219..9,24c..7,24t..9,27w..7,28d..9,2bx..9,2f0..7,2fh..9,2fp..2c,2fq..2j,2ik..7,2j1..9,2m3.2.9,2ml..9,2q2..9,2t4.2.2v,2t6..9,2tk.4.2z,2wo.2.3a,2wq..9,2x4.4.3e,2zc.2.64,305..64,307..64,309..60,31t..3l,31u..3m,31w..3o,322.4.3m,328..3m,32a.2.6e,32c..9,32e.2.6e,346..64,37b..7,37d.2.9,39p..64,3tp.3.6e,4k4.2.9,4l0..9,4pe..9,4pp..6e,4vd..6c,4zd..66,4ze..6e,4zf..64,55j..6e,55k..64,57k..9,585.8.6e,58f..64,59s.5.6e,59x.6.64,5a3.2.6e,5a5..64,5a7.2.64,5a9.2.6e,5ab.2.64,5ad.5.6e,5ai..64,5aj.4.6e,5dg..7,5dw..9,5ez..6e,5f0..64,5f1.7.6e,5gq.2.9,5ie..7,5iq.2.9,5kn..7,5ow.3.6e,5p0..1,5p1.5.64,5p6.2.6e,5p8.4.64,5pc..6e,5pe.7.1,5pp..64,5pw..6e,5q0.2.6e,5vk.2.6e,5vm..64,5vn.7.6e,5vu..64,5vv.2.6e,5vx..6i,5vy..5y,5vz..64,5w0..5m,5w1.11.6e,5x2..6g,5x3.2.6c,5x5..64,5x6..62,5x7..6e,5x8..6h,5x9..64,5xa..6e,5xb..64,6hc.2.6e,6he.2.1,6hg.4.6e,6hk.3.1,6hn.2.6e,6ht..6e,6hx.2.1,6hz..6e,6i0..64,6i1..6e,6i2.2.1,6i4.4.64,6i8..6e,8vj.3.6e,8zj..9,928.w.6e,9ii..62,9ij..6c,9ik..6g,9il..66,9im.2.68,9ll.2.8,wvj..6e,wvo.a.6e,wwu.2.6e,wz4.2.6e,x6u..9,x7w..9,xc4..9,xcw.i.6e,xez.3.64,xg3..9,xir..7,xj4..9,xps..6e,xpu.2.6e,xpw..64,xpz.2.6e,xq6.2.6e,xq9..6e,xrq..9,xyl..9,1dlq..q,1e74.7.6e,1e7b.7.64,1e7i.2.6e,1eyl..64,1f4w..64,1f92.5.6e,1gjx..64,1gjz..6e,1gl4..6e,1gl5..1,1gl6..64,1glb..9,1gpx..6e,1gpy..64,1h5w.4.6e,1hgr.2.6e,1hj1.3.64,1hl2.2.64,1hl4.3.6e,1hl7..64,1hl8..6e,1hl9.4.64,1hmq..6e,1hmr..64,1hms..6e,1hmt..64,1hs6..9,1htc..9,1htr..9,1hvd..9,1hve..7,1hxc.3.6e,1hyr.2.9,1i0j..7,1i2o..9,1i2y..7,1i5x..9,1i5y..7,1iax..7,1iay..9,1id7.2.7,1idp..9,1iee.7.6e,1ieo.5.6e,1iki..9,1ikm..7,1ila..6e,1io2..9,1io3..7,1iv3..9,1iv4..7,1iyn..9,1j1y..9,1j1z..7,1j57..9,1jcp..9,1jcq..7,1jjx.2.9,1jk3..7,1jog..9,1jqs..9,1jrb..9,1jtl..9,1k5b..9,1kci..7,1kck.2.9,1kev..9,1kqp.2.9,1zow.5.1,1zqo.7.6e,20og.2.6,2ftq..1,2jxh.2.60,2jxj.3.1,2jxp..6a,2jxq.5.60,2jy3.8.64,2jyd.5.6e,2jyi.2.64,2jze.4.6e,2k3m.3.6e,2mtc.7.6e,2mtk.h.6e,2mu3.7.6e,2mub.2.6e,2mue.5.6e,2mxb..6e,2n1s.7.6e,2nce..6e,2ne4.4.6e,2nsc.2.6g,2nse..64,2nsf..6e,2ok0.7.64,2on8.6.6e,2one..7";
var NFC_DECOMP = "5c.1t.lc,1.1t.ld,1.1t.le,1.1t.lf,1.1t.lk,1.1t.lm,2.1v.mf,1.1x.lc,1.1x.ld,1.1x.le,1.1x.lk,1.21.lc,1.21.ld,1.21.le,1.21.lk,2.26.lf,1.27.lc,1.27.ld,1.27.le,1.27.lf,1.27.lk,3.2d.lc,1.2d.ld,1.2d.le,1.2d.lk,1.2h.ld,3.2p.lc,1.2p.ld,1.2p.le,1.2p.lf,1.2p.lk,1.2p.lm,2.2r.mf,1.2t.lc,1.2t.ld,1.2t.le,1.2t.lk,1.2x.lc,1.2x.ld,1.2x.le,1.2x.lk,2.32.lf,1.33.lc,1.33.ld,1.33.le,1.33.lf,1.33.lk,3.39.lc,1.39.ld,1.39.le,1.39.lk,1.3d.ld,2.3d.lk,1.1t.lg,1.2p.lg,1.1t.li,1.2p.li,1.1t.mg,1.2p.mg,1.1v.ld,1.2r.ld,1.1v.le,1.2r.le,1.1v.lj,1.2r.lj,1.1v.lo,1.2r.lo,1.1w.lo,1.2s.lo,3.1x.lg,1.2t.lg,1.1x.li,1.2t.li,1.1x.lj,1.2t.lj,1.1x.mg,1.2t.mg,1.1x.lo,1.2t.lo,1.1z.le,1.2v.le,1.1z.li,1.2v.li,1.1z.lj,1.2v.lj,1.1z.mf,1.2v.mf,1.20.le,1.2w.le,3.21.lf,1.2x.lf,1.21.lg,1.2x.lg,1.21.li,1.2x.li,1.21.mg,1.2x.mg,1.21.lj,4.22.le,1.2y.le,1.23.mf,1.2z.mf,2.24.ld,1.30.ld,1.24.mf,1.30.mf,1.24.lo,1.30.lo,5.26.ld,1.32.ld,1.26.mf,1.32.mf,1.26.lo,1.32.lo,4.27.lg,1.33.lg,1.27.li,1.33.li,1.27.ln,1.33.ln,3.2a.ld,1.36.ld,1.2a.mf,1.36.mf,1.2a.lo,1.36.lo,1.2b.ld,1.37.ld,1.2b.le,1.37.le,1.2b.mf,1.37.mf,1.2b.lo,1.37.lo,1.2c.mf,1.38.mf,1.2c.lo,1.38.lo,3.2d.lf,1.39.lf,1.2d.lg,1.39.lg,1.2d.li,1.39.li,1.2d.lm,1.39.lm,1.2d.ln,1.39.ln,1.2d.mg,1.39.mg,1.2f.le,1.3b.le,1.2h.le,1.3d.le,1.2h.lk,1.2i.ld,1.3e.ld,1.2i.lj,1.3e.lj,1.2i.lo,1.3e.lo,y.27.m3,1.33.m3,e.2d.m3,1.39.m3,t.1t.lo,1.2p.lo,1.21.lo,1.2x.lo,1.27.lo,1.33.lo,1.2d.lo,1.39.lo,1.64.lg,1.70.lg,1.64.ld,1.70.ld,1.64.lo,1.70.lo,1.64.lc,1.70.lc,2.5g.lg,1.6c.lg,1.fa.lg,1.fb.lg,1.5i.lg,1.6e.lg,3.1z.lo,1.2v.lo,1.23.lo,1.2z.lo,1.27.mg,1.33.mg,1.dm.lg,1.dn.lg,1.c7.lo,1.ia.lo,1.2y.lo,4.1z.ld,1.2v.ld,3.26.lc,1.32.lc,1.5h.ld,1.6d.ld,1.5i.ld,1.6e.ld,1.60.ld,1.6w.ld,1.1t.lr,1.2p.lr,1.1t.lt,1.2p.lt,1.1x.lr,1.2t.lr,1.1x.lt,1.2t.lt,1.21.lr,1.2x.lr,1.21.lt,1.2x.lt,1.27.lr,1.33.lr,1.27.lt,1.33.lt,1.2a.lr,1.36.lr,1.2a.lt,1.36.lt,1.2d.lr,1.39.lr,1.2d.lt,1.39.lt,1.2b.me,1.37.me,1.2c.me,1.38.me,3.20.lo,1.2w.lo,7.1t.lj,1.2p.lj,1.1x.mf,1.2t.mf,1.5y.lg,1.6u.lg,1.5x.lg,1.6t.lg,1.27.lj,1.33.lj,1.fi.lg,1.fj.lg,1.2h.lg,1.3d.lg,7h.lc,1.ld,2.lv,1.lk.ld,1c.jd,a.1n,7.4o.ld,1.pd.ld,1.53,1.ph.ld,1.pj.ld,1.pl.ld,2.pr.ld,2.px.ld,1.q1.ld,1.qy.ld,q.pl.lk,1.px.lk,1.q9.ld,1.qd.ld,1.qf.ld,1.qh.ld,1.qz.ld,q.qh.lk,1.qt.lk,1.qn.ld,1.qt.ld,1.qx.ld,5.r6.ld,1.r6.lk,18.t1.lc,1.t1.lk,2.sz.ld,4.sm.lk,5.t6.ld,1.t4.lc,1.tf.li,b.t4.li,w.u0.li,n.tx.lc,1.tx.lk,2.tv.ld,4.uu.lk,5.u2.ld,1.u0.lc,1.ub.li,o.vo.lr,1.vp.lr,22.t2.li,1.ty.li,e.sw.li,1.ts.li,1.sw.lk,1.ts.lk,3.t1.li,1.tx.li,3.yg.lk,1.yh.lk,1.t2.lk,1.ty.lk,1.t3.lk,1.tz.lk,3.t4.lg,1.u0.lg,1.t4.lk,1.u0.lk,1.ta.lk,1.u6.lk,3.yw.lk,1.yx.lk,1.tp.lk,1.ul.lk,1.tf.lg,1.ub.lg,1.tf.lk,1.ub.lk,1.tf.ln,1.ub.ln,1.tj.lk,1.uf.lk,3.tn.lk,1.uj.lk,89.17r.18z,1.17r.190,1.18o.190,1.17r.191,1.18q.190,4a.1cl.190,2.1c1.190,h.1ci.190,gm.1t4.1to,8.1tc.1to,3.1tf.1to,10.1sl.1to,1.1sm.1to,1.1sn.1to,1.1ss.1to,1.1sx.1to,1.1sy.1to,1.1t7.1to,1.1tb.1to,30.1xj.1xa,1.1xj.1xz,g.1wh.1x8,1.1wi.1x8,2.1wv.1x8,2c.20i.20s,3.20o.20s,z.1zq.20s,1.1zr.20s,1.1zw.20s,3.20b.20s,6i.287.28m,3.287.27y,1.287.28n,g.275.27w,1.276.27w,1j.2aa.2c7,1i.2bq.2bi,1.2br.2bi,1.2bq.2c7,3g.2fa.2fq,3c.2in.2j9,7.2iu.2j9,1.2iu.2ja,2.2iu.2iq,1.2iy.2j9,3j.2me.2m6,1.2mf.2m6,1.2me.2mv,3y.2qh.2q2,2.2qh.2q7,1.2qk.2q2,1.2qh.2qn,9x.30i.33r,a.30s.33r,5.30x.33r,5.312.33r,5.317.33r,d.30g.33p,a.31t.31u,2.31t.31w,1.33m.328,2.33n.328,9.31t.328,i.32q.33r,a.330.33r,5.335.33r,5.33a.33r,5.33f.33r,d.32o.33p,31.36t.372,25c.5c5.5dh,2.5c7.5dh,2.5c9.5dh,2.5cb.5dh,2.5cd.5dh,4.5ch.5dh,15.5dm.5dh,2.5do.5dh,3.5dq.5dh,1.5dr.5dh,2.5du.5dh,jh.1t.md,1.2p.md,1.1u.lj,1.2q.lj,1.1u.mb,1.2q.mb,1.1u.mp,1.2q.mp,1.5j.ld,1.6f.ld,1.1w.lj,1.2s.lj,1.1w.mb,1.2s.mb,1.1w.mp,1.2s.mp,1.1w.mf,1.2s.mf,1.1w.ml,1.2s.ml,1.7m.lc,1.7n.lc,1.7m.ld,1.7n.ld,1.1x.ml,1.2t.ml,1.1x.mo,1.2t.mo,1.fc.li,1.fd.li,1.1y.lj,1.2u.lj,1.1z.lg,1.2v.lg,1.20.lj,1.2w.lj,1.20.mb,1.2w.mb,1.20.lk,1.2w.lk,1.20.mf,1.2w.mf,1.20.mm,1.2w.mm,1.21.mo,1.2x.mo,1.5r.ld,1.6n.ld,1.23.ld,1.2z.ld,1.23.mb,1.2z.mb,1.23.mp,1.2z.mp,1.24.mb,1.30.mb,1.5yu.lg,1.5yv.lg,1.24.mp,1.30.mp,1.24.ml,1.30.ml,1.25.ld,1.31.ld,1.25.lj,1.31.lj,1.25.mb,1.31.mb,1.26.lj,1.32.lj,1.26.mb,1.32.mb,1.26.mp,1.32.mp,1.26.ml,1.32.ml,1.5x.ld,1.6t.ld,1.5x.lk,1.6t.lk,1.98.lc,1.99.lc,1.98.ld,1.99.ld,1.28.ld,1.34.ld,1.28.lj,1.34.lj,1.2a.lj,1.36.lj,1.2a.mb,1.36.mb,1.5zu.lg,1.5zv.lg,1.2a.mp,1.36.mp,1.2b.lj,1.37.lj,1.2b.mb,1.37.mb,1.9m.lj,1.9n.lj,1.9s.lj,1.9t.lj,1.602.lj,1.603.lj,1.2c.lj,1.38.lj,1.2c.mb,1.38.mb,1.2c.mp,1.38.mp,1.2c.ml,1.38.ml,1.2d.mc,1.39.mc,1.2d.mo,1.39.mo,1.2d.ml,1.39.ml,1.a0.ld,1.a1.ld,1.a2.lk,1.a3.lk,1.2e.lf,1.3a.lf,1.2e.mb,1.3a.mb,1.2f.lc,1.3b.lc,1.2f.ld,1.3b.ld,1.2f.lk,1.3b.lk,1.2f.lj,1.3b.lj,1.2f.mb,1.3b.mb,1.2g.lj,1.3c.lj,1.2g.lk,1.3c.lk,1.2h.lj,1.3d.lj,1.2i.le,1.3e.le,1.2i.mb,1.3e.mb,1.2i.mp,1.3e.mp,1.2w.mp,1.38.lk,1.3b.lm,1.3d.lm,2.an.lj,5.1t.mb,1.2p.mb,1.1t.ll,1.2p.ll,1.5e.ld,1.6a.ld,1.5e.lc,1.6a.lc,1.5e.ll,1.6a.ll,1.5e.lf,1.6a.lf,1.61s.le,1.61t.le,1.76.ld,1.77.ld,1.76.lc,1.77.lc,1.76.ll,1.77.ll,1.76.lf,1.77.lf,1.61s.li,1.61t.li,1.1x.mb,1.2t.mb,1.1x.ll,1.2t.ll,1.1x.lf,1.2t.lf,1.5m.ld,1.6i.ld,1.5m.lc,1.6i.lc,1.5m.ll,1.6i.ll,1.5m.lf,1.6i.lf,1.62g.le,1.62h.le,1.21.ll,1.2x.ll,1.21.mb,1.2x.mb,1.27.mb,1.33.mb,1.27.ll,1.33.ll,1.5w.ld,1.6s.ld,1.5w.lc,1.6s.lc,1.5w.ll,1.6s.ll,1.5w.lf,1.6s.lf,1.630.le,1.631.le,1.bk.ld,1.bl.ld,1.bk.lc,1.bl.lc,1.bk.ll,1.bl.ll,1.bk.lf,1.bl.lf,1.bk.mb,1.bl.mb,1.2d.mb,1.39.mb,1.2d.ll,1.39.ll,1.bz.ld,1.c0.ld,1.bz.lc,1.c0.lc,1.bz.ll,1.c0.ll,1.bz.lf,1.c0.lf,1.bz.mb,1.c0.mb,1.2h.lc,1.3d.lc,1.2h.mb,1.3d.mb,1.2h.ll,1.3d.ll,1.2h.lf,1.3d.lf,7.q9.lv,1.q9.lw,1.64g.lc,1.64h.lc,1.64g.ld,1.64h.ld,1.64g.n6,1.64h.n6,1.pd.lv,1.pd.lw,1.64o.lc,1.64p.lc,1.64o.ld,1.64p.ld,1.64o.n6,1.64p.n6,1.qd.lv,1.qd.lw,1.64w.lc,1.64x.lc,1.64w.ld,1.64x.ld,3.ph.lv,1.ph.lw,1.654.lc,1.655.lc,1.654.ld,1.655.ld,3.qf.lv,1.qf.lw,1.65c.lc,1.65d.lc,1.65c.ld,1.65d.ld,1.65c.n6,1.65d.n6,1.pj.lv,1.pj.lw,1.65k.lc,1.65l.lc,1.65k.ld,1.65l.ld,1.65k.n6,1.65l.n6,1.qh.lv,1.qh.lw,1.65s.lc,1.65t.lc,1.65s.ld,1.65t.ld,1.65s.n6,1.65t.n6,1.pl.lv,1.pl.lw,1.660.lc,1.661.lc,1.660.ld,1.661.ld,1.660.n6,1.661.n6,1.qn.lv,1.qn.lw,1.668.lc,1.669.lc,1.668.ld,1.669.ld,3.pr.lv,1.pr.lw,1.66g.lc,1.66h.lc,1.66g.ld,1.66h.ld,3.qt.lv,1.qt.lw,1.66o.lc,1.66p.lc,1.66o.ld,1.66p.ld,1.66o.n6,1.66p.n6,2.px.lw,2.66x.lc,2.66x.ld,2.66x.n6,1.qx.lv,1.qx.lw,1.674.lc,1.675.lc,1.674.ld,1.675.ld,1.674.n6,1.675.n6,1.q1.lv,1.q1.lw,1.67c.lc,1.67d.lc,1.67c.ld,1.67d.ld,1.67c.n6,1.67d.n6,1.q9.lc,1.q4,1.qd.lc,1.q5,1.qf.lc,1.q6,1.qh.lc,1.q7,1.qn.lc,1.r0,1.qt.lc,1.r1,1.qx.lc,1.r2,3.64g.n9,1.64h.n9,1.64i.n9,1.64j.n9,1.64k.n9,1.64l.n9,1.64m.n9,1.64n.n9,1.64o.n9,1.64p.n9,1.64q.n9,1.64r.n9,1.64s.n9,1.64t.n9,1.64u.n9,1.64v.n9,1.65c.n9,1.65d.n9,1.65e.n9,1.65f.n9,1.65g.n9,1.65h.n9,1.65i.n9,1.65j.n9,1.65k.n9,1.65l.n9,1.65m.n9,1.65n.n9,1.65o.n9,1.65p.n9,1.65q.n9,1.65r.n9,1.674.n9,1.675.n9,1.676.n9,1.677.n9,1.678.n9,1.679.n9,1.67a.n9,1.67b.n9,1.67c.n9,1.67d.n9,1.67e.n9,1.67f.n9,1.67g.n9,1.67h.n9,1.67i.n9,1.67j.n9,1.q9.li,1.q9.lg,1.67k.n9,1.q9.n9,1.q4.n9,2.q9.n6,1.69i.n9,1.pd.li,1.pd.lg,1.pd.lc,1.p2,1.pd.n9,2.qh,3.4o.n6,1.67o.n9,1.qf.n9,1.q6.n9,2.qf.n6,1.69y.n9,1.ph.lc,1.p4,1.pj.lc,1.p5,1.pj.n9,1.69r.lc,1.69r.ld,1.69r.n6,1.qh.li,1.qh.lg,1.qy.lc,1.pc,3.qh.n6,1.qy.n6,1.pl.li,1.pl.lg,1.pl.lc,1.p6,2.6bi.lc,1.6bi.ld,1.6bi.n6,1.qt.li,1.qt.lg,1.qz.lc,1.q8,1.qp.lv,1.qp.lw,1.qt.n6,1.qz.n6,1.px.li,1.px.lg,1.px.lc,1.pa,1.pt.lw,1.4o.lc,1.p1,1.2o,3.67w.n9,1.qx.n9,1.r2.n9,2.qx.n6,1.6ba.n9,1.pr.lc,1.p8,1.q1.lc,1.pb,1.q1.n9,1.50,3.6bm,1.6bn,85.q1,4.23,1.5h,33.6mo.mw,1.6mq.mw,j.6ms.mw,v.6og.mw,1.6ok.mw,1.6oi.mw,1h.6pv.mw,5.6q0.mw,3.6q3.mw,o.6qr.mw,2.6qt.mw,r.6rg.mw,3.6rn.mw,3.6rp.mw,2.6rs.mw,n.1p.mw,2.6sh.mw,b.6rx.mw,1.1o.mw,1.1q.mw,1.6sk.mw,1.6sl.mw,3.6sy.mw,1.6sz.mw,3.6t2.mw,1.6t3.mw,7.6t6.mw,1.6t7.mw,3.6te.mw,1.6tf.mw,3.6ti.mw,1.6tj.mw,z.6ua.mw,1.6ug.mw,1.6uh.mw,1.6uj.mw,1d.6t8.mw,1.6t9.mw,1.6tt.mw,1.6tu.mw,7.6uq.mw,1.6ur.mw,1.6us.mw,1.6ut.mw,1o.9hk,1.9hl,1iq.8gt.mw,12o.9jf.9ll,2.9jh.9ll,2.9jj.9ll,2.9jl.9ll,2.9jn.9ll,2.9jp.9ll,2.9jr.9ll,2.9jt.9ll,2.9jv.9ll,2.9jx.9ll,2.9jz.9ll,2.9k1.9ll,3.9k4.9ll,2.9k6.9ll,2.9k8.9ll,7.9kf.9ll,1.9kf.9lm,2.9ki.9ll,1.9ki.9lm,2.9kl.9ll,1.9kl.9lm,2.9ko.9ll,1.9ko.9lm,2.9kr.9ll,1.9kr.9lm,n.9ja.9ll,a.9lp.9ll,e.9m3.9ll,2.9m5.9ll,2.9m7.9ll,2.9m9.9ll,2.9mb.9ll,2.9md.9ll,2.9mf.9ll,2.9mh.9ll,2.9mj.9ll,2.9ml.9ll,2.9mn.9ll,2.9mp.9ll,3.9ms.9ll,2.9mu.9ll,2.9mw.9ll,7.9n3.9ll,1.9n3.9lm,2.9n6.9ll,1.9n6.9lm,2.9n9.9ll,1.9n9.9lm,2.9nc.9ll,1.9nc.9lm,2.9nf.9ll,1.9nf.9lm,n.9ly.9ll,3.9nz.9ll,1.9o0.9ll,1.9o1.9ll,1.9o2.9ll,4.9od.9ll,13ia.rpk,1.kc4,1.s7e,1.rt4,1.lw1,1.fg2,1.gkl,1.vj0,1.vj0,1.hn5,1.ssx,1.gw7,1.hmw,1.jcm,1.ne1,1.p6t,1.qin,1.qt6,1.r20,1.sjz,1.kxu,1.ljv,1.mah,1.mvy,1.q4d,1.sq2,1.uep,1.fia,1.ghh,1.l50,1.mjf,1.qi5,1.v8e,1.ifk,1.m3v,1.qfh,1.r50,1.jih,1.pnc,1.qvz,1.iq2,1.kd3,1.lm2,1.mpo,1.slq,1.fpi,1.g53,1.gda,1.jwk,1.l3n,1.mj4,1.nhj,1.pa9,1.qh2,1.qjg,1.s1b,1.tv6,1.upb,1.v7e,1.nt8,1.nzz,1.otc,1.q15,1.t1g,1.vb3,1.rfa,1.hjz,1.iro,1.okg,1.pdq,1.mle,1.nuy,1.rsy,1.ttj,1.hjs,1.i8y,1.kyb,1.lp6,1.lxr,1.oq7,1.oxj,1.tor,1.gcy,1.pe3,1.g64,1.g5o,1.o4c,1.ou6,1.q29,1.tpx,1.rk0,1.jin,1.kxu,1.rge,1.fg9,1.i5j,1.iz6,1.mtj,1.n74,1.gev,1.nwb,1.fr3,1.iw9,1.ff1,1.lho,1.k1k,1.opu,1.gjn,1.hge,1.ni9,1.q4p,1.re2,1.la2,1.sds,1.lfs,1.jjy,1.put,1.jog,1.n6t,1.fji,1.g2x,1.g5l,1.kn5,1.oo7,1.prj,1.rf6,1.ssv,1.gdx,1.gn6,1.ho3,1.ir0,1.k3p,1.m4e,1.nxm,1.tkd,1.ui2,1.vbr,1.vda,1.gbf,1.kau,1.l87,1.sbm,1.ino,1.j9s,1.jcw,1.jve,1.lyb,1.mdl,1.n0p,1.o22,1.ovo,1.pdb,1.s9y,1.q9a,1.sgz,1.t3e,1.g7r,1.gbn,1.gql,1.ma0,1.r0i,1.re2,1.iq1,1.iyd,1.jnf,1.l9q,1.oji,1.mt1,1.fl0,1.h6h,1.i5j,1.iii,1.izg,1.muq,1.mzt,1.p7e,1.pc6,1.svo,1.tti,1.tvs,1.u1k,1.fpn,1.o1a,1.ss4,1.trs,1.j4x,1.fie,1.fyy,1.i5q,1.i7z,1.k2h,1.kxu,1.mha,1.ncy,1.q9o,1.sjg,1.vil,1.k94,1.tny,1.gax,1.kfv,1.kj7,1.lkx,1.luk,1.mx5,1.n6h,1.nsb,1.opc,1.u3i,1.g31,1.je6,1.tq0,1.fu3,1.ie1,1.lpm,1.sa2,1.ivf,1.j7o,1.kk7,1.mtj,1.tqe,1.g89,1.glr,1.i91,1.k5v,1.kem,1.ko8,1.lid,1.mx2,1.naa,1.p6h,1.r0v,1.r1d,1.sss,1.tsy,1.gfz,1.lve,1.gm5,1.mhc,1.n14,1.qgq,1.tr7,1.uvr,1.vbz,1.kgn,1.lor,1.pns,1.o97,1.obk,1.olu,1.mo0,1.m8p,1.riw,1.fk0,1.px2,1.g8q,1.g7b,1.ip2,1.jir,1.onq,1.i2t,1.ljy,1.kac,1.saj,1.qx8,1.tot,1.r63,1.iqb,1.g1s,1.gxs,3.hga,2.k8k,3.g66,1.mqy,1.ngq,1.ny4,1.nz2,1.nz9,1.o0f,1.tw6,1.on2,1.p8d,2.qhe,2.rg8,3.shk,1.sn1,4.u7j,1.u7w,1.u94,1.v5g,1.sm6,1.trr,1.fqm,1.fzb,1.g25,1.gcp,1.gdg,1.ggh,1.gwt,1.gzq,1.h2g,1.hfk,1.hig,1.i90,1.i9a,1.j2s,1.j8o,1.j9q,1.jci,1.k0f,1.k4i,1.k9d,1.kn9,1.lmf,1.lqy,1.lya,1.mem,1.mjv,1.mxu,1.ntd,1.ny6,1.nyh,1.nyg,1.nyo,1.nyu,1.nz1,1.o0d,1.o0e,1.o5c,1.o75,1.og0,1.ovo,1.ow9,1.oxt,1.p6a,1.pad,1.pnx,1.prt,1.prt,1.q53,1.r2o,1.r6e,1.rgh,1.ri1,1.rtf,1.ruw,1.sdy,1.shk,1.tsz,1.u0v,1.u2j,1.j1x,1.36cu,1.pp4,3.ffq,1.g51,1.g2w,1.fpc,1.g1x,1.g3k,1.gcn,1.ge2,1.gwt,1.gut,1.gwp,1.gyq,1.hga,1.hir,1.hms,1.hn8,1.huq,1.i08,1.iqa,1.iqh,1.iuh,1.iwd,1.j4o,1.j7y,1.j60,1.j9q,1.j8g,1.jci,1.jec,1.jpg,1.jrw,1.jte,1.k0m,1.k8k,1.kd3,1.kd7,1.keu,1.l89,1.la2,1.lkx,1.lwb,1.lvv,1.lya,1.m5a,1.mem,1.nmv,1.mk5,1.mnj,1.mqy,1.n01,1.n46,1.n5n,1.nbx,1.nbz,1.ngq,1.nh7,1.nhw,1.nka,1.nk0,1.nv0,1.o8h,1.og0,1.ol7,1.orf,1.ovo,1.p4u,1.pad,1.pxu,1.q27,1.qrd,1.r41,1.r5y,1.r6e,1.ren,1.rg8,1.rez,1.rgh,1.rge,1.rfx,1.ri1,1.rka,1.ruw,1.sag,1.sj6,1.srd,1.sxi,1.tq4,1.tsz,1.tw6,1.tzv,1.u0v,1.u17,1.u2j,1.umq,1.vj0,1.313e,1.3138,1.33dh,1.brx,1.cns,1.cop,1.39e1,1.3bgw,1.3i6r,1.vgj,1.vim,1w.15l.14k,2.16a.14n,b.161.14x,1.161.14y,1.1dmx.14x,1.1dmx.14y,1.15c.14n,1.15c.14o,1.15c.14s,1.15d.14s,1.15e.14s,1.15f.14s,1.15g.14s,1.15h.14s,1.15i.14s,2.15k.14s,1.15l.14s,1.15m.14s,1.15n.14s,1.15o.14s,2.15q.14s,2.15s.14s,1.15t.14s,2.15v.14s,1.15w.14s,2.15y.14s,1.15z.14s,1.160.14s,1.161.14s,1.162.14s,1.15h.14p,1.15d.14v,1.15n.14v,1.15w.14v,47g.1huh.1hve,2.1huj.1hve,f.1hut.1hve,3n.1hyp.1hyf,1.1hyq.1hyf,f0.1idj.1ida,1.1idj.1idz,a7.1int.1inu,1.1int.1ink,2.1int.1inx,70.1iuw.1iun,1.1iux.1iun,ot.1jjp.1jjk,10di.2jx3.2jxh,1.2jx4.2jxh,1.2jxb.2jxq,1.2jxb.2jxr,1.2jxb.2jxs,1.2jxb.2jxt,1.2jxb.2jxu,2f.2jzt.2jxh,1.2jzu.2jxh,1.2jzv.2jxq,1.2jzw.2jxq,1.2jzv.2jxr,1.2jzw.2jxr,1m4g.fgd,1.fg8,1.fgh,1.2tcy,1.fog,1.fqm,1.fqz,1.fsy,1.fwa,1.fx5,1.fzb,1.fyn,1.ae6,1.2ud6,1.g25,1.g2c,1.g2s,1.g3b,1.2u58,1.aex,1.g2v,1.g3x,1.2u6j,1.g47,1.g4k,1.fkc,1.g4s,1.g51,1.3ly7,1.g6t,1.g77,1.afz,1.g8r,1.g92,1.gaa,1.gaf,1.ahh,1.gcn,1.gcp,1.gdg,1.ge2,1.ged,1.gee,1.gev,1.gg9,1.ggh,1.ggq,1.ghf,1.ghp,1.ghr,1.ghr,1.ghr,1.2v58,1.m7k,1.gju,1.gkf,1.2vdv,1.gkr,1.gkx,1.gli,1.gpq,1.gmw,1.gnc,1.go8,1.gpu,1.gs6,1.gsw,1.gur,1.gv7,1.gw4,1.gw4,1.gwp,1.gx7,1.gxf,1.gxu,1.h7a,1.gzq,1.h7b,1.h1t,1.h2s,1.g7b,1.hke,1.hce,1.hdg,1.he5,1.haj,1.hf6,1.hf5,1.hik,1.2x9g,1.hki,1.hkn,1.hl2,1.hlm,1.hlu,1.hnm,1.2xm0,1.2xnu,1.hrg,1.hsr,1.ht3,1.hqw,1.huu,1.aum,1.av0,1.hzc,1.i0u,1.i0u,1.2y88,1.i4j,1.i54,1.i5j,1.i5v,1.2yhk,1.i67,1.i6e,1.itv,1.i76,1.ayp,1.i8w,1.i9a,1.ibk,1.ia5,1.2z1g,1.if7,1.2z1i,1.ige,1.igb,1.igs,1.ijl,1.ijm,1.b3j,1.ikd,1.ilk,1.im5,1.ind,1.b4y,1.2zr7,1.b5o,1.ipc,1.ipf,1.ipi,1.iq2,1.3pg2,1.iri,1.3035,1.3035,1.poh,1.isi,1.isi,1.b7r,1.335k,1.3cgq,1.iua,1.iuj,1.b8j,1.ivu,1.ix9,1.ixj,1.iyh,1.j29,1.bay,1.ba4,1.j2s,1.30t0,1.j47,1.j7s,1.j7w,1.j7y,1.j7w,1.j96,1.j9q,1.jaq,1.jac,1.jan,1.jby,1.jci,1.jcm,1.jdc,1.jdn,1.jfh,1.jht,1.jis,1.jm8,1.31n0,1.jlp,1.jjw,1.jmw,1.jnn,1.jqc,1.31td,1.js2,1.jph,1.jop,1.bhq,1.ju1,1.jum,1.jvh,1.juf,1.bjg,1.k0f,1.k18,1.32mi,1.k4j,1.kc8,1.k7d,1.bo9,1.k9d,1.bns,1.bms,1.g42,1.g45,1.kcg,1.k9o,1.pf1,1.deh,1.kd3,1.kd7,1.kdd,1.kf2,1.ker,1.33cz,1.bpl,1.kje,1.kg5,1.klu,1.kn9,1.33hp,1.kni,1.kkf,1.kr8,1.brx,1.ksi,1.kv7,1.kx6,1.l2g,1.33xf,1.l3v,1.bvc,1.l5t,1.34br,1.l78,1.bwu,1.l82,1.l9b,1.la2,1.la3,1.34p9,1.2yvf,1.34sa,1.le6,1.354s,1.lhb,1.lhp,1.lev,1.ljq,1.lku,1.lmf,1.lkx,1.lm1,1.lmg,1.lmt,1.357i,1.lkk,1.lrj,1.lta,1.c37,1.lvv,1.lvr,1.35jl,1.lq1,1.m0e,1.35ni,1.35ou,1.m2u,1.m61,1.m5a,1.m57,1.c5y,1.m6i,1.m7x,1.m7r,1.m99,1.2u5h,1.mdh,1.368z,1.mfw,1.36i3,1.mjs,1.mk5,1.mkw,1.36yw,1.mm8,1.mmt,1.3779,1.37dg,1.mt6,1.mtn,1.cdo,1.mud,1.ce0,1.ce0,1.myv,1.mzg,1.n01,1.n0l,1.n2i,1.cgr,1.n50,1.386u,1.n5q,1.389e,1.n74,1.2zrz,1.nbk,1.38v5,1.38vs,1.38zo,1.cn0,1.cnc,1.nhw,1.394j,1.394i,1.395l,1.396b,1.nj2,1.nj3,1.nj3,1.nka,1.cop,1.nm3,1.cp2,1.cra,1.39r1,1.nri,1.nt8,1.nv0,1.ctf,1.3a5i,1.nyu,1.3a8q,1.3a9x,1.o0f,1.o2z,1.cvj,1.o5c,1.o5m,1.o5r,1.3at8,1.3b1j,1.3b1j,1.oa6,1.d1e,1.3b8r,1.og6,1.og9,1.d2f,1.3beo,1.onm,1.d5s,1.oo8,1.oo3,1.oow,1.3c06,1.orn,1.d8h,1.ouf,1.ow2,1.oxx,1.d9w,1.3ciw,1.3cjr,1.dax,1.3cnt,1.p6i,1.3cqm,1.p79,1.pa2,1.pad,1.3d22,1.3d43,1.pcw,1.3d7s,1.pdc,1.33a7,1.ded,1.pf6,1.phf,1.dfv,1.pj2,1.hx1,1.3dlz,1.3dmd,1.33bn,1.33bw,1.poh,1.pok,1.sda,1.dij,1.psh,1.psb,1.pst,1.gc3,1.ptd,1.ptf,1.ptp,1.puu,1.3ebg,1.put,1.pwd,1.pyb,1.q0d,1.pwj,1.q0t,1.q1z,1.q53,1.pxv,1.q16,1.q18,1.q1o,1.3eie,1.3eqz,1.3emt,1.dnv,1.q9d,1.q9f,1.qae,1.3g0a,1.qck,1.3f3g,1.dp9,1.dpd,1.3f75,1.3ff6,1.dpn,1.qj4,1.qjg,1.qjr,1.qjt,1.qll,1.qko,1.qoe,1.qn6,1.qrd,1.qp4,1.qqz,1.qrq,1.dsn,1.qu9,1.qv5,1.dtl,1.qxs,1.qxv,1.3giv,1.r13,1.r1a,1.dv9,1.r22,1.aez,1.3gz2,1.3h46,1.dz2,1.dzb,1.rds,1.rfx,1.rka,1.rpx,1.3hrc,1.rsb,1.rsx,1.rvf,1.rxz,1.3i9b,1.2upw,1.s0b,1.rzw,1.s1c,1.2uvy,1.s7o,1.sag,1.3jki,1.3jl9,1.sk4,1.smp,1.snl,1.3ju6,1.snv,1.svs,1.t07,1.t08,1.sxo,1.t89,1.t91,1.3ksa,1.tjf,1.ej9,1.tkn,1.3l2v,1.eli,1.ts3,1.iia,1.tur,1.3ltx,1.3lzu,1.epa,1.epi,1.u00,1.3mdm,1.er6,1.3mhi,1.u17,1.u17,1.u21,1.3mpi,1.u76,1.eur,1.u95,1.ucn,1.ude,1.uf2,1.ez2,1.3nsg,1.umq,1.uv4,1.v0d,1.f66,1.f71,1.v3b,1.3owe,1.f7c,1.3oxx,1.3p5a,1.3p8x,1.vcr,1.f9y,1.veh,1.vem,1.vet,1.vf3,1.vfa,1.vgb,1.3pxc";
var NFC_EXCLUDED = "1ug,1uh,1ui,1uj,1uk,1ul,1um,1un,1y4,1y5,1y7,20j,20m,21l,21m,21n,21q,28s,28t,30j,30t,30y,313,318,31l,31y,320,32r,331,336,33b,33g,33t,1dlp,1dlr,1dm2,1dm3,1dm4,1dm5,1dm6,1dm7,1dm8,1dm9,1dma,1dmb,1dmc,1dmd,1dme,1dmg,1dmh,1dmi,1dmj,1dmk,1dmm,1dmo,1dmp,1dmr,1dms,1dmu,1dmv,1dmw,1dmx,1dmy,1dmz,1dn0,1dn1,1dn2,8gs,2jxa,2jxb,2jxc,2jxd,2jxe,2jxf,2jxg,2jzv,2jzw,2jzx,2jzy,2jzz,2k00";
var S_BASE = 44032;
var L_BASE = 4352;
var V_BASE = 4449;
var T_BASE = 4519;
var L_COUNT = 19;
var V_COUNT = 21;
var T_COUNT = 28;
var N_COUNT = V_COUNT * T_COUNT;
var S_COUNT = L_COUNT * N_COUNT;
var tables = null;
function load() {
  const ccc = /* @__PURE__ */ new Map();
  for (const run of NFC_CLASS_RUNS.split(",")) {
    const [start, count, cls] = run.split(".");
    const s = parseInt(start, 36);
    const n = count ? parseInt(count, 36) : 1;
    const c = parseInt(cls, 36);
    for (let k = 0; k < n; k++) ccc.set(s + k, c);
  }
  const raw = /* @__PURE__ */ new Map();
  let cp = 0;
  for (const entry of NFC_DECOMP.split(",")) {
    const [gap, ...to] = entry.split(".");
    cp += parseInt(gap, 36);
    raw.set(cp, to.map((t) => parseInt(t, 36)));
  }
  const excluded = new Set(NFC_EXCLUDED.split(",").map((t) => parseInt(t, 36)));
  const compose = /* @__PURE__ */ new Map();
  for (const [c, to] of raw) {
    if (to.length !== 2 || excluded.has(c) || ccc.has(c) || ccc.has(to[0])) continue;
    compose.set(to[0] * 1114112 + to[1], c);
  }
  const decomp = /* @__PURE__ */ new Map();
  const full = (c) => {
    const done = decomp.get(c);
    if (done) return done;
    const to = raw.get(c);
    if (!to) return [c];
    const out = to.flatMap(full);
    decomp.set(c, out);
    return out;
  };
  for (const c of raw.keys()) full(c);
  return { ccc, decomp, compose };
}
function nfc(text) {
  let plain = true;
  for (let i2 = 0; i2 < text.length; i2++) if (text.charCodeAt(i2) >= 192) {
    plain = false;
    break;
  }
  if (plain) return text;
  const t = tables ?? (tables = load());
  const cls = (c) => t.ccc.get(c) ?? 0;
  const cps = [];
  for (const ch of text) {
    const c = ch.codePointAt(0);
    const s = c - S_BASE;
    if (s >= 0 && s < S_COUNT) {
      cps.push(L_BASE + Math.floor(s / N_COUNT), V_BASE + Math.floor(s % N_COUNT / T_COUNT));
      if (s % T_COUNT) cps.push(T_BASE + s % T_COUNT);
    } else {
      const d = t.decomp.get(c);
      if (d) cps.push(...d);
      else cps.push(c);
    }
  }
  for (let i2 = 1; i2 < cps.length; i2++) {
    const c = cps[i2];
    const k = cls(c);
    if (!k) continue;
    let j = i2;
    while (j > 0 && cls(cps[j - 1]) > k) {
      cps[j] = cps[j - 1];
      j--;
    }
    cps[j] = c;
  }
  const out = [];
  let starter = -1;
  let last = 0;
  for (const c of cps) {
    const k = cls(c);
    if (starter >= 0 && (out.length - 1 === starter || last !== 0 && last < k)) {
      const a = out[starter];
      let composed;
      const l = a - L_BASE, v = c - V_BASE, s = a - S_BASE, tt = c - T_BASE;
      if (l >= 0 && l < L_COUNT && v >= 0 && v < V_COUNT) composed = S_BASE + (l * V_COUNT + v) * T_COUNT;
      else if (s >= 0 && s < S_COUNT && s % T_COUNT === 0 && tt > 0 && tt < T_COUNT) composed = a + tt;
      else composed = t.compose.get(a * 1114112 + c);
      if (composed !== void 0) {
        out[starter] = composed;
        continue;
      }
    }
    if (k === 0) starter = out.length;
    last = k;
    out.push(c);
  }
  let r = "";
  for (const c of out) r += String.fromCodePoint(c);
  return r;
}
var OUTSIDE_JSON_MAX_DEPTH = 200;
function textTooDeep(text, max2 = OUTSIDE_JSON_MAX_DEPTH) {
  let depth = 0;
  let inString = false;
  for (let i2 = 0; i2 < text.length; i2++) {
    const c = text.charCodeAt(i2);
    if (inString) {
      if (c === 92) i2++;
      else if (c === 34) inString = false;
    } else if (c === 34) {
      inString = true;
    } else if (c === 123 || c === 91) {
      if (++depth > max2) return true;
    } else if (c === 125 || c === 93) {
      depth--;
    }
  }
  return false;
}
function parseOutsideJson(text) {
  if (textTooDeep(text)) return { ok: false, fault: "too_deep" };
  let value;
  try {
    value = JSON.parse(text);
  } catch (err2) {
    return { ok: false, fault: err2 instanceof SyntaxError ? "not_json" : "too_deep" };
  }
  if (typeof value === "number") return Number.isFinite(value) ? { ok: true, value } : { ok: false, fault: "number_out_of_range" };
  if (value === null || typeof value !== "object") return { ok: true, value };
  let badNumber = false;
  const stack = [value];
  while (stack.length > 0) {
    const item = stack.pop();
    const children = Array.isArray(item) ? item : Object.values(item);
    for (const child of children) {
      if (typeof child === "number") {
        if (!Number.isFinite(child)) badNumber = true;
      } else if (child !== null && typeof child === "object") {
        stack.push(child);
      }
    }
  }
  return badNumber ? { ok: false, fault: "number_out_of_range" } : { ok: true, value };
}
var TYPES = new Set(ELEMENT_TYPES);
var SPATIAL = /* @__PURE__ */ new Set(["map", "pin", "zone", "marker"]);
var FIXED_NAMES = [["world.json", false], ["elements", true], ["spatial", true]];
function misnamedFixedName(paths) {
  const firsts = /* @__PURE__ */ new Map();
  for (const p of paths) {
    const slash = p.indexOf("/");
    const first = slash < 0 ? p : p.slice(0, slash);
    firsts.set(first, (firsts.get(first) ?? false) || slash >= 0);
  }
  for (const [name, isFolder] of FIXED_NAMES) {
    if (firsts.get(name) === isFolder) continue;
    for (const [first, folder] of firsts) {
      if (folder === isFolder && first !== name && simpleCaseFold(nfc(first)) === name) {
        return { found: isFolder ? `${first}/` : first, wanted: isFolder ? `${name}/` : name };
      }
    }
  }
  return null;
}
function isTransientPath(path) {
  if (/\.(crswap|tmp)$/i.test(path)) return true;
  if (!path.startsWith(".atlas/")) return false;
  const rest = path.slice(".atlas/".length);
  return rest === "lock" || rest === "making" || rest === "landing" || rest === "rekey-journal.json" || /^move[^/]*\.json$/.test(rest);
}
function byCodePoint(a, b) {
  if (a === b) return 0;
  const x2 = Array.from(a);
  const y = Array.from(b);
  const n = Math.min(x2.length, y.length);
  for (let i2 = 0; i2 < n; i2++) {
    const d = x2[i2].codePointAt(0) - y[i2].codePointAt(0);
    if (d !== 0) return d;
  }
  return x2.length - y.length;
}
function uuidKey(value) {
  if (typeof value !== "string") return null;
  let h = value.split("urn:").join("").split("uuid:").join("");
  h = h.replace(/^[{}]+|[{}]+$/g, "").split("-").join("");
  if (!/^[0-9a-fA-F]{32}$/.test(h)) return null;
  h = h.toLowerCase();
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
function layoutOf(segments) {
  if (segments.length !== 3 || !segments[2].endsWith(".json")) return null;
  if (segments[0] === "elements" && TYPES.has(segments[1])) return { rank: 0, dir: segments[1] };
  if (segments[0] === "spatial" && SPATIAL.has(segments[1])) return { rank: 1, dir: segments[1] };
  return null;
}
var decoder = new TextDecoder("utf-8", { fatal: true });
function parseJson(data) {
  let text;
  try {
    text = decoder.decode(data);
  } catch {
    return { ok: false, fault: "not_json" };
  }
  return parseOutsideJson(text);
}
var isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var passedOver = (path, segments) => segments.some((s) => s.startsWith(".")) || isTransientPath(path);
function readFolder(entries) {
  let world = null;
  let worldFault;
  const found = [];
  for (const entry of entries) {
    const segments = entry.path.split("/");
    if (passedOver(entry.path, segments)) continue;
    if (entry.path === "world.json") {
      const parsed = parseJson(entry.data);
      if (!parsed.ok) worldFault = parsed.fault;
      if (parsed.ok && isObject(parsed.value) && typeof parsed.value.id === "string" && parsed.value.id !== "") {
        const { api: _api, ...rest } = parsed.value;
        world = rest;
      }
      continue;
    }
    const at2 = layoutOf(segments);
    if (at2) found.push({ path: entry.path, data: entry.data, ...at2 });
    else if (segments.length === 3 && /\.json$/i.test(segments[2])) {
      const typed = layoutOf([segments[0], segments[1], "x.json"]);
      if (typed) found.push({ path: entry.path, data: entry.data, ...typed, misspelt: true });
    }
  }
  found.sort((a, b) => a.rank - b.rank || byCodePoint(a.path, b.path));
  const elements = [];
  const skipped = [];
  const seen = /* @__PURE__ */ new Set();
  let legacy = 0;
  for (const f of found) {
    if (f.misspelt) {
      skipped.push({ path: f.path, reason: "extension" });
      continue;
    }
    const parsed = parseJson(f.data);
    if (!parsed.ok) {
      skipped.push({ path: f.path, reason: parsed.fault });
      continue;
    }
    const body = parsed.value;
    if (!isObject(body) || typeof body.id !== "string" || body.id === "") {
      skipped.push({ path: f.path, reason: "no_id" });
      continue;
    }
    if (seen.has(body.id)) {
      skipped.push({ path: f.path, reason: "duplicate", id: body.id });
      continue;
    }
    seen.add(body.id);
    const key = uuidKey(body.id);
    const type = typeof body.type === "string" && TYPES.has(body.type) ? body.type : f.dir;
    elements.push({ type, id: body.id, key, body, path: f.path });
    if (f.rank === 1) legacy++;
  }
  const served = elements.map((e) => ({
    path: e.path,
    type: e.type,
    id: e.id,
    name: typeof e.body.name === "string" ? e.body.name : null
  }));
  const misnamed = misnamedFixedName(entries.map((e) => e.path));
  if (misnamed) return { world: null, elements: [], report: { world: false, elements: 0, legacy: 0, served: [], skipped: [], misnamed } };
  return {
    world,
    elements,
    report: { world: world !== null, elements: elements.length, legacy, served, skipped, misnamed, ...worldFault ? { worldFault } : {} }
  };
}
var WORLD_FILE = "world.json";
var MARKER_NAME = "mimetype";
var WORLD_FILE_MEDIA_TYPE = "application/vnd.onlyworlds.world+zip";
var WORLD_FILE_MAX_BYTES = 2 * 1024 ** 3;
var WORLD_FILE_MAX_ENTRIES = 5e5;
var MESSAGES = {
  unsafe_path: "The world file holds a path that cannot be written safely.",
  too_big: "The world file is bigger than the budget allows, or a file in it is bigger than it says.",
  too_many: "The world file holds more files than the budget allows.",
  not_a_world: "The file is not a world: it has no readable world.json with an id.",
  more_than_one: "The file holds more than one world.",
  not_openable: "The file is not a zip that can be read.",
  duplicate: "The world file holds two entries with the same name.",
  collision: "The world file holds two names that differ only in case or in how an accent is written.",
  link: "The world file holds a link or a special file.",
  method: "The world file holds an encrypted entry, or one compressed other than stored or deflate.",
  name_case: "The world file holds world.json, elements/ or spatial/ in another case, and not the name itself.",
  name: "The world file holds a name that some disk cannot hold.",
  marker: "The world file's mimetype entry is not the OnlyWorlds media type."
};
var OwWorldFileError = class extends Error {
  constructor(reason, message = MESSAGES[reason], worldFault) {
    super(message);
    this.name = "OwWorldFileError";
    this.reason = reason;
    if (worldFault !== void 0) this.worldFault = worldFault;
  }
};
var READ_OPTION_KEYS = ["maxBytes", "maxEntries", "skip"];
var refuse = (reason, message) => {
  throw new OwWorldFileError(reason, message);
};
function pathFault(name) {
  if (name.includes("\\")) return "holds a backslash";
  if (name.startsWith("/")) return "is absolute";
  if (/^[A-Za-z]:/.test(name)) return "names a drive";
  if (name.split("/").some((seg) => seg === "" || seg === "." || seg === "..")) return "has an empty, . or .. segment";
  return null;
}
var RESERVED = /* @__PURE__ */ new Set([
  "CON",
  "PRN",
  "AUX",
  "NUL",
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((i2) => [`COM${i2}`, `LPT${i2}`])
]);
var BAD_CHAR = /[<>:"|?*\p{Cc}]/u;
var LONE_SURROGATE = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/;
function segmentFault(seg) {
  if (LONE_SURROGATE.test(seg)) return "is not well-formed Unicode: it holds half of a surrogate pair";
  if (BAD_CHAR.test(seg)) return "holds a reserved or control character";
  if (seg.endsWith(".") || seg.endsWith(" ")) return "ends in a dot or a space";
  if (RESERVED.has(seg.split(".")[0].toUpperCase())) return "is a Windows device name";
  return null;
}
function nameFault(name) {
  for (const seg of name.split("/")) {
    const fault = segmentFault(seg);
    if (fault) return `segment ${JSON.stringify(seg)} ${fault}`;
  }
  return null;
}
function isJunk(path) {
  return path.split("/").some((seg) => seg === "__MACOSX" || seg === ".DS_Store" || seg === "Thumbs.db");
}
function foldName(name) {
  return simpleCaseFold(nfc(name));
}
function byCodePoint2(a, b) {
  const n = Math.min(a.length, b.length);
  for (let i2 = 0; i2 < n; i2++) {
    const x2 = a.codePointAt(i2);
    const y = b.codePointAt(i2);
    if (x2 !== y) return x2 - y;
    if (x2 > 65535) i2++;
  }
  return a.length - b.length;
}
var u162 = (b, o) => b[o] | b[o + 1] << 8;
var u32 = (b, o) => (b[o] | b[o + 1] << 8 | b[o + 2] << 16) + b[o + 3] * 16777216;
var u64 = (b, o) => u32(b, o) + u32(b, o + 4) * 4294967296;
var SIG_LOCAL = 67324752;
var SIG_CENTRAL = 33639248;
var SIG_END = 101010256;
var SIG_END64 = 101075792;
var SIG_LOCATOR64 = 117853008;
var MAX32 = 4294967295;
var utf8 = new TextDecoder("utf-8", { fatal: true });
var latin1 = (b) => {
  let s = "";
  for (const x2 of b) s += String.fromCharCode(x2);
  return s;
};
function centralDirectory(bytes) {
  const len = bytes.length;
  let end = -1;
  for (let i2 = len - 22; i2 >= Math.max(0, len - 22 - 65535); i2--) {
    if (u32(bytes, i2) === SIG_END) {
      end = i2;
      break;
    }
  }
  if (end < 0) refuse("not_openable", "The file is not a zip: it has no end of central directory.");
  const thisDisk = u162(bytes, end + 4);
  const cdDisk = u162(bytes, end + 6);
  if (!(thisDisk === 0 && cdDisk === 0 || thisDisk === 65535 && cdDisk === 65535)) {
    refuse("not_openable", `The zip spans disks (its end record says disk ${thisDisk}, the directory on disk ${cdDisk}).`);
  }
  let cdSize = u32(bytes, end + 12);
  let cdOffset = u32(bytes, end + 16);
  const loc = end - 20;
  if (loc >= 0 && u32(bytes, loc) === SIG_LOCATOR64) {
    if (u32(bytes, loc + 4) !== 0 || u32(bytes, loc + 16) > 1) refuse("not_openable", "The zip spans disks (zip64).");
    const rec = u64(bytes, loc + 8);
    if (rec + 56 > len || u32(bytes, rec) !== SIG_END64) refuse("not_openable", "The zip64 end record is missing.");
    if (u32(bytes, rec + 16) !== 0 || u32(bytes, rec + 20) !== 0) refuse("not_openable", "The zip spans disks (zip64).");
    cdSize = u64(bytes, rec + 40);
    cdOffset = u64(bytes, rec + 48);
  }
  const cdEnd = cdOffset + cdSize;
  if (cdEnd > len) refuse("not_openable", "The central directory lies past the end of the file.");
  const out = [];
  let p = cdOffset;
  while (p < cdEnd) {
    if (p + 46 > cdEnd || u32(bytes, p) !== SIG_CENTRAL) refuse("not_openable", "The central directory is broken.");
    const flags = u162(bytes, p + 8);
    const nlen = u162(bytes, p + 28);
    const elen = u162(bytes, p + 30);
    const clen2 = u162(bytes, p + 32);
    const nameBytes = bytes.subarray(p + 46, p + 46 + nlen);
    const extra = bytes.subarray(p + 46 + nlen, p + 46 + nlen + elen);
    let usize = u32(bytes, p + 24);
    let csize = u32(bytes, p + 20);
    let offset = u32(bytes, p + 42);
    if (usize === MAX32 || csize === MAX32 || offset === MAX32) {
      for (let q = 0; q + 4 <= extra.length; q += 4 + u162(extra, q + 2)) {
        if (u162(extra, q) !== 1) continue;
        let r = q + 4;
        const stop = r + u162(extra, q + 2);
        const next = () => {
          if (r + 8 > stop) refuse("not_openable", "A zip64 extra field is short.");
          const v = u64(extra, r);
          r += 8;
          return v;
        };
        if (usize === MAX32) usize = next();
        if (csize === MAX32) csize = next();
        if (offset === MAX32) offset = next();
        break;
      }
    }
    const nonAscii = nameBytes.some((x2) => x2 > 127);
    let name;
    let badUtf8 = false;
    if (flags & 2048) {
      try {
        name = utf8.decode(nameBytes);
      } catch {
        name = latin1(nameBytes);
        badUtf8 = true;
      }
    } else {
      name = latin1(nameBytes);
    }
    out.push({
      name,
      flags,
      method: u162(bytes, p + 10),
      crc: u32(bytes, p + 16),
      csize,
      usize,
      offset,
      external: u32(bytes, p + 38),
      nonAscii,
      badUtf8
    });
    p += 46 + nlen + elen + clen2;
  }
  if (p !== cdEnd) refuse("not_openable", "The central directory is broken.");
  return out;
}
var crcTable = null;
function crc32(data) {
  if (!crcTable) {
    crcTable = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c2 = n;
      for (let k = 0; k < 8; k++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
      crcTable[n] = c2;
    }
  }
  let c = -1;
  for (let i2 = 0; i2 < data.length; i2++) c = crcTable[(c ^ data[i2]) & 255] ^ c >>> 8;
  return (c ^ -1) >>> 0;
}
var CHUNK = 64 * 1024;
var DEFLATE_MAX_RATIO = 1032;
function inflateWithin(payload, size) {
  if (payload.length === 0) return inflateSync(payload);
  const room = Math.min(size, payload.length * DEFLATE_MAX_RATIO) + 1;
  try {
    return inflateSync(payload, { out: new Uint8Array(room) });
  } catch (err2) {
    if (err2 instanceof RangeError) return inflateSync(payload);
    throw err2;
  }
}
function throws(run) {
  const engine = Error;
  const limit = engine.stackTraceLimit;
  const set = (n) => {
    try {
      engine.stackTraceLimit = n;
    } catch {
    }
  };
  if (typeof limit === "number") set(0);
  try {
    run();
    return false;
  } catch {
    return true;
  } finally {
    if (typeof limit === "number") set(limit);
  }
}
function endsEarly(payload, size) {
  const short = payload.subarray(0, payload.length - 1);
  return !throws(() => {
    if (short.length <= CHUNK) {
      inflateWithin(short, size);
    } else {
      const inf = new Inflate(() => {
      });
      for (let i2 = 0; i2 < short.length; i2 += CHUNK) {
        const stop = Math.min(i2 + CHUNK, short.length);
        inf.push(short.subarray(i2, stop), stop === short.length);
      }
    }
  });
}
function inflateEntry(bytes, e) {
  const off = e.offset;
  if (off + 30 > bytes.length || u32(bytes, off) !== SIG_LOCAL) refuse("not_openable", `${e.name}: no local header at its offset.`);
  const start = off + 30 + u162(bytes, off + 26) + u162(bytes, off + 28);
  const payload = bytes.subarray(start, start + e.csize);
  let data;
  if (e.method === 0) {
    data = payload;
  } else if (payload.length <= CHUNK) {
    try {
      data = inflateWithin(payload, e.usize);
    } catch {
      return refuse("not_openable", `${e.name}: its deflate stream is broken.`);
    }
  } else {
    const out = new Uint8Array(e.usize);
    let n = 0;
    let over = false;
    const inf = new Inflate((chunk) => {
      if (n + chunk.length > e.usize) {
        over = true;
        throw new Error("past its size");
      }
      out.set(chunk, n);
      n += chunk.length;
    });
    try {
      for (let i2 = 0; i2 < payload.length; i2 += CHUNK) {
        const stop = Math.min(i2 + CHUNK, payload.length);
        inf.push(payload.subarray(i2, stop), stop === payload.length);
      }
    } catch {
      if (!over) refuse("not_openable", `${e.name}: its deflate stream is broken.`);
    }
    data = over ? new Uint8Array(e.usize + 1) : out.subarray(0, n);
  }
  if (data.length > e.usize) refuse("too_big", `${e.name} holds more than the ${e.usize} bytes it declares.`);
  if (data.length !== e.usize) refuse("not_openable", `${e.name} holds ${data.length} bytes and declares ${e.usize}.`);
  if (e.method !== 0 && payload.length > 0 && endsEarly(payload, e.usize)) {
    refuse("not_openable", `${e.name}: its deflate stream ends before its declared compressed size.`);
  }
  if (crc32(data) !== e.crc) refuse("not_openable", `${e.name} fails its CRC.`);
  return data.buffer.byteLength === data.length ? data : data.slice();
}
function parseWorld(data) {
  let meta;
  const text = new TextDecoder().decode(data);
  if (textTooDeep(text)) {
    throw new OwWorldFileError("not_a_world", `${MESSAGES.not_a_world} Its world.json is nested more than ${OUTSIDE_JSON_MAX_DEPTH} deep.`, "too_deep");
  }
  try {
    meta = JSON.parse(text);
  } catch {
    throw new OwWorldFileError("not_a_world", MESSAGES.not_a_world, "not_json");
  }
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) throw new OwWorldFileError("not_a_world");
  const id = meta.id;
  if (typeof id !== "string" || !id.trim()) throw new OwWorldFileError("not_a_world");
  return meta;
}
function withoutLink(data, meta) {
  if (!("api" in meta)) return { data, world: meta };
  const { api: _link, ...rest } = meta;
  return { data: new TextEncoder().encode(JSON.stringify(rest, null, 2) + "\n"), world: rest };
}
function checkCollisions(names) {
  const byFold = /* @__PURE__ */ new Map();
  const segFold = /* @__PURE__ */ new Map();
  const done = /* @__PURE__ */ new Set();
  for (const raw of names) {
    const segs = (raw.endsWith("/") ? raw.slice(0, -1) : raw).split("/");
    let prefix = "";
    let folded = "";
    for (let i2 = 0; i2 < segs.length; i2++) {
      let f = segFold.get(segs[i2]);
      if (f === void 0) {
        f = foldName(segs[i2]);
        segFold.set(segs[i2], f);
      }
      prefix = i2 ? `${prefix}/${segs[i2]}` : segs[i2];
      folded = i2 ? `${folded}/${f}` : f;
      if (done.has(prefix)) continue;
      done.add(prefix);
      const other = byFold.get(folded);
      if (other !== void 0) {
        refuse("collision", `The names ${JSON.stringify(other)} and ${JSON.stringify(prefix)} are one name after NFC and case folding.`);
      }
      byFold.set(folded, prefix);
    }
  }
}
function checkFileAndFolder(files) {
  const seen = /* @__PURE__ */ new Set();
  for (const n of files) {
    const segs = n.split("/");
    let prefix = "";
    for (let i2 = 0; i2 < segs.length - 1; i2++) {
      prefix = i2 ? `${prefix}/${segs[i2]}` : segs[i2];
      if (seen.has(prefix)) continue;
      seen.add(prefix);
      if (files.has(prefix)) refuse("unsafe_path", `${JSON.stringify(prefix)} is a file and a folder.`);
    }
  }
}
function readWorldFile(bytes, opts = {}) {
  refuseUnknownOptions("readWorldFile", opts, READ_OPTION_KEYS, "Nothing was read.");
  const maxBytes = opts.maxBytes ?? WORLD_FILE_MAX_BYTES;
  const maxEntries = opts.maxEntries ?? WORLD_FILE_MAX_ENTRIES;
  const entries = centralDirectory(bytes);
  const seen = /* @__PURE__ */ new Set();
  const files = [];
  let declared = 0;
  for (const e of entries) {
    const name2 = e.name;
    const isDir = name2.endsWith("/");
    const bare = isDir ? name2.slice(0, -1) : name2;
    const quoted = JSON.stringify(name2);
    const fault = pathFault(bare);
    if (fault) refuse("unsafe_path", `The entry ${quoted} ${fault}.`);
    const kind2 = e.external >>> 16 & 61440;
    if (kind2 !== 0 && kind2 !== 32768 && kind2 !== 16384) refuse("link", `The entry ${quoted} is a link or a special file.`);
    if (e.flags & 65) refuse("method", `The entry ${quoted} is encrypted.`);
    if (e.method !== 0 && e.method !== 8) refuse("method", `The entry ${quoted} uses method ${e.method} (only stored and deflate).`);
    if (e.badUtf8) refuse("name", `The entry ${quoted} is flagged UTF-8 and is not.`);
    if (e.nonAscii && !(e.flags & 2048)) refuse("name", `The entry ${quoted} is not ASCII and lacks the UTF-8 flag.`);
    const bad = nameFault(bare);
    if (bad) refuse("name", `The entry ${quoted}: ${bad}.`);
    if (seen.has(name2)) refuse("duplicate", `The entry ${quoted} appears twice.`);
    seen.add(name2);
    if (isDir) continue;
    files.push(e);
    if (files.length > maxEntries) refuse("too_many", `The world file holds more than ${maxEntries} files.`);
    declared += e.usize;
    if (declared > maxBytes) refuse("too_big", `The world file declares more than ${maxBytes} bytes.`);
  }
  checkCollisions(seen);
  const names = new Set(files.map((e) => e.name));
  checkFileAndFolder(names);
  const marker = files.find((e) => e.name === MARKER_NAME);
  if (marker && new TextDecoder("utf-8", { ignoreBOM: true }).decode(inflateEntry(bytes, marker)) !== WORLD_FILE_MEDIA_TYPE) {
    refuse("marker", "The mimetype entry holds other bytes than the OnlyWorlds media type.");
  }
  const candidates = [...names].filter((n) => n !== MARKER_NAME && !isJunk(n));
  let prefix;
  if (candidates.includes(WORLD_FILE)) {
    prefix = "";
  } else {
    const roots = new Set(candidates.filter((n) => n.split("/").length === 2 && n.endsWith(`/${WORLD_FILE}`) && !n.startsWith(".")).map((n) => n.slice(0, -WORLD_FILE.length)));
    if (roots.size === 0) {
      const odd = candidates.find((n) => {
        const s = n.split("/");
        return s.length <= 2 && !s[0].startsWith(".") && s[s.length - 1] !== WORLD_FILE && simpleCaseFold(nfc(s[s.length - 1])) === WORLD_FILE;
      });
      if (odd) refuse("name_case", `It holds ${odd} where the folder format names ${odd.slice(0, odd.length - WORLD_FILE.length)}${WORLD_FILE}.`);
      refuse("not_a_world", "There is no world.json at the root or in one top-level folder.");
    }
    if (roots.size > 1) refuse("more_than_one", `The file holds worlds in ${[...roots].join(", ")}.`);
    prefix = [...roots][0];
  }
  const inside = new Set(candidates.filter((n) => n.startsWith(prefix)));
  for (const n of inside) {
    const rel = n.slice(prefix.length);
    if (rel.split("/").slice(0, -1).some((seg) => seg.startsWith("."))) continue;
    if (rel !== WORLD_FILE && rel.endsWith(`/${WORLD_FILE}`) && !rel.startsWith("records/")) {
      refuse("more_than_one", `A second world.json sits inside the world: ${n}.`);
    }
  }
  const misnamed = misnamedFixedName([...inside].map((n) => n.slice(prefix.length)));
  if (misnamed) refuse("name_case", `It holds ${prefix}${misnamed.found} where the folder format names ${prefix}${misnamed.wanted}.`);
  const content = /* @__PURE__ */ new Map();
  for (const e of files) {
    const data = inflateEntry(bytes, e);
    if (inside.has(e.name)) content.set(e.name, data);
  }
  const worldName = `${prefix}${WORLD_FILE}`;
  const parsed = withoutLink(content.get(worldName), parseWorld(content.get(worldName)));
  const out = [];
  for (const [n, data] of content) {
    const path = n.slice(prefix.length);
    if (opts.skip?.(path)) continue;
    out.push({ path, data: n === worldName ? parsed.data : data });
  }
  out.sort((a, b) => byCodePoint2(a.path, b.path));
  const name = parsed.world.name;
  return {
    worldId: parsed.world.id,
    name: typeof name === "string" ? name : "",
    world: parsed.world,
    files: out
  };
}
var PARTS = /* @__PURE__ */ new Set(["elements", "spatial", "media", "records"]);
function carried(path) {
  if (isJunk(path)) return false;
  if (path === WORLD_FILE) return true;
  const segs = path.split("/");
  if (segs.length < 2) return false;
  if (segs[0].startsWith(".")) return true;
  if (!PARTS.has(segs[0])) return false;
  if (segs[0] === "records") return true;
  return !segs.some((s) => s.startsWith(".")) && !path.endsWith(".meta");
}
var STAMP = new Date(1980, 0, 1, 0, 0, 0);
var WRITE_OPTION_KEYS = ["includePrivateRecords", "includeHidden", "includeAuthorFields", "report"];
var RECORDS_MANIFEST = "records/RECORDS.json";
var AUTHOR_FIELDS = ["created_by", "changed_by", "changed_via", "changed_client", "doors"];
function writeOptions(opts) {
  if (opts === void 0 || opts === null) return { includePrivate: false, includeHidden: true, includeAuthorFields: false };
  if (typeof opts !== "object") throw new TypeError(`writeWorldFile: options must be an object, such as { includePrivateRecords: true }. Nothing was written.`);
  refuseUnknownOptions("writeWorldFile", opts, WRITE_OPTION_KEYS, "Nothing was written.");
  const o = opts;
  for (const key of ["includePrivateRecords", "includeHidden", "includeAuthorFields"]) {
    const asked = o[key];
    if (asked !== void 0 && typeof asked !== "boolean") {
      throw new TypeError(`writeWorldFile: ${key} must be true or false; got ${JSON.stringify(asked) ?? String(asked)}. Nothing was written.`);
    }
  }
  if (o.report !== void 0 && typeof o.report !== "function") {
    throw new TypeError(`writeWorldFile: report must be a function; got ${JSON.stringify(o.report) ?? String(o.report)}. Nothing was written.`);
  }
  return {
    includePrivate: o.includePrivateRecords === true,
    includeHidden: o.includeHidden !== false,
    includeAuthorFields: o.includeAuthorFields === true,
    report: o.report
  };
}
function elementFiles(files) {
  const { elements, report } = readFolder(files);
  const twice = new Set(report.skipped.filter((s) => s.reason === "duplicate").map((s) => s.id));
  return new Map(elements.filter((e) => !twice.has(e.id)).map((e) => [e.path, e.body]));
}
function underElementFolders(path) {
  return path.startsWith("elements/") || path.startsWith("spatial/");
}
function hasHiddenMark(doc) {
  const mark = doc.hidden;
  return mark !== void 0 && mark !== null && mark !== false;
}
function unreadObject(data) {
  let text;
  try {
    text = utf8.decode(data);
  } catch {
    return void 0;
  }
  const r = parseOutsideJson(text);
  if (!r.ok || r.value === null || typeof r.value !== "object" || Array.isArray(r.value)) return void 0;
  return r.value;
}
function writesUnheldInteger(data) {
  let text;
  try {
    text = utf8.decode(data);
  } catch {
    return false;
  }
  const n = text.length;
  for (let i2 = 0; i2 < n; i2++) {
    const c = text.charCodeAt(i2);
    if (c === 34) {
      for (i2++; i2 < n && text.charCodeAt(i2) !== 34; i2++) if (text.charCodeAt(i2) === 92) i2++;
      continue;
    }
    if (c === 45 || c >= 48 && c <= 57) {
      let j = i2 + 1;
      while (j < n && /[0-9.eE+-]/.test(text[j])) j++;
      const token = text.slice(i2, j);
      i2 = j - 1;
      if (/^-?(0|[1-9][0-9]*)$/.test(token) && token.replace("-", "").length > 15) {
        const read = Number(token);
        if (!Number.isFinite(read) || BigInt(read) !== BigInt(token)) return true;
      }
    }
  }
  return false;
}
function withoutAuthorFields(doc) {
  if (doc === void 0) return null;
  const present = AUTHOR_FIELDS.filter((k) => k in doc);
  if (!present.length) return null;
  for (const k of present) delete doc[k];
  return new TextEncoder().encode(JSON.stringify(doc, null, 2) + "\n");
}
function privateProducers(files) {
  const manifest = files.find((f) => f.path === RECORDS_MANIFEST);
  if (!manifest) return [];
  const unreadable = (why) => {
    throw new TypeError(`writeWorldFile: ${RECORDS_MANIFEST} ${why}, so which records are private cannot be read and none is left out by guess (spec \xA74.7, OW-8). Fix the manifest, or pass { includePrivateRecords: true } to carry every record. Nothing was written.`);
  };
  let doc;
  try {
    doc = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(manifest.data));
  } catch {
    unreadable("is not JSON");
  }
  if (!Array.isArray(doc)) unreadable("is not a JSON array of entries");
  const out = [];
  for (const entry of doc) {
    if (entry === null || typeof entry !== "object" || Array.isArray(entry)) unreadable("holds an entry that is not an object");
    const { producer, private: isPrivate } = entry;
    if (isPrivate !== true) continue;
    if (typeof producer !== "string" || producer === "") unreadable("marks an entry private without a producer name");
    out.push(producer);
  }
  return out;
}
function writeWorldFile(files, topDir, opts = {}) {
  const { includePrivate, includeHidden, includeAuthorFields, report } = writeOptions(opts);
  if (pathFault(topDir) || topDir.includes("/")) throw new OwWorldFileError("unsafe_path");
  const seen = /* @__PURE__ */ new Set();
  for (const f of files) {
    if (pathFault(f.path)) throw new OwWorldFileError("unsafe_path");
    if (seen.has(f.path)) throw new OwWorldFileError("unsafe_path", `The path ${f.path} is listed twice.`);
    seen.add(f.path);
  }
  const misnamed = misnamedFixedName(files.map((f) => f.path));
  if (misnamed) {
    throw new OwWorldFileError("name_case", `The folder holds ${misnamed.found} where the folder format names ${misnamed.wanted}. Nothing was written.`);
  }
  const left = new Set(includePrivate ? [] : privateProducers(files).map(foldName));
  const inPrivate = (path) => {
    const segs = path.split("/");
    return segs.length > 2 && segs[0] === "records" && left.has(foldName(segs[1]));
  };
  let hiddenLeftOut = 0;
  const unreadPaths = [];
  const elements = includeHidden && includeAuthorFields ? /* @__PURE__ */ new Map() : elementFiles(files);
  const kept = files.filter((f) => {
    if (!carried(f.path) || inPrivate(f.path)) return false;
    if (includeHidden || !underElementFolders(f.path)) return true;
    const doc = elements.get(f.path);
    if (doc === void 0) {
      unreadPaths.push(f.path);
      return false;
    }
    if (hasHiddenMark(doc)) {
      hiddenLeftOut++;
      return false;
    }
    return true;
  });
  unreadPaths.sort(byCodePoint2);
  if (!kept.some((f) => f.path === WORLD_FILE)) throw new OwWorldFileError("not_a_world");
  const keys = kept.map((f) => `${topDir}/${f.path}`);
  for (const key of keys) {
    const bad = nameFault(key);
    if (bad) throw new OwWorldFileError("name", `The path ${key}: ${bad}.`);
  }
  checkCollisions([MARKER_NAME, ...keys]);
  checkFileAndFolder(/* @__PURE__ */ new Set([MARKER_NAME, ...keys]));
  const input = {
    [MARKER_NAME]: [new TextEncoder().encode(WORLD_FILE_MEDIA_TYPE), { level: 0, mtime: STAMP }]
  };
  let authorFieldsLeftOut = 0;
  for (const f of [...kept].sort((a, b) => byCodePoint2(a.path, b.path))) {
    let data = f.data;
    if (f.path === WORLD_FILE) {
      data = withoutLink(data, parseWorld(data)).data;
    } else if (!includeAuthorFields && !writesUnheldInteger(f.data)) {
      const doc = elements.get(f.path) ?? (underElementFolders(f.path) ? unreadObject(f.data) : void 0);
      const bare = withoutAuthorFields(doc);
      if (bare) {
        data = bare;
        authorFieldsLeftOut++;
      }
    }
    input[`${topDir}/${f.path}`] = [data, { level: /\.json$/i.test(f.path) ? 6 : 0, mtime: STAMP }];
  }
  const zip = zipSync(input);
  report?.({ hiddenLeftOut, authorFieldsLeftOut, unreadLeftOut: unreadPaths.length, unreadPaths });
  return zip;
}

// node_modules/@onlyworlds/sdk/dist/chunk-37ZMM3VO.js
function byCodePoint3(a, b) {
  const x2 = Array.from(a);
  const y = Array.from(b);
  const n = Math.min(x2.length, y.length);
  for (let i2 = 0; i2 < n; i2++) {
    const d = x2[i2].codePointAt(0) - y[i2].codePointAt(0);
    if (d !== 0) return d;
  }
  return x2.length - y.length;
}

// node_modules/@onlyworlds/sdk/dist/chunk-2GS2GAPX.js
var FILE_EXTENSIONS = Object.freeze({
  pdf: "pdf",
  txt: "txt",
  md: "md",
  markdown: "md",
  json: "json",
  csv: "csv",
  yaml: "yaml",
  yml: "yaml",
  toml: "toml",
  zip: "zip",
  png: "png",
  jpg: "jpg",
  jpeg: "jpg",
  webp: "webp",
  avif: "avif"
});
var LIST_PARAM_KEYS = ["limit", "cursor", "ids", "createdBy", "expand", "fields", "filter", "viewAs", "signal"];
var LIST_ALL_PARAM_KEYS = LIST_PARAM_KEYS.filter((k) => k !== "cursor");
var TYPE_ORDER = [
  "ability",
  "collective",
  "character",
  "construct",
  "creature",
  "event",
  "family",
  "institution",
  "language",
  "law",
  "location",
  "map",
  "marker",
  "narrative",
  "object",
  "phenomenon",
  "pin",
  "relation",
  "species",
  "title",
  "trait",
  "zone"
];
var TYPE_RANK = new Map(TYPE_ORDER.map((t, i2) => [t, i2]));
var DATE_FIELD = Object.freeze({
  character: "birth_date",
  creature: "birth_date",
  institution: "founding_date",
  location: "founding_date",
  collective: "formation_date",
  law: "date",
  title: "grant_date",
  construct: "start_date",
  event: "start_date",
  narrative: "start_date",
  relation: "start_date",
  zone: "start_date"
});
var CUT_REASONS = [
  "budget",
  "types",
  "window",
  "stale",
  "undated",
  "after_as_of",
  "anchor_not_visible",
  "not_visible",
  "hops_not_served"
];
var ROOM_KEYS = new Set(ROOM_PAIRS.map((p) => `${fold(p.type)}/${fold(p.supertype)}`));
var MAIL_SECONDS = 30 * 86400;
var LINK_FIELDS = new Map(
  Object.entries(FIELD_SCHEMA).map(([type, fields]) => [
    type,
    Object.entries(fields).filter(([, f]) => f.type === "single_link" || f.type === "multi_link").map(([name, f]) => [name, f.type === "multi_link", f.target ?? "any"])
  ])
);
var ANCHOR_TARGET = new Map((LINK_FIELDS.get("construct") ?? []).map(([f, , t]) => [f, t]));

// node_modules/@onlyworlds/sdk/dist/chunk-K3GR77EP.js
var FIELD_ACRONYMS = Object.freeze([
  "url",
  "id",
  "api",
  "ui",
  "ip",
  "html",
  "http",
  "dns",
  "uuid",
  "sdk",
  "pin",
  "gps"
]);
var ACRONYM_SET = new Set(FIELD_ACRONYMS);
var SLUGS = new Set(ELEMENT_TYPES);
function escapeLinkLabel(label) {
  return label.replace(/[\\[\]<]|(?<=\])\(/g, "\\$&");
}
var ASCII_PUNCT = new Set("!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~".split(""));

// node_modules/@onlyworlds/sdk/dist/index.js
var LEGACY_WORD = { blue: "agents", green: "world", pink: "abstract", amber: "temporal" };
var ELEMENT_FAMILIES = Object.fromEntries(
  ELEMENT_TYPES.map((t) => [t, LEGACY_WORD[ELEMENT_GROUPS[t]]])
);
var FAMILY_COLORS = Object.fromEntries(
  GROUP_ORDER.map((g) => [LEGACY_WORD[g], { ...GROUP_COLORS[g] }])
);
var FAMILY_ORDER = GROUP_ORDER.map((g) => LEGACY_WORD[g]);
var SERVER_FIELDS = ["type", "created_at", "updated_at", "change_seq", "created_by", "changed_by", "changed_via", "changed_client", "doors"];
var MARKS = ["hidden", "known_of", "x_served_trimmed"];
var SENT_BACK = ["left_out_seal"];
var DERIVED = ["date_labels"];
var LISTED = /* @__PURE__ */ new Set([...SERVER_FIELDS, ...MARKS, ...SENT_BACK, ...DERIVED]);
var DECLARED_LINKS = Object.freeze(["x_lens_leads_to", "x_spine_depends_on"]);
var GRAPH_REASONS = [...CUT_REASONS, "room", "hidden", "proposed", "map_space", "reading_aid", "outside_lens"];
var WAYS_CAP = 2 ** 52;
var CLEAR = 1.8;
var REST3 = 60;
var LINE = REST3 / 8;
var REST4 = 60;
var SNAP = REST4 / 1e9;
var RING_GAP = CLEAR * REST4;
var FIT = 1e-6;
var TWO_PI = 2 * Math.PI;
var FIT_EDGE = TWO_PI - FIT;
var TYPES2 = new Set(ELEMENT_TYPES);
var TYPES22 = new Set(ELEMENT_TYPES);
var LISTED2 = /* @__PURE__ */ new Set([...SERVER_FIELDS, ...MARKS, ...SENT_BACK, ...DERIVED]);
var MARKS2 = new RegExp(`[${String.fromCharCode(768)}-${String.fromCharCode(879)}]`, "g");
var POSSESSIVE = new RegExp(`['${String.fromCharCode(8217)}]s\\b`, "g");
var PHOTO_MAX_BYTES = 15 * 1024 * 1024;

// node_modules/@onlyworlds/sdk/dist/chunk-4AS2PVJU.js
var PyFloat = class {
  constructor(value) {
    this.value = value;
  }
};
var PY_SPACE = "\\t\\n\\x0b\\x0c\\r\\x1c-\\x1f \\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000";
var LEAD = new RegExp(`^[${PY_SPACE}]+`);
var TRAIL = new RegExp(`[${PY_SPACE}]+$`);
var strip = (s) => s.replace(LEAD, "").replace(TRAIL, "");
var lstrip = (s) => s.replace(LEAD, "");
var rstrip = (s) => s.replace(TRAIL, "");
var ND = /^\p{Nd}$/u;
function digitsValue(digits) {
  let n = 0;
  for (const ch of digits) {
    let cp = ch.codePointAt(0);
    if (cp >= 48 && cp <= 57) {
      n = n * 10 + (cp - 48);
      continue;
    }
    let start = cp;
    while (ND.test(String.fromCodePoint(start - 1))) start--;
    cp -= start;
    n = n * 10 + cp % 10;
  }
  return n;
}
function intOfDigits(s) {
  const t = strip(s);
  return t && /^\p{Nd}+$/u.test(t) ? digitsValue(t) : null;
}
function intStr(n) {
  return Number.isSafeInteger(n) ? String(n) : BigInt(n).toString();
}
var LOADS_MAX_DEPTH = 200;
var TOO_DEEP = `nested more than ${LOADS_MAX_DEPTH} deep`;
var FOLDER_FORMAT_VERSION = "0.3.34";
var WRITE_ORDER = [
  "ability",
  "collective",
  "character",
  "construct",
  "creature",
  "event",
  "family",
  "institution",
  "language",
  "law",
  "location",
  "map",
  "marker",
  "narrative",
  "object",
  "phenomenon",
  "pin",
  "relation",
  "species",
  "title",
  "trait",
  "zone"
];
var SLUG_ID_SEP = "--";
var ID_TAIL_LEN = 8;
var SLUG_MAX_LEN = 40;
function slugify(name) {
  if (!name) return "";
  const ascii = name.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const trimmed = ascii.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (trimmed.length <= SLUG_MAX_LEN) return trimmed;
  return trimmed.slice(0, SLUG_MAX_LEN).replace(/-+$/, "");
}
function idTail(id) {
  const points = [...id];
  if (points.length <= ID_TAIL_LEN) return id;
  const raw = points.slice(-ID_TAIL_LEN).join("");
  if (raw.includes(SLUG_ID_SEP) || raw.startsWith("-")) {
    const compact = [...id.split("-").join("")];
    return (compact.length <= ID_TAIL_LEN ? compact : compact.slice(-ID_TAIL_LEN)).join("");
  }
  return raw;
}
function elementFilename(id, name) {
  const slug = slugify(name);
  return slug ? `${slug}${SLUG_ID_SEP}${idTail(id)}.json` : `${id}.json`;
}
function elementFilenameFullId(id, name) {
  const slug = slugify(name);
  return slug ? `${slug}${SLUG_ID_SEP}${id}.json` : `${id}.json`;
}
function unsafeIdWhy(id) {
  if (!id) return "it is empty";
  if (/[/\\]/.test(id)) return "it holds a path separator, / or \\";
  if (id.includes(":")) return "it holds a colon";
  if (/[\x00-\x1f]/.test(id)) return "it holds a control character";
  if (id === "." || id === "..") return "it is . or ..";
  const fault = segmentFault(`${id}.json`);
  return fault ? `as ${JSON.stringify(`${id}.json`)} it ${fault}` : null;
}
var unsafeIdText = (type, id, why) => `${type} element id ${JSON.stringify(id)} cannot be a file name: ${why}.`;
var caseCollideText = (type, a, b, fileA, fileB) => `${type} element ids ${JSON.stringify(a)} and ${JSON.stringify(b)} give the file names ${JSON.stringify(fileA)} and ${JSON.stringify(fileB)}, which are one name once folded (NFC, then simple case folding), so a case-insensitive disk (NTFS, APFS) may keep one file for both.`;
function refuseCaseCollisions(type, names) {
  const seen = /* @__PURE__ */ new Map();
  for (const id of [...names.keys()].sort(byCodePoint3)) {
    const file = names.get(id);
    const key = foldName(file);
    const first = seen.get(key);
    if (first !== void 0) throw new TypeError(caseCollideText(type, first, id, names.get(first), file));
    seen.set(key, id);
  }
}
function resolveFilenames(elements) {
  const names = /* @__PURE__ */ new Map();
  const buckets = /* @__PURE__ */ new Map();
  for (const [id, name] of elements) {
    if (names.has(id)) throw new Error(`duplicate id '${id}' in one type directory`);
    names.set(id, name);
    const key = foldName(elementFilename(id, name));
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(id);
  }
  const out = /* @__PURE__ */ new Map();
  for (const ids of buckets.values()) {
    [...ids].sort(byCodePoint3).forEach((id, i2) => {
      out.set(id, (i2 === 0 ? elementFilename : elementFilenameFullId)(id, names.get(id)));
    });
  }
  return out;
}
function dump(v, indent2, out) {
  if (v === null) out.push("null");
  else if (v === true) out.push("true");
  else if (v === false) out.push("false");
  else if (typeof v === "number") out.push(intStr(v));
  else if (v instanceof PyFloat) {
    if (!Number.isFinite(v.value)) throw new Error(`non-finite number ${v.value} has no JSON form`);
    out.push(JSON.stringify(v.value));
  } else if (typeof v === "string") out.push(JSON.stringify(v));
  else if (Array.isArray(v)) {
    if (!v.length) {
      out.push("[]");
      return;
    }
    const inner = `${indent2}  `;
    out.push("[");
    v.forEach((item, i2) => {
      out.push(`${i2 === 0 ? "\n" : ",\n"}${inner}`);
      dump(item, inner, out);
    });
    out.push(`
${indent2}]`);
  } else {
    if (!v.size) {
      out.push("{}");
      return;
    }
    const inner = `${indent2}  `;
    out.push("{");
    let first = true;
    for (const [k, item] of v) {
      out.push(`${first ? "\n" : ",\n"}${inner}${JSON.stringify(k)}: `);
      first = false;
      dump(item, inner, out);
    }
    out.push(`
${indent2}}`);
  }
}
function encode(v) {
  const out = [];
  dump(v, "", out);
  out.push("\n");
  return new TextEncoder().encode(out.join(""));
}
var WIRE_TO_DISK_WORLD_KEYS = { time_range_current: "time_current" };
function worldForDisk(world, counts) {
  const id = world.get("id");
  if (typeof id !== "string" || !id) throw new Error("world.json requires a non-empty string `id` (\xA74.1)");
  if (typeof world.get("name") !== "string") throw new Error("world.json requires a string `name` (it MAY be empty) (\xA74.1)");
  const out = /* @__PURE__ */ new Map();
  for (const [key, value] of world) {
    const disk = WIRE_TO_DISK_WORLD_KEYS[key] ?? key;
    out.set(world.has(disk) ? key : disk, value);
  }
  if (out.has("snapshot_counts")) {
    if (out.has("snapshot_of")) out.set("snapshot_counts", new Map([...counts].filter(([, n]) => n)));
    else out.delete("snapshot_counts");
  }
  if (!out.has("format_version")) out.set("format_version", FOLDER_FORMAT_VERSION);
  return out;
}
var KNOWN_OF_KEEPS = /* @__PURE__ */ new Set([
  "id",
  "type",
  "name",
  "description",
  "supertype",
  "subtype",
  "image_url",
  "created_at",
  "updated_at",
  "change_seq"
]);
var isSet = (v) => !(v === null || v === "" || Array.isArray(v) && !v.length);
function bodyForDisk(body) {
  if (body.get("known_of") !== true) return body;
  const out = /* @__PURE__ */ new Map();
  for (const [k, v] of body) if (k !== "known_of" && (KNOWN_OF_KEEPS.has(k) || isSet(v))) out.set(k, v);
  out.set("known_of", true);
  return out;
}
function folderFiles(world, elements) {
  const byType = /* @__PURE__ */ new Map();
  const owner = /* @__PURE__ */ new Map();
  for (const [type, bodies] of elements) {
    if (!ELEMENT_TYPES.includes(type)) throw new Error(`unknown element type '${type}'`);
    if (!byType.has(type)) byType.set(type, /* @__PURE__ */ new Map());
    const slot = byType.get(type);
    for (const body of bodies) {
      const id = body.get("id");
      if (typeof id !== "string") throw new Error(`${type} element without a non-empty string id`);
      const why = unsafeIdWhy(id);
      if (why) throw new TypeError(unsafeIdText(type, id, why));
      if ((owner.get(id) ?? type) !== type) throw new Error(`id ${id} appears under both ${owner.get(id)} and ${type}`);
      owner.set(id, type);
      slot.delete(id);
      slot.set(id, body);
    }
  }
  const files = [];
  const counts = /* @__PURE__ */ new Map();
  const nameOf = (b) => {
    const n = b.get("name");
    return typeof n === "string" ? n : null;
  };
  for (const type of WRITE_ORDER) {
    const bodies = byType.get(type);
    if (!bodies || !bodies.size) continue;
    const names = resolveFilenames([...bodies].map(([id, b]) => [id, nameOf(b)]));
    refuseCaseCollisions(type, names);
    for (const [id, body] of bodies) files.push({ path: `elements/${type}/${names.get(id)}`, data: encode(bodyForDisk(body)) });
    counts.set(type, bodies.size);
  }
  files.push({ path: "world.json", data: encode(worldForDisk(world, counts)) });
  return files.sort((a, b) => byCodePoint3(a.path, b.path));
}

// node_modules/@onlyworlds/sdk/dist/convert.js
var FN = "worldFolderFiles";
function kind(v) {
  if (v === null) return "null";
  if (Array.isArray(v)) return "a list";
  if (typeof v === "object") return Object.getPrototypeOf(v) === Object.prototype ? "an object" : `a ${v.constructor?.name ?? "object"}`;
  if (typeof v === "number") return `the number ${String(v)}`;
  if (typeof v === "bigint") return `the bigint ${String(v)}n`;
  if (typeof v === "string") return `the string ${JSON.stringify(v)}`;
  return String(typeof v === "symbol" ? "a symbol" : typeof v === "function" ? "a function" : v);
}
var isPlainObject = (v) => {
  if (v === null || typeof v !== "object" || Array.isArray(v)) return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
};
var at = (path, key) => /^[A-Za-z_$][\w$]*$/.test(key) ? `${path}.${key}` : `${path}[${JSON.stringify(key)}]`;
function toPy(v, path, open) {
  if (v === null || typeof v === "boolean" || typeof v === "string") return v;
  if (typeof v === "number") {
    if (!Number.isFinite(v)) throw new TypeError(`${FN}: ${path} is ${String(v)}, which a JSON file cannot hold.`);
    return Number.isSafeInteger(v) ? v : new PyFloat(v);
  }
  if (Array.isArray(v) || isPlainObject(v)) {
    if (open.has(v)) throw new TypeError(`${FN}: ${path} holds itself, which a JSON file cannot hold.`);
    open.add(v);
    let out;
    if (Array.isArray(v)) out = Array.from(v, (item, i2) => toPy(item, `${path}[${i2}]`, open));
    else {
      const map = /* @__PURE__ */ new Map();
      for (const k of Object.keys(v)) map.set(k, toPy(v[k], at(path, k), open));
      out = map;
    }
    open.delete(v);
    return out;
  }
  throw new TypeError(
    `${FN}: ${path} is ${kind(v)}, which a JSON file cannot hold: a value is null, true or false, a finite number, a string, a list or a plain object.`
  );
}
function worldFolderFiles(world, elements) {
  if (!isPlainObject(world)) {
    throw new TypeError(`${FN}: the world is an object with an id and a name, such as { id: '\u2026', name: 'Harbour' }; got ${kind(world)}.`);
  }
  if (typeof world.id !== "string" || !world.id) {
    throw new TypeError(`${FN}: the world's id is a non-empty string (folder format \xA74.1); got ${kind(world.id)}.`);
  }
  if (typeof world.name !== "string") {
    throw new TypeError(`${FN}: the world's name is a string, which may be empty (folder format \xA74.1); got ${kind(world.name)}.`);
  }
  if (!isPlainObject(elements)) {
    throw new TypeError(`${FN}: elements is an object from an element type to a list of element bodies, such as { character: [{ id: '\u2026', name: 'Ada' }] }; got ${kind(elements)}.`);
  }
  const byType = /* @__PURE__ */ new Map();
  const owner = /* @__PURE__ */ new Map();
  for (const type of Object.keys(elements)) {
    if (!ELEMENT_TYPES.includes(type)) {
      throw new TypeError(`${FN}: unknown element type ${JSON.stringify(type)}. The types are ${ELEMENT_TYPES.join(", ")}.`);
    }
    const list = elements[type];
    const where = at("elements", type);
    if (!Array.isArray(list)) throw new TypeError(`${FN}: ${where} is a list of element bodies; got ${kind(list)}.`);
    const bodies = [];
    list.forEach((body, i2) => {
      const path = `${where}[${i2}]`;
      if (!isPlainObject(body)) throw new TypeError(`${FN}: ${path} is an element body, an object; got ${kind(body)}.`);
      const id = body.id;
      if (typeof id !== "string") throw new TypeError(`${FN}: ${path}'s id is a non-empty string; got ${kind(id)}.`);
      const why = unsafeIdWhy(id);
      if (why) throw new TypeError(`${FN}: ${path}: ${unsafeIdText(type, id, why)}`);
      const first = owner.get(id) ?? type;
      if (first !== type) throw new TypeError(`${FN}: id ${id} appears under both ${first} and ${type}.`);
      owner.set(id, type);
      bodies.push(toPy(body, path, /* @__PURE__ */ new Set()));
    });
    byType.set(type, bodies);
  }
  return folderFiles(toPy(world, "world", /* @__PURE__ */ new Set()), byType);
}
var kanka_default = {
  about: "The Kanka import door's tables and wording, read by the Python package (onlyworlds.kanka) and the npm SDK (convertKanka), the same bytes in both. The rules are code in each; this file holds what they read: Kanka's folders to element types, its keys to fields, the fixed key lists, the names the door makes, and every line of its report. A template is Python format syntax: {name}, {name!r} for a quoted name, {n:g} for a number.",
  version: 1,
  producer_input: "kanka-export",
  namespace_url: "https://onlyworlds.com/ns/kanka",
  ext_prefix: "x_kanka_",
  untyped_supertype: "Article",
  untyped_type: "narrative",
  module_types: {
    characters: "character",
    locations: "location",
    organisations: "institution",
    notes: "narrative",
    families: "family",
    races: "species",
    items: "object",
    creatures: "creature",
    events: "event",
    abilities: "ability",
    quests: "narrative",
    journals: "narrative",
    maps: "map"
  },
  proven_modules: ["characters", "locations", "organisations", "notes", "races", "families"],
  story_modules: ["notes", "quests", "journals"],
  starter_window: 5,
  proven_export_versions: ["3.15", "4.0"],
  dead_status_ids: [3],
  parent_fields: {
    location: "parent_location",
    institution: "parent_institution",
    narrative: "parent_narrative",
    object: "parent_object",
    species: "parent_species",
    map: "parent_map"
  },
  made_names: [
    { kind: "hidden-details", type: "narrative", pattern: "<entity>: hidden details", source: "ours", regex: ".+: hidden details" },
    { kind: "untitled-post", type: "narrative", pattern: "Post", source: "ours", regex: "Post" },
    { kind: "untitled-relationship", type: "relation", pattern: "Relationship", source: "ours", regex: "Relationship" },
    { kind: "untitled-entity", type: "*", pattern: "Untitled (<entity id>)", source: "ours", regex: "Untitled \\(.+\\)" }
  ],
  campaign_file: "campaign.json",
  info_file: "info.json",
  root_files: ["info.json", "campaign.json"],
  gallery: "gallery",
  settings: "settings",
  settings_files: ["settings/modules.json", "settings/custom-modules.json"],
  custom_modules_file: "settings/custom-modules.json",
  organisations: "organisations",
  row_handled: [
    "id",
    "name",
    "entry",
    "type",
    "is_private",
    "entity",
    "location_id",
    "race_id",
    "is_dead",
    "character_traits",
    "character_families",
    "character_races",
    "organisation_memberships",
    "members",
    "pivotMembers",
    "is_personality_visible",
    "image_uuid"
  ],
  entity_handled: [
    "id",
    "entity_id",
    "parent_id",
    "name",
    "type",
    "entry",
    "is_private",
    "is_attributes_private",
    "posts",
    "relationships",
    "entityLocations",
    "entityAttributes",
    "image_uuid"
  ],
  not_kept_keys: [
    "campaign_id",
    "type_id",
    "created_at",
    "updated_at",
    "deleted_at",
    "created_by",
    "updated_by",
    "deleted_by",
    "focus_x",
    "focus_y",
    "header_uuid",
    "marketplace_uuid",
    "is_personality_pinned",
    "is_appearance_pinned",
    "is_pinned",
    "mentions",
    "characterTraits",
    "characterFamilies",
    "characterRaces",
    "organisationMemberships"
  ],
  kept_when_true: ["is_template"],
  not_content: [
    "id",
    "mirror_id",
    "position",
    "default_order",
    "created_at",
    "updated_at",
    "created_by",
    "updated_by",
    "deleted_at",
    "deleted_by",
    "marketplace_uuid",
    "entity_id",
    "character_id",
    "words"
  ],
  post_kept: ["location_id", "layout_id", "is_pinned", "is_template"],
  post_display_settings: ["collapsed"],
  trait_sections: {
    "1": { field: "physicality", heading: "Appearance" },
    "2": { field: "mentality", heading: "Personality" }
  },
  personality_section: 2,
  deceased_field: "physicality",
  character_lists: [
    { key: "character_races", id_key: "race_id", folder: "races", field: "species", row_key: "race_id" },
    { key: "character_families", id_key: "family_id", folder: "families", field: "family", row_key: null },
    { key: "organisation_memberships", id_key: "organisation_id", folder: "organisations", field: "institutions", row_key: null }
  ],
  words: {
    untitled: "Untitled ({entity_id})",
    post: "Post",
    relationship: "Relationship",
    hidden_details: "{name}: hidden details",
    campaign: "Kanka campaign {id}",
    deceased: "[Deceased] ",
    traits_heading: "Traits",
    attributes_heading: "Attributes"
  },
  where: {
    mention: "mention",
    parent: "parent",
    relationship: "relationship {text!r}"
  },
  why: {
    no_entity: "no such entity in the export",
    no_row: "no {folder} row with that id",
    no_locations_row: "no locations row",
    no_characters_row: "no characters row",
    no_tags_row: "no tags row",
    untyped_type: "a module with no OnlyWorlds type keeps its own type",
    entry_differs: "the row's entry differs from the entity's (kept as written)",
    members_elsewhere: "members on a module that is not organisations",
    pivot_members: "who belongs, as Kanka 4.0 writes it; a Character's own family link comes from its character_families",
    parent_not_id: "not an entity id",
    parent_missing: "its parent is not in the folder",
    posts_meta: "a post's layout, place, pins or visibility have no field",
    traits_other: "a trait section other than appearance (1) and personality (2)",
    list_more: "an item carries more than the id it links",
    locations_one: "location links one; every place kept",
    no_location_field: "{type} has no location field",
    no_field: "{type} has no field {field!r}",
    already_set: "{field} is already set",
    not_integer: "the value is not a whole number ({field} is an integer)",
    not_mentions: "{field} links a {target}; the value is not a list of mentions",
    mention_not_found: "{field} links a {target}; a mention is not one in the folder",
    links_one: "{field} links one; the value names {n}",
    no_field_for_key: "no field for the {where}'s {key}",
    member_role: "a member carries more than the character it links (a role)",
    tag_hidden: "the element is hidden and the tag is not; the element keeps x_kanka_entity_tags",
    tag_no_field: "Narrative has no field for a {type}; the element keeps x_kanka_entity_tags"
  },
  notes: {
    not_json: "{rel}: not readable JSON ({error}); skipped",
    version: "Kanka {kanka_version}, export version {version}",
    version_unproven: " (this door was proven on {proven})",
    root_file: "{rel}: a file at the export's root this door does not read",
    not_entity_file: "{rel}: not an entity file (one JSON per entity in a module folder); skipped",
    no_entity: "{rel}: no entity object with an id; skipped",
    filename_id: "{rel}: the filename's number is not the entity's id {entity_id}",
    second_file: "{rel}: a second file for entity {entity_id}; the first is kept",
    custom_modules: "{rel}: custom modules are defined; their entities, if exported, are read by folder",
    settings_file: "{rel}: a settings file this door does not read",
    mentions_hidden: "{element!r}: visible text mentions the hidden {target!r} by name",
    mirror_missing: "relationship {relation!r} on {element!r}: its mirror {mirror} is not in the export; kept one-way",
    no_text: "a relationship from {owner!r} to {target!r} has no text; named {name!r}",
    no_relation_field: "Relation {name!r} from {owner!r}: Relation has no field for a {type}; {end!r} is in x_kanka_source/target only",
    not_kept: "not kept: timestamps and who made or changed a row (created_at, updated_at, created_by, updated_by), campaign_id and type_id, image focus points and the header image's upload uuid, marketplace ids, pin and display flags, the server's mentions index (the text holds the mentions), and the camelCase twins of a character's lists (characterTraits and the rest: the same rows without their ids)"
  },
  errors: {
    no_campaign: "{source}: no campaign.json with an id (is it Kanka's JSON export?)"
  },
  report: {
    head: "Kanka export {source} ({name!r}): {total} elements ({by_type}).",
    head_none: "none",
    modules: "What became what:",
    module: "  - {folder}/ ({entities}): {type}; {how}",
    how: {
      proven: "read on a real export",
      believed: "believed, not yet seen in a real export",
      untyped: "no OnlyWorlds type: Narratives, supertype {supertype}, subtype {folder!r}"
    },
    relations: "Relationships kept as Relation elements ({n}): {listed}.",
    folded: "Exact duplicates folded into one ({n}):",
    fold: "  - {element!r}: {copies} identical {what}s {name!r}, kept once",
    starter: "Possibly Kanka's starter content (made within {window:g} seconds of the campaign; nothing in the data marks it, so it is imported): {listed}.",
    hidden: "Hidden as the source hides it (elements carrying hidden: true): {said}.",
    hidden_elements: {
      entities: ["private entity (is_private)", "private entities (is_private)"],
      posts: ["post not visible to all, its own Narrative (visibility_id)", "posts not visible to all, each its own Narrative (visibility_id)"],
      relationships: ["relationship hidden on a side or touching a hidden entity (visibility_id)", "relationships hidden on a side or touching a hidden entity (visibility_id)"]
    },
    hidden_held: {
      traits: ["private trait (is_private)", "private traits (is_private)"],
      personality: ["personality trait not visible to players (is_personality_visible)", "personality traits not visible to players (is_personality_visible)"],
      attributes: ["private or hidden attribute (is_private, is_hidden, is_attributes_private)", "private or hidden attributes (is_private, is_hidden, is_attributes_private)"],
      links: ["private link (is_private)", "private links (is_private)"]
    },
    hidden_details: ["{n} hidden-details Narrative holding {held}", "{n} hidden-details Narratives holding {held}"],
    untagged: "Tags not linked to an element that carries them ({n}):",
    untag: "  - {tag!r} on {element!r}: {why}",
    uploads: ["gallery/: {n} upload read as Kanka's image store; {named} named by an entity.", "gallery/: {n} uploads read as Kanka's image store; {named} named by an entity."],
    pictures: "Pictures named but not imported ({n}): an OnlyWorlds image_url is a URL, and the folder format has no place for image files yet; each element keeps x_kanka_image:",
    picture: "  - {element!r}: {path}",
    picture_original: "  - {element!r}: {path} ({original})",
    picture_private: "  - {element!r}: upload {uuid} is not visible to all; its name and file stay out of this visible element, the uuid kept alone",
    picture_missing: "  - {element!r}: upload {uuid} is not in gallery/; the uuid kept alone",
    unplaced: "Keys not placed on a field ({n}), kept as extensions:",
    unplaced_item: "  - {element!r} / {key!r}: {why}; kept as {kept_as}",
    unresolved: "Links and mentions whose target is not in the folder ({n}):",
    unresolved_item: "  - {element!r}, {where}: {target}: {why}",
    notes: "Notes ({n}):",
    note: "  - {note}",
    wrote: "Wrote {out}.",
    plan: "Plan only: nothing written."
  }
};
var SCHEMA = FIELD_SCHEMA;
function fieldsOf(type) {
  return Object.entries(SCHEMA[type]).map(([f, info]) => [f, info.type]);
}
var SEPARATORS = new RegExp(`[${PY_SPACE}-]+`, "g");
var HTML5_ENTITIES = { "AElig": "\xC6", "AElig;": "\xC6", "AMP": "&", "AMP;": "&", "Aacute": "\xC1", "Aacute;": "\xC1", "Abreve;": "\u0102", "Acirc": "\xC2", "Acirc;": "\xC2", "Acy;": "\u0410", "Afr;": "\u{1D504}", "Agrave": "\xC0", "Agrave;": "\xC0", "Alpha;": "\u0391", "Amacr;": "\u0100", "And;": "\u2A53", "Aogon;": "\u0104", "Aopf;": "\u{1D538}", "ApplyFunction;": "\u2061", "Aring": "\xC5", "Aring;": "\xC5", "Ascr;": "\u{1D49C}", "Assign;": "\u2254", "Atilde": "\xC3", "Atilde;": "\xC3", "Auml": "\xC4", "Auml;": "\xC4", "Backslash;": "\u2216", "Barv;": "\u2AE7", "Barwed;": "\u2306", "Bcy;": "\u0411", "Because;": "\u2235", "Bernoullis;": "\u212C", "Beta;": "\u0392", "Bfr;": "\u{1D505}", "Bopf;": "\u{1D539}", "Breve;": "\u02D8", "Bscr;": "\u212C", "Bumpeq;": "\u224E", "CHcy;": "\u0427", "COPY": "\xA9", "COPY;": "\xA9", "Cacute;": "\u0106", "Cap;": "\u22D2", "CapitalDifferentialD;": "\u2145", "Cayleys;": "\u212D", "Ccaron;": "\u010C", "Ccedil": "\xC7", "Ccedil;": "\xC7", "Ccirc;": "\u0108", "Cconint;": "\u2230", "Cdot;": "\u010A", "Cedilla;": "\xB8", "CenterDot;": "\xB7", "Cfr;": "\u212D", "Chi;": "\u03A7", "CircleDot;": "\u2299", "CircleMinus;": "\u2296", "CirclePlus;": "\u2295", "CircleTimes;": "\u2297", "ClockwiseContourIntegral;": "\u2232", "CloseCurlyDoubleQuote;": "\u201D", "CloseCurlyQuote;": "\u2019", "Colon;": "\u2237", "Colone;": "\u2A74", "Congruent;": "\u2261", "Conint;": "\u222F", "ContourIntegral;": "\u222E", "Copf;": "\u2102", "Coproduct;": "\u2210", "CounterClockwiseContourIntegral;": "\u2233", "Cross;": "\u2A2F", "Cscr;": "\u{1D49E}", "Cup;": "\u22D3", "CupCap;": "\u224D", "DD;": "\u2145", "DDotrahd;": "\u2911", "DJcy;": "\u0402", "DScy;": "\u0405", "DZcy;": "\u040F", "Dagger;": "\u2021", "Darr;": "\u21A1", "Dashv;": "\u2AE4", "Dcaron;": "\u010E", "Dcy;": "\u0414", "Del;": "\u2207", "Delta;": "\u0394", "Dfr;": "\u{1D507}", "DiacriticalAcute;": "\xB4", "DiacriticalDot;": "\u02D9", "DiacriticalDoubleAcute;": "\u02DD", "DiacriticalGrave;": "`", "DiacriticalTilde;": "\u02DC", "Diamond;": "\u22C4", "DifferentialD;": "\u2146", "Dopf;": "\u{1D53B}", "Dot;": "\xA8", "DotDot;": "\u20DC", "DotEqual;": "\u2250", "DoubleContourIntegral;": "\u222F", "DoubleDot;": "\xA8", "DoubleDownArrow;": "\u21D3", "DoubleLeftArrow;": "\u21D0", "DoubleLeftRightArrow;": "\u21D4", "DoubleLeftTee;": "\u2AE4", "DoubleLongLeftArrow;": "\u27F8", "DoubleLongLeftRightArrow;": "\u27FA", "DoubleLongRightArrow;": "\u27F9", "DoubleRightArrow;": "\u21D2", "DoubleRightTee;": "\u22A8", "DoubleUpArrow;": "\u21D1", "DoubleUpDownArrow;": "\u21D5", "DoubleVerticalBar;": "\u2225", "DownArrow;": "\u2193", "DownArrowBar;": "\u2913", "DownArrowUpArrow;": "\u21F5", "DownBreve;": "\u0311", "DownLeftRightVector;": "\u2950", "DownLeftTeeVector;": "\u295E", "DownLeftVector;": "\u21BD", "DownLeftVectorBar;": "\u2956", "DownRightTeeVector;": "\u295F", "DownRightVector;": "\u21C1", "DownRightVectorBar;": "\u2957", "DownTee;": "\u22A4", "DownTeeArrow;": "\u21A7", "Downarrow;": "\u21D3", "Dscr;": "\u{1D49F}", "Dstrok;": "\u0110", "ENG;": "\u014A", "ETH": "\xD0", "ETH;": "\xD0", "Eacute": "\xC9", "Eacute;": "\xC9", "Ecaron;": "\u011A", "Ecirc": "\xCA", "Ecirc;": "\xCA", "Ecy;": "\u042D", "Edot;": "\u0116", "Efr;": "\u{1D508}", "Egrave": "\xC8", "Egrave;": "\xC8", "Element;": "\u2208", "Emacr;": "\u0112", "EmptySmallSquare;": "\u25FB", "EmptyVerySmallSquare;": "\u25AB", "Eogon;": "\u0118", "Eopf;": "\u{1D53C}", "Epsilon;": "\u0395", "Equal;": "\u2A75", "EqualTilde;": "\u2242", "Equilibrium;": "\u21CC", "Escr;": "\u2130", "Esim;": "\u2A73", "Eta;": "\u0397", "Euml": "\xCB", "Euml;": "\xCB", "Exists;": "\u2203", "ExponentialE;": "\u2147", "Fcy;": "\u0424", "Ffr;": "\u{1D509}", "FilledSmallSquare;": "\u25FC", "FilledVerySmallSquare;": "\u25AA", "Fopf;": "\u{1D53D}", "ForAll;": "\u2200", "Fouriertrf;": "\u2131", "Fscr;": "\u2131", "GJcy;": "\u0403", "GT": ">", "GT;": ">", "Gamma;": "\u0393", "Gammad;": "\u03DC", "Gbreve;": "\u011E", "Gcedil;": "\u0122", "Gcirc;": "\u011C", "Gcy;": "\u0413", "Gdot;": "\u0120", "Gfr;": "\u{1D50A}", "Gg;": "\u22D9", "Gopf;": "\u{1D53E}", "GreaterEqual;": "\u2265", "GreaterEqualLess;": "\u22DB", "GreaterFullEqual;": "\u2267", "GreaterGreater;": "\u2AA2", "GreaterLess;": "\u2277", "GreaterSlantEqual;": "\u2A7E", "GreaterTilde;": "\u2273", "Gscr;": "\u{1D4A2}", "Gt;": "\u226B", "HARDcy;": "\u042A", "Hacek;": "\u02C7", "Hat;": "^", "Hcirc;": "\u0124", "Hfr;": "\u210C", "HilbertSpace;": "\u210B", "Hopf;": "\u210D", "HorizontalLine;": "\u2500", "Hscr;": "\u210B", "Hstrok;": "\u0126", "HumpDownHump;": "\u224E", "HumpEqual;": "\u224F", "IEcy;": "\u0415", "IJlig;": "\u0132", "IOcy;": "\u0401", "Iacute": "\xCD", "Iacute;": "\xCD", "Icirc": "\xCE", "Icirc;": "\xCE", "Icy;": "\u0418", "Idot;": "\u0130", "Ifr;": "\u2111", "Igrave": "\xCC", "Igrave;": "\xCC", "Im;": "\u2111", "Imacr;": "\u012A", "ImaginaryI;": "\u2148", "Implies;": "\u21D2", "Int;": "\u222C", "Integral;": "\u222B", "Intersection;": "\u22C2", "InvisibleComma;": "\u2063", "InvisibleTimes;": "\u2062", "Iogon;": "\u012E", "Iopf;": "\u{1D540}", "Iota;": "\u0399", "Iscr;": "\u2110", "Itilde;": "\u0128", "Iukcy;": "\u0406", "Iuml": "\xCF", "Iuml;": "\xCF", "Jcirc;": "\u0134", "Jcy;": "\u0419", "Jfr;": "\u{1D50D}", "Jopf;": "\u{1D541}", "Jscr;": "\u{1D4A5}", "Jsercy;": "\u0408", "Jukcy;": "\u0404", "KHcy;": "\u0425", "KJcy;": "\u040C", "Kappa;": "\u039A", "Kcedil;": "\u0136", "Kcy;": "\u041A", "Kfr;": "\u{1D50E}", "Kopf;": "\u{1D542}", "Kscr;": "\u{1D4A6}", "LJcy;": "\u0409", "LT": "<", "LT;": "<", "Lacute;": "\u0139", "Lambda;": "\u039B", "Lang;": "\u27EA", "Laplacetrf;": "\u2112", "Larr;": "\u219E", "Lcaron;": "\u013D", "Lcedil;": "\u013B", "Lcy;": "\u041B", "LeftAngleBracket;": "\u27E8", "LeftArrow;": "\u2190", "LeftArrowBar;": "\u21E4", "LeftArrowRightArrow;": "\u21C6", "LeftCeiling;": "\u2308", "LeftDoubleBracket;": "\u27E6", "LeftDownTeeVector;": "\u2961", "LeftDownVector;": "\u21C3", "LeftDownVectorBar;": "\u2959", "LeftFloor;": "\u230A", "LeftRightArrow;": "\u2194", "LeftRightVector;": "\u294E", "LeftTee;": "\u22A3", "LeftTeeArrow;": "\u21A4", "LeftTeeVector;": "\u295A", "LeftTriangle;": "\u22B2", "LeftTriangleBar;": "\u29CF", "LeftTriangleEqual;": "\u22B4", "LeftUpDownVector;": "\u2951", "LeftUpTeeVector;": "\u2960", "LeftUpVector;": "\u21BF", "LeftUpVectorBar;": "\u2958", "LeftVector;": "\u21BC", "LeftVectorBar;": "\u2952", "Leftarrow;": "\u21D0", "Leftrightarrow;": "\u21D4", "LessEqualGreater;": "\u22DA", "LessFullEqual;": "\u2266", "LessGreater;": "\u2276", "LessLess;": "\u2AA1", "LessSlantEqual;": "\u2A7D", "LessTilde;": "\u2272", "Lfr;": "\u{1D50F}", "Ll;": "\u22D8", "Lleftarrow;": "\u21DA", "Lmidot;": "\u013F", "LongLeftArrow;": "\u27F5", "LongLeftRightArrow;": "\u27F7", "LongRightArrow;": "\u27F6", "Longleftarrow;": "\u27F8", "Longleftrightarrow;": "\u27FA", "Longrightarrow;": "\u27F9", "Lopf;": "\u{1D543}", "LowerLeftArrow;": "\u2199", "LowerRightArrow;": "\u2198", "Lscr;": "\u2112", "Lsh;": "\u21B0", "Lstrok;": "\u0141", "Lt;": "\u226A", "Map;": "\u2905", "Mcy;": "\u041C", "MediumSpace;": "\u205F", "Mellintrf;": "\u2133", "Mfr;": "\u{1D510}", "MinusPlus;": "\u2213", "Mopf;": "\u{1D544}", "Mscr;": "\u2133", "Mu;": "\u039C", "NJcy;": "\u040A", "Nacute;": "\u0143", "Ncaron;": "\u0147", "Ncedil;": "\u0145", "Ncy;": "\u041D", "NegativeMediumSpace;": "\u200B", "NegativeThickSpace;": "\u200B", "NegativeThinSpace;": "\u200B", "NegativeVeryThinSpace;": "\u200B", "NestedGreaterGreater;": "\u226B", "NestedLessLess;": "\u226A", "NewLine;": "\n", "Nfr;": "\u{1D511}", "NoBreak;": "\u2060", "NonBreakingSpace;": "\xA0", "Nopf;": "\u2115", "Not;": "\u2AEC", "NotCongruent;": "\u2262", "NotCupCap;": "\u226D", "NotDoubleVerticalBar;": "\u2226", "NotElement;": "\u2209", "NotEqual;": "\u2260", "NotEqualTilde;": "\u2242\u0338", "NotExists;": "\u2204", "NotGreater;": "\u226F", "NotGreaterEqual;": "\u2271", "NotGreaterFullEqual;": "\u2267\u0338", "NotGreaterGreater;": "\u226B\u0338", "NotGreaterLess;": "\u2279", "NotGreaterSlantEqual;": "\u2A7E\u0338", "NotGreaterTilde;": "\u2275", "NotHumpDownHump;": "\u224E\u0338", "NotHumpEqual;": "\u224F\u0338", "NotLeftTriangle;": "\u22EA", "NotLeftTriangleBar;": "\u29CF\u0338", "NotLeftTriangleEqual;": "\u22EC", "NotLess;": "\u226E", "NotLessEqual;": "\u2270", "NotLessGreater;": "\u2278", "NotLessLess;": "\u226A\u0338", "NotLessSlantEqual;": "\u2A7D\u0338", "NotLessTilde;": "\u2274", "NotNestedGreaterGreater;": "\u2AA2\u0338", "NotNestedLessLess;": "\u2AA1\u0338", "NotPrecedes;": "\u2280", "NotPrecedesEqual;": "\u2AAF\u0338", "NotPrecedesSlantEqual;": "\u22E0", "NotReverseElement;": "\u220C", "NotRightTriangle;": "\u22EB", "NotRightTriangleBar;": "\u29D0\u0338", "NotRightTriangleEqual;": "\u22ED", "NotSquareSubset;": "\u228F\u0338", "NotSquareSubsetEqual;": "\u22E2", "NotSquareSuperset;": "\u2290\u0338", "NotSquareSupersetEqual;": "\u22E3", "NotSubset;": "\u2282\u20D2", "NotSubsetEqual;": "\u2288", "NotSucceeds;": "\u2281", "NotSucceedsEqual;": "\u2AB0\u0338", "NotSucceedsSlantEqual;": "\u22E1", "NotSucceedsTilde;": "\u227F\u0338", "NotSuperset;": "\u2283\u20D2", "NotSupersetEqual;": "\u2289", "NotTilde;": "\u2241", "NotTildeEqual;": "\u2244", "NotTildeFullEqual;": "\u2247", "NotTildeTilde;": "\u2249", "NotVerticalBar;": "\u2224", "Nscr;": "\u{1D4A9}", "Ntilde": "\xD1", "Ntilde;": "\xD1", "Nu;": "\u039D", "OElig;": "\u0152", "Oacute": "\xD3", "Oacute;": "\xD3", "Ocirc": "\xD4", "Ocirc;": "\xD4", "Ocy;": "\u041E", "Odblac;": "\u0150", "Ofr;": "\u{1D512}", "Ograve": "\xD2", "Ograve;": "\xD2", "Omacr;": "\u014C", "Omega;": "\u03A9", "Omicron;": "\u039F", "Oopf;": "\u{1D546}", "OpenCurlyDoubleQuote;": "\u201C", "OpenCurlyQuote;": "\u2018", "Or;": "\u2A54", "Oscr;": "\u{1D4AA}", "Oslash": "\xD8", "Oslash;": "\xD8", "Otilde": "\xD5", "Otilde;": "\xD5", "Otimes;": "\u2A37", "Ouml": "\xD6", "Ouml;": "\xD6", "OverBar;": "\u203E", "OverBrace;": "\u23DE", "OverBracket;": "\u23B4", "OverParenthesis;": "\u23DC", "PartialD;": "\u2202", "Pcy;": "\u041F", "Pfr;": "\u{1D513}", "Phi;": "\u03A6", "Pi;": "\u03A0", "PlusMinus;": "\xB1", "Poincareplane;": "\u210C", "Popf;": "\u2119", "Pr;": "\u2ABB", "Precedes;": "\u227A", "PrecedesEqual;": "\u2AAF", "PrecedesSlantEqual;": "\u227C", "PrecedesTilde;": "\u227E", "Prime;": "\u2033", "Product;": "\u220F", "Proportion;": "\u2237", "Proportional;": "\u221D", "Pscr;": "\u{1D4AB}", "Psi;": "\u03A8", "QUOT": '"', "QUOT;": '"', "Qfr;": "\u{1D514}", "Qopf;": "\u211A", "Qscr;": "\u{1D4AC}", "RBarr;": "\u2910", "REG": "\xAE", "REG;": "\xAE", "Racute;": "\u0154", "Rang;": "\u27EB", "Rarr;": "\u21A0", "Rarrtl;": "\u2916", "Rcaron;": "\u0158", "Rcedil;": "\u0156", "Rcy;": "\u0420", "Re;": "\u211C", "ReverseElement;": "\u220B", "ReverseEquilibrium;": "\u21CB", "ReverseUpEquilibrium;": "\u296F", "Rfr;": "\u211C", "Rho;": "\u03A1", "RightAngleBracket;": "\u27E9", "RightArrow;": "\u2192", "RightArrowBar;": "\u21E5", "RightArrowLeftArrow;": "\u21C4", "RightCeiling;": "\u2309", "RightDoubleBracket;": "\u27E7", "RightDownTeeVector;": "\u295D", "RightDownVector;": "\u21C2", "RightDownVectorBar;": "\u2955", "RightFloor;": "\u230B", "RightTee;": "\u22A2", "RightTeeArrow;": "\u21A6", "RightTeeVector;": "\u295B", "RightTriangle;": "\u22B3", "RightTriangleBar;": "\u29D0", "RightTriangleEqual;": "\u22B5", "RightUpDownVector;": "\u294F", "RightUpTeeVector;": "\u295C", "RightUpVector;": "\u21BE", "RightUpVectorBar;": "\u2954", "RightVector;": "\u21C0", "RightVectorBar;": "\u2953", "Rightarrow;": "\u21D2", "Ropf;": "\u211D", "RoundImplies;": "\u2970", "Rrightarrow;": "\u21DB", "Rscr;": "\u211B", "Rsh;": "\u21B1", "RuleDelayed;": "\u29F4", "SHCHcy;": "\u0429", "SHcy;": "\u0428", "SOFTcy;": "\u042C", "Sacute;": "\u015A", "Sc;": "\u2ABC", "Scaron;": "\u0160", "Scedil;": "\u015E", "Scirc;": "\u015C", "Scy;": "\u0421", "Sfr;": "\u{1D516}", "ShortDownArrow;": "\u2193", "ShortLeftArrow;": "\u2190", "ShortRightArrow;": "\u2192", "ShortUpArrow;": "\u2191", "Sigma;": "\u03A3", "SmallCircle;": "\u2218", "Sopf;": "\u{1D54A}", "Sqrt;": "\u221A", "Square;": "\u25A1", "SquareIntersection;": "\u2293", "SquareSubset;": "\u228F", "SquareSubsetEqual;": "\u2291", "SquareSuperset;": "\u2290", "SquareSupersetEqual;": "\u2292", "SquareUnion;": "\u2294", "Sscr;": "\u{1D4AE}", "Star;": "\u22C6", "Sub;": "\u22D0", "Subset;": "\u22D0", "SubsetEqual;": "\u2286", "Succeeds;": "\u227B", "SucceedsEqual;": "\u2AB0", "SucceedsSlantEqual;": "\u227D", "SucceedsTilde;": "\u227F", "SuchThat;": "\u220B", "Sum;": "\u2211", "Sup;": "\u22D1", "Superset;": "\u2283", "SupersetEqual;": "\u2287", "Supset;": "\u22D1", "THORN": "\xDE", "THORN;": "\xDE", "TRADE;": "\u2122", "TSHcy;": "\u040B", "TScy;": "\u0426", "Tab;": "	", "Tau;": "\u03A4", "Tcaron;": "\u0164", "Tcedil;": "\u0162", "Tcy;": "\u0422", "Tfr;": "\u{1D517}", "Therefore;": "\u2234", "Theta;": "\u0398", "ThickSpace;": "\u205F\u200A", "ThinSpace;": "\u2009", "Tilde;": "\u223C", "TildeEqual;": "\u2243", "TildeFullEqual;": "\u2245", "TildeTilde;": "\u2248", "Topf;": "\u{1D54B}", "TripleDot;": "\u20DB", "Tscr;": "\u{1D4AF}", "Tstrok;": "\u0166", "Uacute": "\xDA", "Uacute;": "\xDA", "Uarr;": "\u219F", "Uarrocir;": "\u2949", "Ubrcy;": "\u040E", "Ubreve;": "\u016C", "Ucirc": "\xDB", "Ucirc;": "\xDB", "Ucy;": "\u0423", "Udblac;": "\u0170", "Ufr;": "\u{1D518}", "Ugrave": "\xD9", "Ugrave;": "\xD9", "Umacr;": "\u016A", "UnderBar;": "_", "UnderBrace;": "\u23DF", "UnderBracket;": "\u23B5", "UnderParenthesis;": "\u23DD", "Union;": "\u22C3", "UnionPlus;": "\u228E", "Uogon;": "\u0172", "Uopf;": "\u{1D54C}", "UpArrow;": "\u2191", "UpArrowBar;": "\u2912", "UpArrowDownArrow;": "\u21C5", "UpDownArrow;": "\u2195", "UpEquilibrium;": "\u296E", "UpTee;": "\u22A5", "UpTeeArrow;": "\u21A5", "Uparrow;": "\u21D1", "Updownarrow;": "\u21D5", "UpperLeftArrow;": "\u2196", "UpperRightArrow;": "\u2197", "Upsi;": "\u03D2", "Upsilon;": "\u03A5", "Uring;": "\u016E", "Uscr;": "\u{1D4B0}", "Utilde;": "\u0168", "Uuml": "\xDC", "Uuml;": "\xDC", "VDash;": "\u22AB", "Vbar;": "\u2AEB", "Vcy;": "\u0412", "Vdash;": "\u22A9", "Vdashl;": "\u2AE6", "Vee;": "\u22C1", "Verbar;": "\u2016", "Vert;": "\u2016", "VerticalBar;": "\u2223", "VerticalLine;": "|", "VerticalSeparator;": "\u2758", "VerticalTilde;": "\u2240", "VeryThinSpace;": "\u200A", "Vfr;": "\u{1D519}", "Vopf;": "\u{1D54D}", "Vscr;": "\u{1D4B1}", "Vvdash;": "\u22AA", "Wcirc;": "\u0174", "Wedge;": "\u22C0", "Wfr;": "\u{1D51A}", "Wopf;": "\u{1D54E}", "Wscr;": "\u{1D4B2}", "Xfr;": "\u{1D51B}", "Xi;": "\u039E", "Xopf;": "\u{1D54F}", "Xscr;": "\u{1D4B3}", "YAcy;": "\u042F", "YIcy;": "\u0407", "YUcy;": "\u042E", "Yacute": "\xDD", "Yacute;": "\xDD", "Ycirc;": "\u0176", "Ycy;": "\u042B", "Yfr;": "\u{1D51C}", "Yopf;": "\u{1D550}", "Yscr;": "\u{1D4B4}", "Yuml;": "\u0178", "ZHcy;": "\u0416", "Zacute;": "\u0179", "Zcaron;": "\u017D", "Zcy;": "\u0417", "Zdot;": "\u017B", "ZeroWidthSpace;": "\u200B", "Zeta;": "\u0396", "Zfr;": "\u2128", "Zopf;": "\u2124", "Zscr;": "\u{1D4B5}", "aacute": "\xE1", "aacute;": "\xE1", "abreve;": "\u0103", "ac;": "\u223E", "acE;": "\u223E\u0333", "acd;": "\u223F", "acirc": "\xE2", "acirc;": "\xE2", "acute": "\xB4", "acute;": "\xB4", "acy;": "\u0430", "aelig": "\xE6", "aelig;": "\xE6", "af;": "\u2061", "afr;": "\u{1D51E}", "agrave": "\xE0", "agrave;": "\xE0", "alefsym;": "\u2135", "aleph;": "\u2135", "alpha;": "\u03B1", "amacr;": "\u0101", "amalg;": "\u2A3F", "amp": "&", "amp;": "&", "and;": "\u2227", "andand;": "\u2A55", "andd;": "\u2A5C", "andslope;": "\u2A58", "andv;": "\u2A5A", "ang;": "\u2220", "ange;": "\u29A4", "angle;": "\u2220", "angmsd;": "\u2221", "angmsdaa;": "\u29A8", "angmsdab;": "\u29A9", "angmsdac;": "\u29AA", "angmsdad;": "\u29AB", "angmsdae;": "\u29AC", "angmsdaf;": "\u29AD", "angmsdag;": "\u29AE", "angmsdah;": "\u29AF", "angrt;": "\u221F", "angrtvb;": "\u22BE", "angrtvbd;": "\u299D", "angsph;": "\u2222", "angst;": "\xC5", "angzarr;": "\u237C", "aogon;": "\u0105", "aopf;": "\u{1D552}", "ap;": "\u2248", "apE;": "\u2A70", "apacir;": "\u2A6F", "ape;": "\u224A", "apid;": "\u224B", "apos;": "'", "approx;": "\u2248", "approxeq;": "\u224A", "aring": "\xE5", "aring;": "\xE5", "ascr;": "\u{1D4B6}", "ast;": "*", "asymp;": "\u2248", "asympeq;": "\u224D", "atilde": "\xE3", "atilde;": "\xE3", "auml": "\xE4", "auml;": "\xE4", "awconint;": "\u2233", "awint;": "\u2A11", "bNot;": "\u2AED", "backcong;": "\u224C", "backepsilon;": "\u03F6", "backprime;": "\u2035", "backsim;": "\u223D", "backsimeq;": "\u22CD", "barvee;": "\u22BD", "barwed;": "\u2305", "barwedge;": "\u2305", "bbrk;": "\u23B5", "bbrktbrk;": "\u23B6", "bcong;": "\u224C", "bcy;": "\u0431", "bdquo;": "\u201E", "becaus;": "\u2235", "because;": "\u2235", "bemptyv;": "\u29B0", "bepsi;": "\u03F6", "bernou;": "\u212C", "beta;": "\u03B2", "beth;": "\u2136", "between;": "\u226C", "bfr;": "\u{1D51F}", "bigcap;": "\u22C2", "bigcirc;": "\u25EF", "bigcup;": "\u22C3", "bigodot;": "\u2A00", "bigoplus;": "\u2A01", "bigotimes;": "\u2A02", "bigsqcup;": "\u2A06", "bigstar;": "\u2605", "bigtriangledown;": "\u25BD", "bigtriangleup;": "\u25B3", "biguplus;": "\u2A04", "bigvee;": "\u22C1", "bigwedge;": "\u22C0", "bkarow;": "\u290D", "blacklozenge;": "\u29EB", "blacksquare;": "\u25AA", "blacktriangle;": "\u25B4", "blacktriangledown;": "\u25BE", "blacktriangleleft;": "\u25C2", "blacktriangleright;": "\u25B8", "blank;": "\u2423", "blk12;": "\u2592", "blk14;": "\u2591", "blk34;": "\u2593", "block;": "\u2588", "bne;": "=\u20E5", "bnequiv;": "\u2261\u20E5", "bnot;": "\u2310", "bopf;": "\u{1D553}", "bot;": "\u22A5", "bottom;": "\u22A5", "bowtie;": "\u22C8", "boxDL;": "\u2557", "boxDR;": "\u2554", "boxDl;": "\u2556", "boxDr;": "\u2553", "boxH;": "\u2550", "boxHD;": "\u2566", "boxHU;": "\u2569", "boxHd;": "\u2564", "boxHu;": "\u2567", "boxUL;": "\u255D", "boxUR;": "\u255A", "boxUl;": "\u255C", "boxUr;": "\u2559", "boxV;": "\u2551", "boxVH;": "\u256C", "boxVL;": "\u2563", "boxVR;": "\u2560", "boxVh;": "\u256B", "boxVl;": "\u2562", "boxVr;": "\u255F", "boxbox;": "\u29C9", "boxdL;": "\u2555", "boxdR;": "\u2552", "boxdl;": "\u2510", "boxdr;": "\u250C", "boxh;": "\u2500", "boxhD;": "\u2565", "boxhU;": "\u2568", "boxhd;": "\u252C", "boxhu;": "\u2534", "boxminus;": "\u229F", "boxplus;": "\u229E", "boxtimes;": "\u22A0", "boxuL;": "\u255B", "boxuR;": "\u2558", "boxul;": "\u2518", "boxur;": "\u2514", "boxv;": "\u2502", "boxvH;": "\u256A", "boxvL;": "\u2561", "boxvR;": "\u255E", "boxvh;": "\u253C", "boxvl;": "\u2524", "boxvr;": "\u251C", "bprime;": "\u2035", "breve;": "\u02D8", "brvbar": "\xA6", "brvbar;": "\xA6", "bscr;": "\u{1D4B7}", "bsemi;": "\u204F", "bsim;": "\u223D", "bsime;": "\u22CD", "bsol;": "\\", "bsolb;": "\u29C5", "bsolhsub;": "\u27C8", "bull;": "\u2022", "bullet;": "\u2022", "bump;": "\u224E", "bumpE;": "\u2AAE", "bumpe;": "\u224F", "bumpeq;": "\u224F", "cacute;": "\u0107", "cap;": "\u2229", "capand;": "\u2A44", "capbrcup;": "\u2A49", "capcap;": "\u2A4B", "capcup;": "\u2A47", "capdot;": "\u2A40", "caps;": "\u2229\uFE00", "caret;": "\u2041", "caron;": "\u02C7", "ccaps;": "\u2A4D", "ccaron;": "\u010D", "ccedil": "\xE7", "ccedil;": "\xE7", "ccirc;": "\u0109", "ccups;": "\u2A4C", "ccupssm;": "\u2A50", "cdot;": "\u010B", "cedil": "\xB8", "cedil;": "\xB8", "cemptyv;": "\u29B2", "cent": "\xA2", "cent;": "\xA2", "centerdot;": "\xB7", "cfr;": "\u{1D520}", "chcy;": "\u0447", "check;": "\u2713", "checkmark;": "\u2713", "chi;": "\u03C7", "cir;": "\u25CB", "cirE;": "\u29C3", "circ;": "\u02C6", "circeq;": "\u2257", "circlearrowleft;": "\u21BA", "circlearrowright;": "\u21BB", "circledR;": "\xAE", "circledS;": "\u24C8", "circledast;": "\u229B", "circledcirc;": "\u229A", "circleddash;": "\u229D", "cire;": "\u2257", "cirfnint;": "\u2A10", "cirmid;": "\u2AEF", "cirscir;": "\u29C2", "clubs;": "\u2663", "clubsuit;": "\u2663", "colon;": ":", "colone;": "\u2254", "coloneq;": "\u2254", "comma;": ",", "commat;": "@", "comp;": "\u2201", "compfn;": "\u2218", "complement;": "\u2201", "complexes;": "\u2102", "cong;": "\u2245", "congdot;": "\u2A6D", "conint;": "\u222E", "copf;": "\u{1D554}", "coprod;": "\u2210", "copy": "\xA9", "copy;": "\xA9", "copysr;": "\u2117", "crarr;": "\u21B5", "cross;": "\u2717", "cscr;": "\u{1D4B8}", "csub;": "\u2ACF", "csube;": "\u2AD1", "csup;": "\u2AD0", "csupe;": "\u2AD2", "ctdot;": "\u22EF", "cudarrl;": "\u2938", "cudarrr;": "\u2935", "cuepr;": "\u22DE", "cuesc;": "\u22DF", "cularr;": "\u21B6", "cularrp;": "\u293D", "cup;": "\u222A", "cupbrcap;": "\u2A48", "cupcap;": "\u2A46", "cupcup;": "\u2A4A", "cupdot;": "\u228D", "cupor;": "\u2A45", "cups;": "\u222A\uFE00", "curarr;": "\u21B7", "curarrm;": "\u293C", "curlyeqprec;": "\u22DE", "curlyeqsucc;": "\u22DF", "curlyvee;": "\u22CE", "curlywedge;": "\u22CF", "curren": "\xA4", "curren;": "\xA4", "curvearrowleft;": "\u21B6", "curvearrowright;": "\u21B7", "cuvee;": "\u22CE", "cuwed;": "\u22CF", "cwconint;": "\u2232", "cwint;": "\u2231", "cylcty;": "\u232D", "dArr;": "\u21D3", "dHar;": "\u2965", "dagger;": "\u2020", "daleth;": "\u2138", "darr;": "\u2193", "dash;": "\u2010", "dashv;": "\u22A3", "dbkarow;": "\u290F", "dblac;": "\u02DD", "dcaron;": "\u010F", "dcy;": "\u0434", "dd;": "\u2146", "ddagger;": "\u2021", "ddarr;": "\u21CA", "ddotseq;": "\u2A77", "deg": "\xB0", "deg;": "\xB0", "delta;": "\u03B4", "demptyv;": "\u29B1", "dfisht;": "\u297F", "dfr;": "\u{1D521}", "dharl;": "\u21C3", "dharr;": "\u21C2", "diam;": "\u22C4", "diamond;": "\u22C4", "diamondsuit;": "\u2666", "diams;": "\u2666", "die;": "\xA8", "digamma;": "\u03DD", "disin;": "\u22F2", "div;": "\xF7", "divide": "\xF7", "divide;": "\xF7", "divideontimes;": "\u22C7", "divonx;": "\u22C7", "djcy;": "\u0452", "dlcorn;": "\u231E", "dlcrop;": "\u230D", "dollar;": "$", "dopf;": "\u{1D555}", "dot;": "\u02D9", "doteq;": "\u2250", "doteqdot;": "\u2251", "dotminus;": "\u2238", "dotplus;": "\u2214", "dotsquare;": "\u22A1", "doublebarwedge;": "\u2306", "downarrow;": "\u2193", "downdownarrows;": "\u21CA", "downharpoonleft;": "\u21C3", "downharpoonright;": "\u21C2", "drbkarow;": "\u2910", "drcorn;": "\u231F", "drcrop;": "\u230C", "dscr;": "\u{1D4B9}", "dscy;": "\u0455", "dsol;": "\u29F6", "dstrok;": "\u0111", "dtdot;": "\u22F1", "dtri;": "\u25BF", "dtrif;": "\u25BE", "duarr;": "\u21F5", "duhar;": "\u296F", "dwangle;": "\u29A6", "dzcy;": "\u045F", "dzigrarr;": "\u27FF", "eDDot;": "\u2A77", "eDot;": "\u2251", "eacute": "\xE9", "eacute;": "\xE9", "easter;": "\u2A6E", "ecaron;": "\u011B", "ecir;": "\u2256", "ecirc": "\xEA", "ecirc;": "\xEA", "ecolon;": "\u2255", "ecy;": "\u044D", "edot;": "\u0117", "ee;": "\u2147", "efDot;": "\u2252", "efr;": "\u{1D522}", "eg;": "\u2A9A", "egrave": "\xE8", "egrave;": "\xE8", "egs;": "\u2A96", "egsdot;": "\u2A98", "el;": "\u2A99", "elinters;": "\u23E7", "ell;": "\u2113", "els;": "\u2A95", "elsdot;": "\u2A97", "emacr;": "\u0113", "empty;": "\u2205", "emptyset;": "\u2205", "emptyv;": "\u2205", "emsp13;": "\u2004", "emsp14;": "\u2005", "emsp;": "\u2003", "eng;": "\u014B", "ensp;": "\u2002", "eogon;": "\u0119", "eopf;": "\u{1D556}", "epar;": "\u22D5", "eparsl;": "\u29E3", "eplus;": "\u2A71", "epsi;": "\u03B5", "epsilon;": "\u03B5", "epsiv;": "\u03F5", "eqcirc;": "\u2256", "eqcolon;": "\u2255", "eqsim;": "\u2242", "eqslantgtr;": "\u2A96", "eqslantless;": "\u2A95", "equals;": "=", "equest;": "\u225F", "equiv;": "\u2261", "equivDD;": "\u2A78", "eqvparsl;": "\u29E5", "erDot;": "\u2253", "erarr;": "\u2971", "escr;": "\u212F", "esdot;": "\u2250", "esim;": "\u2242", "eta;": "\u03B7", "eth": "\xF0", "eth;": "\xF0", "euml": "\xEB", "euml;": "\xEB", "euro;": "\u20AC", "excl;": "!", "exist;": "\u2203", "expectation;": "\u2130", "exponentiale;": "\u2147", "fallingdotseq;": "\u2252", "fcy;": "\u0444", "female;": "\u2640", "ffilig;": "\uFB03", "fflig;": "\uFB00", "ffllig;": "\uFB04", "ffr;": "\u{1D523}", "filig;": "\uFB01", "fjlig;": "fj", "flat;": "\u266D", "fllig;": "\uFB02", "fltns;": "\u25B1", "fnof;": "\u0192", "fopf;": "\u{1D557}", "forall;": "\u2200", "fork;": "\u22D4", "forkv;": "\u2AD9", "fpartint;": "\u2A0D", "frac12": "\xBD", "frac12;": "\xBD", "frac13;": "\u2153", "frac14": "\xBC", "frac14;": "\xBC", "frac15;": "\u2155", "frac16;": "\u2159", "frac18;": "\u215B", "frac23;": "\u2154", "frac25;": "\u2156", "frac34": "\xBE", "frac34;": "\xBE", "frac35;": "\u2157", "frac38;": "\u215C", "frac45;": "\u2158", "frac56;": "\u215A", "frac58;": "\u215D", "frac78;": "\u215E", "frasl;": "\u2044", "frown;": "\u2322", "fscr;": "\u{1D4BB}", "gE;": "\u2267", "gEl;": "\u2A8C", "gacute;": "\u01F5", "gamma;": "\u03B3", "gammad;": "\u03DD", "gap;": "\u2A86", "gbreve;": "\u011F", "gcirc;": "\u011D", "gcy;": "\u0433", "gdot;": "\u0121", "ge;": "\u2265", "gel;": "\u22DB", "geq;": "\u2265", "geqq;": "\u2267", "geqslant;": "\u2A7E", "ges;": "\u2A7E", "gescc;": "\u2AA9", "gesdot;": "\u2A80", "gesdoto;": "\u2A82", "gesdotol;": "\u2A84", "gesl;": "\u22DB\uFE00", "gesles;": "\u2A94", "gfr;": "\u{1D524}", "gg;": "\u226B", "ggg;": "\u22D9", "gimel;": "\u2137", "gjcy;": "\u0453", "gl;": "\u2277", "glE;": "\u2A92", "gla;": "\u2AA5", "glj;": "\u2AA4", "gnE;": "\u2269", "gnap;": "\u2A8A", "gnapprox;": "\u2A8A", "gne;": "\u2A88", "gneq;": "\u2A88", "gneqq;": "\u2269", "gnsim;": "\u22E7", "gopf;": "\u{1D558}", "grave;": "`", "gscr;": "\u210A", "gsim;": "\u2273", "gsime;": "\u2A8E", "gsiml;": "\u2A90", "gt": ">", "gt;": ">", "gtcc;": "\u2AA7", "gtcir;": "\u2A7A", "gtdot;": "\u22D7", "gtlPar;": "\u2995", "gtquest;": "\u2A7C", "gtrapprox;": "\u2A86", "gtrarr;": "\u2978", "gtrdot;": "\u22D7", "gtreqless;": "\u22DB", "gtreqqless;": "\u2A8C", "gtrless;": "\u2277", "gtrsim;": "\u2273", "gvertneqq;": "\u2269\uFE00", "gvnE;": "\u2269\uFE00", "hArr;": "\u21D4", "hairsp;": "\u200A", "half;": "\xBD", "hamilt;": "\u210B", "hardcy;": "\u044A", "harr;": "\u2194", "harrcir;": "\u2948", "harrw;": "\u21AD", "hbar;": "\u210F", "hcirc;": "\u0125", "hearts;": "\u2665", "heartsuit;": "\u2665", "hellip;": "\u2026", "hercon;": "\u22B9", "hfr;": "\u{1D525}", "hksearow;": "\u2925", "hkswarow;": "\u2926", "hoarr;": "\u21FF", "homtht;": "\u223B", "hookleftarrow;": "\u21A9", "hookrightarrow;": "\u21AA", "hopf;": "\u{1D559}", "horbar;": "\u2015", "hscr;": "\u{1D4BD}", "hslash;": "\u210F", "hstrok;": "\u0127", "hybull;": "\u2043", "hyphen;": "\u2010", "iacute": "\xED", "iacute;": "\xED", "ic;": "\u2063", "icirc": "\xEE", "icirc;": "\xEE", "icy;": "\u0438", "iecy;": "\u0435", "iexcl": "\xA1", "iexcl;": "\xA1", "iff;": "\u21D4", "ifr;": "\u{1D526}", "igrave": "\xEC", "igrave;": "\xEC", "ii;": "\u2148", "iiiint;": "\u2A0C", "iiint;": "\u222D", "iinfin;": "\u29DC", "iiota;": "\u2129", "ijlig;": "\u0133", "imacr;": "\u012B", "image;": "\u2111", "imagline;": "\u2110", "imagpart;": "\u2111", "imath;": "\u0131", "imof;": "\u22B7", "imped;": "\u01B5", "in;": "\u2208", "incare;": "\u2105", "infin;": "\u221E", "infintie;": "\u29DD", "inodot;": "\u0131", "int;": "\u222B", "intcal;": "\u22BA", "integers;": "\u2124", "intercal;": "\u22BA", "intlarhk;": "\u2A17", "intprod;": "\u2A3C", "iocy;": "\u0451", "iogon;": "\u012F", "iopf;": "\u{1D55A}", "iota;": "\u03B9", "iprod;": "\u2A3C", "iquest": "\xBF", "iquest;": "\xBF", "iscr;": "\u{1D4BE}", "isin;": "\u2208", "isinE;": "\u22F9", "isindot;": "\u22F5", "isins;": "\u22F4", "isinsv;": "\u22F3", "isinv;": "\u2208", "it;": "\u2062", "itilde;": "\u0129", "iukcy;": "\u0456", "iuml": "\xEF", "iuml;": "\xEF", "jcirc;": "\u0135", "jcy;": "\u0439", "jfr;": "\u{1D527}", "jmath;": "\u0237", "jopf;": "\u{1D55B}", "jscr;": "\u{1D4BF}", "jsercy;": "\u0458", "jukcy;": "\u0454", "kappa;": "\u03BA", "kappav;": "\u03F0", "kcedil;": "\u0137", "kcy;": "\u043A", "kfr;": "\u{1D528}", "kgreen;": "\u0138", "khcy;": "\u0445", "kjcy;": "\u045C", "kopf;": "\u{1D55C}", "kscr;": "\u{1D4C0}", "lAarr;": "\u21DA", "lArr;": "\u21D0", "lAtail;": "\u291B", "lBarr;": "\u290E", "lE;": "\u2266", "lEg;": "\u2A8B", "lHar;": "\u2962", "lacute;": "\u013A", "laemptyv;": "\u29B4", "lagran;": "\u2112", "lambda;": "\u03BB", "lang;": "\u27E8", "langd;": "\u2991", "langle;": "\u27E8", "lap;": "\u2A85", "laquo": "\xAB", "laquo;": "\xAB", "larr;": "\u2190", "larrb;": "\u21E4", "larrbfs;": "\u291F", "larrfs;": "\u291D", "larrhk;": "\u21A9", "larrlp;": "\u21AB", "larrpl;": "\u2939", "larrsim;": "\u2973", "larrtl;": "\u21A2", "lat;": "\u2AAB", "latail;": "\u2919", "late;": "\u2AAD", "lates;": "\u2AAD\uFE00", "lbarr;": "\u290C", "lbbrk;": "\u2772", "lbrace;": "{", "lbrack;": "[", "lbrke;": "\u298B", "lbrksld;": "\u298F", "lbrkslu;": "\u298D", "lcaron;": "\u013E", "lcedil;": "\u013C", "lceil;": "\u2308", "lcub;": "{", "lcy;": "\u043B", "ldca;": "\u2936", "ldquo;": "\u201C", "ldquor;": "\u201E", "ldrdhar;": "\u2967", "ldrushar;": "\u294B", "ldsh;": "\u21B2", "le;": "\u2264", "leftarrow;": "\u2190", "leftarrowtail;": "\u21A2", "leftharpoondown;": "\u21BD", "leftharpoonup;": "\u21BC", "leftleftarrows;": "\u21C7", "leftrightarrow;": "\u2194", "leftrightarrows;": "\u21C6", "leftrightharpoons;": "\u21CB", "leftrightsquigarrow;": "\u21AD", "leftthreetimes;": "\u22CB", "leg;": "\u22DA", "leq;": "\u2264", "leqq;": "\u2266", "leqslant;": "\u2A7D", "les;": "\u2A7D", "lescc;": "\u2AA8", "lesdot;": "\u2A7F", "lesdoto;": "\u2A81", "lesdotor;": "\u2A83", "lesg;": "\u22DA\uFE00", "lesges;": "\u2A93", "lessapprox;": "\u2A85", "lessdot;": "\u22D6", "lesseqgtr;": "\u22DA", "lesseqqgtr;": "\u2A8B", "lessgtr;": "\u2276", "lesssim;": "\u2272", "lfisht;": "\u297C", "lfloor;": "\u230A", "lfr;": "\u{1D529}", "lg;": "\u2276", "lgE;": "\u2A91", "lhard;": "\u21BD", "lharu;": "\u21BC", "lharul;": "\u296A", "lhblk;": "\u2584", "ljcy;": "\u0459", "ll;": "\u226A", "llarr;": "\u21C7", "llcorner;": "\u231E", "llhard;": "\u296B", "lltri;": "\u25FA", "lmidot;": "\u0140", "lmoust;": "\u23B0", "lmoustache;": "\u23B0", "lnE;": "\u2268", "lnap;": "\u2A89", "lnapprox;": "\u2A89", "lne;": "\u2A87", "lneq;": "\u2A87", "lneqq;": "\u2268", "lnsim;": "\u22E6", "loang;": "\u27EC", "loarr;": "\u21FD", "lobrk;": "\u27E6", "longleftarrow;": "\u27F5", "longleftrightarrow;": "\u27F7", "longmapsto;": "\u27FC", "longrightarrow;": "\u27F6", "looparrowleft;": "\u21AB", "looparrowright;": "\u21AC", "lopar;": "\u2985", "lopf;": "\u{1D55D}", "loplus;": "\u2A2D", "lotimes;": "\u2A34", "lowast;": "\u2217", "lowbar;": "_", "loz;": "\u25CA", "lozenge;": "\u25CA", "lozf;": "\u29EB", "lpar;": "(", "lparlt;": "\u2993", "lrarr;": "\u21C6", "lrcorner;": "\u231F", "lrhar;": "\u21CB", "lrhard;": "\u296D", "lrm;": "\u200E", "lrtri;": "\u22BF", "lsaquo;": "\u2039", "lscr;": "\u{1D4C1}", "lsh;": "\u21B0", "lsim;": "\u2272", "lsime;": "\u2A8D", "lsimg;": "\u2A8F", "lsqb;": "[", "lsquo;": "\u2018", "lsquor;": "\u201A", "lstrok;": "\u0142", "lt": "<", "lt;": "<", "ltcc;": "\u2AA6", "ltcir;": "\u2A79", "ltdot;": "\u22D6", "lthree;": "\u22CB", "ltimes;": "\u22C9", "ltlarr;": "\u2976", "ltquest;": "\u2A7B", "ltrPar;": "\u2996", "ltri;": "\u25C3", "ltrie;": "\u22B4", "ltrif;": "\u25C2", "lurdshar;": "\u294A", "luruhar;": "\u2966", "lvertneqq;": "\u2268\uFE00", "lvnE;": "\u2268\uFE00", "mDDot;": "\u223A", "macr": "\xAF", "macr;": "\xAF", "male;": "\u2642", "malt;": "\u2720", "maltese;": "\u2720", "map;": "\u21A6", "mapsto;": "\u21A6", "mapstodown;": "\u21A7", "mapstoleft;": "\u21A4", "mapstoup;": "\u21A5", "marker;": "\u25AE", "mcomma;": "\u2A29", "mcy;": "\u043C", "mdash;": "\u2014", "measuredangle;": "\u2221", "mfr;": "\u{1D52A}", "mho;": "\u2127", "micro": "\xB5", "micro;": "\xB5", "mid;": "\u2223", "midast;": "*", "midcir;": "\u2AF0", "middot": "\xB7", "middot;": "\xB7", "minus;": "\u2212", "minusb;": "\u229F", "minusd;": "\u2238", "minusdu;": "\u2A2A", "mlcp;": "\u2ADB", "mldr;": "\u2026", "mnplus;": "\u2213", "models;": "\u22A7", "mopf;": "\u{1D55E}", "mp;": "\u2213", "mscr;": "\u{1D4C2}", "mstpos;": "\u223E", "mu;": "\u03BC", "multimap;": "\u22B8", "mumap;": "\u22B8", "nGg;": "\u22D9\u0338", "nGt;": "\u226B\u20D2", "nGtv;": "\u226B\u0338", "nLeftarrow;": "\u21CD", "nLeftrightarrow;": "\u21CE", "nLl;": "\u22D8\u0338", "nLt;": "\u226A\u20D2", "nLtv;": "\u226A\u0338", "nRightarrow;": "\u21CF", "nVDash;": "\u22AF", "nVdash;": "\u22AE", "nabla;": "\u2207", "nacute;": "\u0144", "nang;": "\u2220\u20D2", "nap;": "\u2249", "napE;": "\u2A70\u0338", "napid;": "\u224B\u0338", "napos;": "\u0149", "napprox;": "\u2249", "natur;": "\u266E", "natural;": "\u266E", "naturals;": "\u2115", "nbsp": "\xA0", "nbsp;": "\xA0", "nbump;": "\u224E\u0338", "nbumpe;": "\u224F\u0338", "ncap;": "\u2A43", "ncaron;": "\u0148", "ncedil;": "\u0146", "ncong;": "\u2247", "ncongdot;": "\u2A6D\u0338", "ncup;": "\u2A42", "ncy;": "\u043D", "ndash;": "\u2013", "ne;": "\u2260", "neArr;": "\u21D7", "nearhk;": "\u2924", "nearr;": "\u2197", "nearrow;": "\u2197", "nedot;": "\u2250\u0338", "nequiv;": "\u2262", "nesear;": "\u2928", "nesim;": "\u2242\u0338", "nexist;": "\u2204", "nexists;": "\u2204", "nfr;": "\u{1D52B}", "ngE;": "\u2267\u0338", "nge;": "\u2271", "ngeq;": "\u2271", "ngeqq;": "\u2267\u0338", "ngeqslant;": "\u2A7E\u0338", "nges;": "\u2A7E\u0338", "ngsim;": "\u2275", "ngt;": "\u226F", "ngtr;": "\u226F", "nhArr;": "\u21CE", "nharr;": "\u21AE", "nhpar;": "\u2AF2", "ni;": "\u220B", "nis;": "\u22FC", "nisd;": "\u22FA", "niv;": "\u220B", "njcy;": "\u045A", "nlArr;": "\u21CD", "nlE;": "\u2266\u0338", "nlarr;": "\u219A", "nldr;": "\u2025", "nle;": "\u2270", "nleftarrow;": "\u219A", "nleftrightarrow;": "\u21AE", "nleq;": "\u2270", "nleqq;": "\u2266\u0338", "nleqslant;": "\u2A7D\u0338", "nles;": "\u2A7D\u0338", "nless;": "\u226E", "nlsim;": "\u2274", "nlt;": "\u226E", "nltri;": "\u22EA", "nltrie;": "\u22EC", "nmid;": "\u2224", "nopf;": "\u{1D55F}", "not": "\xAC", "not;": "\xAC", "notin;": "\u2209", "notinE;": "\u22F9\u0338", "notindot;": "\u22F5\u0338", "notinva;": "\u2209", "notinvb;": "\u22F7", "notinvc;": "\u22F6", "notni;": "\u220C", "notniva;": "\u220C", "notnivb;": "\u22FE", "notnivc;": "\u22FD", "npar;": "\u2226", "nparallel;": "\u2226", "nparsl;": "\u2AFD\u20E5", "npart;": "\u2202\u0338", "npolint;": "\u2A14", "npr;": "\u2280", "nprcue;": "\u22E0", "npre;": "\u2AAF\u0338", "nprec;": "\u2280", "npreceq;": "\u2AAF\u0338", "nrArr;": "\u21CF", "nrarr;": "\u219B", "nrarrc;": "\u2933\u0338", "nrarrw;": "\u219D\u0338", "nrightarrow;": "\u219B", "nrtri;": "\u22EB", "nrtrie;": "\u22ED", "nsc;": "\u2281", "nsccue;": "\u22E1", "nsce;": "\u2AB0\u0338", "nscr;": "\u{1D4C3}", "nshortmid;": "\u2224", "nshortparallel;": "\u2226", "nsim;": "\u2241", "nsime;": "\u2244", "nsimeq;": "\u2244", "nsmid;": "\u2224", "nspar;": "\u2226", "nsqsube;": "\u22E2", "nsqsupe;": "\u22E3", "nsub;": "\u2284", "nsubE;": "\u2AC5\u0338", "nsube;": "\u2288", "nsubset;": "\u2282\u20D2", "nsubseteq;": "\u2288", "nsubseteqq;": "\u2AC5\u0338", "nsucc;": "\u2281", "nsucceq;": "\u2AB0\u0338", "nsup;": "\u2285", "nsupE;": "\u2AC6\u0338", "nsupe;": "\u2289", "nsupset;": "\u2283\u20D2", "nsupseteq;": "\u2289", "nsupseteqq;": "\u2AC6\u0338", "ntgl;": "\u2279", "ntilde": "\xF1", "ntilde;": "\xF1", "ntlg;": "\u2278", "ntriangleleft;": "\u22EA", "ntrianglelefteq;": "\u22EC", "ntriangleright;": "\u22EB", "ntrianglerighteq;": "\u22ED", "nu;": "\u03BD", "num;": "#", "numero;": "\u2116", "numsp;": "\u2007", "nvDash;": "\u22AD", "nvHarr;": "\u2904", "nvap;": "\u224D\u20D2", "nvdash;": "\u22AC", "nvge;": "\u2265\u20D2", "nvgt;": ">\u20D2", "nvinfin;": "\u29DE", "nvlArr;": "\u2902", "nvle;": "\u2264\u20D2", "nvlt;": "<\u20D2", "nvltrie;": "\u22B4\u20D2", "nvrArr;": "\u2903", "nvrtrie;": "\u22B5\u20D2", "nvsim;": "\u223C\u20D2", "nwArr;": "\u21D6", "nwarhk;": "\u2923", "nwarr;": "\u2196", "nwarrow;": "\u2196", "nwnear;": "\u2927", "oS;": "\u24C8", "oacute": "\xF3", "oacute;": "\xF3", "oast;": "\u229B", "ocir;": "\u229A", "ocirc": "\xF4", "ocirc;": "\xF4", "ocy;": "\u043E", "odash;": "\u229D", "odblac;": "\u0151", "odiv;": "\u2A38", "odot;": "\u2299", "odsold;": "\u29BC", "oelig;": "\u0153", "ofcir;": "\u29BF", "ofr;": "\u{1D52C}", "ogon;": "\u02DB", "ograve": "\xF2", "ograve;": "\xF2", "ogt;": "\u29C1", "ohbar;": "\u29B5", "ohm;": "\u03A9", "oint;": "\u222E", "olarr;": "\u21BA", "olcir;": "\u29BE", "olcross;": "\u29BB", "oline;": "\u203E", "olt;": "\u29C0", "omacr;": "\u014D", "omega;": "\u03C9", "omicron;": "\u03BF", "omid;": "\u29B6", "ominus;": "\u2296", "oopf;": "\u{1D560}", "opar;": "\u29B7", "operp;": "\u29B9", "oplus;": "\u2295", "or;": "\u2228", "orarr;": "\u21BB", "ord;": "\u2A5D", "order;": "\u2134", "orderof;": "\u2134", "ordf": "\xAA", "ordf;": "\xAA", "ordm": "\xBA", "ordm;": "\xBA", "origof;": "\u22B6", "oror;": "\u2A56", "orslope;": "\u2A57", "orv;": "\u2A5B", "oscr;": "\u2134", "oslash": "\xF8", "oslash;": "\xF8", "osol;": "\u2298", "otilde": "\xF5", "otilde;": "\xF5", "otimes;": "\u2297", "otimesas;": "\u2A36", "ouml": "\xF6", "ouml;": "\xF6", "ovbar;": "\u233D", "par;": "\u2225", "para": "\xB6", "para;": "\xB6", "parallel;": "\u2225", "parsim;": "\u2AF3", "parsl;": "\u2AFD", "part;": "\u2202", "pcy;": "\u043F", "percnt;": "%", "period;": ".", "permil;": "\u2030", "perp;": "\u22A5", "pertenk;": "\u2031", "pfr;": "\u{1D52D}", "phi;": "\u03C6", "phiv;": "\u03D5", "phmmat;": "\u2133", "phone;": "\u260E", "pi;": "\u03C0", "pitchfork;": "\u22D4", "piv;": "\u03D6", "planck;": "\u210F", "planckh;": "\u210E", "plankv;": "\u210F", "plus;": "+", "plusacir;": "\u2A23", "plusb;": "\u229E", "pluscir;": "\u2A22", "plusdo;": "\u2214", "plusdu;": "\u2A25", "pluse;": "\u2A72", "plusmn": "\xB1", "plusmn;": "\xB1", "plussim;": "\u2A26", "plustwo;": "\u2A27", "pm;": "\xB1", "pointint;": "\u2A15", "popf;": "\u{1D561}", "pound": "\xA3", "pound;": "\xA3", "pr;": "\u227A", "prE;": "\u2AB3", "prap;": "\u2AB7", "prcue;": "\u227C", "pre;": "\u2AAF", "prec;": "\u227A", "precapprox;": "\u2AB7", "preccurlyeq;": "\u227C", "preceq;": "\u2AAF", "precnapprox;": "\u2AB9", "precneqq;": "\u2AB5", "precnsim;": "\u22E8", "precsim;": "\u227E", "prime;": "\u2032", "primes;": "\u2119", "prnE;": "\u2AB5", "prnap;": "\u2AB9", "prnsim;": "\u22E8", "prod;": "\u220F", "profalar;": "\u232E", "profline;": "\u2312", "profsurf;": "\u2313", "prop;": "\u221D", "propto;": "\u221D", "prsim;": "\u227E", "prurel;": "\u22B0", "pscr;": "\u{1D4C5}", "psi;": "\u03C8", "puncsp;": "\u2008", "qfr;": "\u{1D52E}", "qint;": "\u2A0C", "qopf;": "\u{1D562}", "qprime;": "\u2057", "qscr;": "\u{1D4C6}", "quaternions;": "\u210D", "quatint;": "\u2A16", "quest;": "?", "questeq;": "\u225F", "quot": '"', "quot;": '"', "rAarr;": "\u21DB", "rArr;": "\u21D2", "rAtail;": "\u291C", "rBarr;": "\u290F", "rHar;": "\u2964", "race;": "\u223D\u0331", "racute;": "\u0155", "radic;": "\u221A", "raemptyv;": "\u29B3", "rang;": "\u27E9", "rangd;": "\u2992", "range;": "\u29A5", "rangle;": "\u27E9", "raquo": "\xBB", "raquo;": "\xBB", "rarr;": "\u2192", "rarrap;": "\u2975", "rarrb;": "\u21E5", "rarrbfs;": "\u2920", "rarrc;": "\u2933", "rarrfs;": "\u291E", "rarrhk;": "\u21AA", "rarrlp;": "\u21AC", "rarrpl;": "\u2945", "rarrsim;": "\u2974", "rarrtl;": "\u21A3", "rarrw;": "\u219D", "ratail;": "\u291A", "ratio;": "\u2236", "rationals;": "\u211A", "rbarr;": "\u290D", "rbbrk;": "\u2773", "rbrace;": "}", "rbrack;": "]", "rbrke;": "\u298C", "rbrksld;": "\u298E", "rbrkslu;": "\u2990", "rcaron;": "\u0159", "rcedil;": "\u0157", "rceil;": "\u2309", "rcub;": "}", "rcy;": "\u0440", "rdca;": "\u2937", "rdldhar;": "\u2969", "rdquo;": "\u201D", "rdquor;": "\u201D", "rdsh;": "\u21B3", "real;": "\u211C", "realine;": "\u211B", "realpart;": "\u211C", "reals;": "\u211D", "rect;": "\u25AD", "reg": "\xAE", "reg;": "\xAE", "rfisht;": "\u297D", "rfloor;": "\u230B", "rfr;": "\u{1D52F}", "rhard;": "\u21C1", "rharu;": "\u21C0", "rharul;": "\u296C", "rho;": "\u03C1", "rhov;": "\u03F1", "rightarrow;": "\u2192", "rightarrowtail;": "\u21A3", "rightharpoondown;": "\u21C1", "rightharpoonup;": "\u21C0", "rightleftarrows;": "\u21C4", "rightleftharpoons;": "\u21CC", "rightrightarrows;": "\u21C9", "rightsquigarrow;": "\u219D", "rightthreetimes;": "\u22CC", "ring;": "\u02DA", "risingdotseq;": "\u2253", "rlarr;": "\u21C4", "rlhar;": "\u21CC", "rlm;": "\u200F", "rmoust;": "\u23B1", "rmoustache;": "\u23B1", "rnmid;": "\u2AEE", "roang;": "\u27ED", "roarr;": "\u21FE", "robrk;": "\u27E7", "ropar;": "\u2986", "ropf;": "\u{1D563}", "roplus;": "\u2A2E", "rotimes;": "\u2A35", "rpar;": ")", "rpargt;": "\u2994", "rppolint;": "\u2A12", "rrarr;": "\u21C9", "rsaquo;": "\u203A", "rscr;": "\u{1D4C7}", "rsh;": "\u21B1", "rsqb;": "]", "rsquo;": "\u2019", "rsquor;": "\u2019", "rthree;": "\u22CC", "rtimes;": "\u22CA", "rtri;": "\u25B9", "rtrie;": "\u22B5", "rtrif;": "\u25B8", "rtriltri;": "\u29CE", "ruluhar;": "\u2968", "rx;": "\u211E", "sacute;": "\u015B", "sbquo;": "\u201A", "sc;": "\u227B", "scE;": "\u2AB4", "scap;": "\u2AB8", "scaron;": "\u0161", "sccue;": "\u227D", "sce;": "\u2AB0", "scedil;": "\u015F", "scirc;": "\u015D", "scnE;": "\u2AB6", "scnap;": "\u2ABA", "scnsim;": "\u22E9", "scpolint;": "\u2A13", "scsim;": "\u227F", "scy;": "\u0441", "sdot;": "\u22C5", "sdotb;": "\u22A1", "sdote;": "\u2A66", "seArr;": "\u21D8", "searhk;": "\u2925", "searr;": "\u2198", "searrow;": "\u2198", "sect": "\xA7", "sect;": "\xA7", "semi;": ";", "seswar;": "\u2929", "setminus;": "\u2216", "setmn;": "\u2216", "sext;": "\u2736", "sfr;": "\u{1D530}", "sfrown;": "\u2322", "sharp;": "\u266F", "shchcy;": "\u0449", "shcy;": "\u0448", "shortmid;": "\u2223", "shortparallel;": "\u2225", "shy": "\xAD", "shy;": "\xAD", "sigma;": "\u03C3", "sigmaf;": "\u03C2", "sigmav;": "\u03C2", "sim;": "\u223C", "simdot;": "\u2A6A", "sime;": "\u2243", "simeq;": "\u2243", "simg;": "\u2A9E", "simgE;": "\u2AA0", "siml;": "\u2A9D", "simlE;": "\u2A9F", "simne;": "\u2246", "simplus;": "\u2A24", "simrarr;": "\u2972", "slarr;": "\u2190", "smallsetminus;": "\u2216", "smashp;": "\u2A33", "smeparsl;": "\u29E4", "smid;": "\u2223", "smile;": "\u2323", "smt;": "\u2AAA", "smte;": "\u2AAC", "smtes;": "\u2AAC\uFE00", "softcy;": "\u044C", "sol;": "/", "solb;": "\u29C4", "solbar;": "\u233F", "sopf;": "\u{1D564}", "spades;": "\u2660", "spadesuit;": "\u2660", "spar;": "\u2225", "sqcap;": "\u2293", "sqcaps;": "\u2293\uFE00", "sqcup;": "\u2294", "sqcups;": "\u2294\uFE00", "sqsub;": "\u228F", "sqsube;": "\u2291", "sqsubset;": "\u228F", "sqsubseteq;": "\u2291", "sqsup;": "\u2290", "sqsupe;": "\u2292", "sqsupset;": "\u2290", "sqsupseteq;": "\u2292", "squ;": "\u25A1", "square;": "\u25A1", "squarf;": "\u25AA", "squf;": "\u25AA", "srarr;": "\u2192", "sscr;": "\u{1D4C8}", "ssetmn;": "\u2216", "ssmile;": "\u2323", "sstarf;": "\u22C6", "star;": "\u2606", "starf;": "\u2605", "straightepsilon;": "\u03F5", "straightphi;": "\u03D5", "strns;": "\xAF", "sub;": "\u2282", "subE;": "\u2AC5", "subdot;": "\u2ABD", "sube;": "\u2286", "subedot;": "\u2AC3", "submult;": "\u2AC1", "subnE;": "\u2ACB", "subne;": "\u228A", "subplus;": "\u2ABF", "subrarr;": "\u2979", "subset;": "\u2282", "subseteq;": "\u2286", "subseteqq;": "\u2AC5", "subsetneq;": "\u228A", "subsetneqq;": "\u2ACB", "subsim;": "\u2AC7", "subsub;": "\u2AD5", "subsup;": "\u2AD3", "succ;": "\u227B", "succapprox;": "\u2AB8", "succcurlyeq;": "\u227D", "succeq;": "\u2AB0", "succnapprox;": "\u2ABA", "succneqq;": "\u2AB6", "succnsim;": "\u22E9", "succsim;": "\u227F", "sum;": "\u2211", "sung;": "\u266A", "sup1": "\xB9", "sup1;": "\xB9", "sup2": "\xB2", "sup2;": "\xB2", "sup3": "\xB3", "sup3;": "\xB3", "sup;": "\u2283", "supE;": "\u2AC6", "supdot;": "\u2ABE", "supdsub;": "\u2AD8", "supe;": "\u2287", "supedot;": "\u2AC4", "suphsol;": "\u27C9", "suphsub;": "\u2AD7", "suplarr;": "\u297B", "supmult;": "\u2AC2", "supnE;": "\u2ACC", "supne;": "\u228B", "supplus;": "\u2AC0", "supset;": "\u2283", "supseteq;": "\u2287", "supseteqq;": "\u2AC6", "supsetneq;": "\u228B", "supsetneqq;": "\u2ACC", "supsim;": "\u2AC8", "supsub;": "\u2AD4", "supsup;": "\u2AD6", "swArr;": "\u21D9", "swarhk;": "\u2926", "swarr;": "\u2199", "swarrow;": "\u2199", "swnwar;": "\u292A", "szlig": "\xDF", "szlig;": "\xDF", "target;": "\u2316", "tau;": "\u03C4", "tbrk;": "\u23B4", "tcaron;": "\u0165", "tcedil;": "\u0163", "tcy;": "\u0442", "tdot;": "\u20DB", "telrec;": "\u2315", "tfr;": "\u{1D531}", "there4;": "\u2234", "therefore;": "\u2234", "theta;": "\u03B8", "thetasym;": "\u03D1", "thetav;": "\u03D1", "thickapprox;": "\u2248", "thicksim;": "\u223C", "thinsp;": "\u2009", "thkap;": "\u2248", "thksim;": "\u223C", "thorn": "\xFE", "thorn;": "\xFE", "tilde;": "\u02DC", "times": "\xD7", "times;": "\xD7", "timesb;": "\u22A0", "timesbar;": "\u2A31", "timesd;": "\u2A30", "tint;": "\u222D", "toea;": "\u2928", "top;": "\u22A4", "topbot;": "\u2336", "topcir;": "\u2AF1", "topf;": "\u{1D565}", "topfork;": "\u2ADA", "tosa;": "\u2929", "tprime;": "\u2034", "trade;": "\u2122", "triangle;": "\u25B5", "triangledown;": "\u25BF", "triangleleft;": "\u25C3", "trianglelefteq;": "\u22B4", "triangleq;": "\u225C", "triangleright;": "\u25B9", "trianglerighteq;": "\u22B5", "tridot;": "\u25EC", "trie;": "\u225C", "triminus;": "\u2A3A", "triplus;": "\u2A39", "trisb;": "\u29CD", "tritime;": "\u2A3B", "trpezium;": "\u23E2", "tscr;": "\u{1D4C9}", "tscy;": "\u0446", "tshcy;": "\u045B", "tstrok;": "\u0167", "twixt;": "\u226C", "twoheadleftarrow;": "\u219E", "twoheadrightarrow;": "\u21A0", "uArr;": "\u21D1", "uHar;": "\u2963", "uacute": "\xFA", "uacute;": "\xFA", "uarr;": "\u2191", "ubrcy;": "\u045E", "ubreve;": "\u016D", "ucirc": "\xFB", "ucirc;": "\xFB", "ucy;": "\u0443", "udarr;": "\u21C5", "udblac;": "\u0171", "udhar;": "\u296E", "ufisht;": "\u297E", "ufr;": "\u{1D532}", "ugrave": "\xF9", "ugrave;": "\xF9", "uharl;": "\u21BF", "uharr;": "\u21BE", "uhblk;": "\u2580", "ulcorn;": "\u231C", "ulcorner;": "\u231C", "ulcrop;": "\u230F", "ultri;": "\u25F8", "umacr;": "\u016B", "uml": "\xA8", "uml;": "\xA8", "uogon;": "\u0173", "uopf;": "\u{1D566}", "uparrow;": "\u2191", "updownarrow;": "\u2195", "upharpoonleft;": "\u21BF", "upharpoonright;": "\u21BE", "uplus;": "\u228E", "upsi;": "\u03C5", "upsih;": "\u03D2", "upsilon;": "\u03C5", "upuparrows;": "\u21C8", "urcorn;": "\u231D", "urcorner;": "\u231D", "urcrop;": "\u230E", "uring;": "\u016F", "urtri;": "\u25F9", "uscr;": "\u{1D4CA}", "utdot;": "\u22F0", "utilde;": "\u0169", "utri;": "\u25B5", "utrif;": "\u25B4", "uuarr;": "\u21C8", "uuml": "\xFC", "uuml;": "\xFC", "uwangle;": "\u29A7", "vArr;": "\u21D5", "vBar;": "\u2AE8", "vBarv;": "\u2AE9", "vDash;": "\u22A8", "vangrt;": "\u299C", "varepsilon;": "\u03F5", "varkappa;": "\u03F0", "varnothing;": "\u2205", "varphi;": "\u03D5", "varpi;": "\u03D6", "varpropto;": "\u221D", "varr;": "\u2195", "varrho;": "\u03F1", "varsigma;": "\u03C2", "varsubsetneq;": "\u228A\uFE00", "varsubsetneqq;": "\u2ACB\uFE00", "varsupsetneq;": "\u228B\uFE00", "varsupsetneqq;": "\u2ACC\uFE00", "vartheta;": "\u03D1", "vartriangleleft;": "\u22B2", "vartriangleright;": "\u22B3", "vcy;": "\u0432", "vdash;": "\u22A2", "vee;": "\u2228", "veebar;": "\u22BB", "veeeq;": "\u225A", "vellip;": "\u22EE", "verbar;": "|", "vert;": "|", "vfr;": "\u{1D533}", "vltri;": "\u22B2", "vnsub;": "\u2282\u20D2", "vnsup;": "\u2283\u20D2", "vopf;": "\u{1D567}", "vprop;": "\u221D", "vrtri;": "\u22B3", "vscr;": "\u{1D4CB}", "vsubnE;": "\u2ACB\uFE00", "vsubne;": "\u228A\uFE00", "vsupnE;": "\u2ACC\uFE00", "vsupne;": "\u228B\uFE00", "vzigzag;": "\u299A", "wcirc;": "\u0175", "wedbar;": "\u2A5F", "wedge;": "\u2227", "wedgeq;": "\u2259", "weierp;": "\u2118", "wfr;": "\u{1D534}", "wopf;": "\u{1D568}", "wp;": "\u2118", "wr;": "\u2240", "wreath;": "\u2240", "wscr;": "\u{1D4CC}", "xcap;": "\u22C2", "xcirc;": "\u25EF", "xcup;": "\u22C3", "xdtri;": "\u25BD", "xfr;": "\u{1D535}", "xhArr;": "\u27FA", "xharr;": "\u27F7", "xi;": "\u03BE", "xlArr;": "\u27F8", "xlarr;": "\u27F5", "xmap;": "\u27FC", "xnis;": "\u22FB", "xodot;": "\u2A00", "xopf;": "\u{1D569}", "xoplus;": "\u2A01", "xotime;": "\u2A02", "xrArr;": "\u27F9", "xrarr;": "\u27F6", "xscr;": "\u{1D4CD}", "xsqcup;": "\u2A06", "xuplus;": "\u2A04", "xutri;": "\u25B3", "xvee;": "\u22C1", "xwedge;": "\u22C0", "yacute": "\xFD", "yacute;": "\xFD", "yacy;": "\u044F", "ycirc;": "\u0177", "ycy;": "\u044B", "yen": "\xA5", "yen;": "\xA5", "yfr;": "\u{1D536}", "yicy;": "\u0457", "yopf;": "\u{1D56A}", "yscr;": "\u{1D4CE}", "yucy;": "\u044E", "yuml": "\xFF", "yuml;": "\xFF", "zacute;": "\u017A", "zcaron;": "\u017E", "zcy;": "\u0437", "zdot;": "\u017C", "zeetrf;": "\u2128", "zeta;": "\u03B6", "zfr;": "\u{1D537}", "zhcy;": "\u0436", "zigrarr;": "\u21DD", "zopf;": "\u{1D56B}", "zscr;": "\u{1D4CF}", "zwj;": "\u200D", "zwnj;": "\u200C" };
var INVALID_CHARREFS = { 0: "\uFFFD", 13: "\r", 128: "\u20AC", 129: "\x81", 130: "\u201A", 131: "\u0192", 132: "\u201E", 133: "\u2026", 134: "\u2020", 135: "\u2021", 136: "\u02C6", 137: "\u2030", 138: "\u0160", 139: "\u2039", 140: "\u0152", 141: "\x8D", 142: "\u017D", 143: "\x8F", 144: "\x90", 145: "\u2018", 146: "\u2019", 147: "\u201C", 148: "\u201D", 149: "\u2022", 150: "\u2013", 151: "\u2014", 152: "\u02DC", 153: "\u2122", 154: "\u0161", 155: "\u203A", 156: "\u0153", 157: "\x9D", 158: "\u017E", 159: "\u0178" };
var INVALID_CODEPOINTS = "1-8,b,e-1f,7f-9f,fdd0-fdef,fffe-ffff,1fffe-1ffff,2fffe-2ffff,3fffe-3ffff,4fffe-4ffff,5fffe-5ffff,6fffe-6ffff,7fffe-7ffff,8fffe-8ffff,9fffe-9ffff,afffe-affff,bfffe-bffff,cfffe-cffff,dfffe-dffff,efffe-effff,ffffe-fffff,10fffe-10ffff";
var has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
var dropped = null;
function droppedCodepoints() {
  if (!dropped) {
    dropped = /* @__PURE__ */ new Set();
    for (const part of INVALID_CODEPOINTS.split(",")) {
      const [a, b] = part.split("-").map((h) => parseInt(h, 16));
      for (let c = a; c <= (b ?? a); c++) dropped.add(c);
    }
  }
  return dropped;
}
function replaceCharref(s) {
  if (s[0] === "#") {
    const num = s[1] === "x" || s[1] === "X" ? parseInt(s.slice(2).replace(/;+$/, ""), 16) : Number(s.slice(1).replace(/;+$/, ""));
    if (has(INVALID_CHARREFS, String(num))) return INVALID_CHARREFS[num];
    if (num >= 55296 && num <= 57343 || num > 1114111) return "\uFFFD";
    if (droppedCodepoints().has(num)) return "";
    return String.fromCodePoint(num);
  }
  if (has(HTML5_ENTITIES, s)) return HTML5_ENTITIES[s];
  for (let x2 = s.length - 1; x2 > 1; x2--) {
    if (has(HTML5_ENTITIES, s.slice(0, x2))) return HTML5_ENTITIES[s.slice(0, x2)] + s.slice(x2);
  }
  return `&${s}`;
}
var CHARREF = /&(#[0-9]+;?|#[xX][0-9a-fA-F]+;?|[^\t\n\f <&#;]{1,32};?)/gu;
function unescape(s) {
  if (!s.includes("&")) return s;
  return s.replace(CHARREF, (_m, ref) => replaceCharref(ref));
}
var ATTR_CHARREF = /&(#[0-9]+|#[xX][0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*)[;=]?/g;
function unescapeAttrValue(s) {
  return s.replace(ATTR_CHARREF, (ref) => {
    if (ref.startsWith("&#")) return unescape(ref);
    if (!ref.endsWith("=") && has(HTML5_ENTITIES, ref.slice(1))) return unescape(ref);
    return ref;
  });
}
var STARTTAGOPEN = /<[a-zA-Z]/y;
var ENDTAGOPEN = /<\/[a-zA-Z]/y;
var COMMENTCLOSE = /--!?>/g;
var COMMENTABRUPTCLOSE = /-?>/y;
var TAGFIND = /([a-zA-Z][^\t\n\r\f />]*)(?:[\t\n\r\f ]|\/(?!>))*/y;
var ATTRFIND = /((?<=['"\t\n\r\f /])[^\t\n\r\f />][^\t\n\r\f /=>]*)([\t\n\r\f ]*=[\t\n\r\f ]*('[^']*'|"[^"]*"|(?!['"])[^>\t\n\r\f ]*))?(?:[\t\n\r\f ]|\/(?!>))*/y;
var LOCATETAGEND = /[a-zA-Z][^\t\n\r\f />]*[\t\n\r\f /]*(?:(?<=['"\t\n\r\f /])[^\t\n\r\f />][^\t\n\r\f /=>]*(?:[\t\n\r\f ]*=[\t\n\r\f ]*(?:'[^']*'|"[^"]*"|(?!['"])[^>\t\n\r\f ]*))?[\t\n\r\f /]*)*>?/y;
var CDATA_CONTENT = /* @__PURE__ */ new Set(["script", "style", "xmp", "iframe", "noembed", "noframes"]);
var RCDATA_CONTENT = /* @__PURE__ */ new Set(["textarea", "title"]);
var matchAt = (re, s, at2) => {
  re.lastIndex = at2;
  return re.exec(s);
};
var searchFrom = (re, s, at2) => {
  re.lastIndex = at2;
  return re.exec(s);
};
function endTagOf(elem) {
  const name2 = [...elem].map((c) => /[a-z]/i.test(c) ? `[${c.toLowerCase()}${c.toUpperCase()}]` : c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("");
  return new RegExp(`<\\/${name2}(?=[\\t\\n\\r\\f />])`, "g");
}
var Parser = class {
  constructor(h) {
    this.h = h;
    this.raw = "";
    this.cdataElem = null;
    this.interesting = null;
    this.escapable = true;
  }
  feed(data) {
    this.raw += data;
    this.goahead(false);
  }
  close() {
    this.goahead(true);
  }
  setCdataMode(elem, escapable) {
    this.cdataElem = elem.toLowerCase();
    this.escapable = escapable;
    this.interesting = this.cdataElem === "plaintext" ? null : endTagOf(this.cdataElem);
  }
  clearCdataMode() {
    this.interesting = null;
    this.cdataElem = null;
    this.escapable = true;
  }
  goahead(end) {
    const raw = this.raw;
    let i2 = 0;
    const n = raw.length;
    while (i2 < n) {
      let j;
      if (!this.cdataElem) {
        j = raw.indexOf("<", i2);
        if (j < 0) {
          const amppos = raw.lastIndexOf("&");
          if (amppos >= Math.max(i2, n - 34) && !/[\t\n\r\f ;]/.test(raw.slice(amppos))) break;
          j = n;
        }
      } else if (this.cdataElem === "plaintext") {
        j = n;
      } else {
        const m = searchFrom(this.interesting, raw, i2);
        if (m) j = m.index;
        else break;
      }
      if (i2 < j) this.h.data(this.escapable ? unescape(raw.slice(i2, j)) : raw.slice(i2, j));
      i2 = j;
      if (i2 === n) break;
      let k;
      if (matchAt(STARTTAGOPEN, raw, i2)) k = this.parseStarttag(i2);
      else if (raw.startsWith("</", i2)) k = this.parseEndtag(i2);
      else if (raw.startsWith("<!--", i2)) k = this.parseComment(i2);
      else if (raw.startsWith("<?", i2)) k = this.parsePi(i2);
      else if (raw.startsWith("<!", i2)) k = this.parseHtmlDeclaration(i2);
      else if (i2 + 1 < n || end) {
        this.h.data("<");
        k = i2 + 1;
      } else break;
      if (k < 0) {
        if (!end) break;
        if (!matchAt(STARTTAGOPEN, raw, i2) && raw.startsWith("</", i2) && i2 + 2 === n) this.h.data("</");
        k = n;
      }
      i2 = k;
    }
    if (end && i2 < n) {
      this.h.data(this.escapable ? unescape(raw.slice(i2, n)) : raw.slice(i2, n));
      i2 = n;
    }
    this.raw = raw.slice(i2);
  }
  parseHtmlDeclaration(i2) {
    const raw = this.raw;
    if (raw.startsWith("<!--", i2)) return this.parseComment(i2);
    if (raw.startsWith("<![CDATA[", i2)) {
      const j = raw.indexOf("]]>", i2 + 9);
      return j < 0 ? -1 : j + 3;
    }
    if (raw.slice(i2, i2 + 9).toLowerCase() === "<!doctype") {
      const gt = raw.indexOf(">", i2 + 9);
      return gt === -1 ? -1 : gt + 1;
    }
    return this.parseBogusComment(i2);
  }
  parseComment(i2) {
    const raw = this.raw;
    let m = searchFrom(COMMENTCLOSE, raw, i2 + 4);
    if (!m) {
      m = matchAt(COMMENTABRUPTCLOSE, raw, i2 + 4);
      if (!m) return -1;
    }
    return m.index + m[0].length;
  }
  parseBogusComment(i2) {
    const pos = this.raw.indexOf(">", i2 + 2);
    return pos === -1 ? -1 : pos + 1;
  }
  parsePi(i2) {
    const j = this.raw.indexOf(">", i2 + 2);
    return j < 0 ? -1 : j + 1;
  }
  parseStarttag(i2) {
    const raw = this.raw;
    const loc = matchAt(LOCATETAGEND, raw, i2 + 1);
    const endpos = i2 + 1 + loc[0].length;
    if (raw[endpos - 1] !== ">") return -1;
    const attrs = [];
    const tm = matchAt(TAGFIND, raw, i2 + 1);
    let k = i2 + 1 + tm[0].length;
    const tag = tm[1].toLowerCase();
    while (k < endpos) {
      const m = matchAt(ATTRFIND, raw, k);
      if (!m) break;
      const [, attrname, rest] = m;
      let value = m[3] ?? null;
      if (!rest) value = null;
      else if (value !== null && (value.slice(0, 1) === "'" && value.slice(-1) === "'" || value.slice(0, 1) === '"' && value.slice(-1) === '"')) {
        value = value.slice(1, -1);
      }
      if (value) value = unescapeAttrValue(value);
      attrs.push([attrname.toLowerCase(), value]);
      k += m[0].length;
    }
    const endText = strip(raw.slice(k, endpos));
    if (endText !== ">" && endText !== "/>") {
      this.h.data(raw.slice(i2, endpos));
      return endpos;
    }
    if (endText.endsWith("/>")) {
      this.h.startendtag(tag, attrs);
    } else {
      this.h.starttag(tag, attrs);
      if (CDATA_CONTENT.has(tag) || tag === "plaintext") this.setCdataMode(tag, false);
      else if (RCDATA_CONTENT.has(tag)) this.setCdataMode(tag, true);
    }
    return endpos;
  }
  parseEndtag(i2) {
    const raw = this.raw;
    if (raw.indexOf(">", i2 + 2) < 0) return -1;
    if (!matchAt(ENDTAGOPEN, raw, i2)) {
      if (raw.slice(i2 + 2, i2 + 3) === ">") return i2 + 3;
      return this.parseBogusComment(i2);
    }
    const loc = matchAt(LOCATETAGEND, raw, i2 + 2);
    const j = i2 + 2 + loc[0].length;
    if (raw[j - 1] !== ">") return -1;
    const tm = matchAt(TAGFIND, raw, i2 + 2);
    this.h.endtag(tm[1].toLowerCase());
    this.clearCdataMode();
    return j;
  }
};
var VOID = /* @__PURE__ */ new Set(["br", "hr", "img", "input", "meta", "link", "wbr", "col", "area", "source", "embed"]);
var BLOCK = /* @__PURE__ */ new Set([
  "p",
  "div",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "ul",
  "ol",
  "li",
  "blockquote",
  "pre",
  "hr",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "td",
  "th",
  "figure",
  "figcaption",
  "section",
  "article",
  "header",
  "footer",
  "aside",
  "details",
  "summary",
  "dl",
  "dt",
  "dd"
]);
var attrMap = (attrs) => {
  const m = /* @__PURE__ */ new Map();
  for (const [k, v] of attrs) m.set(k, v || "");
  return m;
};
function parseHtml(html) {
  if (typeof html !== "string") throw new TypeError("parseHtml: html must be a string");
  const root = { tag: "root", attrs: /* @__PURE__ */ new Map(), children: [] };
  const stack = [root];
  const parser = new Parser({
    starttag(tag, attrs) {
      const node = { tag, attrs: attrMap(attrs), children: [] };
      stack[stack.length - 1].children.push(node);
      if (!VOID.has(tag)) stack.push(node);
    },
    startendtag(tag, attrs) {
      stack[stack.length - 1].children.push({ tag, attrs: attrMap(attrs), children: [] });
    },
    endtag(tag) {
      for (let i2 = stack.length - 1; i2 > 0; i2--) {
        if (stack[i2].tag === tag) {
          stack.length = i2;
          return;
        }
      }
    },
    data(text) {
      stack[stack.length - 1].children.push(text);
    }
  });
  parser.feed(html);
  parser.close();
  return root;
}
var RUN = new RegExp(`[${PY_SPACE}]+`, "g");
var isBlock = (c) => typeof c !== "string" && BLOCK.has(c.tag);
function wrap(text, mark) {
  const core = strip(text);
  if (!core) return text;
  const lead = text.slice(0, text.length - lstrip(text).length);
  const trail = text.slice(rstrip(text).length);
  return `${lead}${mark}${core}${mark}${trail}`;
}
function inline(children, pre = false) {
  const out = [];
  for (const c of children) {
    if (typeof c === "string") {
      out.push(pre ? c : c.replace(RUN, " "));
      continue;
    }
    const tag = c.tag;
    if (tag === "br") out.push("\n");
    else if (tag === "strong" || tag === "b") out.push(wrap(inline(c.children, pre), "**"));
    else if (tag === "em" || tag === "i") out.push(wrap(inline(c.children, pre), "*"));
    else if (tag === "s" || tag === "strike" || tag === "del") out.push(wrap(inline(c.children, pre), "~~"));
    else if (tag === "code") out.push(wrap(inline(c.children, true), "`"));
    else if (tag === "a") {
      const text = inline(c.children, pre);
      const href = c.attrs.get("href") ?? "";
      out.push(href && strip(text) ? `[${strip(text)}](${href})` : text);
    } else if (tag === "img") {
      const src = c.attrs.get("src") ?? "";
      out.push(src ? `![${c.attrs.get("alt") ?? ""}](${src})` : "");
    } else if (BLOCK.has(tag)) out.push(` ${blocks(c).join(" ")} `);
    else out.push(inline(c.children, pre));
  }
  return out.join("");
}
var MAX_PADDED_CELLS = 65536;
function padRows(rows, width) {
  const out = [];
  let padded = 0;
  for (const row of rows) {
    const pad = width - row.length;
    if (pad > 0 && padded + pad > MAX_PADDED_CELLS) {
      out.push(row);
      continue;
    }
    padded += Math.max(pad, 0);
    out.push(pad > 0 ? [...row, ...Array(pad).fill("")] : row);
  }
  return out;
}
function clean(text) {
  return strip(text).split("\n").map(strip).join("\n");
}
function blocks(node) {
  const out = [];
  let run = [];
  const flush = () => {
    const text = clean(inline(run));
    if (text) out.push(text);
    run = [];
  };
  for (const c of node.children) {
    if (!isBlock(c)) {
      run.push(c);
      continue;
    }
    flush();
    const b = block(c);
    if (b) out.push(b);
  }
  flush();
  return out;
}
function indent(body, marker) {
  const [first, ...rest] = body.split("\n");
  return [marker + first, ...rest.map((line) => line ? " ".repeat(marker.length) + line : "")].join("\n");
}
function block(node) {
  const tag = node.tag;
  if (/^h[1-6]$/.test(tag)) {
    const text = clean(inline(node.children)).split("\n").join(" ");
    return text ? `${"#".repeat(Number(tag[1]))} ${text}` : "";
  }
  if (tag === "hr") return "---";
  if (tag === "pre") return "```\n" + inline(node.children, true).replace(/^\n+|\n+$/g, "") + "\n```";
  if (tag === "blockquote") {
    const inner = blocks(node).join("\n\n");
    return inner ? inner.split("\n").map((line) => line ? `> ${line}` : ">").join("\n") : "";
  }
  if (tag === "ul" || tag === "ol") {
    const startAttr = node.attrs.get("start");
    const start = (startAttr === void 0 ? null : intOfDigits(startAttr)) || 1;
    const lines = [];
    let i2 = 0;
    for (const li of node.children) {
      if (typeof li === "string" || li.tag !== "li") continue;
      const marker = tag === "ol" ? `${start + i2}. ` : "- ";
      lines.push(indent(blocks(li).join("\n"), marker));
      i2++;
    }
    return lines.join("\n");
  }
  if (tag === "table") {
    let rows = [];
    const walk = (n) => {
      for (const c of n.children) {
        if (typeof c === "string") continue;
        if (c.tag === "tr") {
          const cells = c.children.filter((x2) => typeof x2 !== "string" && (x2.tag === "td" || x2.tag === "th"));
          rows.push(cells.map((cell) => blocks(cell).join("<br>").split("|").join("\\|").split("\n").join("<br>")));
        } else walk(c);
      }
    };
    walk(node);
    const width = rows.reduce((w, r) => Math.max(w, r.length), 0);
    if (!width) return "";
    rows = padRows(rows, width);
    const lines = [`| ${rows[0].join(" | ")} |`, `| ${Array(width).fill("---").join(" | ")} |`];
    return [...lines, ...rows.slice(1).map((r) => `| ${r.join(" | ")} |`)].join("\n");
  }
  return blocks(node).join("\n\n");
}
function htmlTreeToMarkdown(node) {
  if (node === null || typeof node !== "object" || typeof node.tag !== "string" || !Array.isArray(node.children)) {
    throw new TypeError("htmlTreeToMarkdown: node must be a tree from parseHtml");
  }
  return strip(blocks(node).join("\n\n"));
}
function htmlToMarkdown(html) {
  if (html === null || html === "") return "";
  return htmlTreeToMarkdown(parseHtml(html));
}
var D = kanka_default;
var W = D.words;
var WHERE = D.where;
var WHY = D.why;
var NOTE = D.notes;
var R = D.report;
var PREFIX = D.ext_prefix;
var MODULE_TYPES = new Map(Object.entries(D.module_types));
var PROVEN = new Set(D.proven_modules);
var PROVEN_VERSIONS = D.proven_export_versions;
var DEAD_STATUS_IDS = new Set(D.dead_status_ids);
var STORY = new Set(D.story_modules);
var PARENT_FIELD = new Map(Object.entries(D.parent_fields));
var ROOT_FILES = new Set(D.root_files);
var SETTINGS_FILES = new Set(D.settings_files);
var ROW_HANDLED = new Set(D.row_handled);
var ENTITY_HANDLED = new Set(D.entity_handled);
var NOT_KEPT_KEYS = new Set(D.not_kept_keys);
var KEPT_WHEN_TRUE = new Set(D.kept_when_true);
var NOT_CONTENT = new Set(D.not_content);
var POST_KEPT = D.post_kept;
var POST_DISPLAY = new Set(D.post_display_settings);
var TRAIT_SECTIONS = new Map(
  Object.entries(D.trait_sections).map(([k, v]) => [Number(k), v])
);
var CHARACTER_LISTS = D.character_lists;
var KANKA_MADE_NAMES = D.made_names;
var INT = new RegExp(`^[${PY_SPACE}]*(-?)(\\p{Nd}+)[${PY_SPACE}]*$`, "u");
var NARRATIVE_FIELDS = fieldsOf("narrative").map(([f]) => f);
var RELATION_FIELDS = fieldsOf("relation").map(([f]) => f);

// ow-sdk-entry.js
var SDK_VERSION = "4.270.2";
export {
  ELEMENT_TYPES,
  SDK_VERSION,
  escapeLinkLabel,
  htmlToMarkdown,
  htmlTreeToMarkdown,
  parseHtml,
  readWorldFile,
  worldFolderFiles,
  writeWorldFile
};
