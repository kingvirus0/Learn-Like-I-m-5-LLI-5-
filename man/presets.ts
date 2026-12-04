import type { HackdayBlueprint, LessonPackage } from './types/lesson';

export interface PresetPrompt {
  id: string;
  label: string;
  topicTag: string;
  rawText: string;
}

export const PRESET_PROMPTS: PresetPrompt[] = [
  {
    id: 'photosynthesis',
    label: 'How Photosynthesis Works',
    topicTag: 'Biology',
    rawText:
      'Photosynthesis is the biological process used by green plants, algae, and certain bacteria to convert light energy from the sun into chemical energy stored as glucose. Inside leaf cells, tiny structures called chloroplasts contain chlorophyll, a green pigment that absorbs sunlight. Roots pull water from the soil while tiny leaf pores called stomata pull in carbon dioxide from the air. Using sunlight as power, chloroplasts rearrange water and carbon dioxide into sugar (glucose) to feed the plant and release fresh oxygen gas back into the atmosphere.',
  },
  {
    id: 'http-requests',
    label: 'How HTTP Requests Work',
    topicTag: 'Web Tech',
    rawText:
      'When you type a website address into your browser, your device acts as a client looking for a server computer somewhere on the internet. First, DNS translates the human website name into a numeric IP address. Next, your browser sends an HTTP Request packet asking for a page or data. The server receives the request, checks permissions or fetches data from a database, and sends back an HTTP Response with a status code like 200 OK along with the HTML, JSON, or image content so your screen can render the page.',
  },
  {
    id: 'working-memory',
    label: 'How Working Memory & Focus Work',
    topicTag: 'Neuroscience',
    rawText:
      'Working memory is the brain’s temporary mental workbench where we hold and juggle a few pieces of information for a short time, like remembering a phone number long enough to dial it. The prefrontal cortex coordinates attention by filtering out background noise and spotlighting what matters right now. When too much unstructured text arrives at once, the workbench overflows and causes cognitive overload. Breaking ideas into visual chunks and active recall games moves knowledge safely into long-term memory.',
  },
];

