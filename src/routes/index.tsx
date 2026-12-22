import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowRight, CakeSlice, Check, ChevronLeft, ChevronRight, Heart, LockKeyhole, Music2, Sparkles, Volume2 } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { GiftArt, Confetti } from '@/components/gift-art';
import { birthday, collectHeart, memories, secretUnlocked, wishes } from '@/lib/birthday-content';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'A Birthday Surprise · For Sneha' },
    { name: 'description', content: 'A dreamy birthday surprise for Sneha’s 22nd birthday. Six thoughtful surprises, five hidden hearts, cake, balloons, and a wish just for you.' },
    { property: 'og:title', content: 'A Birthday Surprise · For Sneha' },
    { property: 'og:description', content: 'I made a few birthday surprises for you… Open them when you’re ready.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: BirthdaySky,
});
const gifts = [
  { id: 'letter', title: 'A Letter for You', subtitle: 'Some words I wanted you to keep.', action: 'Open the envelope', tag: 'written from the heart', tone: 'rose' },
  { id: 'gift', title: 'Open Your Gift', subtitle: 'Something wrapped with you in mind.', action: 'Untie the ribbon', tag: 'curiosity required', tone: 'peach' },
  { id: 'memories', title: 'Moments to Keep', subtitle: 'A scrapbook for the memories that matter.', action: 'Turn the pages', tag: 'the good stuff', tone: 'blue' },
  { id: 'jar', title: 'Wishes for Your Year', subtitle: 'Good thoughts for the adventures ahead.', action: 'Choose a wish', tag: 'pick one for you', tone: 'lavender' },
  { id: 'hearts', title: 'Hidden Hearts', subtitle: 'Five tiny hearts are tucked around here.', action: 'Go find them', tag: 'one for each wish', tone: 'rose' },
  { id: 'cake', title: 'Make a Wish', subtitle: 'Close your eyes and give it a good one.', action: 'Blow out the candle', tag: 'cheers to twenty-two', tone: 'peach' },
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
  const [slices, setSlices] = useState<{ id: number; x: number; y: number }[]>([]);
  const musicRef = useRef<AudioContext | null>(null);
  const lastSlice = useRef(0);
  const mainRef = useRef<HTMLElement | null>(null);
  const unlocked = secretUnlocked(found);
  useEffect(() => { setReady(true); return () => { void musicRef.current?.close(); }; }, []);

  function openGift(id: string) {
    setActive(id); setVisited(prev => prev.includes(id) ? prev : [...prev, id]);
  }
  function findHeart(id: number) {
    setFound(prev => collectHeart(prev, id));
    setToast(id === 5 ? 'You found the last heart. There’s a secret waiting for you. ♡' : 'One heart found. Keep going — you’re doing great. ♡');
  }
  async function toggleMusic() {
    try {
      if (musicRef.current) {
        if (musicOn) await musicRef.current.suspend(); else await musicRef.current.resume();
        setMusicOn(!musicOn); return;
      }
      const context = new AudioContext(); musicRef.current = context;
      const sequence = [
        [392, .32], [392, .32], [440, .64], [392, .64], [523.25, .64], [493.88, 1.12],
        [392, .32], [392, .32], [440, .64], [392, .64], [587.33, .64], [523.25, 1.12],
        [392, .32], [392, .32], [783.99, .64], [659.25, .64], [523.25, .64], [493.88, .64], [440, 1.12],
        [698.46, .32], [698.46, .32], [659.25, .64], [523.25, .64], [587.33, .64], [523.25, 1.12]
      ] as const;
      const beat = .42;
      const length = 22;
      const buffer = context.createBuffer(1, context.sampleRate * length, context.sampleRate);
      const samples = buffer.getChannelData(0);
      let cursor = .18;
      sequence.forEach(([frequency, beats]) => {
        const start = Math.floor(cursor * context.sampleRate);
        const duration = beats * beat;
        for (let j = 0; j < duration * context.sampleRate && start + j < samples.length; j++) {
          const t = j / context.sampleRate;
          const attack = Math.min(t * 45, 1);
          const envelope = attack * Math.exp(-2.2 * t);
          const tone = Math.sin(2 * Math.PI * frequency * t) + .28 * Math.sin(4 * Math.PI * frequency * t);
          samples[start + j] = (samples[start + j] ?? 0) + tone * envelope * .11;
        }
        cursor += duration + .06;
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
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches || Date.now() - lastSlice.current < 100) return;
    lastSlice.current = Date.now(); setSlices(prev => [...prev.slice(-9), { id: Date.now(), x: e.clientX, y: e.clientY }]);
  }}>
    <header className="sky-header">
      <div className="brand"><CakeSlice size={27} strokeWidth={1.4} /><span>happy birthday<span className="brand-dot">✦</span></span></div>
      <span className="header-note">Made just for you, Sneha.</span>
      <button className="header-music" onClick={() => void toggleMusic()} aria-label={musicOn ? 'Pause Happy Birthday music' : 'Play Happy Birthday music'} aria-pressed={musicOn}><Music2 size={16} /><span>Happy Birthday {musicOn ? 'on' : 'off'}</span><span className={`music-indicator ${musicOn ? 'playing' : ''}`} /></button>
      <HiddenHeart id={1} className="header-heart" />
    </header>
    <section className="opening" aria-label="Your birthday celebration">
      <div className="party-wash" />
      <div className="balloon balloon-one" /><div className="balloon balloon-two" /><div className="balloon balloon-three" /><div className="balloon balloon-four" />
      <div className="mini-cake" aria-hidden="true"><span className="cake-flame" /><span className="cake-candle" /><span className="cake-top" /><span className="cake-base" /></div>
      <div className="party-confetti confetti-one">✦ · ♡ · ✧ ·  ✦ · ♡</div><div className="party-confetti confetti-two">♡ · ✧ · ✦ ·  ♡ · ✧</div>
      <button className="deco-star star-one" aria-label="A birthday sparkle" onClick={() => setToast('December 23 deserves a celebration as lovely as you. ✦')}>✦</button>
      <span className="deco-star star-two">✧</span><span className="deco-star star-three">✦</span><span className="deco-heart">♡</span>
      <HiddenHeart id={2} className="hero-heart" />
      <div className="opening-content">
        <div className="birthday-pill"><span>✦</span> DECEMBER 23 <span className="pill-dot">·</span> A VERY SPECIAL DAY</div>
        <p className="eyebrow">FOR SNEHA, WITH ALL MY HEART</p>
        <h1>A Birthday<br/><em>Made for You</em><span className="title-star">✧</span></h1>
        <p className="hero-subtitle">I made a few things to make you smile…</p>
        <p className="hero-note">Six surprises, a jar full of good wishes, and this whole day for you.</p>
        {ready && <button className="surprise-button" onClick={() => { setEntered(true); mainRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); }}><Sparkles size={17} />{entered ? 'Keep Exploring' : 'Open Your Surprise'}<ArrowRight size={17}/></button>}
        <span className="opening-whisper">go on, see what’s waiting</span>
      </div>
      <div className="scroll-hint"><ArrowDown size={15}/><span>take your time. this celebration is yours.</span></div>
    </section>

    <main className="surprises" ref={mainRef}>
      <div className="section-heading"><span className="section-flourish">✧</span><p className="eyebrow">SIX REASONS TO SMILE TODAY</p><h2>{entered ? 'Happy 22nd birthday, Amore.' : 'A few things picked for you'}</h2><p>No particular order. Just open whichever catches your eye.</p><HiddenHeart id={3} className="section-heart" /></div>
      <div className="gift-grid">{gifts.map((gift, i) => <article className={`gift-card tone-${gift.tone}`} key={gift.id} style={{ '--card-delay': `${i * .08}s` } as CSSProperties}>
        <button className="gift-card-button" onClick={() => openGift(gift.id)} aria-label={gift.title}>
          <div className="card-topline"><span>0{i + 1}</span>{visited.includes(gift.id) ? <Check size={14}/> : <span>✧</span>}</div>
          <GiftArt kind={gift.id}/><span className="art-caption">{gift.tag}</span>
          <h3>{gift.title}</h3><p>{gift.subtitle}</p><span className="card-action">{gift.action}<ArrowRight size={14}/></span>
        </button>
      </article>)}</div>
      <div className="collection-note"><span>♡</span><span>Thoughtfully put together, with you in mind.</span><span>♡</span></div>
      <section className={`secret-strip ${unlocked ? 'unlocked' : ''}`} aria-label="Hidden heart progress">
        <div className="secret-icon">{unlocked ? <Heart size={23}/> : <LockKeyhole size={22}/>}</div>
        <div className="secret-copy"><h3>{unlocked ? 'You found all five hearts!' : 'A final birthday surprise is waiting.'}</h3><p>{unlocked ? 'There’s one last thing I saved for you.' : 'Find the five hidden hearts to unlock it.'}</p></div>
        <div className="heart-progress" aria-label={`${found.length} of 5 hearts found`}><div>{[1,2,3,4,5].map(id=><Heart key={id} size={19} className={found.includes(id) ? 'found-heart' : ''}/>)}</div><span aria-live="polite">{found.length} / 5 hearts found</span></div>
        <HiddenHeart id={4} className="strip-heart" />
        {unlocked && <button className="secret-open" onClick={() => setActive('secret')}>Read your secret <ArrowRight size={15}/></button>}
      </section>
      {unlocked && <section className="final-secret"><span>✦ ♡ ✦</span><h2>At 22, one very big wish.</h2><p>{birthday.secret}</p></section>}
    </main>
    <footer><div className="footer-cloud"><CakeSlice size={27}/></div><p>Made with care and a whole lot of love <span>♡</span></p><span className="footer-note">For Sneha. For 22. And for everything still to come.</span><HiddenHeart id={5} className="footer-heart"/><span className="footer-stars">✧ &nbsp; ✦ &nbsp; ✧</span></footer>
    <button className={`floating-music ${musicOn ? 'music-active' : ''}`} onClick={() => void toggleMusic()} aria-label={musicOn ? 'Turn birthday music off' : 'Turn birthday music on'} aria-pressed={musicOn}>{musicOn ? <Volume2 size={19}/> : <Music2 size={19}/>}</button>
    {musicError && <div role="alert" className="birthday-toast">{musicError}<button onClick={() => setMusicError('')} aria-label="Dismiss music message">×</button></div>}
    {toast && <div role="status" className="birthday-toast" key={toast} onAnimationEnd={() => setToast('')}>{toast}<button onClick={() => setToast('')} aria-label="Dismiss surprise message">×</button></div>}
    {slices.map(s => <span className="cursor-spark" key={s.id} style={{ left: s.x, top: s.y }} onAnimationEnd={() => setSlices(prev => prev.filter(p => p.id !== s.id))}>✦</span>)}
    <Dialog open={active !== null} onOpenChange={open => { if (!open) setActive(null); }}>
      <DialogContent className="surprise-dialog">
        <div className="dialog-eyebrow">SOMETHING FOR SNEHA <span>✧</span></div>
        <DialogTitle className="dialog-title">{active === 'secret' ? 'One last secret' : currentGift?.title}</DialogTitle>
        <DialogDescription className="dialog-description">{active === 'secret' ? 'All five hearts led you here. ♡' : currentGift?.subtitle}</DialogDescription>
        {active === 'letter' && <div className="letter-experience"><button className="big-art-button" aria-label="Unseal your letter" onClick={() => setLetterOpen(true)} disabled={letterOpen}><GiftArt kind="letter" opened={letterOpen}/>{!letterOpen && <span>Open the envelope ♡</span>}</button>{letterOpen && <div className="letter-paper">{birthday.letter.map((paragraph,i) => <p key={i}>{paragraph}</p>)}</div>}</div>}
        {active === 'gift' && <div><button className="big-art-button" aria-label="Unwrap your present" onClick={() => setGiftOpen(true)} disabled={giftOpen}><GiftArt kind="gift" opened={giftOpen}/>{!giftOpen && <span>Untie the ribbon…</span>}</button>{giftOpen && <div className="reveal-note"><span>✦ a thought for your heart ✦</span><p>{birthday.gift}</p></div>}</div>}
        {active === 'memories' && <div className="memory-experience"><div className="polaroid">{currentMemory?.url ? <img src={currentMemory.url} alt={currentMemory.caption}/> : <div className="photo-placeholder"><CakeSlice size={46} strokeWidth={1}/><span>Your favorite photo goes here</span><small>Save a memory worth smiling at ♡</small></div>}<p>{currentMemory?.caption}</p></div><div className="memory-controls"><button aria-label="Previous memory" onClick={() => setMemory((memory + memories.length - 1) % memories.length)}><ChevronLeft size={19}/></button><span>{memory + 1} / {memories.length}</span><button aria-label="Next memory" onClick={() => setMemory((memory + 1) % memories.length)}><ChevronRight size={19}/></button></div><p className="placeholder-note">Three photographs, kept together in this birthday scrapbook.</p></div>}
        {active === 'jar' && <div className="jar-experience"><div className="interactive-jar"><div className="jar-lid"/><div className="jar-stars">{wishes.map((_,i)=><button key={i} aria-label={`Choose wish ${i+1}`} style={{ '--star-x': `${20 + (i * 29) % 62}%`, '--star-y': `${16 + (i * 23) % 65}%`, '--star-delay': `${i * .3}s` } as CSSProperties} onClick={() => setWish(wishes[Math.floor(Math.random()*wishes.length)] ?? wishes[0] ?? '')}>★</button>)}</div></div><div className="wish-note" aria-live="polite">{wish ?? 'Choose a wish. This one is for your next chapter.'}</div></div>}
        {active === 'hearts' && <div className="hearts-experience"><GiftArt kind="hearts"/><div className="dialog-heart-count">{found.length} of 5 hearts found</div><p>They’re hidden around the party — beside the surprises and near the end. Take your time looking.</p><div className="heart-progress"><div>{[1,2,3,4,5].map(id=><Heart size={25} key={id} className={found.includes(id) ? 'found-heart' : ''}/>)}</div></div><p className="handwritten">Find them all. The last note is yours.</p></div>}
        {active === 'cake' && <div className="cake-experience"><button className="big-art-button" aria-label={lit ? 'Blow out the birthday candle' : 'Light the candle again'} onClick={() => setLit(!lit)}><GiftArt kind="cake" opened={!lit}/><span>{lit ? 'Make a wish, then tap the flame ✦' : 'One more wish? Tap to relight.'}</span></button>{!lit && <><Confetti/><div className="reveal-note"><span>Happy birthday, Sneha!</span><p>{birthday.final}</p></div></>}</div>}
        {active === 'secret' && <div className="reveal-note secret-letter"><span>♡ ♡ ♡ ♡ ♡</span><p>{birthday.secret}</p></div>}
        <div className="dialog-footer">a birthday made with love <span>♡</span></div>
      </DialogContent>
    </Dialog>
  </div>;
}
