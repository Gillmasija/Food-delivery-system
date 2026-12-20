import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }
  return <section className="container page-wrap"><div className="page-intro"><span className="eyebrow">We’re all ears</span><h1>Say hello.</h1><p>Question, idea, or just want to talk food? We’d love to hear from you.</p></div><div className="contact-layout"><div className="contact-info"><div className="contact-card"><span><Phone /></span><div><h3>Give us a ring</h3><a href="tel:+254700123456">+254 700 123 456</a><small>Mon–Sat, 8am–8pm EAT</small></div></div><div className="contact-card"><span><Mail /></span><div><h3>Drop us a line</h3><a href="mailto:hello@foodexpress.co.ke">hello@foodexpress.co.ke</a><small>We’ll get back to you soon.</small></div></div><div className="contact-card"><span><MapPin /></span><div><h3>Our neighbourhood</h3><strong>Westlands, Nairobi, Kenya</strong><small>Made with love in Nairobi.</small></div></div><div className="contact-note"><strong>Quick note</strong><p>This website is a frontend-only demo. Contact details and form submissions are sample interactions.</p></div></div><form className="contact-form panel" onSubmit={handleSubmit}><h2>Send us a message</h2><p>Fill in the form and we’ll be in touch.</p><label className="field">Your name<input required minLength="2" name="name" placeholder="How should we call you?" /></label><label className="field">Email address<input required type="email" name="email" placeholder="you@example.com" /></label><label className="field">What’s on your mind?<textarea name="message" rows="5" minLength="10" required placeholder="Tell us a little more..." /></label>{submitted && <p className="form-success" role="status">Thanks for reaching out! Your demo message has been received.</p>}<button className="btn btn-primary" type="submit">Send message <Send size={16} /></button></form></div></section>
}
