"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Search, Heart, Sun, Moon, Flower2, Gift, Sparkles, Menu, X, Bookmark } from "lucide-react";

const categories = [
  { name: "Good Morning", desc: "Start the day with hope and gratitude.", icon: Sun, count: "Fresh beginnings", tone: "peach" },
  { name: "Good Night", desc: "Peaceful thoughts for a restful night.", icon: Moon, count: "Sweet dreams", tone: "lavender" },
  { name: "Sunday Blessings", desc: "A little calm, faith and joy for Sunday.", icon: Flower2, count: "Sunday inspiration", tone: "sage" },
  { name: "Birthday Blessings", desc: "Meaningful wishes for someone special.", icon: Gift, count: "Celebrate someone", tone: "rose" },
  { name: "Daily Inspiration", desc: "Encouraging words for life's everyday moments.", icon: Sparkles, count: "A brighter mindset", tone: "gold" }
];

const posts = [
  { title: "Beautiful Good Morning Blessings to Start Your Day", category: "Good Morning", excerpt: "Welcome a brand-new day with gratitude, gentle encouragement and a hopeful heart.", date: "December 18, 2026", read: "5 min read", image: "morning" },
  { title: "Good Night Blessings for Peace, Comfort and Sweet Dreams", category: "Good Night", excerpt: "Share a thoughtful message that helps someone end the day feeling calm and cared for.", date: "December 17, 2026", read: "6 min read", image: "night" },
  { title: "Sunday Blessings to Bring Peace and Joy to Your Week", category: "Sunday Blessings", excerpt: "A collection of uplifting Sunday wishes, reflections and messages to share with loved ones.", date: "December 15, 2026", read: "4 min read", image: "sunday" },
  { title: "Heartfelt Birthday Blessings for Friends and Family", category: "Birthday Blessings", excerpt: "Celebrate the people you love with warm wishes filled with kindness and encouragement.", date: "December 12, 2026", read: "7 min read", image: "birthday" },
  { title: "Daily Inspirational Blessings to Keep You Going", category: "Daily Inspiration", excerpt: "Simple reminders of strength, gratitude and new possibilities for the days ahead.", date: "December 10, 2026", read: "5 min read", image: "inspire" },
  { title: "Short Good Morning Wishes to Share with Anyone", category: "Good Morning", excerpt: "Bright, easy-to-share messages for friends, family, colleagues and everyone you appreciate.", date: "December 8, 2026", read: "3 min read", image: "morning2" }
];

const articleBody: Record<string, string[]> = {
  "Beautiful Good Morning Blessings to Start Your Day": [
    "A new morning is a gentle reminder that every day brings another chance to begin with hope. Before the rush of the day starts, take a quiet moment to appreciate the people, opportunities and little joys around you.",
    "May your morning be filled with peace, your thoughts with gratitude, and your steps with confidence. May kindness find you wherever you go, and may you have the strength to meet every challenge with patience.",
    "Good morning! May today bring you reasons to smile, people who lift your spirit, and moments that remind you how much good life still holds."
  ],
  "Good Night Blessings for Peace, Comfort and Sweet Dreams": [
    "As the day comes to a close, give yourself permission to rest. You have made it through another day, and that is worth acknowledging.",
    "May the worries of today grow quieter, may your home feel peaceful, and may tomorrow arrive with fresh hope. Wishing you a restful night and sweet dreams.",
    "Good night. Let gratitude settle your heart and let tomorrow take care of itself, one moment at a time."
  ],
  "Sunday Blessings to Bring Peace and Joy to Your Week": [
    "Sunday is an invitation to slow down, reconnect with what matters and make room for peace. May this day bring rest to your mind and warmth to your home.",
    "May your Sunday be filled with meaningful moments, gentle laughter and the company of people who make life brighter. Take the goodness of today with you into the week ahead.",
    "Wishing you a beautiful Sunday filled with gratitude, hope and renewed energy."
  ],
  "Heartfelt Birthday Blessings for Friends and Family": [
    "A birthday is a wonderful opportunity to celebrate not only another year, but also the kindness, courage and joy a person brings into the lives of others.",
    "May the year ahead bring you good health, meaningful experiences, supportive people and countless reasons to smile. May your hopes keep growing and your efforts lead to beautiful things.",
    "Happy birthday! May you feel loved today and encouraged in every season that follows."
  ],
  "Daily Inspirational Blessings to Keep You Going": [
    "Some days move smoothly, while others ask more of us. Wherever today finds you, remember that progress can be quiet and still be meaningful.",
    "May you find courage for what is difficult, patience for what takes time, and gratitude for what is already good. You do not need to have every answer to take one hopeful step forward.",
    "May today remind you that small acts of kindness, steady effort and a hopeful heart can make a real difference."
  ],
  "Short Good Morning Wishes to Share with Anyone": [
    "Good morning! May your day begin with a peaceful mind and unfold with beautiful surprises.",
    "Wishing you sunshine in your thoughts, kindness in your conversations and happiness in the little moments.",
    "Rise with hope, move with purpose and remember to enjoy the journey. Have a lovely day!"
  ]
};

function slug(s: string) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }

