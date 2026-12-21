import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const app = express();
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'alma-e-sal' });
});

// Server-side multilingual translation endpoint for Admin Dashboard
// Translates restaurant content/Instagram captions naturally into pt, en, es, fr, zh-CN
// while preserving brand names, prices, addresses, and contact details.
app.post('/api/translate', async (req, res) => {
  try {
    const { sourceText, sourceLang = 'pt', context = 'restaurant menu or editorial content' } = req.body ?? {};
    if (typeof sourceText !== 'string' || !sourceText.trim()) {
      res.status(400).json({ error: 'sourceText is required' });
      return;
    }
    if (sourceText.length > 2000) {
      res.status(400).json({ error: 'sourceText exceeds 2000 characters' });
      return;
    }
    if (!ai) {
      res.status(503).json({
        error: 'Translation service is not configured yet. Please configure GEMINI_API_KEY in Secrets or translate manually.',
      });
      return;
    }

    const prompt = `Translate the following ${sourceLang} text for the Portuguese contemporary restaurant "Alma & Sal" (São Pedro de Sintra).
Context: ${context}

Rules:
- Produce natural, commercially refined translations suitable for a fine-bistro restaurant.
- Do NOT translate literally when it hurts culinary appeal.
- Preserve brand names ("Alma & Sal"), proper nouns ("São Pedro de Sintra", "Sintra"), prices, phone numbers, emails, and addresses.
- For "zh-CN", use natural Simplified Chinese (简体中文) culinary terminology.

Source text:
${sourceText.trim()}`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            pt: { type: 'string' },
            en: { type: 'string' },
            es: { type: 'string' },
            fr: { type: 'string' },
            'zh-CN': { type: 'string' },
          },
          required: ['pt', 'en', 'es', 'fr', 'zh-CN'],
        },
      },
    });

    const raw = interaction.output_text ?? '';
    const parsed = JSON.parse(raw);
    res.json({ translations: parsed });
  } catch (err) {
    console.error('Translation API error:', err);
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to translate content',
    });
  }
});

// Server-side smart Instagram caption / dish parser for Admin Studio
app.post('/api/extract-instagram-copy', async (req, res) => {
  try {
    const { caption, sourceUrl } = req.body ?? {};
    if (typeof caption !== 'string' || !caption.trim()) {
      res.status(400).json({ error: 'Paste the Instagram post caption or text to extract structured details.' });
      return;
    }
    if (caption.length > 4000) {
      res.status(400).json({ error: 'Caption exceeds 4000 characters' });
      return;
    }
    if (!ai) {
      res.status(503).json({
        error: 'Automated extraction service is not configured. Please enter fields manually.',
      });
      return;
    }

    const prompt = `Analyze this Instagram caption/post text for "Alma & Sal" (contemporary Portuguese restaurant in São Pedro de Sintra).
Source URL (optional): ${typeof sourceUrl === 'string' ? sourceUrl.slice(0, 300) : 'none'}
Caption:
${caption.trim()}

Extract structured restaurant dish/content details ONLY from the provided text (never invent prices or facts not mentioned; set priceEur to 0 if no price is stated). Provide natural translations in all 5 languages (pt, en, es, fr, zh-CN).`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            category: { type: 'string', enum: ['starters', 'fish', 'meat', 'vegetarian', 'desserts', 'drinks'] },
            priceEur: { type: 'number' },
            name: {
              type: 'object',
              properties: {
                pt: { type: 'string' },
                en: { type: 'string' },
                es: { type: 'string' },
                fr: { type: 'string' },
                'zh-CN': { type: 'string' },
              },
              required: ['pt', 'en', 'es', 'fr', 'zh-CN'],
            },
            description: {
              type: 'object',
              properties: {
                pt: { type: 'string' },
                en: { type: 'string' },
                es: { type: 'string' },
                fr: { type: 'string' },
                'zh-CN': { type: 'string' },
              },
              required: ['pt', 'en', 'es', 'fr', 'zh-CN'],
            },
          },
          required: ['category', 'priceEur', 'name', 'description'],
        },
      },
    });

    const parsed = JSON.parse(interaction.output_text ?? '{}');
    res.json({ extracted: parsed });
  } catch (err) {
    console.error('Instagram extraction error:', err);
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Extraction failed',
    });
  }
});

async function start() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, '../dist');
    const fallbackDist = path.resolve(__dirname, 'dist');
    const staticDir = fs.existsSync(distDir) ? distDir : fallbackDist;
    app.use(express.static(staticDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(staticDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Alma & Sal server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
