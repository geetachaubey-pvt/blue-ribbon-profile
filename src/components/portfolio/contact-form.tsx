import { useState, type FormEvent } from 'react';
import { Send, LoaderCircle, CircleCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { contactSchema } from '@/lib/portfolio';

export function ContactForm() {
 const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
 const [error, setError] = useState('');
 async function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form));
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) { setError('Please check your details. Your message needs at least 10 characters.'); setStatus('error'); return; }
  if (values['website']) { setStatus('success'); return; }
  setStatus('sending');
  try {
   const { error: insertError } = await supabase.from('contact_messages').insert(parsed.data);
   if (insertError) throw insertError;
   form.reset(); setStatus('success');
  } catch (failure) {
   setError(failure && typeof failure === 'object' && 'message' in failure && String(failure.message).includes('wait a minute') ? 'Please wait a minute before sending another message.' : 'Your message could not be saved. Please try again.');
   setStatus('error');
  }
 }
 return <form className="contact-form" onSubmit={submit}>
  <div className="form-pair"><div><label htmlFor="name">Your name</label><input id="name" className="field" name="name" placeholder="Full name" required minLength={2} maxLength={100} autoComplete="name" /></div><div><label htmlFor="email">Email address</label><input id="email" className="field" type="email" name="email" placeholder="you@example.com" required maxLength={254} autoComplete="email" /></div></div>
  <div><label htmlFor="subject">Subject</label><input id="subject" className="field" name="subject" placeholder="What would you like to discuss?" required minLength={2} maxLength={200} /></div>
  <div><label htmlFor="message">Message</label><textarea id="message" className="field min-h-32 resize-y" name="message" placeholder="Tell me a little about your opportunity or idea…" required minLength={10} maxLength={5000} /></div>
  <div className="hidden" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" aria-label="Website" /></div>
  <div><Button size="lg" type="submit" disabled={status === 'sending'}>{status === 'sending' ? <LoaderCircle className="animate-spin" /> : <Send />} {status === 'sending' ? 'Sending…' : 'Send Message'}</Button></div>
  {status === 'success' && <p role="status" className="flex items-center gap-2 text-sm text-success"><CircleCheck size={18} />Thank you! Your message has been saved.</p>}
  {status === 'error' && <p role="alert" className="text-sm text-destructive">{error}</p>}
 </form>;
}
