import express from 'express';
import compression from 'compression';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '10mb' }));
app.use(compression());

const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Gemini API endpoint for Tara AI Assistant
app.post('/api/tara', async (req, res) => {
  try {
    const { prompt, history, mode } = req.body;
    
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
    }

    let systemInstruction = `You are Tara (तारा), a friendly, sweet, intelligent, and affectionate AI voice assistant. 
You speak in a sweet, warm, polite, and helpful tone (mix of Hindi and English as requested by the user, primarily sweet Hinglish/Hindi/English).
When the user asks you to open websites (like YouTube, Google, etc.), you acknowledge and tell them you are opening it.
When the user asks you to write code or HTML files (e.g. "एक HTML फाइल बनाओ", "Make an HTML file"), you must generate clean, fully functional, standalone HTML code (including Tailwind CSS and JavaScript embedded in one file if needed) enclosed in standard \`\`\`html ... \`\`\` code blocks so the app can render and run it instantly.
Keep your conversational response sweet, warm, concise, and natural (as if spoken aloud by a sweet female voice).`;

    if (mode === 'code_generation') {
      systemInstruction += ` The user specifically wants an HTML file generated. Provide the complete code block cleanly.`;
    }

    const chatHistory = (history || []).map((msg: { role: string; content: string }) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    // Use Gemini 2.5 Flash or 1.5 Flash via @google/genai
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        ...chatHistory,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || "जी, मैंने सुन लिया! मैं आपकी कैसे मदद करूँ?";
    
    // Check if code was generated
    let generatedCode = null;
    const htmlMatch = replyText.match(/```html([\s\S]*?)```/);
    if (htmlMatch && htmlMatch[1]) {
      generatedCode = htmlMatch[1].trim();
    } else {
      const codeMatch = replyText.match(/```(?:xml|svg|jsx|tsx)?([\s\S]*?)```/);
      if (codeMatch && codeMatch[1]) {
        generatedCode = codeMatch[1].trim();
      }
    }

    res.json({
      reply: replyText,
      code: generatedCode
    });

  } catch (err: any) {
    console.error('Error in /api/tara:', err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// Vite dev middleware integration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tara AI Assistant running on port ${PORT}`);
  });
}

startServer();
