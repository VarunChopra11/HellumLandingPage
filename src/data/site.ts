export interface Feature {
  number: string
  title: string
  copy: string
  specs: string[]
}

export interface NodeItem {
  id: string
  number: string
  name: string
  stage: string
  kind: string
  environment: string
  accent: string
  description: string
  bullets: string[]
  meta: Array<{ label: string; value: string }>
  visual: 'tabletop' | 'computer' | 'pendant' | 'auto' | 'helmet'
  camera: [number, number, number]
  targetSize: number
}

export interface ReadinessCard {
  stage: string
  title: string
  copy: string
}

export const features: Feature[] = [
  {
    number: '01',
    title: 'Unified Memory',
    copy:
      'Hellum keeps one shared memory layer alive across every node, so a thought captured on the move is already waiting at the desk, in the car, or inside the helmet.',
    specs: ['Cross-node context graph', 'Persistent voice history', 'Ambient recall across environments'],
  },
  {
    number: '02',
    title: 'Mesh-Native Handoff',
    copy:
      'ESP32 hardware nodes relay locally over mesh paths while software nodes inherit the same intelligence layer, making the transition between spaces feel continuous instead of restarted.',
    specs: ['ESP32-first network design', 'Offline-friendly local relay', 'Fast context handoff between nodes'],
  },
  {
    number: '03',
    title: 'Purpose-Built Presence',
    copy:
      'Each node is tuned for a real environment: desk, laptop, pendant, car, and helmet. The form factor changes, but the assistant you are talking to does not.',
    specs: ['Hardware plus software ecosystem', 'Wake word to TTS voice loop', 'One assistant with many surfaces'],
  },
]

export const nodes: NodeItem[] = [
  {
    id: 'tabletop',
    number: '01',
    name: 'Hellum Tabletop Hub',
    stage: 'Built prototype',
    kind: 'ESP32 hardware',
    environment: 'Desk / Home',
    accent: 'Stationary command center for ambient control and research.',
    description:
      'The tabletop node anchors the network when you are seated or at home. It handles smart home actions, deep research prompts, scheduling, and the long-form conversations that shape the rest of the day.',
    bullets: ['Smart home control', 'Scheduling and research', 'Ambient companionship while stationary'],
    meta: [
      { label: 'Form factor', value: 'Desk-resident hardware hub' },
      { label: 'Memory role', value: 'Primary local context anchor' },
      { label: 'Current state', value: 'Physical prototype assembled' },
    ],
    visual: 'tabletop',
    camera: [0, 0.2, 4.9],
    targetSize: 2.8,
  },
  {
    id: 'computer',
    number: '02',
    name: 'Hellum Computer Assistant',
    stage: 'Early software',
    kind: 'Software-only node',
    environment: 'Desktop / Laptop',
    accent: 'Voice-native OS layer for files, tasks, and retrieval.',
    description:
      'The computer node extends Hellum directly into the operating system, turning voice into desktop action. It is where file handling, information retrieval, and task execution inherit the same context you created elsewhere.',
    bullets: ['Voice-driven desktop actions', 'File and task orchestration', 'Shared state from every other node'],
    meta: [
      { label: 'Form factor', value: 'Native software assistant' },
      { label: 'Memory role', value: 'Desktop execution layer' },
      { label: 'Current state', value: 'Concept and early integration' },
    ],
    visual: 'computer',
    camera: [0, 0.1, 4.8],
    targetSize: 2.7,
  },
  {
    id: 'pendant',
    number: '03',
    name: 'Hellum Pendant',
    stage: 'Built prototype',
    kind: 'ESP32 wearable',
    environment: 'On the move',
    accent: 'Discreet wearable memory capture with no phone in hand.',
    description:
      'The pendant is the frictionless node for fleeting thoughts, mobile conversation, and hands-free recall. It stays with you while the phone remains in your pocket and the memory layer stays uninterrupted.',
    bullets: ['Idea capture in motion', 'Ambient voice companion', 'Extended memory without screen dependency'],
    meta: [
      { label: 'Form factor', value: 'Wearable locket-style node' },
      { label: 'Memory role', value: 'Personal mobile memory capture' },
      { label: 'Current state', value: 'Physical prototype assembled' },
    ],
    visual: 'pendant',
    camera: [0, 0.1, 4.4],
    targetSize: 2.3,
  },
  {
    id: 'auto',
    number: '04',
    name: 'Hellum Auto',
    stage: 'Concept integration',
    kind: 'Software-only node',
    environment: 'In the car',
    accent: 'Infotainment takeover without adding new hardware.',
    description:
      'Hellum Auto is designed to slot into an existing car screen and keep the same conversation alive while driving. It manages navigation, communications, and audio while carrying forward whatever was happening before the ignition turned on.',
    bullets: ['Context-aware navigation', 'Hands-free communications', 'Audio and route continuity'],
    meta: [
      { label: 'Form factor', value: 'Existing infotainment integration' },
      { label: 'Memory role', value: 'Driving handoff surface' },
      { label: 'Current state', value: 'System concept in development' },
    ],
    visual: 'auto',
    camera: [0, 0.05, 4.7],
    targetSize: 2.7,
  },
  {
    id: 'helmet',
    number: '05',
    name: 'Hellum Helmet Connector',
    stage: 'Concept hardware',
    kind: 'Helmet hardware module',
    environment: 'Ride / Road',
    accent: 'Critical guidance for motorcycle and bicycle riders.',
    description:
      'The helmet node delivers navigation prompts, urgent alerts, and quick idea logging while riding. It is the edge-case node for moments when screens are impossible and timing matters most.',
    bullets: ['Ride-safe navigation prompts', 'Critical event alerts', 'Fast voice logging while moving'],
    meta: [
      { label: 'Form factor', value: 'Helmet-mounted hardware add-on' },
      { label: 'Memory role', value: 'High-attention mobile surface' },
      { label: 'Current state', value: 'Hardware concept and planning' },
    ],
    visual: 'helmet',
    camera: [0, 0.1, 4.9],
    targetSize: 2.8,
  },
]

export const readinessCards: ReadinessCard[] = [
  {
    stage: 'Built now',
    title: 'Tabletop Hub hardware exists',
    copy: 'The desk and home node is already prototyped in physical form, proving the hardware language and ambient interaction model.',
  },
  {
    stage: 'Built now',
    title: 'Pendant hardware exists',
    copy: 'The wearable node is also physically built, giving Hellum a live on-body memory surface rather than a concept render.',
  },
  {
    stage: 'In progress',
    title: 'Shared memory layer is the next multiplier',
    copy: 'The central challenge is making every node carry the same conversation state without feeling fragile, delayed, or cloud-dependent.',
  },
  {
    stage: 'In development',
    title: 'Software nodes expand the ecosystem',
    copy: 'Computer and auto integrations turn Hellum into a continuous layer across screens, tasks, navigation, and communications.',
  },
]

export const architecturePillars = [
  'Wake word',
  'Voice activity detection',
  'Speech-to-text',
  'LLM orchestration',
  'Text-to-speech',
  'Hybrid edge-cloud routing',
]

