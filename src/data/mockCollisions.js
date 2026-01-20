/**
 * Pre-built collision data for common concept pairs
 * Plus dynamic generation for any pair
 */

const prebuiltCollisions = {
  'forest-library': {
    conceptA: {
      name: 'forest',
      structure: {
        parts: ['trees', 'canopy', 'understory', 'floor', 'roots', 'mycelium network', 'clearings', 'streams', 'wildlife'],
        relationships: ['competition for light', 'symbiosis', 'predation', 'nutrient cycling', 'pollination', 'seed dispersal'],
        dynamics: ['growth', 'decay', 'succession', 'seasonal change', 'fire cycles', 'migration'],
        properties: ['dense', 'layered', 'alive', 'interconnected', 'ancient', 'dark', 'humid', 'whispering'],
        actions: ['growing', 'decomposing', 'sheltering', 'filtering', 'breathing', 'shedding', 'regenerating']
      }
    },
    conceptB: {
      name: 'library',
      structure: {
        parts: ['books', 'shelves', 'sections', 'reading rooms', 'catalog', 'archive', 'librarians', 'card systems', 'quiet corners'],
        relationships: ['organization by subject', 'cross-references', 'curation', 'lending networks', 'citations', 'translations'],
        dynamics: ['acquisition', 'preservation', 'retrieval', 'obsolescence', 'digitization', 'annotation'],
        properties: ['quiet', 'ordered', 'accumulated', 'preserved', 'accessible', 'dusty', 'timeless', 'reverent'],
        actions: ['storing', 'retrieving', 'cataloging', 'lending', 'preserving', 'indexing', 'whispering']
      }
    },
    mappings: [
      { from: 'trees', to: 'books', relationship: 'structural', tension: 0.1 },
      { from: 'canopy layers', to: 'organizational hierarchy', relationship: 'functional', tension: 0.2 },
      { from: 'growth rings', to: 'editions over time', relationship: 'temporal', tension: 0.1 },
      { from: 'root network', to: 'citation networks', relationship: 'connective', tension: 0.2 },
      { from: 'mycelium', to: 'cross-references', relationship: 'hidden connections', tension: 0.3 },
      { from: 'decay', to: 'books going out of print', relationship: 'entropic', tension: 0.2 },
      { from: 'seeds', to: 'new ideas spreading', relationship: 'generative', tension: 0.1 },
      { from: 'biodiversity', to: 'genre diversity', relationship: 'ecological', tension: 0.2 },
      { from: 'old growth', to: 'rare collections', relationship: 'temporal', tension: 0.1 },
      { from: 'clearings', to: 'reading spaces', relationship: 'spatial', tension: 0.1 },
      { from: 'wildlife', to: 'readers', relationship: 'inhabitants', tension: 0.4 }
    ],
    blend: {
      name: 'The Living Archive',
      description: 'A place where knowledge grows rather than being shelved. Books photosynthesize ideas, their spines reaching toward light. Older tomes form the canopy—foundational texts that shade and shelter newer growth beneath. Ideas spread through underground networks; cite a book and its roots reach toward yours. Clearings exist where readers sit in dappled understanding. Some sections are old growth—ancient philosophy, foundational mathematics—while others are new succession, rapidly growing and competing for attention. And always, the quiet decomposition: ideas falling, rotting, returning nutrients to the soil of thought.',
      properties: ['grows organically', 'self-organizing', 'seasonally changing', 'whisper-filled', 'interconnected beneath the surface', 'requires tending'],
      dynamics: ['Knowledge photosynthesis', 'Idea pollination by readers', 'Citation root systems', 'Intellectual seasons', 'Controlled burns of outdated thought'],
      paradoxes: ['Order that grows wild', 'Silence that speaks', 'Preservation through decay', 'Individual books in collective organism']
    },
    entities: [
      {
        name: 'Librarian-Foresters',
        description: 'Keepers who tend the knowledge-growth, knowing which ideas need pruning, which need more light, which are ready to seed into new minds. They move silently between the stacks-trunks, listening to the rustle of pages-leaves.',
        role: 'Guides and cultivators',
        originA: 'Forest rangers/natural processes',
        originB: 'Librarians/curators'
      },
      {
        name: 'Book-Seeds',
        description: 'Ideas in their most compressed form, waiting in the dark archive-soil for the right reader-season. Some lie dormant for centuries. Some sprout immediately into fast-growing popular volumes. Some require fire—controversy—to crack their shells.',
        role: 'Potential knowledge awaiting activation',
        originA: 'Seeds and spores',
        originB: 'Unpublished manuscripts, forgotten texts'
      },
      {
        name: 'Idea-Pollinators',
        description: 'Readers who travel from section to section, carrying concepts on their minds like pollen on a bee. They create hybrid thoughts, unexpected cross-references, new growth in barren areas.',
        role: 'Cross-domain connectors',
        originA: 'Bees, birds, wind',
        originB: 'Interdisciplinary researchers'
      },
      {
        name: 'Citation Mycelium',
        description: 'The vast underground network connecting all knowledge. When one book is read, its citations pulse with light, awakening connected texts. No book is truly alone; all are nodes in the great web beneath.',
        role: 'Hidden infrastructure of connection',
        originA: 'Mycorrhizal networks',
        originB: 'Citation indices, hyperlinks'
      },
      {
        name: 'Canopy Classics',
        description: 'The great foundational texts that have grown so large they shade everything beneath. Shakespeare, Aristotle, Darwin—they filter the light for all who come after. To write is to grow in their shadow.',
        role: 'Foundational knowledge structures',
        originA: 'Old growth trees',
        originB: 'Canon, classics, foundational texts'
      }
    ],
    rules: [
      'Knowledge requires light (attention) to grow—unread books remain dormant',
      'Ideas spread through root contact; heavily cited works develop extensive underground networks',
      'Readers pollinate by carrying concepts between sections',
      'Some knowledge must die (go out of print) for new growth to flourish',
      'Clearings (reading rooms) are precious—too dense a forest blocks all light',
      'Fire (controversy, paradigm shifts) clears deadwood but enables new growth',
      'The catalog is a map of paths, but the mycelium creates its own routes'
    ],
    scenes: [
      {
        title: 'Morning in the Stacks',
        description: 'Dawn filters through the high windows, catching dust motes drifting between philosophy and physics. An old ecology text stretches its spine toward the light while a young thesis, freshly shelved, unfurls tentative pages. Somewhere in the mycelium below, a citation pulses: someone in history just referenced evolution.',
        sensoryDetails: {
          sight: 'Columns of golden light between dark shelves, dust motes spiraling, pages slowly unfurling',
          sound: 'Paper rustling like leaves, distant footsteps on wood floors, the whisper of turning pages',
          smell: 'Old paper, wood polish, a hint of coffee from the reading room clearing',
          touch: 'Cool spines under fingertips, the weight of accumulated knowledge in the air'
        }
      },
      {
        title: 'The Controlled Burn',
        description: 'Every century, the librarian-foresters conduct a controlled burn. Outdated encyclopedias, superseded theories, long-debunked hypotheses—they are gently removed to the decomposition stacks. Their ideas break down, enrich the soil. From their remains, new growth will emerge.',
        sensoryDetails: {
          sight: 'Pages yellowing and crumbling, spines softening, new green shoots emerging from the compost',
          sound: 'The soft crackle of disintegrating paper, distant birdsong of new ideas',
          smell: 'Must and decay, but also the fresh scent of new paper beneath',
          touch: 'Brittle pages crumbling between fingers, the smooth surface of new bindings'
        }
      }
    ],
    reflections: {
      aboutA: 'The forest reveals itself as a system of knowledge transfer—the mycelium as internet, the seeds as memes, the succession as intellectual history. We see that "natural" systems are information systems.',
      aboutB: 'The library reveals itself as a living ecosystem, not a static warehouse. We see that preservation requires cultivation, that access requires paths through dense growth, that knowledge lives only when read—photosynthesized.',
      newQuestions: [
        'What are the invasive species of the knowledge forest? Misinformation? Propaganda?',
        'How do we tend clearings for new readers without destroying the canopy?',
        'What happens when citation mycelium gets diseased? When connections corrupt?',
        'Are there knowledge seasons? Times when certain ideas bloom?',
        'What grows in the shade of the great classics? Can anything escape their shadow?'
      ]
    },
    imagePrompt: 'A surreal library where bookshelves grow like ancient trees, their wooden frames covered in bark and moss. Books emerge from branches like leaves. Roots made of tangled pages spread across the floor. Shafts of golden light pierce the canopy of spines. A figure sits reading in a clearing. Ethereal, dreamlike, warm earth tones with flashes of green growth. Digital painting style.'
  },

  'ocean-memory': {
    conceptA: {
      name: 'ocean',
      structure: {
        parts: ['surface', 'depths', 'currents', 'waves', 'marine life', 'trenches', 'coral reefs', 'tides', 'pressure zones'],
        relationships: ['currents connecting regions', 'food chains', 'temperature gradients', 'salinity layers', 'predator-prey'],
        dynamics: ['tides', 'storms', 'upwelling', 'erosion', 'circulation', 'evaporation'],
        properties: ['vast', 'deep', 'dark below', 'salty', 'ancient', 'powerful', 'mysterious', 'alive'],
        actions: ['flowing', 'eroding', 'sustaining', 'hiding', 'carrying', 'crashing', 'reflecting']
      }
    },
    conceptB: {
      name: 'memory',
      structure: {
        parts: ['short-term', 'long-term', 'episodic', 'semantic', 'procedural', 'sensory impressions', 'emotions', 'associations'],
        relationships: ['encoding', 'retrieval', 'association', 'consolidation', 'interference', 'triggers'],
        dynamics: ['forgetting', 'remembering', 'reconstructing', 'false memories', 'nostalgia', 'flashbacks'],
        properties: ['selective', 'reconstructive', 'emotional', 'fading', 'triggered', 'personal', 'unreliable'],
        actions: ['storing', 'retrieving', 'forgetting', 'distorting', 'treasuring', 'suppressing', 'reliving']
      }
    },
    mappings: [
      { from: 'surface', to: 'conscious recall', relationship: 'accessibility', tension: 0.1 },
      { from: 'depths', to: 'unconscious', relationship: 'hiddenness', tension: 0.2 },
      { from: 'currents', to: 'associations', relationship: 'connective flow', tension: 0.2 },
      { from: 'waves', to: 'moments of recall', relationship: 'cyclical emergence', tension: 0.1 },
      { from: 'trenches', to: 'suppressed trauma', relationship: 'inaccessible depth', tension: 0.5 },
      { from: 'tides', to: 'nostalgia cycles', relationship: 'rhythmic', tension: 0.2 },
      { from: 'storms', to: 'flashbacks', relationship: 'violent emergence', tension: 0.4 },
      { from: 'coral reefs', to: 'identity structures', relationship: 'accumulated formation', tension: 0.3 },
      { from: 'marine life', to: 'memories themselves', relationship: 'inhabitants', tension: 0.2 },
      { from: 'pressure', to: 'psychological depth', relationship: 'intensity', tension: 0.3 }
    ],
    blend: {
      name: 'The Memory Sea',
      description: 'Your mind is an ocean. At the surface, recent memories sparkle in sunlight—yesterday\'s coffee, a conversation from this morning. But beneath, the waters darken. Childhood drifts like bioluminescent jellyfish in the twilight zone. Deeper still, things you\'ve forgotten swim in perpetual darkness, only occasionally rising toward the light. Currents carry associations: the smell of rain pulls a school of summer memories across your inner sea. And at the bottom, in the trenches, lie things you cannot reach—or dare not.',
      properties: ['has depth and surface', 'things rise and sink', 'currents connect distant regions', 'pressure increases with depth', 'storms disturb the sediment'],
      dynamics: ['Tidal nostalgia', 'Storm flashbacks', 'Current associations', 'Sedimentation of old memories', 'Upwelling of forgotten things'],
      paradoxes: ['The deeper the memory, the more pressure to keep it down', 'What sinks to the bottom shapes the floor we stand on', 'Storms destroy but also bring things up', 'The sea is yours but you cannot map it']
    },
    entities: [
      {
        name: 'Surface Glints',
        description: 'The bright, easily accessible memories that sparkle in consciousness. A phone number, what you ate for breakfast, the face of someone you just met. They evaporate easily in the sun of attention.',
        role: 'Working memory',
        originA: 'Sunlit surface waters',
        originB: 'Short-term, easily accessed memories'
      },
      {
        name: 'Deep Swimmers',
        description: 'Memories that have sunk into the deep but occasionally rise toward consciousness. A childhood smell, a forgotten song—they swim up when triggered, then descend again.',
        role: 'Long-term episodic memories',
        originA: 'Deep sea creatures that occasionally surface',
        originB: 'Old memories triggered by associations'
      },
      {
        name: 'Trench Dwellers',
        description: 'Memories so deep, so pressurized, that bringing them up would destroy them—or you. Trauma, shame, things the mind has pushed to the absolute bottom. They live in crushing darkness.',
        role: 'Suppressed/repressed memories',
        originA: 'Creatures of the hadal zone',
        originB: 'Trauma, repression'
      },
      {
        name: 'The Coral Self',
        description: 'Your identity is a reef—built slowly over years from the calcium of experience. Each memory that sticks adds to the structure. The reef is alive but made of dead things; you are who you were.',
        role: 'Identity and accumulated self',
        originA: 'Coral reef formation',
        originB: 'Identity built from memories'
      },
      {
        name: 'Nostalgia Tides',
        description: 'The cyclical pull of the past. Certain times—holidays, anniversaries, seasons—pull memories toward shore like the moon pulls water. You cannot stop the tide, only watch what it brings.',
        role: 'Cyclical remembering patterns',
        originA: 'Tidal cycles',
        originB: 'Anniversary reactions, seasonal nostalgia'
      }
    ],
    rules: [
      'What sinks to the depths cannot be retrieved by will alone—it must rise on its own',
      'Currents of association carry related memories together',
      'Storms (trauma triggers) churn the sediment, bringing forgotten things to surface',
      'The coral self grows slowly; rapid change is damage',
      'Pressure increases with depth—some memories can only survive down there',
      'Tides are inevitable; certain times will always pull the past ashore',
      'Some things are bioluminescent—they glow in the dark places, unforgettable'
    ],
    scenes: [
      {
        title: 'The Upwelling',
        description: 'You smell lavender and suddenly the depths stir. A grandmother, dead thirty years, rises through temperature layers of forgetting. For a moment she surfaces—her voice, her kitchen, her hands—then slowly descends again. The current brought her up. The current takes her back.',
        sensoryDetails: {
          sight: 'A face rising through blue-green depths, becoming clearer then blurring again',
          sound: 'Muffled voices becoming clear then fading, the rush of water',
          smell: 'Lavender, old wool, bread baking—sharp then gone',
          touch: 'The phantom pressure of a hand held long ago'
        }
      },
      {
        title: 'Storm Warning',
        description: 'You see a photograph and the sky darkens. Somewhere in your depths, sediment begins to stir. What you buried is not gone—it was just waiting. The storm comes whether you want it or not. You will spend the next hour flooded with what you thought you\'d forgotten.',
        sensoryDetails: {
          sight: 'Dark water churning, things tumbling up from below, flashes of imagery',
          sound: 'Thunder of heartbeat, roaring of blood, voices from the past',
          smell: 'The exact smell of that day, impossibly vivid',
          touch: 'Chest tightening, hands shaking, the physical weight of the past'
        }
      }
    ],
    reflections: {
      aboutA: 'The ocean reveals its psychological truth: that depth is not just distance but pressure, inaccessibility, and transformation. What lives in the deep is changed by living there.',
      aboutB: 'Memory reveals itself as an ecosystem, not a filing cabinet. Memories interact, feed on each other, compete for space. The self is not a hard drive but a living sea.',
      newQuestions: [
        'What determines the buoyancy of a memory? Why do some float and others sink?',
        'Can we cultivate the currents, making some associations stronger than others?',
        'What happens to the ecology of self when a reef bleaches—when identity is traumatized?',
        'Are there creatures in our depths we\'ve never seen and never will?',
        'What is the memory equivalent of ocean pollution? Of warming?'
      ]
    },
    imagePrompt: 'A cross-section of an ocean that is also a mind. The surface sparkles with recent memories. Mid-depths show ghostly figures and scenes floating like jellyfish. The dark trench at bottom glows faintly with bioluminescent secrets. Ethereal, dreamlike, deep blues transitioning to black, scattered points of light. Surreal digital art style.'
  },

  'music-architecture': {
    conceptA: {
      name: 'music',
      structure: {
        parts: ['melody', 'harmony', 'rhythm', 'tempo', 'dynamics', 'timbre', 'silence', 'instruments', 'voices'],
        relationships: ['consonance', 'dissonance', 'counterpoint', 'chord progressions', 'call and response', 'layering'],
        dynamics: ['crescendo', 'decrescendo', 'modulation', 'resolution', 'repetition', 'variation', 'improvisation'],
        properties: ['temporal', 'emotional', 'mathematical', 'cultural', 'embodied', 'invisible', 'moving'],
        actions: ['playing', 'listening', 'composing', 'harmonizing', 'resonating', 'building', 'releasing']
      }
    },
    conceptB: {
      name: 'architecture',
      structure: {
        parts: ['foundation', 'walls', 'roof', 'windows', 'doors', 'rooms', 'corridors', 'facades', 'materials'],
        relationships: ['load-bearing', 'spatial flow', 'inside/outside', 'proportion', 'symmetry', 'hierarchy'],
        dynamics: ['construction', 'inhabitation', 'weathering', 'renovation', 'destruction', 'adaptation'],
        properties: ['spatial', 'material', 'functional', 'aesthetic', 'sheltering', 'permanent', 'visible'],
        actions: ['enclosing', 'sheltering', 'directing movement', 'framing views', 'defining space', 'enduring']
      }
    },
    mappings: [
      { from: 'rhythm', to: 'spatial rhythm', relationship: 'pattern in time/space', tension: 0.2 },
      { from: 'harmony', to: 'proportion', relationship: 'mathematical beauty', tension: 0.1 },
      { from: 'melody', to: 'circulation path', relationship: 'movement through', tension: 0.2 },
      { from: 'dynamics', to: 'spatial volume', relationship: 'intensity variation', tension: 0.2 },
      { from: 'silence', to: 'void/courtyard', relationship: 'meaningful absence', tension: 0.1 },
      { from: 'crescendo', to: 'approach sequence', relationship: 'building intensity', tension: 0.2 },
      { from: 'timbre', to: 'materials', relationship: 'quality/texture', tension: 0.2 },
      { from: 'counterpoint', to: 'layered facades', relationship: 'simultaneous difference', tension: 0.3 },
      { from: 'resolution', to: 'destination space', relationship: 'arrival', tension: 0.2 },
      { from: 'instruments', to: 'structural elements', relationship: 'voice carriers', tension: 0.3 }
    ],
    blend: {
      name: 'Frozen Music',
      description: 'Architecture is frozen music—a phrase attributed to Goethe, but here made literal. Walk through this building and you walk through a symphony. The entrance is a quiet overture, preparing you. Corridors crescendo toward the great hall—ceilings rising, light intensifying. Rooms are movements: the library adagio, the kitchen scherzo. Columns repeat like rhythmic patterns. The courtyard is a rest, a held breath of silence. Materials are timbres: stone bass, glass treble, wood midrange warmth. You don\'t just see this building. You hear it.',
      properties: ['can be "played" by walking through', 'has spatial rhythm', 'materials have tonal quality', 'movement creates melody', 'silence is structural'],
      dynamics: ['Walking composes a personal melody', 'Time of day changes the key', 'Different paths are different performances', 'Weathering is variation', 'Renovation is arrangement'],
      paradoxes: ['Frozen but felt in time', 'Silent but heard', 'You compose it by moving through it', 'The same building is infinite compositions']
    },
    entities: [
      {
        name: 'The Threshold Overture',
        description: 'The entrance sequence that prepares visitors emotionally for what follows. A narrow passage opening to height, a compression before release—the first bars that establish key and mood.',
        role: 'Emotional preparation/introduction',
        originA: 'Musical overture',
        originB: 'Entrance sequence, threshold'
      },
      {
        name: 'Rhythm Columns',
        description: 'Repeated structural elements that create visual beat. The colonnade is a steady pulse, the varying window spacing a syncopation. Walk past them and feel the rhythm in your body.',
        role: 'Temporal structure made spatial',
        originA: 'Rhythmic patterns',
        originB: 'Columns, repeated elements'
      },
      {
        name: 'The Silence Courtyard',
        description: 'A void at the building\'s heart—the rest between movements. Open to sky, empty of purpose, it exists for breathing. Without it, the music would be exhausting.',
        role: 'Meaningful pause',
        originA: 'Rests, silence in music',
        originB: 'Courtyard, atrium, void'
      },
      {
        name: 'Material Timbres',
        description: 'Each material sings in its own voice. The warm resonance of wood panels. The bright clarity of glass. The deep bass of stone foundations. A building is an ensemble.',
        role: 'Qualitative variety within unity',
        originA: 'Instrumental timbre',
        originB: 'Building materials'
      },
      {
        name: 'The Resolution Room',
        description: 'The space where all circulation leads—the destination that resolves spatial tension. You\'ve been building toward it without knowing. Arrival here feels like a tonic chord: home.',
        role: 'Emotional/spatial resolution',
        originA: 'Musical resolution',
        originB: 'Destination space, heart of building'
      }
    ],
    rules: [
      'Every path through is a unique composition',
      'Materials must harmonize—clash is dissonance, blend is consonance',
      'Silence (void) is as important as structure (sound)',
      'Rhythm is created by repetition with variation',
      'Crescendo and decrescendo map to spatial expansion and contraction',
      'The building should have a key—a dominant emotional tone',
      'Resolution requires tension; the approach makes the arrival meaningful'
    ],
    scenes: [
      {
        title: 'Walking the Fugue',
        description: 'You enter the administration wing where three corridors interweave like voices in a fugue. Each pursues its own theme—the wood-paneled legal offices, the glass-walled design studio, the stone accounting chambers—yet they share windows at key moments, glimpses of each other. The themes converge in the central atrium where, for one moment, all three voices sound together.',
        sensoryDetails: {
          sight: 'Three corridors glimpsed through apertures, converging in light',
          sound: 'Footsteps changing with flooring material, voices from different wings blending',
          smell: 'Wood polish, fresh coffee, old books—each wing its own instrument',
          touch: 'Different textures underfoot mapping different themes'
        }
      },
      {
        title: 'The Evening Performance',
        description: 'At dusk, the building plays in a new key. Light shifts to minor. The west windows blaze gold—a brass crescendo—while the east falls into blue shadow. Someone walks the corridor and their footsteps are the only melody now, solo above the drone of settling stone.',
        sensoryDetails: {
          sight: 'Gold and blue light through different windows, long shadows',
          sound: 'Solo footsteps, building settling, distant traffic drone',
          smell: 'Cooling stone, evening air through open windows',
          touch: 'Warm west wall, cool east wall, the temperature-texture of light'
        }
      }
    ],
    reflections: {
      aboutA: 'Music reveals its spatial nature—that rhythm is about the organization of events in time the way architecture organizes space. Both are about proportion, repetition, and meaningful variation.',
      aboutB: 'Architecture reveals its temporal nature—that buildings are experienced through time, as movement, as sequence. A building is not a photograph but a journey.',
      newQuestions: [
        'Can you compose a building deliberately as music? What would a jazz building feel like?',
        'Is there an equivalent to improvisation in architecture? Renovation? Use?',
        'What makes a building "in tune"? When does it feel discordant?',
        'How does acoustics—actual sound in space—interact with this spatial music?',
        'Can buildings modulate to different keys in different seasons or times of day?'
      ]
    },
    imagePrompt: 'A building where musical notation is visible in the architecture—walls that curve like treble clefs, windows arranged like notes on a staff, corridors that spiral like a crescendo. Sheet music texture on surfaces. A figure walks through, leaving a trail of glowing notes. Warm light, ethereal atmosphere. Architectural illustration meets musical score.'
  }
}

