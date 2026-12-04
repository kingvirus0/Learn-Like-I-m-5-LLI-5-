import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = 'gemini-2.5-flash';

app.use(express.json({ limit: '18mb' }));

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
]);

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getFriendlyGeminiError(err: unknown): { status: number; message: string } {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED') || msg.includes('403')) {
    return {
      status: 403,
      message: 'Please verify your GEMINI_API_KEY in Settings > Secrets so Gemini can transform your material.',
    };
  }
  if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
    return {
      status: 429,
      message: 'Gemini quota limit reached right now. Wait a moment or check your billing-enabled key in Settings > Secrets.',
    };
  }
  return {
    status: 500,
    message: msg || 'Unable to reach Gemini right now. Please try again.',
  };
}

const VIBE_INSTRUCTIONS: Record<string, string> = {
  eli10:
    'Explain Like I am 10: ultra-clear, warm everyday language for a bright 10-year-old. Zero jargon without plain explanation.',
  analogy:
    'Gaming, Food & Real-Life Analogy: compare every concept to video games, cooking, smartphones, sports, or everyday life.',
  visual_steps:
    'Visual Steps Only: ultra-short action-oriented sentences (max 12 words each) focused strictly on what moves, connects, or transforms step by step.',
};

app.post('/api/lesson/transform', async (req, res) => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured. Add it in Settings > Secrets to generate custom lessons.',
      });
    }

    const { text, fileData, vibe = 'analogy' } = req.body ?? {};
    const cleanText = typeof text === 'string' ? text.trim().slice(0, 24000) : '';
    const hasFile =
      fileData &&
      typeof fileData === 'object' &&
      typeof fileData.mimeType === 'string' &&
      typeof fileData.data === 'string' &&
      ALLOWED_MIME_TYPES.has(fileData.mimeType);

    if (!cleanText && !hasFile) {
      return res.status(400).json({
        error: 'Please paste some study text or upload a PDF/photo of textbook notes.',
      });
    }

    if (fileData && !hasFile) {
      return res.status(400).json({
        error: 'Unsupported file format. Upload a PDF, PNG, JPG, or WEBP file.',
      });
    }

    const vibeGuide = VIBE_INSTRUCTIONS[vibe] ?? VIBE_INSTRUCTIONS.analogy;

    const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
    if (hasFile) {
      // Strip optional data URL prefix if present
      const base64Clean = fileData.data.includes(',')
        ? fileData.data.split(',')[1]
        : fileData.data;
      parts.push({
        inlineData: {
          mimeType: fileData.mimeType,
          data: base64Clean,
        },
      });
    }

    const promptText = `You are LLI5 ("Learn Like I'm 5"), an expert neurodivergent learning designer helping learners with Autism and ADHD understand dense PDFs, textbooks, and notes without walls of text.

Style instruction: ${vibeGuide}

${cleanText ? `Study Material Text:\n"""\n${cleanText}\n"""` : 'Read the attached study PDF or textbook/notes image carefully and extract its core lesson.'}

Transform this material into a JSON LessonPackage with:
1. "title": Clear, friendly 4-8 word title.
2. "estimatedMinutesSaved": Integer 3 to 20.
3. "shortTakeaway": 1 crisp real-life sentence summarizing the big picture.
4. "scenes": Array of 4 to 5 bite-sized animated visual scenes. For EACH scene:
   - "stepNumber": 1..N
   - "headline": Short, concrete headline (max 9 words).
   - "summarySentences": Array of 1 or 2 ultra-clear sentences (no long paragraphs!).
   - "anchorWords": 1 to 2 key words that literally appear inside summarySentences, each with colorRole ('brand' | 'sky' | 'amber' | 'violet') and a 1-sentence plain meaning.
   - "realLifeShortNote": 1 relatable real-life comparison connecting this concept to everyday life (school, food, games, phones, etc.).
   - "visualCaption": Short caption describing the diagram motion.
   - "nodes": 2 to 3 visual nodes on a 0..100 grid (keep x between 18 and 84, y between 24 and 76, well spaced apart!) with id, short label (1-3 words), iconKey ('sun'|'leaf'|'water'|'energy'|'packet'|'server'|'browser'|'brain'|'lock'|'spark'|'book'|'food'), colorRole ('brand'|'sky'|'amber'|'violet'), x, y.
   - "edges": 1 to 2 directional connections between node ids with short 1-word particleText (e.g. "Flow", "Energy", "Signal").
5. "games": Three gentle, encouraging mini-games derived strictly from the material:
   - "orderSteps": { prompt, correctOrder (array of 4 short step strings in exact chronological/logical order), hint }
   - "realWorldMatch": { prompt, pairs (array of 4 objects: { id, concept, realWorldExample }), hint }
   - "predictNext": { scenario, question, choices (3 choices, exactly 1 with isCorrect: true, each with warm encouraging explanation) }`;

    parts.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: { parts },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            estimatedMinutesSaved: { type: Type.INTEGER },
            shortTakeaway: { type: Type.STRING },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  stepNumber: { type: Type.INTEGER },
                  headline: { type: Type.STRING },
                  summarySentences: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  anchorWords: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        word: { type: Type.STRING },
                        colorRole: { type: Type.STRING },
                        meaning: { type: Type.STRING },
                      },
                      required: ['word', 'colorRole', 'meaning'],
                    },
                  },
                  realLifeShortNote: { type: Type.STRING },
                  visualCaption: { type: Type.STRING },
                  nodes: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        label: { type: Type.STRING },
                        iconKey: { type: Type.STRING },
                        colorRole: { type: Type.STRING },
                        x: { type: Type.NUMBER },
                        y: { type: Type.NUMBER },
                      },
                      required: ['id', 'label', 'iconKey', 'colorRole', 'x', 'y'],
                    },
                  },
                  edges: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        from: { type: Type.STRING },
                        to: { type: Type.STRING },
                        particleText: { type: Type.STRING },
                      },
                      required: ['from', 'to'],
                    },
                  },
                },
                required: [
                  'stepNumber',
                  'headline',
                  'summarySentences',
                  'anchorWords',
                  'realLifeShortNote',
                  'visualCaption',
                  'nodes',
                  'edges',
                ],
              },
            },
            games: {
              type: Type.OBJECT,
              properties: {
                orderSteps: {
                  type: Type.OBJECT,
                  properties: {
                    prompt: { type: Type.STRING },
                    correctOrder: { type: Type.ARRAY, items: { type: Type.STRING } },
                    hint: { type: Type.STRING },
                  },
                  required: ['prompt', 'correctOrder', 'hint'],
                },
                realWorldMatch: {
                  type: Type.OBJECT,
                  properties: {
                    prompt: { type: Type.STRING },
                    pairs: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          concept: { type: Type.STRING },
                          realWorldExample: { type: Type.STRING },
                        },
                        required: ['id', 'concept', 'realWorldExample'],
                      },
                    },
                    hint: { type: Type.STRING },
                  },
                  required: ['prompt', 'pairs', 'hint'],
                },
                predictNext: {
                  type: Type.OBJECT,
                  properties: {
                    scenario: { type: Type.STRING },
                    question: { type: Type.STRING },
                    choices: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          label: { type: Type.STRING },
                          isCorrect: { type: Type.BOOLEAN },
                          explanation: { type: Type.STRING },
                        },
                        required: ['id', 'label', 'isCorrect', 'explanation'],
                      },
                    },
                  },
                  required: ['scenario', 'question', 'choices'],
                },
              },
              required: ['orderSteps', 'realWorldMatch', 'predictNext'],
            },
          },
          required: ['title', 'estimatedMinutesSaved', 'shortTakeaway', 'scenes', 'games'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    const lesson = {
      id: `lesson-${Date.now()}`,
      title: parsed.title || 'Visual Learning Quest',
      sourceType: hasFile ? (fileData.mimeType === 'application/pdf' ? 'pdf' : 'image') : 'text',
      sourcePreview: hasFile
        ? `${fileData.fileName || 'Uploaded study file'} · ${vibe}`
        : `${cleanText.slice(0, 64)}...`,
      vibe,
      estimatedMinutesSaved: parsed.estimatedMinutesSaved || 5,
      shortTakeaway: parsed.shortTakeaway || 'Visualized into calm step-by-step scenes.',
      scenes: Array.isArray(parsed.scenes)
        ? parsed.scenes.map((s: Record<string, unknown>, idx: number) => ({
            ...s,
            id: `scene-${Date.now()}-${idx}`,
          }))
        : [],
      games: parsed.games,
    };

    return res.json({ lesson });
  } catch (err) {
    console.error('Error in /api/lesson/transform:', err);
    const { status, message } = getFriendlyGeminiError(err);
    return res.status(status).json({ error: message });
  }
});