export const INITIAL_LESSON: LessonPackage = {
  id: 'preset_photosynthesis',
  title: 'How Plants Cook Sunlight Into Food',
  topicTag: 'Biology',
  vibe: 'eli10',
  sourceExcerpt: PRESET_PROMPTS[0].rawText.slice(0, 180) + '...',
  scenes: [
    {
      id: 'scene_1',
      sceneNumber: 1,
      headline: 'Leaves Act Like Solar Kitchens',
      sentences: [
        'Green leaves hold tiny solar kitchens called chloroplasts.',
        'Inside them, chlorophyll catches bright sunlight like a solar panel.',
      ],
      anchorWords: [
        {
          word: 'chloroplasts',
          colorRole: 'brand',
          meaning: 'Tiny food-making rooms inside leaf cells.',
        },
        {
          word: 'chlorophyll',
          colorRole: 'amber',
          meaning: 'The green catcher that grabs sunlight energy.',
        },
      ],
      diagramType: 'flow',
      nodes: [
        { id: 'n1', label: 'Sunlight', emoji: '☀️', role: 'source' },
        { id: 'n2', label: 'Chlorophyll', emoji: '🌿', role: 'process' },
        { id: 'n3', label: 'Captured Energy', emoji: '⚡', role: 'result' },
      ],
      edges: [
        { from: 'n1', to: 'n2', actionLabel: 'shines onto' },
        { from: 'n2', to: 'n3', actionLabel: 'charges up' },
      ],
      activeToken: '☀️ Light',
      visualCaption: 'Sunlight powers up green leaf cells',
    },
    {
      id: 'scene_2',
      sceneNumber: 2,
      headline: 'Gathering Water and Air Ingredients',
      sentences: [
        'Roots sip water up from the soil like hidden straws.',
        'Tiny leaf doors called stomata breathe in carbon dioxide from the air.',
      ],
      anchorWords: [
        {
          word: 'water',
          colorRole: 'sky',
          meaning: 'Pulled from damp soil up through the stem.',
        },
        {
          word: 'stomata',
          colorRole: 'violet',
          meaning: 'Microscopic breathing pores on the underside of leaves.',
        },
      ],
      diagramType: 'steps',
      nodes: [
        { id: 'n1', label: 'Roots & Soil', emoji: '💧', role: 'source' },
        { id: 'n2', label: 'Leaf Stomata', emoji: '🌬️', role: 'process' },
        { id: 'n3', label: 'Ready Mix', emoji: '🥣', role: 'result' },
      ],
      edges: [
        { from: 'n1', to: 'n2', actionLabel: 'meets air at' },
        { from: 'n2', to: 'n3', actionLabel: 'fills the' },
      ],
      activeToken: '💧 + 🌬️',
      visualCaption: 'Water and air meet inside the leaf',
    },
    {
      id: 'scene_3',
      sceneNumber: 3,
      headline: 'Cooking Sugar Fuel for Growth',
      sentences: [
        'Sun energy snaps water and air pieces together to build glucose.',
        'This sweet glucose fuel gives the plant energy to sprout new leaves.',
      ],
      anchorWords: [
        {
          word: 'glucose',
          colorRole: 'amber',
          meaning: 'Simple plant sugar used as clean energy.',
        },
        {
          word: 'energy',
          colorRole: 'brand',
          meaning: 'Power that helps stems grow taller and stronger.',
        },
      ],
      diagramType: 'flow',
      nodes: [
        { id: 'n1', label: 'Solar Power', emoji: '⚡', role: 'source' },
        { id: 'n2', label: 'Leaf Kitchen', emoji: '🧪', role: 'process' },
        { id: 'n3', label: 'Glucose Fuel', emoji: '🍯', role: 'result' },
      ],
      edges: [
        { from: 'n1', to: 'n2', actionLabel: 'runs the' },
        { from: 'n2', to: 'n3', actionLabel: 'creates' },
      ],
      activeToken: '🍯 Sugar',
      visualCaption: 'Sunlight binds ingredients into plant sugar',
    },
    {
      id: 'scene_4',
      sceneNumber: 4,
      headline: 'Sharing Fresh Oxygen Outside',
      sentences: [
        'Once the sugar is ready, the plant has leftover oxygen gas.',
        'Leaves release that clean oxygen into the sky for humans and animals.',
      ],
      anchorWords: [
        {
          word: 'oxygen',
          colorRole: 'sky',
          meaning: 'Fresh breathable gas released as a helpful bonus.',
        },
        {
          word: 'release',
          colorRole: 'brand',
          meaning: 'Sent gently out through leaf pores into the air.',
        },
      ],
      diagramType: 'cycle',
      nodes: [
        { id: 'n1', label: 'Leftover Gas', emoji: '🫧', role: 'source' },
        { id: 'n2', label: 'Open Pores', emoji: '🍃', role: 'process' },
        { id: 'n3', label: 'Fresh Air', emoji: '🌎', role: 'result' },
      ],
      edges: [
        { from: 'n1', to: 'n2', actionLabel: 'exits via' },
        { from: 'n2', to: 'n3', actionLabel: 'refreshes' },
      ],
      activeToken: '🫧 O2',
      visualCaption: 'Plants give back fresh oxygen to Earth',
    },
  ],
  games: {
    orderSteps: {
      prompt: 'Tap the 4 steps in the order a plant makes food.',
      steps: [
        {
          id: 'os1',
          label: 'Chlorophyll catches sunlight on the leaf',
          correctIndex: 0,
        },
        {
          id: 'os2',
          label: 'Roots pull water and stomata pull in air',
          correctIndex: 1,
        },
        {
          id: 'os3',
          label: 'Sun power cooks water and air into glucose',
          correctIndex: 2,
        },
        {
          id: 'os4',
          label: 'Fresh oxygen floats out into the sky',
          correctIndex: 3,
        },
      ],
    },
    realWorldMatch: {
      prompt: 'Pair each plant part with its everyday helper twin.',
      pairs: [
        {
          id: 'm1',
          concept: 'Chlorophyll',
          everydayExample: 'Tiny green solar panel catching sunbeams',
          hint: 'Think about what collects energy from light.',
        },
        {
          id: 'm2',
          concept: 'Stomata',
          everydayExample: 'Microscopic window vents letting air enter',
          hint: 'Leaves need a doorway for carbon dioxide.',
        },
        {
          id: 'm3',
          concept: 'Glucose',
          everydayExample: 'A packed lunchbox of energy for growth',
          hint: 'This is the food the plant keeps for itself.',
        },
      ],
    },
    predictNext: {
      scenario:
        'Imagine you move a healthy green houseplant into a pitch-black closet for a week, even though you still water it.',
      question: 'What happens to its sugar kitchen first?',
      choices: [
        {
          id: 'c1',
          label: 'Sugar making pauses because chlorophyll has no sunlight power',
          isCorrect: true,
          feedback:
            'Spot on! Without sunlight to power the leaf kitchen, water alone cannot cook glucose.',
        },
        {
          id: 'c2',
          label: 'The roots turn into solar panels underground',
          isCorrect: false,
          feedback:
            'Close try—roots sip water, while green leaves handle catching light above ground.',
        },
        {
          id: 'c3',
          label: 'The plant makes double oxygen to glow in the dark',
          isCorrect: false,
          feedback:
            'Oxygen is only released as a leftover when sunlight runs photosynthesis.',
        },
      ],
    },
  },
};

