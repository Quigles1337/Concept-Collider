# Concept Collider

> *Smash two ideas together. See what emerges.*

A creativity tool for systematic conceptual blending. Give it two concepts, and it extracts their structures, finds mappings between them, and generates artifacts from the space between.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.2-61dafb.svg)
![Vite](https://img.shields.io/badge/Vite-5.0-646cff.svg)

---

## The Philosophy

Creativity isn't magic. It has a structure. One of its deepest patterns is **conceptual blending**—taking two frames of understanding and fusing them to create something new.

- "What if a city was a body?"
- "What if music was architecture?"
- "What if code was gardening?"

These aren't just metaphors. They're **generative engines**. When you map the structure of one domain onto another, you discover things that exist in neither alone.

Cognitive scientists call this "conceptual blending" or "double-scope integration." It's how we understand new things, how we create, and arguably how meaning itself works.

**Concept Collider** externalizes this process—making conceptual blending systematic, explorable, and shareable.

---

## Architecture Overview

```mermaid
flowchart TB
    subgraph Input["User Input"]
        A[Concept A]
        B[Concept B]
    end

    subgraph Processing["Collision Pipeline"]
        C[Structure Extraction]
        D[Mapping Generation]
        E[Blend Generation]
        F[Artifact Generation]
    end

    subgraph Output["Collision Report"]
        G[Blend Description]
        H[Mapping Diagram]
        I[Field Guide]
        J[Laws & Rules]
        K[Scenes]
        L[Reflections]
    end

    A --> C
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    F --> H
    F --> I
    F --> J
    F --> K
    F --> L
```

---

## The Collision Process

### How Conceptual Blending Works

```mermaid
flowchart LR
    subgraph ConceptA["Concept A: Forest"]
        A1[Parts: trees, canopy, roots]
        A2[Dynamics: growth, decay]
        A3[Properties: layered, alive]
    end

    subgraph ConceptB["Concept B: Library"]
        B1[Parts: books, shelves, catalog]
        B2[Dynamics: acquisition, retrieval]
        B3[Properties: ordered, preserved]
    end

    subgraph Blend["Blended Space"]
        C1[Trees ↔ Books]
        C2[Growth ↔ Acquisition]
        C3[Mycelium ↔ Citations]
        C4["The Living Archive"]
    end

    A1 --> C1
    B1 --> C1
    A2 --> C2
    B2 --> C2
    A3 --> C3
    B3 --> C3
    C1 --> C4
    C2 --> C4
    C3 --> C4
```

### Processing Pipeline Detail

```mermaid
sequenceDiagram
    participant U as User
    participant UI as React UI
    participant S as Collision Service
    participant AI as AI Engine

    U->>UI: Enter Concept A & B
    UI->>S: collideConceptsMock(A, B)

    rect rgb(40, 40, 60)
        Note over S,AI: Structure Extraction
        S->>AI: Extract structure of A
        S->>AI: Extract structure of B
        AI-->>S: {parts, relationships, dynamics, properties}
    end

    rect rgb(50, 40, 60)
        Note over S,AI: Mapping Discovery
        S->>AI: Find correspondences
        AI-->>S: [{from, to, relationship, tension}]
    end

    rect rgb(60, 40, 60)
        Note over S,AI: Blend Generation
        S->>AI: Generate blended space
        AI-->>S: {name, description, paradoxes}
    end

    rect rgb(70, 40, 60)
        Note over S,AI: Artifact Generation
        S->>AI: Generate entities, rules, scenes
        AI-->>S: Full collision result
    end

    S-->>UI: CollisionResult
    UI-->>U: Render Collision Report
```

---

## Data Model

```mermaid
classDiagram
    class Concept {
        +string name
        +Structure structure
    }

    class Structure {
        +string[] parts
        +string[] relationships
        +string[] dynamics
        +string[] properties
        +string[] actions
    }

    class Mapping {
        +string from
        +string to
        +string relationship
        +number tension
    }

    class Blend {
        +string name
        +string description
        +string[] properties
        +string[] dynamics
        +string[] paradoxes
    }

    class Entity {
        +string name
        +string description
        +string role
        +string originA
        +string originB
    }

    class Scene {
        +string title
        +string description
        +SensoryDetails sensoryDetails
    }

    class SensoryDetails {
        +string sight
        +string sound
        +string smell
        +string touch
    }

    class CollisionResult {
        +Concept conceptA
        +Concept conceptB
        +Mapping[] mappings
        +Blend blend
        +Entity[] entities
        +string[] rules
        +Scene[] scenes
        +Reflections reflections
    }

    Concept --> Structure
    CollisionResult --> Concept
    CollisionResult --> Mapping
    CollisionResult --> Blend
    CollisionResult --> Entity
    CollisionResult --> Scene
    Scene --> SensoryDetails
```

---

## Component Architecture

```mermaid
flowchart TB
    subgraph App["App.jsx"]
        direction TB
        State["State Management"]
        Handler["Event Handlers"]
    end

    subgraph InputLayer["Input Components"]
        CI[ConceptInput]
        CB[CollisionButton]
        Suggestions[Suggestion Chips]
    end

    subgraph AnimationLayer["Animation"]
        CA[Collision Animation]
    end

    subgraph ReportLayer["CollisionReport"]
        direction TB
        BH[BlendHero]
        MD[MappingDiagram]
        FG[FieldGuide]
        BR[BlendRules]
        SC[Scenes]
        RF[Reflections]
        VA[Variations]
    end

    subgraph Services["Services"]
        CS[collisionService]
        MC[mockCollisions]
    end

    App --> InputLayer
    App --> AnimationLayer
    App --> ReportLayer
    InputLayer --> Services
    Services --> ReportLayer
```

---

## Features

### Core Collision Engine
- **Structure Extraction**: Analyzes concepts for parts, relationships, dynamics, properties, and actions
- **Mapping Discovery**: Finds structural, functional, dynamic, and paradoxical correspondences
- **Blend Generation**: Creates rich descriptions of the fused conceptual space
- **Artifact Generation**: Produces entities, rules, scenes, and reflections

### Interactive Visualization
- **Mapping Diagram**: Visual representation of concept correspondences with hover interactions
- **Tension Indicators**: Shows friction/compatibility between mapped elements
- **Expandable Sections**: Deep-dive into any aspect of the collision

### Exploration Tools
- **Blend Balance Slider**: Adjust the conceptual weight (more A-like ↔ more B-like)
- **Variation Suggestions**: Recommended follow-up collisions
- **Random Collision**: Serendipitous discovery mode

### Pre-Built Rich Collisions
- **Forest + Library**: The canonical example of conceptual blending
- **Ocean + Memory**: Depth, currents, things surfacing and sinking
- **Music + Architecture**: Frozen music, spatial rhythm, material timbre

---

## User Flow

```mermaid
flowchart TB
    Start([User Opens App]) --> Input[Enter Two Concepts]
    Input --> Validate{Both Filled?}
    Validate -->|No| Input
    Validate -->|Yes| Collide[Click Collide]
    Collide --> Animation[Watch Collision Animation]
    Animation --> Report[View Collision Report]

    Report --> Explore{Explore Options}
    Explore --> ViewBlend[Read Blend Description]
    Explore --> ViewMap[Examine Mappings]
    Explore --> ViewEntities[Browse Field Guide]
    Explore --> ViewScenes[Experience Scenes]
    Explore --> ViewReflect[Consider Reflections]

    ViewBlend --> Explore
    ViewMap --> Explore
    ViewEntities --> Explore
    ViewScenes --> Explore
    ViewReflect --> Explore

    Explore --> NewCollision{New Collision?}
    NewCollision -->|Suggested| SuggestedPair[Try Suggested Pair]
    NewCollision -->|Random| RandomPair[Random Collision]
    NewCollision -->|Custom| Input
    NewCollision -->|No| End([Done])

    SuggestedPair --> Animation
    RandomPair --> Animation
```

---

## Installation

```bash
# Clone the repository
git clone https://github.com/Quigles1337/Concept-Collider.git

# Navigate to project directory
cd Concept-Collider

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`

---

## Project Structure

```
concept-collider/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx              # Entry point
│   ├── App.jsx               # Main application component
│   ├── App.css               # Global styles & CSS variables
│   ├── index.css             # Reset styles
│   ├── components/
│   │   ├── ConceptInput.jsx  # Text input for concepts
│   │   ├── ConceptInput.css
│   │   ├── CollisionButton.jsx
│   │   ├── CollisionButton.css
│   │   └── CollisionReport/
│   │       ├── index.jsx     # Report container
│   │       ├── BlendHero.jsx # Hero section with blend description
│   │       ├── MappingDiagram.jsx # Interactive mapping visualization
│   │       ├── FieldGuide.jsx    # Entity cards
│   │       ├── BlendRules.jsx    # Laws of the blend
│   │       ├── Scenes.jsx        # Narrative vignettes
│   │       ├── Reflections.jsx   # Insights and questions
│   │       ├── Variations.jsx    # Exploration tools
│   │       └── *.css             # Component styles
│   ├── services/
│   │   └── collisionService.js   # Collision API (mock/real)
│   └── data/
│       └── mockCollisions.js     # Pre-built collisions & generator
```

---

## Example Collision: Forest + Library

### The Blend: "The Living Archive"

> A place where knowledge grows rather than being shelved. Books photosynthesize ideas, their spines reaching toward light. Older tomes form the canopy—foundational texts that shade and shelter newer growth beneath. Ideas spread through underground networks; cite a book and its roots reach toward yours.

### Key Mappings

| Forest | Library | Relationship |
|--------|---------|--------------|
| Trees | Books | Structural |
| Canopy layers | Organizational hierarchy | Functional |
| Root network | Citation networks | Connective |
| Mycelium | Cross-references | Hidden connections |
| Decay | Books going out of print | Entropic |
| Seeds | New ideas spreading | Generative |

### Entities

- **Librarian-Foresters**: Keepers who tend the knowledge-growth
- **Book-Seeds**: Ideas in compressed form, waiting to sprout
- **Idea-Pollinators**: Readers carrying concepts between sections
- **Citation Mycelium**: The vast underground network connecting all knowledge
- **Canopy Classics**: Foundational texts that shade everything beneath

---

## Extending with Real AI

The mock service can be replaced with actual Claude API calls. The prompts are designed for structured output:

```javascript
// src/services/collisionService.js

export async function collideConcepts(conceptA, conceptB, apiKey) {
  // 1. Extract structures
  const structureA = await extractStructure(conceptA, apiKey)
  const structureB = await extractStructure(conceptB, apiKey)

  // 2. Generate mappings
  const mappings = await generateMappings(structureA, structureB, apiKey)

  // 3. Generate blend
  const blend = await generateBlend(conceptA, conceptB, mappings, apiKey)

  // 4. Generate artifacts
  const entities = await generateEntities(blend, apiKey)
  const rules = await generateRules(blend, apiKey)
  const scenes = await generateScenes(blend, entities, apiKey)

  return { conceptA, conceptB, mappings, blend, entities, rules, scenes }
}
```

---

## Suggested Collisions to Try

| Concept A | Concept B | What Emerges |
|-----------|-----------|--------------|
| Ocean | Memory | Depth, currents, things surfacing |
| Music | Architecture | Frozen music, spatial rhythm |
| Code | Gardening | Growth, pruning, ecosystems |
| Time | River | Ancient metaphor, still generative |
| Language | Virus | How ideas spread and mutate |
| Silence | Color | Synesthetic, abstract blending |
| Blockchain | Nervous System | Distributed consensus, signal propagation |
| Conversation | Landscape | Paths, territories, horizons |

---

## Technology Stack

```mermaid
flowchart LR
    subgraph Frontend
        React[React 18]
        Vite[Vite 5]
        CSS[CSS Variables]
    end

    subgraph Future["Future Integration"]
        Claude[Claude API]
        DALLE[DALL-E / Stable Diffusion]
    end

    React --> Vite
    Vite --> CSS
    Frontend -.-> Claude
    Frontend -.-> DALLE
```

- **React 18**: Component-based UI with hooks
- **Vite 5**: Fast development and optimized builds
- **CSS Variables**: Theming and consistent design tokens
- **No external UI libraries**: Lightweight, custom-styled components

---

## Design Philosophy

1. **Aesthetics matter**: This is a creativity tool—the interface should inspire
2. **Depth on demand**: Quick overview with expandable detail
3. **Generative surprise**: Outputs should feel discovered, not computed
4. **Shareable artifacts**: Results worth showing others

---

## Roadmap

- [ ] Real Claude API integration
- [ ] Image generation for blends (DALL-E/Stable Diffusion)
- [ ] Save/share collision permalinks
- [ ] Gallery of community collisions
- [ ] Export to various formats (PDF, Markdown, JSON)
- [ ] Collision history and favorites
- [ ] Multi-concept collisions (A + B + C)
- [ ] Collaborative real-time collisions

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

MIT License - feel free to use this for your own creative explorations.

---

## Acknowledgments

- Conceptual blending theory: Gilles Fauconnier & Mark Turner
- "The Way We Think: Conceptual Blending and the Mind's Hidden Complexities"
- The phrase "frozen music" attributed to Goethe (on architecture)

---

*Every collision is a question: what exists in the space between?*
