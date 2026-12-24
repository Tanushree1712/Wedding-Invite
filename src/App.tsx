import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'

const artwork = (name: string) => `/wedding/${name}.webp`
const paper = 'bg-ivory bg-[radial-gradient(ellipse_at_top,#fff7e7,transparent_65%),url(/wedding/paper.svg)]'
const velvet = 'bg-[#480c1c] bg-[radial-gradient(ellipse_at_center,#671b2c,#310913)] text-ivory'
const eyebrow = 'font-sans text-sm font-medium uppercase tracking-[.2em]'
const action = 'inline-flex min-h-11 items-center justify-center gap-3 border px-5 py-2 text-center font-sans text-sm font-medium tracking-[.1em] transition-colors'
const wedding = {
  names: 'Ameya & Chaitali',
  date: '11 February 2027',
  venue: 'Mantra Celebrations Hall',
  address: 'Jayanti Nagari, 5, Opposite Haldiram, Gayatri Nagar, Besa–Nagpur',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mantra+Celebrations+Nagpur',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.653031958155!2d79.08856557525819!3d21.086515780577212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4bf3ccbaa73d7%3A0xc661d9b5ae4c5292!2sMantra%20Celebrations!5e0!3m2!1sen!2sin!4v1798045888529!5m2!1sen!2sin',
  parking: '',
  instructions: 'Wedding feast (स्वरुची भोज): 11:00 AM to 2:30 PM',
  contact: 'Shashank Deshpande - 7038672618\nShweta Deshpande - 9766012014',
  familyFunctions: '',
  memories: [
    { image: '/wedding/moment-1.webp', caption: 'Ameya and Chaitali holding hands by the lake, flowers hidden behind his back', shape: 'aspect-[2/3]' },
    { image: '/wedding/moment-4.webp', caption: 'Ameya kneeling to propose to Chaitali beside the lake', shape: 'aspect-[2/3]' },
    { image: '/wedding/moment-2.webp', caption: 'Chaitali covering her smile as Ameya proposes', shape: 'aspect-[2/3]' },
    { image: '/wedding/moment-3.webp', caption: 'Ameya and Chaitali laughing, foreheads touching', shape: 'aspect-[2/3]' },
    { image: '/wedding/moment-5.webp', caption: 'Ameya and Chaitali at their engagement', shape: 'aspect-[4/3]' },
    { image: '/wedding/moment6.webp', caption: 'Ameya and Chaitali walking together as flower petals fall around them', shape: 'aspect-[2/3]' },
    { image: '/wedding/moment7.webp', caption: 'Ameya and Chaitali smiling and holding hands', shape: 'aspect-[2/3]' },
  ],
}