export const INITIAL_HACKDAY_BLUEPRINT: HackdayBlueprint = {
  projectAngle:
    'LLI5 turns overwhelming walls of study text or textbook photos into calm, animated visual scenes and stress-free learning games built for Autism & ADHD minds.',
  pitchHook:
    'Everyone on the internet knows ELI5 — "Explain Like I’m 5." But for millions of neurodivergent students with ADHD or Autism, even a short explanation is still a wall of static text. So we built LLI5: Learn Like I’m 5.',
  problemStatement:
    'Traditional study tools assume learners can sit through dense paragraphs, sustain linear reading, and tolerate harsh quiz timers. That triggers cognitive overload instead of curiosity.',
  architectureSummary:
    'React + Tailwind v4 sensory-first frontend (Light, Dark, and Adire themes + Calm Motion + 6-cursor build intro) paired with a secure Express backend calling Gemini (gemini-4-hydrogen) with structured JSON schemas for multimodal photo/text transformation and instant 2-sentence scene simplifications.',
  demoSteps: [
    {
      step: '1. Show the Sensory Workspace (25s)',
      talkingPoint:
        'Point out the calm single-scene focus, zero-wall-of-text design, Light / Dark / Adire themes, and Calm Motion toggle.',
      durationSec: 25,
    },
    {
      step: '2. Live Multimodal / Vibe Switch (45s)',
      talkingPoint:
        'Paste dense biology or upload a textbook photo, then switch vibes from "Explain like I’m 10" to "Gaming / Food Analogy" live via Gemini.',
      durationSec: 45,
    },
    {
      step: '3. Playable Retention Loop (45s)',
      talkingPoint:
        'Tap "Explain Simpler", trigger Read-Aloud, and complete one quick Order the Steps or Real-World Match round with zero anxiety timers.',
      durationSec: 45,
    },
    {
      step: '4. Impact & Close (35s)',
      talkingPoint:
        'Highlight how Gemini turns inaccessible study materials into joyful visual stories for neurodivergent learners everywhere.',
      durationSec: 35,
    },
  ],
  scopeMilestones: [
    {
      id: 'ms1',
      title: 'Text & Textbook Photo to Structured Scenes',
      tier: 'must_have',
      detail: 'Server-side Gemini multimodal JSON output with 4–5 scenes and anchor words.',
    },
    {
      id: 'ms2',
      title: '3-Mode Vibe Switcher + Explain Simpler',
      tier: 'must_have',
      detail: 'On-the-fly re-framing plus 2-sentence inline clarification.',
    },
    {
      id: 'ms3',
      title: '3 Low-Stress Mini-Games + Gentle XP',
      tier: 'must_have',
      detail: 'Order Steps, Real-World Match, and Predict Next with zero countdown timers.',
    },
    {
      id: 'ms4',
      title: 'Light, Dark & Adire + Cursor Crew Controls',
      tier: 'must_have',
      detail: 'Sensory-safe theme switcher, Calm Motion toggle, and Escape key shortcut.',
    },
    {
      id: 'ms5',
      title: 'Export Printable Visual Study Cards',
      tier: 'stretch',
      detail: 'Post-hackday enhancement for classroom teachers and parents.',
    },
  ],
  judgeQAs: [
    {
      question: 'Why use Gemini structured JSON instead of streaming plain chat text?',
      crispAnswer:
        'Neurodivergent learners get overwhelmed by chat walls. Structured JSON lets Gemini act as a UI director—driving animated diagrams, color-coded anchor words, and playable mini-games directly.',
    },
    {
      question: 'How do animations avoid overwhelming sensory-sensitive users?',
      crispAnswer:
        'Every motion layer has an instant Calm Motion toggle, respects prefers-reduced-motion, avoids flashing or harsh audio, and lets Escape dismiss the cursor crew immediately.',
    },
    {
      question: 'What happens if a user only has a printed textbook or handwritten notes?',
      crispAnswer:
        'They snap or upload a photo—Gemini reads the page directly via multimodal input and builds the exact same animated scenes and games in seconds.',
    },
  ],
};