app.post('/api/lesson/clarify', async (req, res) => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured. Add it in Settings > Secrets.',
      });
    }

    const { headline, sentences, mode = 'simpler', vibe = 'analogy' } = req.body ?? {};
    if (typeof headline !== 'string' || !Array.isArray(sentences)) {
      return res.status(400).json({ error: 'Invalid scene payload for clarification.' });
    }

    const modePrompt =
      mode === 'example'
        ? 'Give one super relatable everyday life example (like snacks, video games, a backpack, or a phone) in 2 short calm sentences.'
        : 'Rewrite this idea even simpler for an overwhelmed ADHD/Autism learner in 2 short, friendly sentences.';

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `Scene Headline: ${headline}\nScene Text: ${sentences.join(' ')}\nVibe: ${vibe}\n\n${modePrompt}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            clarification: { type: Type.STRING },
            relatableTag: { type: Type.STRING },
          },
          required: ['clarification', 'relatableTag'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    return res.json(parsed);
  } catch (err) {
    console.error('Error in /api/lesson/clarify:', err);
    const { status, message } = getFriendlyGeminiError(err);
    return res.status(status).json({ error: message });
  }
});

app.post('/api/hackday/pitch', async (req, res) => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured. Add it in Settings > Secrets.',
      });
    }

    const { focusAngle = 'Autism & ADHD Visual Study Companion', eventName = 'Gemini Hack Day Minna' } =
      req.body ?? {};

    const prompt = `Create a crisp, realistic hackathon pitch and scope blueprint for "${eventName}".