export default function Home() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<(typeof posts)[number] | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const filtered = useMemo(() => posts.filter(p => (active === "All" || p.category === active) && `${p.title} ${p.category} ${p.excerpt}`.toLowerCase().includes(query.toLowerCase())), [active, query]);

  const jump = (category: string) => {
    setActive(category);
    setSelected(null);
    document.getElementById("articles")?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return <main>
    <div className="announcement">A little light, a little love, a fresh start — every day. <span>♡</span></div>
    <header className="header">
      <a className="brand" href="#" onClick={() => { setSelected(null); setActive("All"); }}>
        <span className="brand-mark">✦</span><span>topspot<span className="brand-accent">find</span><small>BLESSINGS FOR EVERY MOMENT</small></span>
      </a>
      <nav className={mobileOpen ? "nav nav-open" : "nav"}>
        <button onClick={() => { setSelected(null); setActive("All"); setMobileOpen(false); }}>Home</button>
        {categories.map(c => <button key={c.name} onClick={() => jump(c.name)}>{c.name}</button>)}
      </nav>
      <button className="mobile-toggle" aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
      <button className="header-search" onClick={() => document.getElementById("searchbox")?.focus()} aria-label="Focus search"><Search size={18}/></button>
    </header>

    {selected ? <section className="article-view">
      <button className="back-link" onClick={() => setSelected(null)}>← Back to all blessings</button>
      <div className={`article-hero art-${selected.image}`}><span>{selected.category}</span><h1>{selected.title}</h1><p>{selected.date} · {selected.read}</p></div>
      <article className="article-copy">
        <p className="lead">{selected.excerpt}</p>
        {(articleBody[selected.title] || []).map((p, i) => <p key={i}>{p}</p>)}
        <div className="share-note"><Heart size={18}/> If this message brightened your day, share it with someone you care about.</div>
        <button className="save-button" onClick={() => setSaved(s => s.includes(selected.title) ? s.filter(x => x !== selected.title) : [...s, selected.title])}><Bookmark size={17}/>{saved.includes(selected.title) ? "Saved" : "Save this blessing"}</button>
      </article>
    </section> : <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span/> WORDS TO WARM YOUR HEART</div>
          <h1>Find a little <em>blessing</em><br/>in every day.</h1>
          <p>Thoughtful words, uplifting wishes and gentle reminders to bring more hope, gratitude and joy into your everyday moments.</p>
          <div className="hero-actions"><button className="primary-btn" onClick={() => jump("All")}>Explore blessings <ArrowRight size={17}/></button><span>Made to read, feel & share <Heart size={14}/></span></div>
        </div>
        <div className="hero-art">
          <div className="sun-disc"><span>✦</span></div><div className="hero-flower flower-one">✿</div><div className="hero-flower flower-two">✽</div>
          <div className="quote-card"><span className="quote-mark">“</span><p>May your heart be light<br/>and your day be beautiful.</p><small>A gentle reminder</small></div>
          <div className="hero-leaf leaf-one">〰</div><div className="hero-leaf leaf-two">〰</div>
        </div>
        <div className="hero-bottom">A FRESH THOUGHT FOR A BRIGHTER DAY <span>✧</span></div>
      </section>

      <section className="category-section">
        <div className="section-heading"><div><div className="eyebrow">EXPLORE BY MOMENT</div><h2>What are you looking for?</h2></div><p>Find just the right words<br/>for the moment that matters.</p></div>
        <div className="category-grid">
          {categories.map(c => { const Icon = c.icon; return <button className={`category-card ${c.tone}`} key={c.name} onClick={() => jump(c.name)}><div className="cat-icon"><Icon size={23}/></div><span className="cat-count">{c.count}</span><h3>{c.name}</h3><p>{c.desc}</p><span className="cat-arrow"><ArrowRight size={17}/></span></button>; })}
        </div>
      </section>

      <section className="articles-section" id="articles">
        <div className="section-heading articles-heading"><div><div className="eyebrow">WORDS WORTH SHARING</div><h2>{active === "All" ? "The latest blessings" : active}</h2></div><span className="soft-label">A little encouragement goes a long way</span></div>
        <div className="filter-row">
          <div className="chips"><button className={active === "All" ? "chip active" : "chip"} onClick={() => setActive("All")}>All posts</button>{categories.map(c => <button key={c.name} className={active === c.name ? "chip active" : "chip"} onClick={() => setActive(c.name)}>{c.name}</button>)}</div>
          <label className="search-field"><Search size={17}/><input id="searchbox" placeholder="Search blessings..." value={query} onChange={e => setQuery(e.target.value)}/></label>
        </div>
        <div className="post-grid">
          {filtered.map((p, i) => <article className="post-card" key={p.title}>
            <button className={`post-image art-${p.image}`} onClick={() => setSelected(p)} aria-label={`Read ${p.title}`}><span className="image-spark">✧</span><span className="image-caption">{p.category}</span></button>
            <div className="post-info"><div className="post-meta">{p.date} <span>·</span> {p.read}</div><button className="post-title" onClick={() => setSelected(p)}>{p.title}</button><p>{p.excerpt}</p><button className="read-more" onClick={() => setSelected(p)}>Read blessing <ArrowRight size={15}/></button></div>
          </article>)}
        </div>
        {filtered.length === 0 && <div className="empty-state">No blessings found. Try another search or category.</div>}
      </section>

      <section className="daily-banner"><div className="banner-flower">✿</div><div><div className="eyebrow">A NOTE FOR YOUR HEART</div><h2>May good things find<br/><em>their way to you.</em></h2><p>Take what you need today: a little hope, a little courage, and a reminder that you matter.</p></div><div className="banner-spark">✧</div></section>
    </>}
    <footer className="footer"><div className="footer-brand"><span className="brand-mark">✦</span> topspot<span>find</span></div><p>Thoughtful blessings for life's everyday moments.</p><div className="footer-links">{categories.map(c => <button key={c.name} onClick={() => jump(c.name)}>{c.name}</button>)}</div><div className="copyright">© 2026 TopSpot Find. Made with care. <span>♡</span></div></footer>
  </main>;
}