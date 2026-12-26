import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Sparkles, Zap, Compass, X, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  VERIFICATION_TIERS,
  THOR_ERAS,
  LOKI_ERAS,
  BROTHERHOOD_MOMENTS,
  DIALOGUES,
  GALLERY_ITEMS,
  LEGACY_PILLARS,
} from './data/archiveData';
import { SplitHeroCanvas } from './components/RealmCanvases';

const TABS = ['home', 'thor', 'loki', 'brotherhood', 'dialogues', 'gallery', 'legacy'];

function Badge({ tier }) {
  const meta = VERIFICATION_TIERS[tier] || VERIFICATION_TIERS.CANON;
  return (
    <span className={`inline-block rounded-sm border px-2 py-0.5 font-mono text-[10px] tracking-widest ${meta.tone}`}>
      {meta.label}
    </span>
  );
}

export default function App() {
  const [tab, setTab] = useState('home');
  const [realm, setRealm] = useState('eternity');
  const [spoilers, setSpoilers] = useState(false);
  const [dialogueCat, setDialogueCat] = useState('All');
  const [galleryCat, setGalleryCat] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [selectedMoment, setSelectedMoment] = useState(BROTHERHOOD_MOMENTS[0]);

  useEffect(() => {
    document.documentElement.setAttribute('data-realm', realm);
  }, [realm]);

  const navigate = (nextTab, nextRealm) => {
    setTab(nextTab);
    if (nextRealm) setRealm(nextRealm);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = ['All', ...new Set(DIALOGUES.map((d) => d.category))];
  const filteredDialogues =
    dialogueCat === 'All' ? DIALOGUES : DIALOGUES.filter((d) => d.category === dialogueCat);

  const galleryCats = ['All', ...new Set(GALLERY_ITEMS.map((g) => g.category))];
  const filteredGallery =
    galleryCat === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === galleryCat);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-500">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <button
            onClick={() => navigate('home', 'eternity')}
            className="font-['Cinzel'] text-sm font-bold tracking-[0.2em] text-amber-300"
          >
            THUNDER &amp; MISCHIEF
          </button>
          <nav className="flex flex-wrap items-center gap-1.5 text-xs">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() =>
                  navigate(t, t === 'thor' ? 'thunder' : t === 'loki' ? 'stories' : 'eternity')
                }
                className={`rounded-sm px-2.5 py-1.5 capitalize transition ${
                  tab === t
                    ? 'bg-white/15 text-white'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
            <button
              onClick={() => setSpoilers((s) => !s)}
              className="ml-2 flex items-center gap-1 rounded-sm border border-amber-400/30 px-2.5 py-1.5 font-mono text-[11px] text-amber-200"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              Doomsday Spoilers: {spoilers ? 'ON' : 'OFF'}
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {tab === 'home' && (
              <section className="relative overflow-hidden rounded-md border border-white/10 px-6 py-24 text-center">
                <SplitHeroCanvas />
                <div className="relative z-10 mx-auto max-w-3xl">
                  <p className="font-mono text-xs tracking-[0.28em] text-amber-200/80">
                    TWO BROTHERS. TWO DESTINIES. ONE BOND BEYOND TIME.
                  </p>
                  <h1 className="mt-4 font-['Cinzel'] text-4xl font-bold tracking-[0.14em] sm:text-6xl">
                    THUNDER &amp; MISCHIEF
                  </h1>
                  <p className="mt-4 font-['Cormorant_Garamond'] text-2xl italic text-zinc-200">
                    “Some bonds are written in blood. Others are written across eternity.”
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => navigate('brotherhood', 'eternity')}
                      className="rounded-sm border border-amber-300/60 bg-gradient-to-r from-amber-500/20 to-emerald-500/20 px-6 py-3 font-mono text-xs tracking-widest text-white hover:border-emerald-300"
                    >
                      ENTER EXPERIENCE
                    </button>
                    <button
                      onClick={() => navigate('thor', 'thunder')}
                      className="flex items-center gap-1.5 rounded-sm border border-amber-400/30 px-4 py-3 text-xs text-amber-200"
                    >
                      <Zap className="h-4 w-4" /> Realm of Thunder
                    </button>
                    <button
                      onClick={() => navigate('loki', 'stories')}
                      className="flex items-center gap-1.5 rounded-sm border border-emerald-400/30 px-4 py-3 text-xs text-emerald-200"
                    >
                      <Sparkles className="h-4 w-4" /> Realm of Stories
                    </button>
                  </div>
                </div>
              </section>
            )}

            {tab === 'thor' && (
              <section className="space-y-6">
                <div className="border-b border-amber-400/20 pb-4">
                  <p className="font-mono text-xs tracking-widest text-amber-300">THE REALM OF THUNDER</p>
                  <h2 className="mt-1 font-['Cinzel'] text-3xl font-bold">Thor Odinson</h2>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {THOR_ERAS.map((era) => {
                    const locked = era.tier === 'CURRENT' && !spoilers;
                    return (
                      <div key={era.title} className="rounded-sm border border-amber-400/20 bg-[#0D1526] p-5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-amber-300">{era.year}</span>
                          <Badge tier={era.tier} />
                        </div>
                        <h3 className="mt-2 font-['Cinzel'] text-xl">{era.title}</h3>
                        <p className="mt-2 text-sm text-zinc-300">
                          {locked ? 'Spoiler shield active — toggle Doomsday Spoilers ON to view.' : era.summary}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {tab === 'loki' && (
              <section className="space-y-6">
                <div className="border-b border-emerald-400/20 pb-4">
                  <p className="font-mono text-xs tracking-widest text-emerald-300">THE REALM OF STORIES</p>
                  <h2 className="mt-1 font-['Cormorant_Garamond'] text-4xl italic">Loki Laufeyson</h2>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {LOKI_ERAS.map((era) => {
                    const locked = era.tier === 'CURRENT' && !spoilers;
                    return (
                      <div key={era.title} className="rounded-sm border border-emerald-400/20 bg-[#0A1A16] p-5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-emerald-300">{era.year}</span>
                          <Badge tier={era.tier} />
                        </div>
                        <h3 className="mt-2 text-lg font-semibold text-emerald-100">{era.title}</h3>
                        <p className="mt-2 text-sm text-zinc-300">
                          {locked ? 'Spoiler shield active — toggle Doomsday Spoilers ON to view.' : era.summary}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {tab === 'brotherhood' && (
              <section className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-5">
                  <p className="font-mono text-xs tracking-widest text-zinc-400">BEYOND ETERNITY</p>
                  <h2 className="font-['Cinzel'] text-3xl font-bold">The Brotherhood Timeline</h2>
                  {BROTHERHOOD_MOMENTS.map((m) => (
                    <button
                      key={m.era}
                      onClick={() => setSelectedMoment(m)}
                      className={`w-full rounded-sm border p-4 text-left transition ${
                        selectedMoment.era === m.era
                          ? 'border-amber-300/60 bg-white/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{m.era}</span>
                        <Badge tier={m.tier} />
                      </div>
                      <p className="mt-1 font-mono text-xs text-zinc-400">{m.source}</p>
                    </button>
                  ))}
                </div>
                <div className="rounded-sm border border-white/15 bg-[#0D1018] p-6 lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-amber-300">{selectedMoment.source}</span>
                    <Badge tier={selectedMoment.tier} />
                  </div>
                  <h3 className="mt-3 font-['Cinzel'] text-2xl">{selectedMoment.era}</h3>
                  <blockquote className="mt-4 border-l-2 border-emerald-400 pl-4 font-['Cormorant_Garamond'] text-2xl italic text-zinc-100">
                    {selectedMoment.quote}
                  </blockquote>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">{selectedMoment.context}</p>
                </div>
              </section>
            )}

            {tab === 'dialogues' && (
              <section className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-['Cinzel'] text-3xl font-bold">Dialogue Archive</h2>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((c) => (
                      <button
                        key={c}
                        onClick={() => setDialogueCat(c)}
                        className={`rounded-sm border px-3 py-1 font-mono text-xs ${
                          dialogueCat === c ? 'border-amber-300 bg-white/15' : 'border-white/10 text-zinc-400'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredDialogues.map((d) => (
                    <article key={d.id} className="rounded-sm border border-white/10 bg-[#0D1018] p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-zinc-400">{d.source}</span>
                        <Badge tier={d.tier} />
                      </div>
                      <p className="mt-3 font-['Cormorant_Garamond'] text-2xl italic text-zinc-100">{d.line}</p>
                      <p className="mt-2 text-xs text-zinc-400">{d.note}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {tab === 'gallery' && (
              <section className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-['Cinzel'] text-3xl font-bold">Visual Museum</h2>
                  <div className="flex flex-wrap gap-2">
                    {galleryCats.map((c) => (
                      <button
                        key={c}
                        onClick={() => setGalleryCat(c)}
                        className={`rounded-sm border px-3 py-1 font-mono text-xs ${
                          galleryCat === c ? 'border-emerald-300 bg-white/15' : 'border-white/10 text-zinc-400'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {filteredGallery.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => setLightboxIdx(idx)}
                      className="group overflow-hidden rounded-sm border border-white/10 bg-[#0D1018] text-left"
                    >
                      <div
                        className={`flex h-44 items-end p-4 ${
                          item.realm === 'thunder'
                            ? 'bg-gradient-to-br from-[#0D1526] to-amber-500/20'
                            : item.realm === 'stories'
                            ? 'bg-gradient-to-br from-[#0A1A16] to-emerald-500/20'
                            : 'bg-gradient-to-br from-amber-500/15 via-[#0D1018] to-emerald-500/15'
                        }`}
                      >
                        <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-200">
                          {item.category}
                        </span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-medium text-white group-hover:text-amber-200">{item.title}</h3>
                        <p className="mt-1 text-xs text-zinc-400">{item.caption}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {tab === 'legacy' && (
              <section className="space-y-6 rounded-sm border border-white/10 bg-[#0D1018] p-8">
                <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-amber-300">
                  <Compass className="h-4 w-4" /> THE LEGACY
                </div>
                <h2 className="font-['Cinzel'] text-3xl font-bold">Beyond Rivalry, Beyond Time</h2>
                <div className="flex flex-wrap gap-2">
                  {LEGACY_PILLARS.map((p) => (
                    <span key={p} className="rounded-sm border border-white/15 px-3 py-1 font-mono text-xs text-zinc-200">
                      {p}
                    </span>
                  ))}
                </div>
                <p className="max-w-3xl font-['Cormorant_Garamond'] text-2xl leading-relaxed italic text-zinc-100">
                  One summoned the storm to protect a throne; the other wove the branches so any world could survive.
                  Even across fractures, crowns, and silence, their story remains a tribute to brothers who never truly let go.
                </p>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {lightboxIdx !== null && filteredGallery[lightboxIdx] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
          <div className="w-full max-w-xl rounded-sm border border-white/20 bg-[#0D1018] p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-['Cinzel'] text-xl">{filteredGallery[lightboxIdx].title}</h3>
              <button onClick={() => setLightboxIdx(null)} aria-label="Close lightbox">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm text-zinc-300">{filteredGallery[lightboxIdx].caption}</p>
            <div className="mt-6 flex justify-between">
              <button
                onClick={() => setLightboxIdx((i) => (i - 1 + filteredGallery.length) % filteredGallery.length)}
                className="flex items-center gap-1 rounded-sm border border-white/15 px-3 py-1.5 text-xs"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>
              <button
                onClick={() => setLightboxIdx((i) => (i + 1) % filteredGallery.length)}
                className="flex items-center gap-1 rounded-sm border border-white/15 px-3 py-1.5 text-xs"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}