// Dynamic collision generator for any concept pair
export function generateDynamicCollision(conceptA, conceptB) {
  const structures = generateStructures(conceptA, conceptB)
  const mappings = generateMappings(structures.a, structures.b)
  const blend = generateBlend(conceptA, conceptB, mappings)
  const entities = generateEntities(conceptA, conceptB, blend)
  const rules = generateRules(blend)
  const scenes = generateScenes(blend, entities)
  const reflections = generateReflections(conceptA, conceptB, blend)

  return {
    conceptA: { name: conceptA, structure: structures.a },
    conceptB: { name: conceptB, structure: structures.b },
    mappings,
    blend,
    entities,
    rules,
    scenes,
    reflections,
    imagePrompt: generateImagePrompt(blend)
  }
}

function generateStructures(conceptA, conceptB) {
  // Generic structure templates that work for many concepts
  const genericParts = ['core', 'periphery', 'boundaries', 'connections', 'empty spaces', 'active elements', 'passive elements']
  const genericRelations = ['containment', 'adjacency', 'flow', 'transformation', 'support', 'opposition', 'balance']
  const genericDynamics = ['growth', 'decay', 'change', 'stability', 'cycles', 'emergence', 'dissolution']
  const genericProperties = ['visible', 'hidden', 'structured', 'chaotic', 'bounded', 'open', 'layered']
  const genericActions = ['creating', 'destroying', 'connecting', 'separating', 'transforming', 'preserving', 'revealing']

  return {
    a: {
      parts: shuffleAndTake(genericParts, 5).map(p => `${conceptA}'s ${p}`),
      relationships: shuffleAndTake(genericRelations, 4),
      dynamics: shuffleAndTake(genericDynamics, 4),
      properties: shuffleAndTake(genericProperties, 4),
      actions: shuffleAndTake(genericActions, 4)
    },
    b: {
      parts: shuffleAndTake(genericParts, 5).map(p => `${conceptB}'s ${p}`),
      relationships: shuffleAndTake(genericRelations, 4),
      dynamics: shuffleAndTake(genericDynamics, 4),
      properties: shuffleAndTake(genericProperties, 4),
      actions: shuffleAndTake(genericActions, 4)
    }
  }
}

