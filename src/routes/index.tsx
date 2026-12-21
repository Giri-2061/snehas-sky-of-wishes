import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowRight, Check, ChevronLeft, ChevronRight, Cloud, Heart, LockKeyhole, Music2, Sparkles, Volume2 } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { GiftArt, Confetti } from '@/components/gift-art';
import { birthday, collectHeart, memories, secretUnlocked, wishes } from '@/lib/birthday-content';
import sky from '@/assets/birthday-sky.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'A Little Sky Full of Wishes · For Sneha' },
    { name: 'description', content: 'A dreamy little birthday sky for Sneha’s 22nd birthday. Six thoughtful surprises, five hidden hearts, and a wish just for you.' },
    { property: 'og:title', content: 'A Little Sky Full of Wishes · For Sneha' },
    { property: 'og:description', content: 'Someone made a little something for you… Open a sky full of birthday surprises.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: BirthdaySky,
});
const gifts = [
  { id: 'letter', title: 'A Little Letter', subtitle: 'Some words, straight from the heart.', action: 'Open the envelope', tag: 'sealed with love', tone: 'rose' },
  { id: 'gift', title: 'Open Your Gift', subtitle: 'A little surprise, wrapped just for you.', action: 'Untie the ribbon', tag: 'a little mystery', tone: 'peach' },
  { id: 'memories', title: 'Little Memories', subtitle: 'A place for moments worth keeping.', action: 'Turn the pages', tag: 'the lovely little things', tone: 'blue' },
  { id: 'jar', title: 'A Jar of Wishes', subtitle: 'Tiny stars. A whole lot of good wishes.', action: 'Pick a little star', tag: 'a sprinkle of magic', tone: 'lavender' },
  { id: 'hearts', title: 'Hidden Hearts', subtitle: 'Five little hearts are waiting to be found.', action: 'Follow your heart', tag: 'a secret just for you', tone: 'rose' },
  { id: 'cake', title: 'Make a Wish', subtitle: 'Close your eyes. Let a little magic in.', action: 'Blow out the candle', tag: 'here’s to twenty-two', tone: 'peach' },
];

