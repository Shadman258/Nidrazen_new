import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Leaf, ShieldCheck, Truck, Gift, Moon, Coffee, FlaskConical, CheckCircle2, Star, ShoppingCart, Menu, X, PackageCheck } from 'lucide-react';
import './styles.css';

const WHATSAPP_PHONE = '91XXXXXXXXXX'; // Replace with your WhatsApp number, example: 919876543210

const kitItems = [
  {
    title: 'Herbal Sleep Tea',
    quantity: '30 Tea Bags',
    description: 'A calming blend of Chamomile, Tulsi and Ashwagandha to relax your mind and improve sleep quality.',
    icon: '🍵'
  },
  {
    title: 'Lavender Oil',
    quantity: '10 ml',
    description: 'Pure lavender essential oil to reduce stress, anxiety and support deep relaxation before sleep.',
    icon: '💜'
  },
  {
    title: 'Premium Eye Mask',
    quantity: '1 Pc',
    description: 'Soft and comfortable light-blocking mask for deeper, uninterrupted sleep.',
    icon: '🌙'
  }
];

const plans = [
  {
    id: 'one-kit',
    name: '1 Kit',
    price: 699,
    badge: 'Starter Ritual',
    features: ['1 Complete Sleep Kit', 'Free Shipping', 'Secure Packaging'],
    popular: false
  },
  {
    id: 'two-kit',
    name: '2 Kit',
    price: 999,
    badge: 'Best Value',
    features: ['2 Complete Sleep Kits', 'Free Shipping', 'Secure Packaging', 'You Save ₹399'],
    popular: true
  }
];

function orderWhatsApp(product) {
  const message = `Hello, mujhe ${product} order karna hai. Please details share karein.`;
  window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`, '_blank');
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ['Home', '#home'],
    ['Kits', '#kits'],
    ['Inside Kit', '#inside'],
    ['Benefits', '#benefits'],
    ['Contact', '#contact']
  ];

  return (
    <header className="header">
      <a href="#home" className="brand" aria-label="NidraZen Home">
        <span className="brand-mark">N</span>
        <span>Nidra<span>Zen</span></span>
      </a>

      <nav className="desktop-nav">
        {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </nav>

      <button className="nav-order" onClick={() => orderWhatsApp('NidraZen Sleep Kit')}>Order Now</button>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {open && (
        <nav className="mobile-nav">
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <button onClick={() => orderWhatsApp('NidraZen Sleep Kit')}>Order on WhatsApp</button>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="eyebrow"><Leaf size={18} /> 100% Natural Sleep Ritual</p>
        <h1>Sleep Naturally. <br />Live Better.</h1>
        <p className="hero-text">A complete natural sleep kit with herbal sleep tea, lavender oil and premium eye mask for deep, restful sleep.</p>
        <div className="hero-actions">
          <button onClick={() => orderWhatsApp('1 Kit - ₹699')} className="primary-btn"><ShoppingCart size={18} /> Buy 1 Kit ₹699</button>
          <a href="#kits" className="secondary-btn">View Offers</a>
        </div>
        <div className="trust-row">
          <span><ShieldCheck size={18} /> Safe</span>
          <span><Truck size={18} /> Free Shipping</span>
          <span><Moon size={18} /> Better Sleep</span>
        </div>
      </div>
      <div className="hero-image-card">
        <img src="/nidrazen-kit.jpeg" alt="NidraZen natural sleep kit product box" />
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="kits" className="section pricing-section">
      <div className="section-heading">
        <p className="eyebrow centered"><Leaf size={18} /> Complete Natural Ritual</p>
        <h2>Choose Your Sleep Kit</h2>
        <p>Simple pricing, premium packaging, and WhatsApp based quick ordering.</p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <article key={plan.id} className={`price-card ${plan.popular ? 'popular' : ''}`}>
            <div className="price-badge">{plan.name} {plan.popular && <span>Best Value</span>}</div>
            <p className="small-label">{plan.badge}</p>
            <div className="price">₹{plan.price}</div>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}><CheckCircle2 size={18} /> {feature}</li>
              ))}
            </ul>
            <button onClick={() => orderWhatsApp(`${plan.name} - ₹${plan.price}`)}>
              Order {plan.name}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function InsideKit() {
  const [selected, setSelected] = useState(kitItems[0]);
  return (
    <section id="inside" className="section inside-section">
      <div className="section-heading">
        <p className="script-title">What's Inside The Kit?</p>
        <h2>Everything You Need For Restful Sleep</h2>
      </div>
      <div className="inside-grid">
        {kitItems.map((item) => (
          <button key={item.title} onClick={() => setSelected(item)} className={`kit-item ${selected.title === item.title ? 'active' : ''}`}>
            <span className="kit-icon">{item.icon}</span>
            <strong>{item.title}</strong>
            <small>{item.quantity}</small>
          </button>
        ))}
      </div>
      <div className="detail-panel">
        <span className="kit-icon large">{selected.icon}</span>
        <div>
          <h3>{selected.title}</h3>
          <p className="quantity">{selected.quantity}</p>
          <p>{selected.description}</p>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const benefits = [
    { icon: <Leaf />, title: '100% Natural & Safe', text: 'Made with calming natural ingredients inspired by Ayurveda.' },
    { icon: <FlaskConical />, title: 'No Added Preservatives', text: 'Clean daily ritual without unnecessary chemicals.' },
    { icon: <Coffee />, title: 'Caffeine Free', text: 'Perfect for night routine and relaxation before bed.' },
    { icon: <PackageCheck />, title: 'Secure Packaging', text: 'Premium kit packaging designed for gifting and personal use.' }
  ];
  return (
    <section id="benefits" className="benefits">
      {benefits.map((b) => (
        <div className="benefit" key={b.title}>
          <span>{b.icon}</span>
          <div>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

function Reviews() {
  return (
    <section className="section reviews">
      <div className="section-heading">
        <h2>Customer Reviews</h2>
        <p>Realistic demo reviews for your landing page.</p>
      </div>
      <div className="review-grid">
        {['Better sleep from the first week. The tea tastes very calming.', 'Beautiful packaging and the eye mask quality feels premium.', 'The 2-kit combo is best value. Ordered directly on WhatsApp.'].map((review, i) => (
          <div className="review" key={review}>
            <div className="stars">{Array.from({ length: 5 }).map((_, idx) => <Star key={idx} size={16} fill="currentColor" />)}</div>
            <p>“{review}”</p>
            <strong>Verified Buyer {i + 1}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const canSubmit = useMemo(() => form.name.trim() && form.phone.trim(), [form]);

  const submit = (e) => {
    e.preventDefault();
    const msg = `Hello, my name is ${form.name}. Phone: ${form.phone}. ${form.message || 'I want to know more about NidraZen Sleep Kit.'}`;
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="contact" className="section contact-section">
      <div>
        <p className="eyebrow"><Gift size={18} /> Better Sleep Today, Better Tomorrow.</p>
        <h2>Ready to Order?</h2>
        <p>Click any order button or fill this quick form. It will open WhatsApp with your message.</p>
      </div>
      <form onSubmit={submit} className="contact-form">
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
        <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone number" />
        <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Message / product enquiry" />
        <button disabled={!canSubmit}>Send on WhatsApp</button>
      </form>
    </section>
  );
}

function App() {
  return (
    <div>
      <Header />
      <Hero />
      <Pricing />
      <InsideKit />
      <Benefits />
      <Reviews />
      <Contact />
      <footer className="footer">© 2026 NidraZen. Sleep Naturally. Live Better.</footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