function generateMappings(structA, structB) {
  const mappings = []
  const relationTypes = ['structural', 'functional', 'dynamic', 'metaphorical', 'paradoxical']

  for (let i = 0; i < Math.min(structA.parts.length, structB.parts.length); i++) {
    mappings.push({
      from: structA.parts[i],
      to: structB.parts[i],
      relationship: relationTypes[i % relationTypes.length],
      tension: Math.random() * 0.5
    })
  }

  return mappings
}

function generateBlend(conceptA, conceptB, mappings) {
  const names = [
    `The ${capitalize(conceptA)}-${capitalize(conceptB)}`,
    `${capitalize(conceptA)} of ${capitalize(conceptB)}`,
    `The ${capitalize(conceptB)}ing ${capitalize(conceptA)}`,
    `Where ${capitalize(conceptA)} Meets ${capitalize(conceptB)}`
  ]

  return {
    name: names[Math.floor(Math.random() * names.length)],
    description: `Imagine a place where ${conceptA} and ${conceptB} have fused into something new. The structures of ${conceptA} carry the essence of ${conceptB}, while the dynamics of ${conceptB} animate the forms of ${conceptA}. Here, what seemed separate reveals its hidden kinship. The boundaries blur, and in that blurring, something emerges that exists in neither alone.`,
    properties: [
      `Has the structure of ${conceptA} with the behavior of ${conceptB}`,
      `Reveals hidden connections between domains`,
      `Changes how we see both original concepts`,
      `Generates questions neither concept alone could ask`
    ],
    dynamics: [
      `The ${conceptA}-${conceptB} cycle`,
      `Transformation between states`,
      `Emergence of new properties`,
      `Tension and resolution`
    ],
    paradoxes: [
      `The stability of ${conceptA} meets the flux of ${conceptB}`,
      `What is center in one is periphery in the other`,
      `The familiar becomes strange; the strange becomes familiar`
    ]
  }
}

