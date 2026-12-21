import type { CSSProperties } from 'react';

export function GiftArt({ kind, opened = false }: { kind: string; opened?: boolean }) {
  return <div className={`gift-art art-${kind} ${opened ? 'art-opened' : ''}`} aria-hidden="true">
    <svg viewBox="0 0 240 145" fill="none">
      <ellipse cx="120" cy="126" rx="64" ry="7" className="art-shadow" />
      {kind === 'letter' && <>
        <g className="envelope-note"><rect x="77" y="23" width="87" height="83" rx="5" className="art-paper"/><path d="M93 42h55M93 51h48M93 60h52" className="art-line"/><path d="M114 72q-8-9-12 0t12 14q16-14 12-18t-12 4" className="art-rose"/></g>
        <rect x="57" y="53" width="127" height="75" rx="7" className="art-pink"/><path d="m58 55 62 43 63-43" className="envelope-flap art-soft-pink"/><path d="m58 124 44-36m80 36-43-36" className="art-line"/><path d="M120 86c-13-17-28 3 0 20 28-17 13-37 0-20" className="art-rose"/>
      </>}
      {kind === 'gift' && <>
        <rect x="76" y="57" width="92" height="69" rx="6" className="art-pink"/><rect x="112" y="57" width="18" height="69" className="art-ribbon"/>
        <g className="box-lid"><rect x="67" y="45" width="109" height="21" rx="5" className="art-soft-pink"/><rect x="112" y="45" width="18" height="21" className="art-ribbon"/><path d="M121 46c-44-1-43-44-16-26 9 6 12 16 16 26Zm0 0c44-1 43-44 16-26-9 6-12 16-16 26Z" className="art-ribbon"/><path d="m119 44-22 37 15-3 7 10 3-38m2-6 22 37-15-3-7 10-3-38" className="art-ribbon"/></g>
        {opened && <text x="121" y="50" textAnchor="middle" fontSize="37" className="art-gold">✦</text>}
      </>}
      {kind === 'memories' && <>
        <g transform="rotate(-12 105 79)"><rect x="61" y="27" width="93" height="103" rx="3" className="art-paper"/><rect x="69" y="36" width="77" height="68" className="art-blue"/><circle cx="125" cy="51" r="9" className="art-gold"/><path d="m69 93 27-29 22 22 28-16v34H69" className="art-sage"/></g>
        <g transform="rotate(10 143 82)"><rect x="100" y="34" width="82" height="95" rx="3" className="art-paper"/><rect x="107" y="42" width="68" height="61" className="art-soft-pink"/><path d="M141 58c-24-22-38 8 0 33 38-25 24-55 0-33" className="art-rose"/><path d="M122 117h37" className="art-line"/></g><path d="m110 24 27-3 3 12-27 3" className="art-tape"/>
      </>}
      {kind === 'jar' && <>
        <path d="M90 38h62v15q16 14 16 29v34q0 12-14 12H88q-14 0-14-12V82q0-15 16-29Z" className="art-glass"/><rect x="87" y="27" width="68" height="15" rx="4" className="art-tape"/><path d="M83 77v29" className="glass-shine"/>
        {[['104','76'],['140','88'],['114','109'],['137','61'],['91','103']].map(([x,y],i)=><text x={x} y={y} fontSize={i%2 ? 24 : 30} className="art-gold" key={i}>★</text>)}
      </>}
      {kind === 'hearts' && <>
        <path d="M120 56c-54-57-86 20 0 73 86-53 54-130 0-73" className="art-pink"/><path d="M121 67c-33-34-53 12 0 45 53-33 33-79 0-45" className="art-soft-pink"/>
        <path d="M73 30c-14-16-26 4 0 20 26-16 14-36 0-20M177 47c-14-16-26 4 0 20 26-16 14-36 0-20" className="art-rose"/><text x="162" y="115" fontSize="26" className="art-gold">✦</text>
      </>}
      {kind === 'cake' && <>
        <ellipse cx="121" cy="128" rx="64" ry="6" className="art-blue"/><rect x="71" y="83" width="100" height="40" rx="7" className="art-pink"/><ellipse cx="121" cy="83" rx="50" ry="10" className="art-soft-pink"/><path d="M73 84v16q8 13 14-2V89q6-3 10 9v10q8 14 14-2V88q9-3 13 8v8q8 11 13-3V89q7-4 12 7v5q9 10 19-4V84" className="art-paper"/><rect x="116" y="46" width="10" height="35" rx="3" className="art-blue"/><path d="m117 53 8 6m-8 4 8 6" className="art-line"/>
        {!opened && <path d="M121 21q-18 24 0 24 18 0 0-24" className="candle-flame art-gold"/>}
        <path d="m90 116 4 1m12-2 4 1m22-1 4 1m14-1 4 1" className="art-line"/>
      </>}
      <text x="44" y="41" fontSize="17" className="art-gold">✧</text><text x="191" y="91" fontSize="16" className="art-gold">✦</text>
    </svg>
  </div>;
}
export function Confetti() {
  return <div className="confetti" aria-hidden="true">{Array.from({ length: 48 }, (_, i) => <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--delay': `${(i % 9) * .13}s`, '--turn': `${i * 41}deg` } as CSSProperties}>{i % 3 === 0 ? '♡' : '✦'}</i>)}</div>;
}
