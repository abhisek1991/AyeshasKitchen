import { useEffect, useState } from 'react'
const asset = (name) => `/assets/${name}`

function Reveal({ children, className = '' }) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal:not(.is-visible)')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return <div className={`reveal ${className}`}>{children}</div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Ayesha's Kitchen home" onClick={close}>
        <img className="brand-logo" src={asset('ayesha-logo-clean.png')} alt="Ayesha's Kitchen" />
      </a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen((value) => !value)}>
        <span /><span />
      </button>
      <nav className={`main-nav ${open ? 'is-open' : ''}`} id="main-nav" aria-label="Main navigation">
        <a href="#home" onClick={close}>Home</a>
        <a href="#story" onClick={close}>Our story</a>
        <a href="#menu" onClick={close}>Menu</a>
        <a href="#contact" onClick={close}>Contact</a>
        <a className="nav-cta" href="#kits" onClick={close}>View menu <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#home" aria-label="Ayesha's Kitchen home"><img className="brand-logo" src={asset('ayesha-logo-clean.png')} alt="Ayesha's Kitchen" /></a>
      <p>Comforting meals, made together.</p>
      <div className="footer-links"><a href="#story">Our story</a><a href="#menu">Menu</a><a href="#contact">Get in touch</a></div>
      <small>GST Legal Name: JYOTIRANJAN PATRA · © {new Date().getFullYear()} Ayesha's Kitchen</small>
    </footer>
  )
}

function Home() {
  return (
    <section className="home-section">
      <section className="hero">
        <Reveal className="hero-copy">
          <p className="eyebrow"><span /> RESTAURANT IN RASULGARH, BHUBANESWAR</p>
          <h1>Biryani &amp; Chinese<br />food in <em>Rasulgarh.</em></h1>
          <p className="hero-intro">Searching for the best restaurant near Rasulgarh, Bhubaneswar? Visit Ayesha's Kitchen for biryani and Chinese food, near Bomikhal, Palasuni, Jharapada, Laxmisagar, Pandra and GGP Colony.</p>
          <div className="hero-actions"><a className="button button-primary" href="#kits">Explore our menu <span aria-hidden="true">→</span></a><a className="text-link" href="#story">Meet Ayesha <span aria-hidden="true">↗</span></a></div>
          <div className="hero-note"><span className="note-stars" aria-label="Five stars">★★★★★</span><span>Made fresh. Shared with love.</span></div>
        </Reveal>
        <Reveal className="hero-visual">
          <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85" alt="A home cook preparing a fresh meal in a bright kitchen" fetchPriority="high" decoding="async" />
          <div className="image-caption"><span className="caption-icon">✳</span><span><b>Cook something lovely</b><small>Our kitchen to yours</small></span></div>
          <span className="hero-side-note">FRESH FROM OUR KITCHEN · 01</span>
        </Reveal>
      </section>

      <Reveal className="intro-band section-pad">
        <p className="eyebrow">A WARM WELCOME</p>
        <p className="intro-statement">The best meals aren't just eaten.<br /><em>They're remembered.</em></p>
        <p className="intro-detail">Find home-style Indian and Chinese favorites, freshly prepared at our Rasulgarh kitchen.</p>
      </Reveal>

      <section className="kits-section section-pad" id="kits">
        <Reveal className="section-heading"><div><p className="eyebrow">FRESH FROM OUR RASULGARH KITCHEN</p><h2>Find your new<br /><em>family favorite.</em></h2></div><a className="text-link desktop-link" href="#menu">See full menu <span aria-hidden="true">↗</span></a></Reveal>
        <div className="kit-grid">
          <article className="kit-item reveal"><a className="kit-image" href="#kits"><img src={asset('biryani.jpg')} alt="Biryani served with lemon and fresh garnish" loading="lazy" decoding="async" /><span className="kit-number">01</span></a><div className="kit-meta"><div><h3>Biryani</h3><p>Fragrant basmati rice with aromatic spices.</p></div></div></article>
          <article className="kit-item reveal"><a className="kit-image" href="#kits"><img src={asset('paneer-butter-masala.jpg')} alt="Paneer butter masala with cream and fresh herbs" loading="lazy" decoding="async" /><span className="kit-number">02</span></a><div className="kit-meta"><div><h3>Paneer Butter Masala</h3><p>Paneer in a rich, creamy tomato gravy.</p></div></div></article>
          <article className="kit-item reveal"><a className="kit-image" href="#noodles"><img src={asset('chinese-noodles.jpg')} alt="Chinese-style stir-fried noodles with vegetables" loading="lazy" decoding="async" /><span className="kit-number">03</span></a><div className="kit-meta"><div><h3>Chinese Noodles</h3><p>Wok-tossed noodles with crisp vegetables.</p></div></div></article>
        </div>
        <a className="text-link mobile-link" href="#menu">See full menu <span aria-hidden="true">↗</span></a>
      </section>

      <section className="how-section section-pad">
        <Reveal className="how-image"><img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=85" alt="Hands preparing fresh ingredients together" loading="lazy" decoding="async" /></Reveal>
        <Reveal className="how-copy"><p className="eyebrow">A GOOD MEAL, THREE EASY STEPS</p><h2>From our kitchen<br />to <em>your table.</em></h2><ol className="steps"><li><span>01</span><div><h3>Pick what sounds good</h3><p>Browse our menu and choose your favorite dishes.</p></div></li><li><span>02</span><div><h3>Freshly prepared</h3><p>Our kitchen prepares your order with care.</p></div></li><li><span>03</span><div><h3>Make it a moment</h3><p>Enjoy comforting food from Ayesha's Kitchen.</p></div></li></ol><a className="button button-outline" href="#menu">View our menu <span aria-hidden="true">→</span></a></Reveal>
      </section>

      <Reveal className="quote-section section-pad"><span className="quote-mark">“</span><blockquote>It felt like having someone in the kitchen with me. Dinner was easy, and everyone came back for seconds.</blockquote><p className="quote-credit">MAYA R. <span>·</span> AYESHA'S KITCHEN HOME COOK</p></Reveal>
      <Reveal className="closing-cta"><div><p className="eyebrow">YOUR TABLE IS WAITING</p><h2>Let's make something<br /><em>good together.</em></h2></div><a className="button button-light" href="#kits">Browse our menu <span aria-hidden="true">→</span></a></Reveal>
    </section>
  )
}

