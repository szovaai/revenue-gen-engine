import * as React from 'react'
import { render } from '@react-email/components'
import { createClient } from '@supabase/supabase-js'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { TEMPLATES } from '@/lib/email-templates/registry'

const SITE_NAME = 'ClickAdMedia'
const SENDER_DOMAIN = 'notify.clickadmedia.co'
const FROM_DOMAIN = 'notify.clickadmedia.co'
const TEMPLATE_NAME = 'project-inquiry'

const inputSchema = z.object({
  name: z.string().trim().min(1).max(120),
  business: z.string().trim().min(1).max(160),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(3).max(40),
  trade: z.string().trim().min(1).max(80),
  website: z.string().trim().max(255).optional().default(''),
  pkg: z.string().trim().min(1).max(80),
  budget: z.string().trim().max(60).optional().default(''),
  details: z.string().trim().min(1).max(3000),
  serviceArea: z.string().trim().max(160).optional().default(''),
  challenge: z.string().trim().max(200).optional().default(''),
})

function generateToken(): string {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('')
}

export const Route = createFileRoute('/api/public/project-inquiry')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
        const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
        if (!supabaseUrl || !supabaseServiceKey) {
          return Response.json({ error: 'Server configuration error' }, { status: 500 })
        }

        let parsed
        try {
          parsed = inputSchema.parse(await request.json())
        } catch (err) {
          return Response.json({ error: 'Invalid input', details: (err as Error).message }, { status: 400 })
        }

        const supabase = createClient(supabaseUrl, supabaseServiceKey)
        const template = TEMPLATES[TEMPLATE_NAME]
        const effectiveRecipient = template.to!
        const messageId = crypto.randomUUID()
        const idempotencyKey = `project-inquiry-${parsed.email.toLowerCase()}-${Date.now()}`

        // Suppression check
        const { data: suppressed } = await supabase
          .from('suppressed_emails')
          .select('id')
          .eq('email', effectiveRecipient.toLowerCase())
          .maybeSingle()
        if (suppressed) {
          return Response.json({ success: true })
        }

        // Unsubscribe token (reuse or create)
        const normalized = effectiveRecipient.toLowerCase()
        let unsubscribeToken: string
        const { data: existing } = await supabase
          .from('email_unsubscribe_tokens')
          .select('token, used_at')
          .eq('email', normalized)
          .maybeSingle()
        if (existing && !existing.used_at) {
          unsubscribeToken = existing.token
        } else {
          unsubscribeToken = generateToken()
          await supabase
            .from('email_unsubscribe_tokens')
            .upsert({ token: unsubscribeToken, email: normalized }, { onConflict: 'email', ignoreDuplicates: true })
          const { data: stored } = await supabase
            .from('email_unsubscribe_tokens')
            .select('token')
            .eq('email', normalized)
            .maybeSingle()
          if (stored?.token) unsubscribeToken = stored.token
        }

        const element = React.createElement(template.component, parsed)
        const html = await render(element)
        const text = await render(element, { plainText: true })
        const subject = typeof template.subject === 'function' ? template.subject(parsed) : template.subject

        await supabase.from('email_send_log').insert({
          message_id: messageId,
          template_name: TEMPLATE_NAME,
          recipient_email: effectiveRecipient,
          status: 'pending',
        })

        const { error: enqueueError } = await supabase.rpc('enqueue_email', {
          queue_name: 'transactional_emails',
          payload: {
            message_id: messageId,
            to: effectiveRecipient,
            from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
            sender_domain: SENDER_DOMAIN,
            subject,
            html,
            text,
            purpose: 'transactional',
            label: TEMPLATE_NAME,
            idempotency_key: idempotencyKey,
            unsubscribe_token: unsubscribeToken,
            reply_to: parsed.email,
            queued_at: new Date().toISOString(),
          },
        })

        if (enqueueError) {
          console.error('Failed to enqueue project inquiry', enqueueError)
          await supabase.from('email_send_log').insert({
            message_id: messageId,
            template_name: TEMPLATE_NAME,
            recipient_email: effectiveRecipient,
            status: 'failed',
            error_message: 'Failed to enqueue email',
          })
          return Response.json({ error: 'Failed to send' }, { status: 500 })
        }

        // Optional hand-off to the CRM. Does nothing until CRM_WEBHOOK_URL is set, and a
        // CRM failure never fails the request: the owner email above is the record.
        const crmUrl = process.env['CRM_WEBHOOK_URL']
        if (crmUrl) {
          try {
            const crmRes = await fetch(crmUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                source: 'clickadmedia.co',
                type: parsed.pkg === 'Free Growth Audit' ? 'growth_audit' : parsed.pkg === '14-Day Growth Trial' ? 'growth_trial' : 'inquiry',
                submittedAt: new Date().toISOString(),
                contact: { name: parsed.name, email: parsed.email, phone: parsed.phone },
                business: { name: parsed.business, industry: parsed.trade, serviceArea: parsed.serviceArea, website: parsed.website },
                service: parsed.pkg,
                challenge: parsed.challenge,
                details: parsed.details,
              }),
              signal: AbortSignal.timeout(4000),
            })
            if (!crmRes.ok) console.error('CRM hand-off rejected', crmRes.status)
          } catch (err) {
            console.error('CRM hand-off failed', err)
          }
        }

        return Response.json({ success: true })
      },
    },
  },
})
