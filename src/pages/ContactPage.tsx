import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FaDiscord, FaInstagram, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { media } from '@/data/media';
import { contactLinks } from '@/data/contact';
import { ScrollEdge } from '@/components/SiteHeader';

const contactPhoto = 'https://res.cloudinary.com/lpjkcycy/image/upload/v1798436617/IMG_1399_1jpeg.jpg';

function SocialIcon({ label }: { label: string }) {
  if (label === 'INSTAGRAM') return <FaInstagram size={26} />;
  if (label === 'X') return <FaXTwitter size={26} />;
  if (label === 'DISCORD') return <FaDiscord size={26} />;
  return <FaWhatsapp size={26} />;
}

export function ContactPage() {
  const [photoMissing, setPhotoMissing] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '');
    const email = String(form.get('email') ?? '');
    const message = String(form.get('message') ?? '');
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:Vedanshjethwa03@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className="contact-page contact-page--reference">
      <video className="contact-bg" src={media.contactVideo} muted loop autoPlay playsInline preload="metadata" />
      <div className="contact-shade" />
      <div className="contact-reference-inner">
        <section className="contact-profile">
          <h1 className="contact-reference-heading">CONTACT ME</h1>
          <div className="contact-photo">{!contactPhoto || photoMissing ? <span>VJ</span> : <img src={contactPhoto} alt="Vedansh Jethwa" style={{ objectFit: 'cover', objectPosition: 'center bottom' }} onError={() => setPhotoMissing(true)} />}</div>
          <h2 className="contact-name">VEDANSH JETHWA</h2>
          <span className="contact-role">VIDEO EDITOR / CONTENT CREATOR</span>
          <div className="contact-socials">
            {contactLinks.map((item) => <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"><span className="social-icon"><SocialIcon label={item.label} /></span><strong>{item.label === 'INSTAGRAM' ? 'Instagram' : item.label === 'DISCORD' ? 'Discord' : item.label === 'WHATSAPP' ? 'WhatsApp' : 'X'}</strong><ArrowUpRight size={17} /></a>)}
          </div>
        </section>

        <section className="contact-reachout">
          <h2 className="thank-title">THANK<br />YOU</h2>
          <p className="thank-copy">Have a story in mind? Let&apos;s make your next reel stand out.</p>
          <form className="contact-reference-form" onSubmit={submit}>
            <div className="contact-form-row"><label><span>NAME</span><input name="name" placeholder="Your name" required /></label><label><span>EMAIL</span><input name="email" type="email" placeholder="you@email.com" required /></label></div>
            <label><span>MESSAGE</span><textarea name="message" rows={3} placeholder="Tell me a little about the project..." required /></label>
            <button type="submit">OPEN EMAIL <span>↗</span></button>
          </form>
        </section>

        <footer className="contact-reference-footer"><span>03 — CONTACT</span><i /><strong>VEDANSHJETHWA53@GMAIL.COM</strong></footer>
      </div>
      <ScrollEdge label="SCROLL TO CONNECT" />
    </main>
  );
}