function Story() {
  return (
    <section id="story">
      <section className="page-hero has-image"><img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80" alt="A sunlit kitchen ready for cooking" loading="lazy" decoding="async" /><Reveal className="page-hero-copy"><p className="eyebrow">A PLACE AT OUR TABLE</p><h2>Good food starts<br />with <em>feeling at home.</em></h2><p>We believe a home-cooked meal can turn an ordinary evening into something worth gathering for.</p></Reveal></section>
      <section className="content-section section-pad"><div className="story-grid"><Reveal className="story-image"><img src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=80" alt="Fresh produce and ingredients laid out for a meal" loading="lazy" decoding="async" /></Reveal><Reveal className="story-copy"><p className="eyebrow">A NOTE FROM AYESHA</p><h2>Comfort is a<br /><em>recipe we share.</em></h2><p>Some of my favorite memories begin in the kitchen: sleeves rolled up, something simmering, and one more chair pulled up to the table.</p><p>I started Ayesha's Kitchen to bring that feeling to Rasulgarh. Our kitchen prepares comforting favorites, from biryani and curries to noodles and rolls, for a satisfying meal any day.</p><p>Every recipe is made to be welcoming, flexible, and worth passing around. That's our kind of good food.</p><a className="text-link" href="#menu">See what's cooking <span aria-hidden="true">→</span></a></Reveal></div></section>
      <section className="value-band section-pad"><Reveal><span>01</span><h3>Fresh, always</h3><p>Freshly prepared dishes made with ingredients chosen for flavor.</p></Reveal><Reveal><span>02</span><h3>Made for real life</h3><p>A varied menu of familiar Indian and Chinese favorites.</p></Reveal><Reveal><span>03</span><h3>Better together</h3><p>Comforting meals to enjoy and share around the table.</p></Reveal></section>
      <Reveal className="closing-cta"><div><p className="eyebrow">COME ON IN</p><h2>There’s always room<br /><em>for one more.</em></h2></div><a className="button button-light" href="#contact">Say hello <span aria-hidden="true">→</span></a></Reveal>
    </section>
  )
}