import type { HackdayBlueprint as UiHackdayBlueprint, LessonPackage as UiLessonPackage } from './types';

export interface PresetTopic {
  id: string;
  title: string;
  subject: string;
  rawText: string;
  lesson: UiLessonPackage;
}

export const PRESET_TOPICS: PresetTopic[] = [
  {
    id: 'photosynthesis',
    title: 'How Photosynthesis Works',
    subject: 'Biology',
    rawText: PRESET_PROMPTS[0].rawText,
    lesson: {
      id: 'preset_photosynthesis',
      title: 'How Plants Cook Sunlight Into Food',
      sourceType: 'preset',
      vibe: 'eli10',
      estimatedMinutesSaved: 6,
      shortTakeaway: 'Plants use sunlight, water, and carbon dioxide inside leaves to make sugar and fresh oxygen.',
      scenes: [
        {
          id: 'scene_1',
          stepNumber: 1,
          headline: 'Leaves Act Like Solar Kitchens',
          summarySentences: [
            'Green leaves have tiny kitchens called chloroplasts that catch sunlight.',
            'Sunlight gives the plant energy to start cooking food.',
          ],
          anchorWords: [
            { word: 'chloroplasts', colorRole: 'brand', meaning: 'Tiny green kitchens inside plant cells.' },
            { word: 'sunlight', colorRole: 'amber', meaning: 'The power source that starts the process.' },
          ],
          realLifeShortNote: 'Like solar panels on a roof powering a kitchen.',
          visualCaption: 'Sunlight powers the leaf kitchen',
          nodes: [
            { id: 'sun', label: 'Sunlight', iconKey: 'sun', x: 20, y: 50, colorRole: 'amber' },
            { id: 'leaf', label: 'Chloroplast', iconKey: 'leaf', x: 75, y: 50, colorRole: 'brand' },
          ],
          edges: [{ from: 'sun', to: 'leaf', particleText: 'powers' }],
        },
        {
          id: 'scene_2',
          stepNumber: 2,
          headline: 'Water + Air Meet Inside',
          summarySentences: [
            'Roots drink water from the soil while tiny leaf pores breathe in carbon dioxide.',
            'Both ingredients travel straight to the chloroplast kitchen.',
          ],
          anchorWords: [
            { word: 'water', colorRole: 'sky', meaning: 'Pulled up from the soil by roots.' },
            { word: 'carbon dioxide', colorRole: 'violet', meaning: 'Air breathed in through tiny leaf pores.' },
          ],
          realLifeShortNote: 'Just like gathering flour and water before baking bread.',
          visualCaption: 'Water and air enter the leaf',
          nodes: [
            { id: 'water', label: 'Water', iconKey: 'water', x: 20, y: 30, colorRole: 'sky' },
            { id: 'co2', label: 'Carbon Dioxide', iconKey: 'spark', x: 20, y: 70, colorRole: 'violet' },
            { id: 'mix', label: 'Leaf Kitchen', iconKey: 'leaf', x: 75, y: 50, colorRole: 'brand' },
          ],
          edges: [
            { from: 'water', to: 'mix', particleText: 'roots' },
            { from: 'co2', to: 'mix', particleText: 'pores' },
          ],
        },
        {
          id: 'scene_3',
          stepNumber: 3,
          headline: 'Sugar for Plant, Oxygen for Us',
          summarySentences: [
            'The plant turns water and air into glucose sugar to grow strong.',
            'Fresh oxygen is released back into the air for us to breathe.',
          ],
          anchorWords: [
            { word: 'glucose', colorRole: 'amber', meaning: 'Sweet energy sugar that feeds the plant.' },
            { word: 'oxygen', colorRole: 'sky', meaning: 'Fresh gas released into the air.' },
          ],
          realLifeShortNote: 'Plants keep the sugar snack and share the fresh air.',
          visualCaption: 'Sugar feeds the plant; oxygen enters the air',
          nodes: [
            { id: 'kitchen', label: 'Chloroplast', iconKey: 'leaf', x: 20, y: 50, colorRole: 'brand' },
            { id: 'sugar', label: 'Glucose Sugar', iconKey: 'food', x: 75, y: 30, colorRole: 'amber' },
            { id: 'o2', label: 'Oxygen', iconKey: 'spark', x: 75, y: 70, colorRole: 'sky' },
          ],
          edges: [
            { from: 'kitchen', to: 'sugar', particleText: 'feeds plant' },
            { from: 'kitchen', to: 'o2', particleText: 'air for us' },
          ],
        },
      ],
      games: {
        orderSteps: {
          prompt: 'Put the photosynthesis steps in order:',
          correctOrder: [
            'Sunlight hits the green leaf',
            'Roots pull water & pores take in air',
            'Chloroplasts make sugar & release oxygen',
          ],
          hint: 'Start with the energy source, then ingredients, then what comes out.',
        },
        realWorldMatch: {
          prompt: 'Match each part to its everyday helper:',
          pairs: [
            { id: 'm1', concept: 'Sunlight', realWorldExample: 'Solar panel power' },
            { id: 'm2', concept: 'Roots', realWorldExample: 'Drinking straw in soil' },
            { id: 'm3', concept: 'Oxygen', realWorldExample: 'Fresh air we breathe' },
          ],
          hint: 'Think about what each part does.',
        },
        predictNext: {
          scenario: 'A plant is placed in a dark closet with no light for a week.',
          question: 'What happens to its sugar-making kitchen?',
          choices: [
            { id: 'c1', label: 'It pauses because there is no sunlight power', isCorrect: true, explanation: 'Without sunlight, chloroplasts cannot power the reaction.' },
            { id: 'c2', label: 'It makes twice as much sugar', isCorrect: false, explanation: 'It needs light energy to make sugar.' },
          ],
        },
      },
    },
  },
];