function generateEntities(conceptA, conceptB, blend) {
  return [
    {
      name: `The ${capitalize(conceptA)}-Keeper`,
      description: `A being that maintains the ${conceptA} aspects of this blended world, ensuring the structures hold while ${conceptB}-forces flow through them.`,
      role: 'Guardian of structure',
      originA: `The stable elements of ${conceptA}`,
      originB: `The preserving forces of ${conceptB}`
    },
    {
      name: `${capitalize(conceptB)} Walker`,
      description: `One who moves through this world following ${conceptB}-logic, discovering where the paths of ${conceptA} lead when animated by new purpose.`,
      role: 'Explorer and connector',
      originA: `The pathways within ${conceptA}`,
      originB: `The movement patterns of ${conceptB}`
    },
    {
      name: `The Blend-Born`,
      description: `Something that could only exist here, at the intersection. Neither ${conceptA} nor ${conceptB} alone could have imagined it, yet it feels inevitable once seen.`,
      role: 'Emergent phenomenon',
      originA: `The potential space of ${conceptA}`,
      originB: `The generative force of ${conceptB}`
    },
    {
      name: `The Boundary Shifter`,
      description: `An entity that lives at the edge where ${conceptA} becomes ${conceptB} and back again, embodying the transformation itself.`,
      role: 'Liminal presence',
      originA: `The edges of ${conceptA}`,
      originB: `The transitions in ${conceptB}`
    }
  ]
}

