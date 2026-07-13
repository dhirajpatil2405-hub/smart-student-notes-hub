// Supabase Edge Function — send-digest
// Sends the signed-in user a summary email of their notebook stats
// using Resend. Keeps the RESEND_API_KEY server-side only.

import { corsHeaders, requireUser } from '../_shared/utils.ts'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const user = await requireUser(req)

    const { to, name, stats } = await req.json()
    const recipient = to || user.email
    if (!recipient) throw new Error('No recipient email available')

    const resendKey = Deno.env.get('RESEND_API_KEY')
    if (!resendKey) throw new Error('RESEND_API_KEY is not set on the server')

    const from = Deno.env.get('RESEND_FROM') ?? 'Marginly <onboarding@resend.dev>'

    const html = `
      <div style="font-family: Georgia, serif; max-width: 480px; margin: 0 auto; color: #161F2B;">
        <p style="font-family: monospace; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #B0553A;">Marginly digest</p>
        <h1 style="font-size: 24px; margin: 8px 0 16px;">Hi ${name || 'there'}, here's your notebook</h1>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #eee;">Total notes</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #eee; text-align: right; font-weight: bold;">${stats?.total ?? 0}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #eee;">Subjects covered</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #eee; text-align: right; font-weight: bold;">${stats?.subjects ?? 0}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0;">AI summaries generated</td>
            <td style="padding: 10px 0; text-align: right; font-weight: bold;">${stats?.summarized ?? 0}</td>
          </tr>
        </table>
        <p style="font-size: 13px; color: #555;">Keep the streak going — open Marginly to add today's notes.</p>
      </div>
    `

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        subject: 'Your Marginly notes digest',
        html,
      }),
    })

    if (!resendRes.ok) {
      const errText = await resendRes.text()
      throw new Error(`Resend API error: ${errText}`)
    }

    const data = await resendRes.json()

    return new Response(JSON.stringify({ ok: true, id: data.id }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