Project Name: LLI5 ("Learn Like I'm 5")
Focus Angle: ${String(focusAngle).slice(0, 300)}
Core Product: Turns long PDFs, textbook photos, and walls of text into bite-sized animated scenes, relatable life analogies, and gentle mini-games for Autism & ADHD learners, with Light/Dark/Adire themes and sensory controls.

Return JSON matching the schema with:
- projectTitle
- oneLiner
- pitchBeats (4 timed beats totaling 3 minutes)
- scopeMilestones (5-6 realistic hackathon items across 'must_have', 'demo_polish', 'future')
- judgeQuestions (2 tough likely judge questions with crisp, confident answers)`;

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            projectTitle: { type: Type.STRING },
            oneLiner: { type: Type.STRING },
            pitchBeats: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  section: { type: Type.STRING },
                  durationLabel: { type: Type.STRING },
                  script: { type: Type.STRING },
                },
                required: ['id', 'section', 'durationLabel', 'script'],
              },
            },
            scopeMilestones: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  tier: { type: Type.STRING },
                  timeBox: { type: Type.STRING },
                },
                required: ['id', 'title', 'tier', 'timeBox'],
              },
            },
            judgeQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  crispAnswer: { type: Type.STRING },
                },
                required: ['question', 'crispAnswer'],
              },
            },
          },
          required: ['projectTitle', 'oneLiner', 'pitchBeats', 'scopeMilestones', 'judgeQuestions'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    return res.json({ blueprint: parsed });
  } catch (err) {
    console.error('Error in /api/hackday/pitch:', err);
    const { status, message } = getFriendlyGeminiError(err);
    return res.status(status).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LLI5 server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