export const DEFAULT_HACKDAY_BLUEPRINT: UiHackdayBlueprint = {
  projectTitle: 'LLI5 — Learn Like I’m 5',
  oneLiner: 'Turns dense study material into calm, one-idea-at-a-time animated scenes and gentle mini-games.',
  pitchBeats: [
    { id: 'b1', section: 'Hook', durationLabel: '0:00–0:20', script: 'Dense walls of text overwhelm focus. LLI5 turns any page into calm visual scenes.' },
    { id: 'b2', section: 'Demo', durationLabel: '0:20–1:15', script: 'Paste text or snap a photo -> Gemini structures scenes + 3 gentle mini-games.' },
    { id: 'b3', section: 'Impact', durationLabel: '1:15–1:45', script: 'Built for focus and neurodivergent learners—no timers, no clutter, self-paced.' },
  ],
  judgeQuestions: [
    { question: 'How is Gemini used?', crispAnswer: 'Multimodal photo/PDF/text input, structured JSON via responseSchema, and 2-sentence clarify.' },
  ],
  scopeMilestones: [
    { id: 'm1', title: 'Presets & Scene Player', tier: 'must_have', timeBox: 'Done' },
    { id: 'm2', title: 'Gemini Transform & Clarify', tier: 'must_have', timeBox: 'In Progress' },
  ],
};
