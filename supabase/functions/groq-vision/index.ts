// Supabase Edge Function — groq-vision
// Takes a base64-encoded image (a photo of a whiteboard, textbook page,
// or handwritten sheet) and returns extracted text using a Groq vision
// model, plus a suggested title for the resulting note.

import { corsHeaders, requireUser } from '../_shared/utils.ts'

const GROQ_VISION_MODEL =
  Deno.env.get('GROQ_VISION_MODEL') ?? 'llama-3.2-11b-vision-preview'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    await requireUser(req)

    const { imageBase64, mimeType } = await req.json()
    if (!imageBase64) {
      return new Response(JSON.stringify({ error: 'imageBase64 is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const groqKey = Deno.env.get('GROQ_API_KEY')
    if (!groqKey) throw new Error('GROQ_API_KEY is not set on the server')

    const dataUrl = `data:${mimeType || 'image/jpeg'};base64,${imageBase64}`

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${groqKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: GROQ_VISION_MODEL,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text:
                  'Transcribe all readable text from this image of student notes exactly as written. ' +
                  'Then on a new final line write "TITLE: " followed by a short 3-6 word title for these notes. ' +
                  'Do not add commentary, only the transcription and the title line.',
              },
              { type: 'image_url', image_url: { url: dataUrl } },
            ],
          },
        ],
        temperature: 0.1,
        max_tokens: 1200,
      }),
    })

    if (!groqRes.ok) {
      const errText = await groqRes.text()
      throw new Error(`Groq Vision API error: ${errText}`)
    }

    const data = await groqRes.json()
    const raw = data.choices?.[0]?.message?.content?.trim() ?? ''

    const titleMatch = raw.match(/TITLE:\s*(.+)$/im)
    const suggestedTitle = titleMatch ? titleMatch[1].trim() : 'Scanned note'
    const text = raw.replace(/TITLE:\s*.+$/im, '').trim()

    return new Response(JSON.stringify({ text, suggestedTitle }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