const menuSections = [
  { id: 'noodles', title: 'Noodles and ramen', image: '/assets/chinese-noodles.jpg', alt: 'Noodles and ramen', items: [['Veg Noodles', '₹89'], ['Veg-Mix Noodles', '₹109'], ['Egg Noodles', '₹99'], ['Egg-Chicken Noodles', '₹139'], ['Mix Non-Veg Noodles', '₹159'], ['Veg Ramen', '₹269'], ['Non-Veg Ramen', '₹329']] },
  { id: 'rolls', title: 'Rolls and parathas', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85', alt: 'Fresh rolls and parathas', items: [['Veg Roll', '₹99'], ['Paneer Roll', '₹109'], ['Mushroom Roll', '₹109'], ['Veg-Mix Roll', '₹139'], ['Egg Roll', '₹89'], ['Double Egg Roll', '₹99'], ['Egg-Chicken Roll', '₹109'], ['Double Egg Chicken Roll', '₹139'], ['Plain Chicken Roll', '₹99'], ['Dragon Chicken Roll', ''], ['Lachha Paratha', '₹49'], ['Egg Paratha', '₹59']] },
  { id: 'snacks', title: 'Pakodas and snacks', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85', alt: 'Pakodas and Indian snacks', items: [['Paneer Pakoda', '₹109'], ['Mushroom Pakoda', '₹109'], ['Corn Fry', '₹89'], ['Egg Pakoda (3pc)', '₹89'], ['Chicken Pakoda', '₹109'], ['Popcorn Chicken', '₹139'], ['Chicken Lollipop', '₹139'], ['Fish Fingers', '₹139']] },
  { id: 'soups', title: 'Soups', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', alt: 'Vegetarian and chicken soups', items: [['Veg Hot & Sour Soup', '₹109'], ['Veg Sweet Corn Soup', '₹109'], ['Veg Manchow Soup', '₹109'], ['Chicken Hot & Sour Soup', '₹109'], ['Chicken Manchow Soup', '₹109'], ['Mutton Shorba', '₹199']] },
  { id: 'chicken', title: 'Chicken, mutton and seafood', image: '/assets/paneer-butter-masala.jpg', alt: 'Chicken, mutton and seafood curry', items: [['Chicken Fry', 'Half ₹199 · Full ₹239'], ['Chicken Masala', 'Half ₹199 · Full ₹239'], ['Chicken Butter Masala', 'Half ₹199 · Full ₹239'], ['Chilly Chicken', 'Half ₹139 · Full ₹199'], ['Chicken 65', 'Half ₹139 · Full ₹199'], ['Garlic Chicken', 'Half ₹139 · Full ₹199'], ['Chicken Tikka Masala', 'Half ₹209 · Full ₹269'], ['Dragon Chicken', 'Half ₹159'], ['Mutton Fry', 'Half ₹329 · Full ₹359'], ['Mutton Masala', 'Half ₹329 · Full ₹399'], ['Prawn Fry', 'Half ₹399 · Full ₹459'], ['Prawn Masala', 'Half ₹399 · Full ₹459'], ['Chilly Prawn', 'Half ₹399 · Full ₹459'], ['Chilly Fish', 'Half ₹199 · Full ₹269']] },
  { id: 'tikka', title: 'Tikka and tandoori', image: '/assets/biryani.jpg', alt: 'Tikka and tandoori meal', items: [['Paneer Tikka', '₹209'], ['Mushroom Tikka', '₹209'], ['Chicken Tikka', '₹159'], ['Malai Chicken Tikka', '₹159'], ['Hariyali Chicken Tikka', '₹159'], ['Tandoori Chicken (1 PC)', '₹159'], ['Tandoori Chicken (2 PC)', '₹289']] },
]

function Menu() {
  return (
    <section id="menu">
      <section className="page-hero"><Reveal className="page-hero-copy"><p className="eyebrow">FRESH FOOD IN RASULGARH</p><h2>Good food,<br />right in <em>Bhubaneswar.</em></h2><p>Visit Ayesha's Kitchen for Indian and Chinese favorites, freshly prepared in Rasulgarh.</p></Reveal></section>
      <section className="content-section section-pad" id="kits">      <div className="menu-intro reveal"><div><p className="eyebrow">PICK YOUR KIND OF COMFORT</p><h2>On the menu.</h2></div><p>Craving biryani or Chinese food? Explore our Rasulgarh menu, with prices and portion options. We're near Bomikhal, Palasuni, Jharapada, Laxmisagar, Pandra and GGP Colony.</p></div>
        <div className="service-list">{menuSections.map((section) => (
          <article className="service-card reveal" id={section.id} key={section.id}>
            <img src={section.image} alt={section.alt} loading="lazy" decoding="async" />
            <div className="service-card-body"><h3>{section.title}</h3><ul className="menu-items">{section.items.map(([name, price]) => <li key={name}><span>{name}</span><strong>{price}</strong></li>)}</ul></div>
          </article>
        ))}</div>
      </section>
      <section className="included section-pad"><h2 className="reveal">Fresh favorites.<br /><em>Made with care.</em></h2><ul className="reveal"><li>Indian and Chinese dishes</li><li>Biryani, curries, noodles and rolls</li><li>Vegetarian and non-vegetarian choices</li><li>Menu prices listed clearly</li><li>Find us in Rasulgarh, Bhubaneswar</li><li>Call us with menu questions</li></ul></section>
      <Reveal className="closing-cta"><div><p className="eyebrow">NEED HELP CHOOSING?</p><h2>We'd love to help<br /><em>you find a favorite.</em></h2></div><a className="button button-light" href="#contact">Talk to our kitchen <span aria-hidden="true">→</span></a></Reveal>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact">
      <section className="page-hero"><Reveal className="page-hero-copy"><p className="eyebrow">WE'RE RIGHT HERE IN RASULGARH</p><h2>Pull up a chair.<br /><em>Let's talk.</em></h2><p>Questions about our menu, ingredients, takeaway, or directions? Send a note to our kitchen.</p></Reveal></section>
      <section className="content-section section-pad">
        <div className="contact-layout">
          <Reveal className="contact-details"><p className="eyebrow">GET IN TOUCH</p><h2>We'd love to<br /><em>hear from you.</em></h2><p>Our kitchen team can help with menu questions, ingredients, takeaway, and directions to Ayesha's Kitchen in Rasulgarh.</p><div className="contact-item"><span>PHONE</span><a href="tel:+919853334992">+91 9853334992</a></div><div className="contact-item"><span>EMAIL</span><a href="mailto:ayeshaskitchen1511@gmail.com">ayeshaskitchen1511@gmail.com</a></div><div className="contact-item"><span>BUSINESS HOURS</span><p>Monday–Saturday: 12:00 am–11:00 pm<br />Sunday: 12:00 pm–10:00 pm</p></div><div className="contact-item"><span>ADDRESS</span><p>PLOT NO-87, NUASAHI,<br />PALASUNI CANAL ROAD,<br />NEAR PALASUNI SATSANG TEMPLE,<br />RASULGARH, BHUBANESWAR, ODISHA</p></div></Reveal>
          <form className="contact-form reveal" action="https://formsubmit.co/ayeshaskitchen1511@gmail.com" method="POST">
            <input type="hidden" name="_subject" value="New Ayesha's Kitchen contact note" />
            <div className="form-field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required /></div>
            <div className="form-field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
            <div className="form-field full"><label htmlFor="topic">What can we help with?</label><select id="topic" name="topic"><option>Menu or takeaway question</option><option>Ingredients and allergens</option><option>Finding our restaurant</option><option>Something else</option></select></div>
            <div className="form-field full"><label htmlFor="message">Your message</label><textarea id="message" name="message" required /></div>
            <button className="button button-primary form-submit" type="submit">Send your note <span aria-hidden="true">→</span></button>
            <p className="form-status" aria-live="polite" />
          </form>
        </div>
        <div className="contact-map reveal"><div className="contact-map-heading"><div><p className="eyebrow">COME VISIT US</p><h2>Find our kitchen.</h2></div><a className="text-link" href="https://maps.app.goo.gl/PC21H6Zb7NTWR921A" target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a></div><iframe title="Map showing Ayesha's Kitchen at the provided Rasulgarh coordinates" src="https://www.google.com/maps?q=20.297392%2C85.863709&z=17&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div className="contact-map-details"><div><h3>Ayesha's Kitchen</h3><p>PLOT NO-87, NUASAHI, PALASUNI CANAL ROAD,<br />NEAR PALASUNI SATSANG TEMPLE,<br />RASULGARH, BHUBANESWAR, ODISHA</p></div><a className="text-link" href="https://maps.app.goo.gl/PC21H6Zb7NTWR921A" target="_blank" rel="noopener noreferrer">View location <span aria-hidden="true">↗</span></a></div></div>
      </section>
      <Reveal className="closing-cta"><div><p className="eyebrow">A GOOD PLACE TO START</p><h2>See what's cooking<br /><em>this week.</em></h2></div><a className="button button-light" href="#kits">Browse our menu <span aria-hidden="true">→</span></a></Reveal>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main id="home">
        <Home />
        <Story />
        <Menu />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