function generateRules(blend) {
  return [
    `The logic of one domain applies until it transforms into the logic of the other`,
    `What is hidden in one concept is visible in the other`,
    `Movement through the blend changes the perceiver`,
    `Some regions resist the blend; others embrace it`,
    `The deeper you go, the more the concepts intertwine`,
    `Every element has a dual nature that reveals itself in context`
  ]
}

function generateScenes(blend, entities) {
  return [
    {
      title: 'First Contact',
      description: `The moment when you first perceive the blend. What seemed like ${blend.name.toLowerCase()} resolves into something richer, stranger. The familiar landmarks shift, revealing their double nature.`,
      sensoryDetails: {
        sight: 'Forms that shimmer between two interpretations, edges that blur and sharpen',
        sound: 'Sounds that seem to carry meaning from both domains at once',
        smell: 'Unexpected scent associations, familiar and foreign together',
        touch: 'Textures that feel like memories of both original concepts'
      }
    },
    {
      title: 'Deep in the Blend',
      description: `Here at the heart, the two concepts are most fully fused. You can no longer tell where one ends and the other begins—and you realize that distinction was always artificial.`,
      sensoryDetails: {
        sight: 'A seamless fusion where separation is unthinkable',
        sound: 'A harmony of elements that once seemed discordant',
        smell: 'The scent of the new, the unprecedented',
        touch: 'The solidity of synthesis, the reality of the in-between'
      }
    }
  ]
}