const days = [
  {
    date: '9 February 2027',
    events: [{ id: 'mehendi', title: 'Mehendi Ceremony', time: '7:00 PM', venue: '' }],
  },
  {
    date: '10 February 2027',
    events: [
      { id: 'haldi', title: 'Haldi Ceremony', time: '9:00 PM', venue: '' },
      { id: 'sangeet', title: 'Sangeet Ceremony', time: '7:00 PM onwards', venue: '' },
    ],
  },
  {
    date: '11 February 2027',
    events: [
      { id: 'barat', title: 'Barat', time: '10:00 AM', venue: '' },
      { id: 'lagna', title: 'Wedding Ceremony', time: '11:04 AM', venue: 'Mantra Celebrations Hall, Nagpur' },
    ],
  },
]
function ImageAsset({ name, alt, className, eager = false }: { name: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span className={className}>{alt || '✧'}</span> :
    <img src={artwork(name)} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

function Rule({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`mx-auto flex h-6 w-36 items-center gap-2 text-antique ${className}`}>
    <span className="h-px flex-1 bg-current" /><span className="size-2 rotate-45 border border-current" /><span className="h-px flex-1 bg-current" />
  </div>
}

function Corner({ className }: { className: string }) {
  return <svg aria-hidden="true" viewBox="0 0 80 80" className={`pointer-events-none absolute ${className}`} fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 79V1h78M7 66V18Q7 7 18 7h48" />
    <path d="M8 63C11 48 7 27 28 17c15-7 31-2 42-9M11 45c3-7 10-7 13-13 3-6-1-11-6-9-3 1-3 5 0 6M26 18c8-1 9 8 15 6 4-1 4-6 1-7M47 14c5 2 12 2 17-1" />
    <path d="M12 48q12-2 12-12-10 2-12 12Zm17-30q3-10 15-10-4 8-15 10Zm19-3q9 1 13 7-9 1-13-7Z" fill="currentColor" fillOpacity=".2" />
    <path d="M16 19c-7-3-7-8-3-8 4 0 3 4 3 8Zm0 0c-2-7 2-9 6-7 4 3-1 6-6 7Zm0 0c6-3 11-1 10 2-2 4-6 2-10-2Z" fill="#ce8d9c" fillOpacity=".85" />
  </svg>
}

const petals = [
  [6, 0, -22, 8], [13, .28, 27, 11], [24, .68, -31, 7], [33, .85, 35, 8],
  [66, .16, -25, 9], [76, .55, 32, 7], [87, .38, -24, 10], [94, .94, -32, 8],
]

function FallingPetals({ immediate = false }: { immediate?: boolean }) {
  return <div aria-hidden="true" data-reveal={immediate ? undefined : 'petals'} data-petal-burst className="pointer-events-none absolute inset-0 z-10 overflow-hidden motion-reduce:hidden">
    {petals.map(([left, delay, drift, size], i) => <span key={left} data-petal className={`absolute -top-4 aspect-[1.25] rounded-[85%_15%_65%_35%] opacity-0 ${i % 2 ? 'bg-[#f3b9bd]' : 'bg-[#c77a8e]'}`} style={{ left: `${left}%`, width: size, '--petal-delay': `${delay}s`, '--petal-drift': `${drift}px` } as React.CSSProperties} />)}
  </div>
}

function Folio({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className={`${eyebrow} flex items-center justify-center gap-2.5`}><span aria-hidden="true" className="h-px w-5 bg-current sm:w-9" /><span>{number} / {children}</span><span aria-hidden="true" className="h-px w-5 bg-current sm:w-9" /></p>
}

function DrawFrame() {
  return <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full text-antique">
    <rect x="1.25" y="1.25" width="97.5" height="97.5" fill="none" stroke="currentColor" strokeWidth=".8" vectorEffect="non-scaling-stroke" pathLength="1" data-draw />
  </svg>
}

function Frame({ hero = false, topCorners = true }: { hero?: boolean; topCorners?: boolean }) {
  const position = hero ? 'inset-3 sm:inset-5' : 'inset-2.5 sm:inset-4'
  return <div aria-hidden="true" className={`pointer-events-none absolute ${position} border ${hero ? 'border-antique/60 text-antique' : 'border-wine/75 text-wine'}`}>
    {topCorners && <><Corner className="left-0 top-0 w-9 sm:w-15" /><Corner className="right-0 top-0 w-9 rotate-90 sm:w-15" /></>}
    <Corner className="bottom-0 right-0 w-9 rotate-180 sm:w-15" /><Corner className="bottom-0 left-0 w-9 -rotate-90 sm:w-15" />
  </div>
}

function Motif({ type, className = '' }: { type: string; className?: string }) {
  const decoration = <><path d="M14 77q46 10 92 0M17 69l2 4 4 2-4 2-2 4-2-4-4-2 4-2zM103 69l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" /><circle cx="30" cy="79" r="1" /><circle cx="90" cy="79" r="1" /></>
  const designs: Record<string, React.ReactNode> = {
    mehendi: <><path fill="#efd1ae" d="M27 67 21 48l-6-12q-3-7 3-7l10 12-3-19q0-7 5-5l6 18-2-22q2-6 7-2l4 23 2-17q4-5 7 1l-1 25 7-7q6-3 8 2l-9 14-5 15-3 9H33Z" /><path fill="#f2ddc0" d="M67 68 61 56l-5-18q3-5 7-1l6 10 1-26q2-6 7-2l1 19 3-23q4-5 7 1l-2 23 7-17q6-2 6 4l-6 19 11-9q6 0 3 6L95 55l-4 13-4 8H71Z" /><path d="M31 65q10-8 23 0m-22 5q10-8 21 0m20-5q8-5 17 1m-18 4q8-5 17 1M69 55q9-13 20 0m-20 0q11 11 20 0M29 48q13-15 25 0-10 15-25 0Z" /><circle cx="42" cy="49" r="4" /><circle cx="79" cy="55" r="3" /><path d="m35 34 4-1m6 1 5 1m-20 6 3-2m41-3 3 1m6 3 4 1m7 1 3 2" /></>,
    haldi: <><path fill="#d5a548" d="M26 47q14-10 26-23 4-4 9 1l31 22Z" /><path fill="#efcb81" d="M22 47h76Q93 70 68 74H49Q29 70 22 47Z" /><path d="M24 52h72M30 58h60M44 72v5h33v-5M50 38l9-8m-1 12 6-6M18 46q-10-15-13-8 0 9 13 8Zm85 4q10-14 13-7-1 7-13 7Zm-76-9q-12-20-11-11 0 8 11 11Z" /><circle fill="#ecb346" cx="17" cy="55" r="4" /><circle fill="#ecb346" cx="101" cy="60" r="4" /><circle fill="#ecb346" cx="110" cy="56" r="4" /></>,
    sangeet: <><path fill="#e5b96d" d="M24 38q22-16 49 4l-2 25Q48 84 25 69Z" /><ellipse fill="#f7e6c6" cx="24" cy="54" rx="10" ry="17" /><ellipse fill="#bb783d" cx="73" cy="54" rx="10" ry="14" /><ellipse cx="24" cy="54" rx="5" ry="8" /><path d="m32 45 34 14m-34-1 32-10M30 66l36-3M44 35l34-21 4 5-20 19M74 16l2-7 9 3 2 7-7 3" /><path fill="#cc9260" d="M86 60q1-11 12-12t12 12v10q-11 9-24 0Z" /><ellipse fill="#f7e6c6" cx="98" cy="54" rx="12" ry="6" /><path d="M90 60v12m8-11v13m8-14v12m-2-53v15m0-15 8-3v12" /><circle cx="102" cy="35" r="2" /><circle cx="110" cy="29" r="2" /></>,
    barat: <><path fill="#e5c795" d="m77 27 8-8 4 7 9 9-3 6-10-3-6 18 10 18h-7l-13-15-16 2-6 14h-7l4-19-11 18h-8l10-24q-9 4-13 15-4-16 12-22l11-6 24 5Z" /><path fill="#c68165" d="M45 39q10-4 24 2l-5 14q-9 5-19 1Z" /><path d="m47 44 18 2m-16 5 13 2m21-19 11 3m-9-9h1M55 39l-1-12 7-4 4 11 10 2" /><circle fill="#efcc96" cx="59" cy="19" r="5" /><path fill="#d9ab61" d="M37 18q23-23 45 0-13 4-23 0-11 5-22 0Z" /><path d="M59 7v8M28 28l-6 11m-3-11v8m78 14 9-4m-7 12h10" /></>,
    lagna: <><path fill="#e2b674" d="M13 39q25-5 47-26 22 21 47 26l-3 6H16Z" /><path fill="#f1d4a1" d="M21 45h7v29h-7zm71 0h7v29h-7zM16 74h88v5H16Z" /><path d="M20 46q13 19 25 0 15 24 30 0 12 19 25 0M30 41q16-5 30-19 13 14 30 19M50 70h20l-4 5H54Z" /><path fill="#d39752" d="M59 70q-11-5-3-12 0 4 3 5 4-5 3-9 11 10-3 16Z" /><path d="M46 51v8m28-8v8" /><circle cx="46" cy="60" r="2" /><circle cx="74" cy="60" r="2" /></>,
    kalash: <><path fill="#dfb171" d="M40 41h40l-7 10q19 15-2 26H49q-21-11-2-26Z" /><path fill="#b88952" d="M52 40q-2-11 8-20 11 9 8 20Z" /><path fill="#a0a070" d="M52 41q-20-1-22-18 14 2 22 18Zm16 0q20-1 22-18-14 2-22 18Z" /><path d="M42 46h36M43 60h34M44 69h32M53 65l7-4 7 4-7 4Z" /></>,
  }
  return <svg aria-hidden="true" viewBox="0 0 120 90" className={className} fill="none" stroke="#783944" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">{decoration}{designs[type]}</svg>
}

function SectionTitle({ label, title, intro }: { label?: string; title: string; intro?: string }) {
  return <header data-reveal className="mx-auto mb-9 max-w-xl px-3 text-center sm:mb-12">
    {label && <p className={`${eyebrow} text-brown`}>{label}</p>}
    <h2 className="mt-2 text-4xl leading-none text-wine sm:text-6xl">{title}</h2>
    <Rule className="mt-4" />
    {intro && <p className="mt-4 font-sans text-sm leading-relaxed text-brown">{intro}</p>}
  </header>
}

const leftDoor = 'polygon(13.7% 84.4%,14.3% 44%,15.6% 38%,18.1% 33.8%,23% 29.8%,30% 26.7%,40% 24%,50.2% 22.6%,50.2% 84.4%)'
const rightDoor = 'polygon(50% 22.6%,61% 25%,72% 28.4%,81% 33.7%,84% 39%,86% 45%,86% 84.4%,50% 84.4%)'
const gapDoor = 'polygon(13.7% 84.4%,14.3% 44%,15.6% 38%,18.1% 33.8%,23% 29.8%,30% 26.7%,40% 24%,50.2% 22.6%,61% 25%,72% 28.4%,81% 33.7%,84% 39%,86% 45%,86% 84.4%)'

function Palace({ opening, onOpen, onFinish }: { opening: boolean; onOpen: () => void; onFinish: () => void }) {
  return <section aria-label="Palace entrance" className={`fixed inset-0 z-40 isolate h-svh overflow-hidden bg-[#210b0e] text-ivory ${opening ? 'pointer-events-none animate-curtain' : ''}`}
    onAnimationEnd={event => {
      if (opening && event.target === event.currentTarget && event.animationName === 'curtain') onFinish()
    }}>
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#552029,#1d080c_91%)]" />
    <div className="absolute inset-y-0 left-1/2 w-full max-w-[78svh] -translate-x-1/2 overflow-hidden bg-[#38191b] [perspective:1000px] [transform-style:preserve-3d]">
      <ImageAsset name="palace" alt="Carved palace doors beneath an illuminated arch" className="absolute inset-0 h-full w-full object-fill" eager />
      <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_50%_54%,#fff9e6_3%,#f6d998_38%,#92572e_78%)] ${opening ? 'opacity-100' : 'opacity-0'}`} style={{ clipPath: gapDoor }} />
      {[leftDoor, rightDoor].map((clipPath, i) => <div key={clipPath} className={`absolute inset-0 will-change-transform [backface-visibility:hidden] ${opening ? i ? 'animate-right-door' : 'animate-left-door' : ''}`} style={{ clipPath, transformOrigin: i ? '86% 60%' : '14% 60%' }}>
        <img src={artwork('palace')} alt="" className="h-full w-full object-fill" />
      </div>)}
      <div className={`absolute inset-0 bg-[linear-gradient(90deg,#210b0e_0%,transparent_19%,transparent_81%,#210b0e_100%)] max-sm:hidden ${opening ? 'opacity-50' : ''}`} />
      <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_50%_56%,#1f090cd6_4%,#230d0e8a_38%,transparent_73%),linear-gradient(0deg,#230a0ee0,transparent_24%)] transition-opacity duration-500 ${opening ? 'opacity-0' : ''}`} />
    </div>
    <Frame hero />
    <div aria-hidden="true" className={`absolute left-[6.5%] top-1/2 hidden -translate-y-1/2 flex-col items-center gap-5 text-antique transition-opacity duration-300 lg:flex ${opening ? 'opacity-0' : ''}`}>
      <span className="h-14 w-px bg-antique/55" /><span className={`${eyebrow} [writing-mode:vertical-rl] rotate-180 text-ivory`}>A Marathi Wedding Invitation</span><span className="h-14 w-px bg-antique/55" />
    </div>
    <div aria-hidden="true" className={`absolute right-[6.5%] top-1/2 hidden -translate-y-1/2 flex-col items-center gap-5 text-antique transition-opacity duration-300 lg:flex ${opening ? 'opacity-0' : ''}`}>
      <span className="h-14 w-px bg-antique/55" /><span className={`${eyebrow} [writing-mode:vertical-rl] text-ivory`}>The Wedding · 2027</span><span className="h-14 w-px bg-antique/55" />
    </div>
    <div className={`palace-copy absolute inset-x-5 top-[27%] mx-auto flex max-w-2xl flex-col items-center text-center transition-opacity duration-400 max-[650px]:top-[20%] ${opening ? 'opacity-0' : ''}`}>
      <p className={`${eyebrow} text-[#fff1d7] [text-shadow:0_1px_5px_#21040a]`}>With the blessings of our families</p>
      <ImageAsset name="monogram" alt="A&C floral monogram" eager className="my-1 h-[clamp(76px,16svh,156px)] w-auto max-w-[55vw] object-contain mix-blend-screen sm:my-2" />
      <h1 className="text-[clamp(2rem,8.8vw,5.5rem)] leading-[.95] font-medium [text-shadow:0_2px_15px_#26080a]">{wedding.names}</h1>
      <p className="mt-2 text-xl leading-tight italic text-[#fce7c2] sm:mt-3 sm:text-2xl">Two hearts, one beautiful beginning</p>
      <Rule className="my-2 sm:my-3" />
      <p className={`${eyebrow} text-[#fff1d7]`}>{wedding.date}</p>
      <button disabled={opening} onClick={onOpen} className={`${action} mt-4 cursor-pointer touch-manipulation border-[#f0d5a3] bg-[#f6e4bd] px-5 text-[#44121e] shadow-[0_0_30px_#ffcd7b30] hover:bg-[#fff3d9] sm:mt-6`}>
        Open the Invitation <span aria-hidden="true" className="text-lg leading-none">↗</span>
      </button>
    </div>
    <div aria-hidden="true" className={`palace-footer absolute inset-x-0 bottom-5 flex items-center justify-center gap-3 text-[#fce7c2] transition-opacity sm:bottom-10 ${opening ? 'opacity-0' : ''}`}>
      <span className="h-px w-8 bg-antique/70" /><span lang="mr" className="font-marathi text-sm">॥ शुभविवाह ॥</span><span className="h-px w-8 bg-antique/70" />
    </div>
  </section>
}

function Invitation() {
  return <section id="invitation" tabIndex={-1} className={`${velvet} relative isolate scroll-mt-16 overflow-hidden px-3 py-8 sm:px-14 sm:py-13`} data-opened>
    <div aria-hidden="true" className="absolute inset-0 bg-[url('/wedding/damask.webp')] bg-cover bg-center opacity-25 mix-blend-screen" />
    <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,#22050f38_62%,#16040bba_100%),linear-gradient(120deg,#9a294526,transparent_35%,transparent_65%,#9a294526)]" />
    <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[30%] origin-left bg-[radial-gradient(ellipse_at_left,#9d294ac9,transparent_72%)] [animation-delay:.05s]" data-drape="left" />
    <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[30%] origin-right bg-[radial-gradient(ellipse_at_right,#9d294ac9,transparent_72%)] [animation-delay:.05s]" data-drape="right" />
    <article data-invitation-paper lang="mr" className={`${paper} relative mx-auto max-w-[780px] border border-antique px-5 py-8 text-center font-marathi text-wine shadow-[0_18px_75px_#23020d9c] sm:px-14 sm:py-12`}>
      <Frame topCorners={false} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img src="/wedding/botanicals.svg" alt="" className="absolute -left-14 -top-16 h-40 w-40 object-contain opacity-90 sm:-left-20 sm:-top-24 sm:h-52 sm:w-52" />
        <img src="/wedding/botanicals.svg" alt="" className="absolute -right-14 -top-16 h-40 w-40 -scale-x-100 object-contain opacity-90 sm:-right-20 sm:-top-24 sm:h-52 sm:w-52" />
        <img src="/wedding/botanicals.svg" alt="" className="absolute -bottom-16 -left-14 h-40 w-40 -scale-y-100 object-contain opacity-90 sm:-bottom-24 sm:-left-20 sm:h-52 sm:w-52" />
        <img src="/wedding/botanicals.svg" alt="" className="absolute -bottom-16 -right-14 h-40 w-40 scale-[-1] object-contain opacity-90 sm:-bottom-24 sm:-right-20 sm:h-52 sm:w-52" />
      </div>
      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mx-auto mb-4 grid h-14 w-19 place-items-center rounded-[50%] border border-antique bg-wine sm:h-17 sm:w-23" data-opening-ink><ImageAsset name="monogram" alt="A&C floral monogram" eager className="h-full w-full object-contain px-1" /></div>
        <div data-opening-ink className="grid grid-cols-2 items-start gap-3 text-[clamp(0.76rem,3.3vw,1rem)] font-semibold leading-relaxed [animation-delay:.22s] sm:gap-4">
          <div><p className="min-h-[2.6em] flex items-center justify-center">॥ श्री गणेशाय नमः ॥</p><ImageAsset name="ganesha" alt="श्री गणेश" eager className="mx-auto mt-1.5 h-12 w-auto object-contain sm:mt-2 sm:h-20" /></div>
          <div><p className="min-h-[2.6em] flex items-center justify-center">॥ श्री रेणुका माता प्रसन्न ॥</p><ImageAsset name="renuka" alt="श्री रेणुका माता" eager className="mx-auto mt-1.5 h-12 w-auto object-contain sm:mt-2 sm:h-20" /></div>
        </div>
        <h2 data-opening-script className="relative mx-auto mt-2 grid w-fit place-items-center px-6 sm:-mt-8 sm:px-10">
          <ImageAsset name="shubh-vivah-calligraphy" alt="शुभ विवाह" eager className="aspect-[2110/506] h-auto w-[min(calc(100vw-7.25rem),26rem)] text-4xl font-bold sm:mt-8" />
        </h2>
        <Family role="Groom" prefix="Mr." name="Ameya" details="Son of Mrs. Shweta and Mr. Shashank Chandrakant Deshpande" />
        <div data-reveal="bloom" className="my-5 flex items-center justify-center gap-4 sm:my-6">
          <span aria-hidden="true" className="h-px w-8 bg-antique" />
          <svg role="img" aria-label="मंगल स्वस्तिक" viewBox="0 0 48 48" className="size-11 fill-current">
            <path d="M22 3h5v18h13V9h5v17H27v14h12v5H22V27H8v12H3V22h19V8H9V3z" />
            <circle cx="14" cy="14" r="2" /><circle cx="34" cy="14" r="2" /><circle cx="14" cy="34" r="2" /><circle cx="34" cy="34" r="2" />
          </svg>
          <span aria-hidden="true" className="h-px w-8 bg-antique" />
        </div>
        <Family role="Bride" prefix="Ms." name="Chaitali" details="Daughter of Mrs. Jyoti and Mr. Anil Purushottamrao Kale" />
        <div data-reveal className="mt-7 sm:grid sm:grid-cols-[75px_1fr_75px] sm:items-end sm:gap-3">
          <ImageAsset name="musician-left" alt="" className="hidden w-full sm:block" />
          <div lang="en" className="font-sans text-base leading-[1.85] sm:pb-3">
            <p className="font-serif text-[clamp(1.15rem,4.6vw,1.5rem)] leading-snug font-semibold italic">With Lord Ganesha&rsquo;s blessings and India&rsquo;s sacred traditions,<br />every beautiful bond is woven by the Divine.</p>
            <p className="mx-auto mt-3 max-w-[50ch] text-sm leading-relaxed tracking-[.015em] sm:text-base">We warmly invite you and your family to join us in celebrating this wedding and shower the couple with your love and blessings.</p>
          </div>
          <ImageAsset name="musician-right" alt="" className="hidden w-full sm:block" />
        </div>
        <div className="mt-2 flex items-end justify-between sm:hidden"><ImageAsset name="musician-left" alt="" className="w-10" /><Rule /><ImageAsset name="musician-right" alt="" className="w-10" /></div>
      </div>
    </article>
    <FallingPetals immediate />
  </section>
}

function Family({ role, prefix, name, details }: { role: string; prefix: string; name: string; details: string }) {
  return <div data-reveal="page" lang="en" className="mt-5 font-sans">
    <p className="text-base font-semibold">{role}</p>
    <h3 className="mt-1 flex items-baseline justify-center gap-2 leading-none">
      <span className="text-base font-medium">{prefix}</span>
      <span className="font-script text-[clamp(3.25rem,12vw,5.25rem)] font-medium text-wine">{name}</span>
    </h3>
    <p className="mt-1 text-base leading-relaxed">{details}<br />Nagpur</p>
  </div>
}

const scratchSize = { width: 600, height: 300 }

function ScratchNote() {
  const [revealed, setRevealed] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const visited = useRef(new Set<number>())
  const stroke = useRef<{ x: number; y: number; id: number } | null>(null)

  useEffect(() => {
    if (revealed) return
    const context = canvas.current?.getContext('2d')
    if (!context) return
    const { width, height } = scratchSize
    stroke.current = null
    visited.current.clear()
    context.globalCompositeOperation = 'source-over'
    const foil = context.createLinearGradient(0, height, width, 0)
    for (const [position, color] of [[0, '#b48850'], [.35, '#f0d49d'], [.67, '#fcdfab'], [1, '#b48b55']] as const) foil.addColorStop(position, color)
    context.fillStyle = foil
    context.fillRect(0, 0, width, height)
    context.strokeStyle = '#6a3e2d55'
    for (let x = -height; x < width; x += 13) {
      context.beginPath()
      context.moveTo(x, 0)
      context.lineTo(x + height, height)
      context.stroke()
    }
    context.fillStyle = '#432015'
    context.textAlign = 'center'
    context.font = '42px Georgia, serif'
    context.fillText('✧', width / 2, 130)
    context.font = '500 34px Georgia, serif'
    context.fillText('Scratch here', width / 2, 185)
  }, [revealed])

  function scratch(event: PointerEvent<HTMLCanvasElement>, start = false) {
    const previous = stroke.current
    if ((!start && previous?.id !== event.pointerId) || (start && (previous || event.button !== 0))) return
    const surface = event.currentTarget
    const context = surface.getContext('2d')
    if (!context) return
    if (start) surface.setPointerCapture(event.pointerId)
    const bounds = surface.getBoundingClientRect()
    const { width, height } = scratchSize
    const x = (event.clientX - bounds.left) * width / bounds.width
    const y = (event.clientY - bounds.top) * height / bounds.height
    const from = previous ?? { x, y }
    stroke.current = { x, y, id: event.pointerId }
    context.globalCompositeOperation = 'destination-out'
    context.lineCap = 'round'
    context.lineWidth = 86
    context.beginPath()
    context.moveTo(from.x - .1, from.y)
    context.lineTo(x, y)
    context.stroke()
    const hops = Math.ceil(Math.hypot(x - from.x, y - from.y) / 20) + 1
    for (let i = 0; i <= hops; i++) {
      const sx = from.x + (x - from.x) * i / hops
      const sy = from.y + (y - from.y) * i / hops
      const col = Math.floor(sx / 30)
      const row = Math.floor(sy / 30)
      for (let c = Math.max(0, col - 2); c <= Math.min(19, col + 2); c++) {
        for (let r = Math.max(0, row - 2); r <= Math.min(9, row + 2); r++) {
          if (Math.hypot(c * 30 + 15 - sx, r * 30 + 15 - sy) <= 43) visited.current.add(r * 20 + c)
        }
      }
    }
    if (visited.current.size >= 66) setRevealed(true)
  }

  return <div className="mx-auto mt-5 w-full max-w-[19rem] text-center sm:mt-6">
    <h3 className="text-xl font-semibold text-wine">A little note from us</h3>
    <div className="relative mt-2 grid min-h-34 place-items-center overflow-hidden border border-[#a77949] bg-[#f1debd] p-3">
      <div aria-live="polite">
        <p aria-hidden={!revealed} className="text-[clamp(1.125rem,4vw,1.375rem)] leading-snug font-semibold italic text-wine">The best part of this day is sharing it with you.<br /><span className="text-base not-italic">With love, Ameya &amp; Chaitali</span></p>
      </div>
      {!revealed && <canvas ref={canvas} aria-hidden="true" width={scratchSize.width} height={scratchSize.height} className="absolute inset-0 h-full w-full touch-none select-none cursor-crosshair" onPointerDown={event => scratch(event, true)} onPointerMove={event => scratch(event)} onLostPointerCapture={() => { stroke.current = null }} onPointerUp={() => { stroke.current = null }} onPointerCancel={() => { stroke.current = null }} />}
    </div>
    <button type="button" aria-expanded={revealed} className="mx-auto inline-flex min-h-11 cursor-pointer items-center justify-center px-4 font-sans text-sm font-semibold text-wine underline underline-offset-4 hover:text-brown" onClick={() => setRevealed(!revealed)}>{revealed ? 'Cover the message' : 'Reveal without scratching'}</button>
  </div>
}

// Wedding muhurat, in India Standard Time. Change this to update the countdown.
const weddingStart = '2027-02-11T11:04:00+05:30'
const weddingTarget = new Date(weddingStart).getTime()

function remaining(now: number) {
  const total = Math.max(0, weddingTarget - now)
  return {
    total,
    days: Math.floor(total / 86_400_000),
    hours: Math.floor(total / 3_600_000) % 24,
    minutes: Math.floor(total / 60_000) % 60,
    seconds: Math.floor(total / 1000) % 60,
  }
}

function Countdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const time = remaining(now)
  const units = [['Days', time.days], ['Hours', time.hours], ['Minutes', time.minutes], ['Seconds', time.seconds]] as const
  const when = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(weddingTarget)
  return <div className="mt-8 w-full">
    <p className={`${eyebrow} text-brown`}>Counting down to the muhurat</p>
    <p className="mt-1 text-lg italic text-wine">{when} IST</p>
    {time.total > 0 ? <div role="timer" aria-live="off" aria-label={`${time.days} days, ${time.hours} hours, ${time.minutes} minutes and ${time.seconds} seconds until the wedding`} className="mx-auto mt-4 grid max-w-sm grid-cols-4 gap-1.5 sm:gap-3">
      {units.map(([label, value]) => <div key={label} className="relative border border-antique bg-[#f8eedd] px-1 pb-2 pt-3 shadow-[0_8px_20px_#5a1b2414]">
        <span aria-hidden="true" className="absolute inset-1 border border-antique/35" />
        <span className="relative block text-[clamp(1.75rem,8.5vw,2.6rem)] leading-none font-semibold tabular-nums text-wine">{String(value).padStart(label === 'Days' ? 1 : 2, '0')}</span>
        <span className="relative mt-1.5 block font-sans text-[clamp(0.58rem,2.4vw,0.7rem)] font-medium uppercase tracking-[.1em] text-brown sm:tracking-[.16em]">{label}</span>
      </div>)}
    </div> : <p className="mt-4 text-2xl italic text-wine">The celebration has begun.</p>}
  </div>
}

const flaps = [
  { name: 'top', clip: 'polygon(0 0,100% 0,50% 50.5%)', origin: '50% 0', open: 'rotateX(150deg)', delay: 0 },
  { name: 'bottom', clip: 'polygon(0 100%,100% 100%,50% 50.5%)', origin: '50% 100%', open: 'rotateX(-150deg)', delay: .12 },
  { name: 'left', clip: 'polygon(0 0,50% 50.5%,0 100%)', origin: '0 50%', open: 'rotateY(-150deg)', delay: .26 },
  { name: 'right', clip: 'polygon(100% 0,50% 50.5%,100% 100%)', origin: '100% 50%', open: 'rotateY(150deg)', delay: .36 },
]

function Couple() {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'open'>('sealed')
  useEffect(() => {
    if (stage !== 'opening') return
    const timer = window.setTimeout(() => setStage('open'), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 2800)
    return () => window.clearTimeout(timer)
  }, [stage])

  return <section id="couple" data-envelope={stage} className={`${paper} relative isolate overflow-hidden text-center text-wine ${stage === 'open' ? 'min-h-svh' : 'h-svh'}`}>
    <Frame />
    <div
      className="couple-reveal relative mx-auto flex min-h-svh max-w-xl flex-col items-center justify-center px-5 py-10 sm:px-6 sm:py-14"
      onAnimationEnd={event => {
        if (stage === 'opening' && event.target === event.currentTarget && event.animationName === 'reveal-card') setStage('open')
      }}
    >
      <figure className="relative w-fit max-w-full border border-antique bg-[#f8eedd] p-2 shadow-[0_18px_45px_#4a101d2e]">
        <span aria-hidden="true" className="pointer-events-none absolute -inset-2 border border-wine/30" />
        <img src="/wedding/couple-original.webp" alt="Ameya and Chaitali smiling at each other, Chaitali showing her mehendi and ring" width={1086} height={1448} decoding="async" className="block h-auto max-h-[62svh] w-auto max-w-full"
          onError={event => {
            // Retry a failed load with a fresh request instead of keeping a broken image.
            const image = event.currentTarget
            const attempt = Number(image.dataset.retry ?? 0) + 1
            if (attempt > 3) return
            image.dataset.retry = String(attempt)
            window.setTimeout(() => { image.src = `/wedding/couple-original.webp?retry=${attempt}` }, 500 * attempt)
          }} />
      </figure>
      <Countdown />
    </div>

    {stage !== 'open' && <div className="absolute inset-x-0 top-0 z-30 h-svh overflow-hidden bg-[#3a0a15]">
      <div aria-hidden="true" className="envelope-backdrop absolute -inset-10 bg-[url(/wedding/envelope-full.webp)] bg-cover bg-center blur-2xl brightness-[.55]" />
      <button type="button" disabled={stage === 'opening'} onClick={() => setStage('opening')} aria-label="Open the envelope" className="envelope-stage absolute left-1/2 top-1/2 block cursor-pointer touch-manipulation [perspective:1600px]">
        <span className="envelope-camera absolute inset-0 block">
          {flaps.map(flap => <span key={flap.name} aria-hidden="true" className="envelope-piece absolute inset-0 bg-[url(/wedding/envelope-full.webp)] bg-cover bg-center"
            style={{ clipPath: flap.clip, transformOrigin: flap.origin, '--open': flap.open, '--delay': `${.45 + flap.delay}s` } as React.CSSProperties} />)}
          <span aria-hidden="true" className="envelope-crack absolute left-1/2 top-[50.5%] block size-[34%] -translate-1/2">
            <span className="absolute left-1/2 top-1/2 h-px w-full -translate-1/2 rotate-[61deg] bg-linear-to-r from-transparent via-[#ffe7ad] to-transparent" />
            <span className="absolute left-1/2 top-1/2 h-px w-full -translate-1/2 -rotate-[61deg] bg-linear-to-r from-transparent via-[#ffe7ad] to-transparent" />
            <span className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,#ffe4a366,transparent_70%)]" />
          </span>
        </span>
      </button>
      <div aria-hidden="true" className="envelope-light pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,#ffd9a024,transparent_55%),radial-gradient(ellipse_at_center,transparent_55%,#1a030999_100%)]" />
      <div aria-hidden="true" className="envelope-copy pointer-events-none absolute inset-x-6 top-[15%] text-center text-[#f6dfb5] [text-shadow:0_2px_12px_#1a0309]">
        <p className="text-[clamp(1.6rem,6.5vw,2.4rem)] leading-tight italic">A little something awaits you...</p>
      </div>
      <div aria-hidden="true" className="envelope-copy pointer-events-none absolute inset-x-6 bottom-[14%] text-center text-[#f6dfb5] [text-shadow:0_2px_12px_#1a0309]">
        <p className={`${eyebrow} tap-pulse font-semibold`}>Tap to open</p>
      </div>
    </div>}
  </section>
}

function Programme() {
  return null
}

const archPath = 'M2 263v-32c0-28 21-43 46-45-24-29-4-67 25-74 13-4 28-3 42 3-7-36 32-62 69-43 4-35 43-48 79-33 15-19 46-24 62-37 16 13 47 18 62 37 36-15 75-2 79 33 37-19 76 7 69 43 14-6 29-7 42-3 29 7 49 45 25 74 25 2 46 17 46 45v32'

function EventArt({ id, className }: { id: string; className: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <Motif type={id} className={className} /> : <img src={artwork(`event-${id}`)} alt="" loading="lazy" decoding="async" className={className} onError={() => setFailed(true)} />
}

function Itinerary() {
  let index = 0
  return <section id="programme" className={`${velvet} relative isolate scroll-mt-16 overflow-hidden px-2 py-10 sm:px-10 sm:py-16`}>
    <div className="relative mx-auto max-w-[800px] rounded-t-none bg-[#530c1c] px-2 pb-4 pt-5 text-wine shadow-xl sm:px-7 sm:pb-7 sm:pt-8">
      <div data-reveal className="relative">
        <div className="relative mx-[.5%] border-x border-b border-antique bg-ivory bg-[url(/wedding/paper.svg)] px-4 pb-8 sm:px-10 sm:pb-12">
          <svg aria-hidden="true" className="absolute inset-x-[-1px] top-0 h-39 w-[calc(100%+2px)] sm:h-55" viewBox="0 0 650 263" preserveAspectRatio="none">
            <path d={archPath} fill="#f8ebd7" stroke="#c5a264" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path d={archPath} transform="translate(11,11) scale(.966,1)" fill="none" stroke="#c5a264" strokeWidth=".75" vectorEffect="non-scaling-stroke" />
          </svg>
          <header className="relative pb-5 pt-[67px] text-center sm:pb-8 sm:pt-20">
            <ImageAsset name="monogram" alt="A&C floral monogram" className="mx-auto h-16 w-25 rounded-full bg-wine object-contain px-2 sm:h-20 sm:w-32" />
            <p className={`${eyebrow} mt-4 text-wine`}>{wedding.names}</p>
            <p className="mt-1 font-sans text-sm leading-snug text-brown">WELCOME YOU TO THEIR WEDDING CELEBRATIONS</p>
            <Rule className="my-3" />
            <h2 className="font-serif text-[clamp(1.25rem,4.4vw,2.7rem)] leading-snug font-semibold">Wedding Itinerary</h2>
            <p className="mt-2 text-xl italic text-brown sm:text-2xl">February 9–11, 2027</p>
          </header>
          <Programme />
          <div id="itinerary" data-timeline className="relative scroll-mt-16">
            <span aria-hidden="true" className="absolute bottom-5 left-4 top-4 w-px bg-[#dbbea0] sm:left-1/2"><span data-timeline-ink className="absolute inset-0 origin-top bg-wine" /></span>
            {days.map(day => <div key={day.date} className="relative">
              <h3 data-reveal className="relative z-10 mb-3 w-fit rounded-full bg-wine px-4 py-1.5 font-sans text-sm font-semibold tracking-wide text-ivory sm:mx-auto">{day.date}</h3>
              <ol className="mb-3">
                {day.events.map(event => {
                  const left = index++ % 2 === 0
                  return <li key={event.id} className="relative grid min-h-26 items-center pl-10 sm:grid-cols-2 sm:pl-0">
                    <span aria-hidden="true" className="absolute left-4 top-1/2 z-10 size-2.5 -translate-1/2 rounded-full bg-wine ring-2 ring-ivory sm:left-1/2" />
                    <span aria-hidden="true" className={`absolute left-4 top-1/2 h-px w-5 bg-[#a27a43] ${left ? 'sm:left-auto sm:right-1/2' : 'sm:left-1/2'}`} />
                    <div className={`flex min-h-22 min-w-0 items-center gap-1 rounded-sm py-1.5 sm:gap-2 ${left ? 'sm:col-start-1 sm:flex-row-reverse sm:pr-6 sm:text-right' : 'sm:col-start-2 sm:pl-6'}`}>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-[clamp(1.3rem,4.2vw,2rem)] leading-[1.1] font-semibold">{event.title}</h4>
                        {event.time && <p className="mt-1 font-sans text-sm font-medium text-brown">{event.time}</p>}
                        {event.venue && <p className="mt-1 font-sans text-sm text-brown">{event.venue}</p>}
                      </div>
                      <span data-reveal="bloom" className="grid aspect-square w-[clamp(54px,18vw,112px)] shrink-0 place-items-center"><EventArt id={event.id} className="h-full w-full object-contain" /></span>
                    </div>
                  </li>
                })}
              </ol>
            </div>)}
          </div>
          <Rule className="mt-4" />
        </div>
      </div>
    </div>
  </section>
}

function Memory({ memory, position }: { memory: typeof wedding.memories[number]; position: number }) {
  const [failed, setFailed] = useState(false)
  const total = wedding.memories.length
  // Front photo in the middle, its neighbours fanned left and right, the rest tucked behind.
  const place = position === 0 ? 'z-20 -translate-x-1/2 -translate-y-1/2 rotate-[-2deg] scale-100'
    : position === 1 ? 'z-10 -translate-x-[18%] -translate-y-[47%] rotate-[8deg] scale-[.74]'
      : position === total - 1 ? 'z-10 -translate-x-[82%] -translate-y-[53%] rotate-[-8deg] scale-[.74]'
        : 'z-0 -translate-x-1/2 -translate-y-1/2 scale-[.6] opacity-0'
  return <figure aria-hidden={position !== 0} className={`group absolute left-1/2 top-1/2 w-[min(62vw,340px)] border border-antique bg-ivory p-2 shadow-[0_15px_38px_#36101960] transition-[transform,opacity] duration-700 ease-[cubic-bezier(.22,.65,.36,1)] sm:w-[min(50vw,340px)] sm:p-2.5 ${place}`}>
    <div className={`${memory.shape} grid place-items-center overflow-hidden border border-wine/55 bg-[#eed8bb]`}>
      {memory.image && !failed ? <img src={memory.image} alt={memory.caption} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /> :
        <div className="grid h-full w-full place-items-center bg-[url(/wedding/paper.svg)] px-2 text-center text-brown"><span className="font-sans text-sm">Photograph coming soon</span></div>}
    </div>
    <Corner className="left-2 top-2 w-8 text-wine" /><Corner className="bottom-2 right-2 w-8 rotate-180 text-wine" />
  </figure>
}

function Album() {
  const [active, setActive] = useState(0)
  const total = wedding.memories.length
  return <section id="memories" className="relative isolate flex min-h-svh scroll-mt-16 flex-col items-center justify-center gap-5 overflow-hidden bg-[#4a0d1b] bg-[linear-gradient(#3a0913a6,#3a0913a6),url(/wedding/damask.webp)] bg-size-[auto,auto_100%] bg-center px-5 py-12 text-center text-ivory sm:gap-7 sm:px-6 sm:py-16 min-[480px]:bg-size-[auto,420px_auto]">
    <Frame hero />
    <header data-reveal className="relative w-full text-[#ffdfae]">
      <h2 className="text-5xl leading-none italic text-ivory sm:text-7xl">Some Special Moments</h2>
      <Rule className="mt-3" />
    </header>
    <div data-reveal="mask" className="relative mx-auto h-[clamp(320px,85vw,540px)] w-full max-w-2xl">
      {wedding.memories.map((memory, i) => <Memory key={memory.caption} memory={memory} position={(i - active + total) % total} />)}
    </div>
    <div className="relative mx-auto flex w-fit max-w-full items-center gap-4 sm:gap-7" aria-label="Album controls">
      <button type="button" aria-label="Previous photograph" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-antique text-xl transition-colors hover:bg-antique hover:text-wine" onClick={() => setActive((active - 1 + total) % total)}>←</button>
      <div aria-live="polite" className="min-w-0 sm:min-w-48">
        <p className="mt-2 font-sans text-sm text-[#ffe2b2]">{active + 1} / {total}</p>
      </div>
      <button type="button" aria-label="Next photograph" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-antique text-xl transition-colors hover:bg-antique hover:text-wine" onClick={() => setActive((active + 1) % total)}>→</button>
    </div>
  </section>
}

function GuestDetails() {
  const details = [
    ['Wedding venue', wedding.venue], ['Complete address', wedding.address],
    ['Guest instructions', wedding.instructions],
    ['Family contacts', wedding.contact],
  ]
  return <section id="details" className={`${paper} scroll-mt-16`}>
    <div className={`${velvet} relative isolate flex flex-col items-center overflow-hidden px-6 pb-0 pt-11 text-center sm:pt-15`}>
      <header data-reveal className="relative w-full text-[#ffdfae]"><h2 className="text-5xl italic text-ivory sm:text-7xl">Wedding Details</h2><Rule className="mt-2" /><p className="mx-auto mb-5 mt-0 max-w-sm font-sans text-sm">Venue and guest information for the wedding celebration.</p></header>
    </div>
    <div className="mx-auto max-w-3xl px-5 py-8 sm:px-10 sm:py-12" data-reveal="page">
      <dl className="grid gap-x-8 border-t border-antique sm:grid-cols-2">
        {details.map(([label, value]) => <div key={label} className="border-b border-antique/55 py-4"><dt className="text-xl font-semibold">{label}</dt><dd className="mt-1 whitespace-pre-line font-sans text-sm leading-relaxed text-brown">{value || 'To be announced'}</dd></div>)}
        <div className="py-4"><dt className="text-xl font-semibold">Google Maps</dt><dd className="mt-1 font-sans text-sm text-brown"><a className="inline-flex min-h-11 items-center underline hover:text-wine" href={wedding.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a></dd></div>
      </dl>
      <div className="mt-5 overflow-hidden border border-antique bg-ivory p-2 shadow-[0_10px_30px_#5a1b2414]">
        <iframe
          src={wedding.mapEmbedUrl}
          title="Mantra Celebrations Hall location"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  </section>
}

const links = [['Invitation', 'invitation'], ['Programme', 'programme'], ['Events', 'celebrations'], ['Memories', 'memories'], ['Details', 'details']]
const youtubeVideoId = '55-_bXQ3x4c'

function BackgroundMusic({ active, playing, onToggle }: { active: boolean; playing: boolean; onToggle: () => void }) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [origin] = useState(() => (typeof window !== 'undefined' ? window.location.origin : ''))

  const sendCommand = (func: 'playVideo' | 'pauseVideo' | 'unMute' | 'mute') => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      'https://www.youtube.com',
    )
  }

  useEffect(() => {
    if (!active) return
    if (playing) {
      sendCommand('unMute')
      sendCommand('playVideo')
    } else {
      sendCommand('pauseVideo')
    }
  }, [active, playing])

  const embedSrc = `https://www.youtube.com/embed/${youtubeVideoId}?enablejsapi=1&autoplay=0&controls=0&disablekb=1&fs=0&loop=1&playlist=${youtubeVideoId}&modestbranding=1&playsinline=1&rel=0${origin ? `&origin=${encodeURIComponent(origin)}` : ''}`

  return <>
    <iframe
      ref={iframeRef}
      title="Wedding background music"
      src={embedSrc}
      allow="autoplay; encrypted-media"
      tabIndex={-1}
      aria-hidden="true"
      className="pointer-events-none fixed -left-10 -top-10 size-px opacity-0"
      onLoad={() => {
        if (active && playing) {
          sendCommand('unMute')
          sendCommand('playVideo')
        }
      }}
    />
    {active && (
      <button
        type="button"
        onClick={onToggle}
        aria-label={playing ? 'Mute background music' : 'Play background music'}
        aria-pressed={playing}
        className="fixed bottom-4 right-4 z-50 inline-flex size-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-antique/80 bg-wine/90 text-ivory shadow-[0_8px_24px_#1d050a66] backdrop-blur-xs transition-colors hover:border-[#f0d5a3] hover:bg-wine sm:bottom-6 sm:right-6"
      >
        {playing ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 opacity-75" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
            <path d="M3 3l18 18" />
          </svg>
        )}
      </button>
    )}
  </>
}

function IntroVideo({ onComplete }: { onComplete: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [fadingOut, setFadingOut] = useState(false)
  const completed = useRef(false)

  const finish = () => {
    if (completed.current) return
    completed.current = true
    onComplete()
  }

  const startFadeOut = () => {
    setFadingOut(true)
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true))
    const video = videoRef.current
    if (video) {
      video.muted = true
      video.play().catch(() => {
        // If autoplay is blocked, fall through to the invitation rather than stalling.
        startFadeOut()
      })
    }
    const maxTimer = window.setTimeout(startFadeOut, 15000)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(maxTimer)
    }
  }, [])

  useEffect(() => {
    if (!fadingOut) return
    const timer = window.setTimeout(finish, 700)
    return () => window.clearTimeout(timer)
  }, [fadingOut])

  return (
    <div
      className={`fixed inset-0 z-30 flex items-center justify-center bg-[#210b0e] transition-opacity duration-700 ease-in-out ${visible && !fadingOut ? 'opacity-100' : 'opacity-0'}`}
    >
      <video
        ref={videoRef}
        src="/wedding/gemini_generated_video.mp4"
        muted
        playsInline
        autoPlay
        preload="auto"
        onTimeUpdate={event => {
          const video = event.currentTarget
          if (!fadingOut && video.duration && video.duration - video.currentTime <= 0.7) {
            startFadeOut()
          }
        }}
        onEnded={startFadeOut}
        onError={finish}
        className="h-full w-full object-cover"
      />
    </div>
  )
}

export default function App() {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'video' | 'open'>('closed')
  const [musicPlaying, setMusicPlaying] = useState(false)
  const finishOpening = () => setPhase(current => (current === 'opening' ? 'video' : current))
  const finishVideo = () => setPhase(current => (current === 'video' ? 'open' : current))
  useEffect(() => {
    if (phase === 'open') {
      const frame = requestAnimationFrame(() => document.getElementById('invitation')?.focus({ preventScroll: true }))
      return () => cancelAnimationFrame(frame)
    }
    if (phase !== 'opening') return
    const timer = window.setTimeout(
      finishOpening,
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 2200,
    )
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase !== 'open') return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        if (!reduceMotion.matches) entry.target.setAttribute('data-in-view', '')
        observer?.unobserve(entry.target)
      }
    }, { threshold: 0.08 }) : null
    document.querySelectorAll('[data-reveal]').forEach(element => observer?.observe(element))

    const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-motion]'))
    const timeline = document.querySelector<HTMLElement>('[data-timeline]')
    const nav = document.querySelector<HTMLElement>('[data-scroll-progress]')
    const clamp = (n: number) => Math.max(0, Math.min(1, n))
    let frame = 0
    const paint = () => {
      frame = 0
      const height = window.innerHeight
      const progress = clamp(window.scrollY / Math.max(1, document.documentElement.scrollHeight - height))
      if (reduceMotion.matches) {
        timeline?.style.removeProperty('--timeline')
        nav?.style.removeProperty('--reading')
        scenes.forEach(scene => {
          scene.style.removeProperty('--portrait-drift')
        })
        return
      }
      const timelineBox = timeline?.getBoundingClientRect()
      const positions = scenes.map(scene => {
        const box = scene.getBoundingClientRect()
        return clamp((height - box.top) / (height + box.height))
      })
      if (timelineBox) timeline?.style.setProperty('--timeline', `${clamp((height * .74 - timelineBox.top) / Math.max(1, timelineBox.height - 18))}`)
      nav?.style.setProperty('--reading', `${progress}`)
      scenes.forEach((scene, i) => {
        scene.style.setProperty('--portrait-drift', `${(positions[i] - .5) * 5}%`)
      })
    }
    const queuePaint = () => { if (!frame) frame = requestAnimationFrame(paint) }
    queuePaint()
    window.addEventListener('scroll', queuePaint, { passive: true })
    window.addEventListener('resize', queuePaint)
    reduceMotion.addEventListener('change', queuePaint)
    return () => {
      observer?.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queuePaint)
      window.removeEventListener('resize', queuePaint)
      reduceMotion.removeEventListener('change', queuePaint)
    }
  }, [phase])

  return <>
    {phase === 'opening' && <div aria-hidden="true" className={`${velvet} fixed inset-0`} />}
    {phase === 'video' && <IntroVideo onComplete={finishVideo} />}
    {phase === 'open' && <div>
      <main>
        <Invitation />
        <Couple />
        <Itinerary />
        <Album />
        <GuestDetails />
      </main>
      <footer className="relative isolate h-svh overflow-hidden bg-[#450311] text-center">
        <div className="closing-stage @container absolute left-1/2 top-1/2">
          <img src="/wedding/closing-background.webp" alt="" width={941} height={1672} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full" />
          {/* Text sits in the image's empty centre, between the flowers above and the couple's feet below. */}
          <div data-reveal="page" className="absolute inset-x-[17%] bottom-[42%] top-[26%] flex flex-col items-center justify-center [text-shadow:0_2px_10px_#2a0109]">
            <p className="text-[clamp(0.9rem,4.2cqw,1.5rem)] leading-snug italic text-ivory/90">With love, joy and the blessings of our families.</p>
            <h2 className="mt-[3cqw] text-[clamp(1.9rem,9.6cqw,3.75rem)] leading-[.95] font-medium italic text-[#e6c37f]">{wedding.names}</h2>
            <p className="mt-[3cqw] font-sans text-[clamp(0.7rem,3cqw,1rem)] font-semibold uppercase tracking-[.32em] text-[#e6c37f]">{wedding.date}</p>
            <button type="button" className="mt-[5cqw] inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 border border-antique/80 bg-transparent px-5 py-2 font-sans text-[clamp(0.75rem,3.1cqw,0.95rem)] font-medium tracking-[.12em] text-ivory transition-colors hover:border-[#e6c37f] hover:bg-[#e6c37f]/10" onClick={() => {
              window.scrollTo({ top: 0, behavior: 'instant' })
              setPhase('closed')
              requestAnimationFrame(() => document.querySelector<HTMLButtonElement>('[aria-label="Palace entrance"] button')?.focus())
            }}>Return to the palace <span aria-hidden="true">↑</span></button>
          </div>
        </div>
      </footer>
    </div>}
    {(phase === 'closed' || phase === 'opening') && <Palace opening={phase === 'opening'} onOpen={() => { setPhase('opening'); setMusicPlaying(true) }} onFinish={finishOpening} />}
    <BackgroundMusic active={phase !== 'closed'} playing={musicPlaying} onToggle={() => setMusicPlaying(current => !current)} />
  </>
}