function BirthdaySky() {
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [found, setFound] = useState<number[]>([]);
  const [visited, setVisited] = useState<string[]>([]);
  const [letterOpen, setLetterOpen] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [lit, setLit] = useState(true);
  const [memory, setMemory] = useState(0);
  const [wish, setWish] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const [musicOn, setMusicOn] = useState(false);
  const [musicError, setMusicError] = useState('');
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number }[]>([]);
  const musicRef = useRef<AudioContext | null>(null);
  const lastSpark = useRef(0);
  const mainRef = useRef<HTMLElement | null>(null);
  const unlocked = secretUnlocked(found);
  useEffect(() => { setReady(true); return () => { void musicRef.current?.close(); }; }, []);

  function openGift(id: string) {
    setActive(id); setVisited(prev => prev.includes(id) ? prev : [...prev, id]);
  }
  function findHeart(id: number) {
    setFound(prev => collectHeart(prev, id));
    setToast(id === 5 ? 'A little love was hiding down here. ♡' : 'You found a little piece of love. ♡');
  }
  async function toggleMusic() {
    try {
      if (musicRef.current) {
        if (musicOn) await musicRef.current.suspend(); else await musicRef.current.resume();
        setMusicOn(!musicOn); return;
      }
      const context = new AudioContext(); musicRef.current = context;
      const length = 16, buffer = context.createBuffer(1, context.sampleRate * length, context.sampleRate);
      const samples = buffer.getChannelData(0);
      const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 783.99, 1046.5, 880, 783.99, 659.25, 587.33, 523.25, 659.25, 587.33, 523.25];
      melody.forEach((frequency, note) => {
        const start = note * context.sampleRate;
        for (let j = 0; j < context.sampleRate * 1.8 && start + j < samples.length; j++) {
          const t = j / context.sampleRate;
          samples[start + j] = (samples[start + j] ?? 0) + Math.sin(2 * Math.PI * frequency * t) * Math.exp(-3 * t) * Math.min(t * 30, 1) * .13;
        }
      });
      const source = context.createBufferSource(); source.buffer = buffer; source.loop = true;
      source.connect(context.destination); source.start(); await context.resume(); setMusicOn(true);
    } catch { setMusicError('Music couldn’t start here. Try tapping again.'); musicRef.current = null; }
  }
  function HiddenHeart({ id, className = '' }: { id: number; className?: string }) {
    return <button className={`hidden-heart ${className} ${found.includes(id) ? 'collected' : ''}`} aria-label={`Collect hidden heart ${id}`} disabled={found.includes(id)} onClick={() => findHeart(id)}>{found.includes(id) ? <Check size={15} /> : <Heart size={18} />}</button>;
  }
  const currentGift = gifts.find(g => g.id === active);
  const currentMemory = memories[memory];
  return <div className={`birthday-page ${entered ? 'has-entered' : ''}`} onPointerMove={e => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches || Date.now() - lastSpark.current < 100) return;
    lastSpark.current = Date.now(); setSparks(prev => [...prev.slice(-9), { id: Date.now(), x: e.clientX, y: e.clientY }]);
  }}>
    <header className="sky-header">
      <div className="brand"><Cloud size={27} strokeWidth={1.4} /><span>a little sky<span className="brand-dot">✦</span></span></div>
      <span className="header-note">A little something, just for you.</span>
      <button className="header-music" onClick={() => void toggleMusic()} aria-label={musicOn ? 'Pause music' : 'Play music'} aria-pressed={musicOn}><Music2 size={16} /><span>Music {musicOn ? 'on' : 'off'}</span><span className={`music-indicator ${musicOn ? 'playing' : ''}`} /></button>
      <HiddenHeart id={1} className="header-heart" />
    </header>
    <section className="opening" aria-label="Your birthday sky">
      <img className="sky-artwork" src={sky.url} alt="" fetchPriority="high" />
      <div className="sky-wash" />
      <div className="floating-cloud cloud-one" /><div className="floating-cloud cloud-two" /><div className="floating-cloud cloud-three" />
      <button className="deco-star star-one" aria-label="A little sky sparkle" onClick={() => setToast('Some stars shine a little brighter on December 23. ✦')}>✦</button>
      <span className="deco-star star-two">✧</span><span className="deco-star star-three">✦</span><span className="deco-heart">♡</span>
      <HiddenHeart id={2} className="hero-heart" />
      <div className="opening-content">
        <div className="birthday-pill"><span>✦</span> DECEMBER 23 <span className="pill-dot">·</span> A VERY SPECIAL DAY</div>
        <p className="eyebrow">FOR SNEHA, WITH A LITTLE LOVE</p>
        <h1>A Little Sky<br/><em>Full of Wishes</em><span className="title-star">✧</span></h1>
        <p className="hero-subtitle">Someone made a little something for you…</p>
        <p className="hero-note">A few surprises. A handful of wishes. All yours, Amore.</p>
        {ready && <button className="surprise-button" onClick={() => { setEntered(true); mainRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); }}><Sparkles size={17} />{entered ? 'Explore Your Surprises' : 'Open Your Surprise'}<ArrowRight size={17}/></button>}
        <span className="opening-whisper">a little magic is waiting for you</span>
      </div>
      <div className="scroll-hint"><ArrowDown size={15}/><span>take your time. this sky is yours.</span></div>
    </section>

    <main className="surprises" ref={mainRef}>
      <div className="section-heading"><span className="section-flourish">✧</span><p className="eyebrow">SIX LITTLE REASONS TO SMILE</p><h2>{entered ? 'Happy 22nd birthday, Amore.' : 'A little collection of happiness'}</h2><p>No right order. Just follow your curiosity.</p><HiddenHeart id={3} className="section-heart" /></div>
      <div className="gift-grid">{gifts.map((gift, i) => <article className={`gift-card tone-${gift.tone}`} key={gift.id} style={{ '--card-delay': `${i * .08}s` } as CSSProperties}>
        <button className="gift-card-button" onClick={() => openGift(gift.id)} aria-label={gift.title}>
          <div className="card-topline"><span>0{i + 1}</span>{visited.includes(gift.id) ? <Check size={14}/> : <span>✧</span>}</div>
          <GiftArt kind={gift.id}/><span className="art-caption">{gift.tag}</span>
          <h3>{gift.title}</h3><p>{gift.subtitle}</p><span className="card-action">{gift.action}<ArrowRight size={14}/></span>
        </button>
      </article>)}</div>
      <div className="collection-note"><span>♡</span><span>Little things, made with a whole lot of thought.</span><span>♡</span></div>
      <section className={`secret-strip ${unlocked ? 'unlocked' : ''}`} aria-label="Hidden heart progress">
        <div className="secret-icon">{unlocked ? <Heart size={23}/> : <LockKeyhole size={22}/>}</div>
        <div className="secret-copy"><h3>{unlocked ? 'You found every little heart!' : 'Psst… there’s a little more to this sky.'}</h3><p>{unlocked ? 'A final secret, saved especially for you.' : 'Find the 5 hidden hearts to unlock one last surprise.'}</p></div>
        <div className="heart-progress" aria-label={`${found.length} of 5 hearts found`}><div>{[1,2,3,4,5].map(id=><Heart key={id} size={19} className={found.includes(id) ? 'found-heart' : ''}/>)}</div><span aria-live="polite">{found.length} / 5 hearts found</span></div>
        <HiddenHeart id={4} className="strip-heart" />
        {unlocked && <button className="secret-open" onClick={() => setActive('secret')}>Read your secret <ArrowRight size={15}/></button>}
      </section>
      {unlocked && <section className="final-secret"><span>✦ ♡ ✦</span><h2>In a little sky, a whole lot of love.</h2><p>{birthday.secret}</p></section>}
    </main>
    <footer><div className="footer-cloud"><Cloud size={27}/></div><p>Made with a little extra thought <span>♡</span></p><span className="footer-note">For Sneha. For 22. For all the lovely things ahead.</span><HiddenHeart id={5} className="footer-heart"/><span className="footer-stars">✧ &nbsp; ✦ &nbsp; ✧</span></footer>
    <button className={`floating-music ${musicOn ? 'music-active' : ''}`} onClick={() => void toggleMusic()} aria-label={musicOn ? 'Turn birthday music off' : 'Turn birthday music on'} aria-pressed={musicOn}>{musicOn ? <Volume2 size={19}/> : <Music2 size={19}/>}</button>
    {musicError && <div role="alert" className="little-toast">{musicError}<button onClick={() => setMusicError('')} aria-label="Dismiss music message">×</button></div>}
    {toast && <div role="status" className="little-toast" key={toast} onAnimationEnd={() => setToast('')}>{toast}<button onClick={() => setToast('')} aria-label="Dismiss surprise message">×</button></div>}
    {sparks.map(s => <span className="cursor-spark" key={s.id} style={{ left: s.x, top: s.y }} onAnimationEnd={() => setSparks(prev => prev.filter(p => p.id !== s.id))}>✦</span>)}
    <Dialog open={active !== null} onOpenChange={open => { if (!open) setActive(null); }}>
      <DialogContent className="surprise-dialog">
        <div className="dialog-eyebrow">A LITTLE SOMETHING FOR SNEHA <span>✧</span></div>
        <DialogTitle className="dialog-title">{active === 'secret' ? 'One last little secret' : currentGift?.title}</DialogTitle>
        <DialogDescription className="dialog-description">{active === 'secret' ? 'All five hearts led you here. ♡' : currentGift?.subtitle}</DialogDescription>
        {active === 'letter' && <div className="letter-experience"><button className="big-art-button" aria-label="Unseal your letter" onClick={() => setLetterOpen(true)} disabled={letterOpen}><GiftArt kind="letter" opened={letterOpen}/>{!letterOpen && <span>Tap the little heart to break the seal ♡</span>}</button>{letterOpen && <div className="letter-paper">{birthday.letter.map((paragraph,i) => <p key={i}>{paragraph}</p>)}</div>}</div>}
        {active === 'gift' && <div><button className="big-art-button" aria-label="Unwrap your present" onClick={() => setGiftOpen(true)} disabled={giftOpen}><GiftArt kind="gift" opened={giftOpen}/>{!giftOpen && <span>Go on, untie that ribbon…</span>}</button>{giftOpen && <div className="reveal-note"><span>✦ a small gift for your heart ✦</span><p>{birthday.gift}</p></div>}</div>}
        {active === 'memories' && <div className="memory-experience"><div className="polaroid">{currentMemory?.url ? <img src={currentMemory.url} alt={currentMemory.caption}/> : <div className="photo-placeholder"><Cloud size={46} strokeWidth={1}/><span>Your photo goes here</span><small>A space for a real memory ♡</small></div>}<p>{currentMemory?.caption}</p></div><div className="memory-controls"><button aria-label="Previous memory" onClick={() => setMemory((memory + memories.length - 1) % memories.length)}><ChevronLeft size={19}/></button><span>{memory + 1} / {memories.length}</span><button aria-label="Next memory" onClick={() => setMemory((memory + 1) % memories.length)}><ChevronRight size={19}/></button></div><p className="placeholder-note">These pages are waiting for your personal photographs.<br/>No memories made up. Just a little room for yours.</p></div>}
        {active === 'jar' && <div className="jar-experience"><div className="interactive-jar"><div className="jar-lid"/><div className="jar-stars">{wishes.map((_,i)=><button key={i} aria-label={`Pick wish star ${i+1}`} style={{ '--star-x': `${20 + (i * 29) % 62}%`, '--star-y': `${16 + (i * 23) % 65}%`, '--star-delay': `${i * .3}s` } as CSSProperties} onClick={() => setWish(wishes[Math.floor(Math.random()*wishes.length)] ?? wishes[0] ?? '')}>★</button>)}</div></div><div className="wish-note" aria-live="polite">{wish ?? 'Pick a glowing star. There’s a little wish inside each one.'}</div></div>}
        {active === 'hearts' && <div className="hearts-experience"><GiftArt kind="hearts"/><div className="dialog-heart-count">{found.length} of 5 little hearts found</div><p>Some love is hiding in plain sight. Look around the sky, beside the surprises, and all the way down to the clouds.</p><div className="heart-progress"><div>{[1,2,3,4,5].map(id=><Heart size={25} key={id} className={found.includes(id) ? 'found-heart' : ''}/>)}</div></div><p className="handwritten">Find them all. Something lovely is waiting.</p></div>}
        {active === 'cake' && <div className="cake-experience"><button className="big-art-button" aria-label={lit ? 'Blow out the birthday candle' : 'Light the candle again'} onClick={() => setLit(!lit)}><GiftArt kind="cake" opened={!lit}/><span>{lit ? 'Make a wish, then tap the flame ✦' : 'One more wish? Tap to relight.'}</span></button>{!lit && <><Confetti/><div className="reveal-note"><span>Happy birthday, Sneha!</span><p>{birthday.final}</p></div></>}</div>}
        {active === 'secret' && <div className="reveal-note secret-letter"><span>♡ ♡ ♡ ♡ ♡</span><p>{birthday.secret}</p></div>}
        <div className="dialog-footer">a little sky full of wishes <span>♡</span></div>
      </DialogContent>
    </Dialog>
  </div>;
}
