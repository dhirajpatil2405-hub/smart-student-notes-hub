import { supabase } from './supabaseClient'

/**
 * All AI + email calls go through Supabase Edge Functions so that the
 * Groq and Resend API keys never touch the browser. Each function call
 * automatically forwards the current user's auth token.
 */
async function invoke(fnName, body) {
  const { data, error } = await supabase.functions.invoke(fnName, { body })
  if (error) throw error
  return data
}

// Summarize a note's text content into a short study summary + flashcard-style bullets
export function summarizeNote({ title, content }) {
  return invoke('groq-summarize', { title, content })
}

// Extract text from a photographed / scanned page of handwritten or printed notes
export function extractTextFromImage({ imageBase64, mimeType }) {
  return invoke('groq-vision', { imageBase64, mimeType })
}

// Email the signed-in user a digest of their notes via Resend
export function sendDigestEmail({ to, name, stats }) {
  return invoke('send-digest', { to, name, stats })
}