function generateReflections(conceptA, conceptB, blend) {
  return {
    aboutA: `${capitalize(conceptA)} reveals itself as having a hidden ${conceptB}-nature all along. The blend shows us aspects of ${conceptA} we couldn't see before.`,
    aboutB: `${capitalize(conceptB)} reveals itself as having ${conceptA}-like structures beneath its surface. What seemed different is also kin.`,
    newQuestions: [
      `What other concepts share this deep structure with ${conceptA} and ${conceptB}?`,
      `How does this blend change how we act in relation to each original concept?`,
      `What would it mean to live as if this blend were literally true?`,
      `What resists the blending? What does that resistance tell us?`
    ]
  }
}

function generateImagePrompt(blend) {
  return `A surreal landscape where ${blend.name} exists physically. Dreamlike, liminal space where two different realities merge seamlessly. Soft, ethereal lighting. Rich detail where the concepts intertwine. Digital painting style, conceptual art.`
}

function shuffleAndTake(arr, n) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, n)
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function getMockCollision(conceptA, conceptB) {
  const key1 = `${conceptA.toLowerCase()}-${conceptB.toLowerCase()}`
  const key2 = `${conceptB.toLowerCase()}-${conceptA.toLowerCase()}`
  return prebuiltCollisions[key1] || prebuiltCollisions[key2]
}

// Export suggestions for variations
export const collisionSuggestions = {
  forest: ['library', 'city', 'mind', 'internet', 'government'],
  library: ['forest', 'ocean', 'body', 'machine', 'dream'],
  ocean: ['memory', 'language', 'time', 'music', 'consciousness'],
  memory: ['ocean', 'architecture', 'garden', 'fire', 'snow'],
  music: ['architecture', 'language', 'mathematics', 'cooking', 'weather'],
  architecture: ['music', 'body', 'language', 'ecosystem', 'dream'],
  code: ['gardening', 'cooking', 'music', 'architecture', 'conversation'],
  time: ['river', 'fabric', 'tree', 'fire', 'ocean'],
  language: ['virus', 'ecosystem', 'architecture', 'fire', 'water'],
  silence: ['color', 'architecture', 'ocean', 'snow', 'space']
}
