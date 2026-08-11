"use client";

import Image from "next/image";
import {
  ArrowRight,
  BookmarkSimple,
  Check,
  ChatCircle,
  ClipboardText,
  Columns,
  Compass,
  Copy,
  GridFour,
  ImageSquare,
  Info,
  Moon,
  Notebook,
  Palette,
  Sparkle,
  SquaresFour,
  Sun,
  TextT,
  User,
  WaveSine,
  X,
} from "@phosphor-icons/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { designSections } from "@/data/catalog";
import { companyThemes } from "@/data/company-themes";
import { recipes } from "@/data/recipes";
import { applyCompanyTheme, buildDesignPrompt, isCompanyThemeCustomized } from "@/lib/prompt";
import { appliedAtlasStyle, previewStyle, resolvePreviewDirection } from "@/lib/preview";
import { defaultSelectionState, restoreSelectionState, STORAGE_KEY } from "@/lib/state";
import type { CompanyTheme, DesignOption, DesignSection, PreviewDirection, SelectionState } from "@/types/design";

const sectionIcons: Record<string, typeof GridFour> = {
  styles: Sparkle,
  color: Palette,
  typography: TextT,
  themes: BookmarkSimple,
  layout: Columns,
  components: GridFour,
  motion: WaveSine,
  spacing: SquaresFour,
  imagery: ImageSquare,
  voice: ChatCircle,
};

function BrandMark() {
  return (
    <a className="brand" href="#top" aria-label="Taste Atlas home">
      <span className="brandTape" aria-hidden="true" />
      <span>Taste<br />Atlas</span>
    </a>
  );
}

function Sidebar({ theme, onToggleTheme }: { theme: SelectionState["themePreference"]; onToggleTheme: () => void }) {
  return (
    <aside className="sidebar">
      <BrandMark />
      <p className="brandNote">Visual vocabulary for curious makers.</p>
      <nav aria-label="Primary">
        <a className="sideLink active" href="#atlas"><Compass size={20} /> Atlas</a>
        <a className="sideLink" href="#recipes"><BookmarkSimple size={20} /> Recipes</a>
        <a className="sideLink" href="#prompting"><Notebook size={20} /> Field notes</a>
        <a className="sideLink" href="#glossary"><ClipboardText size={20} /> Glossary</a>
        <span className="sideDivider" />
        <a className="sideLink" href="#how"><Info size={20} /> How it works</a>
        <a className="sideLink" href="#about"><User size={20} /> About</a>
      </nav>
      <button className="themeButton sideTheme" onClick={onToggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
        {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        {theme === "light" ? "Dark" : "Light"}
      </button>
    </aside>
  );
}

function MobileHeader({ theme, onToggleTheme }: { theme: SelectionState["themePreference"]; onToggleTheme: () => void }) {
  return (
    <header className="mobileHeader">
      <BrandMark />
      <button className="themeButton" onClick={onToggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
        {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
      </button>
    </header>
  );
}

function ChapterNav({ activeSection }: { activeSection: string }) {
  return (
    <nav className="chapterNav" aria-label="Design chapters">
      <span className="chapterLabel">Chapters</span>
      <div className="chapterScroller">
        {designSections.map((section) => {
          const Icon = sectionIcons[section.id];
          return (
            <a key={section.id} href={`#${section.id}`} className={activeSection === section.id ? "active" : ""}>
              <Icon size={19} /> {section.eyebrow.split(" ")[0]}
            </a>
          );
        })}
        <a href="#company-dna" className={activeSection === "company-dna" ? "active" : ""}><Sparkle size={19} /> Company DNA</a>
      </div>
    </nav>
  );
}

function OptionPreview({ option }: { option: DesignOption }) {
  const effect = option.previewEffect;
  const colors = effect.palette ?? ["#fffaf3", "#2f0b2f", "#c94332", "#c8b5df"];
  const fontStyle = { fontFamily: effect.displayFont ?? '"Bricolage Grotesque Variable", sans-serif' };
  return (
    <div className={`optionPreview preview-${option.preview} option-${option.id}`} aria-hidden="true">
      {option.preview === "color" && <div className="miniPalette">{colors.map((color, index) => <span key={`${color}-${index}`} style={{ background: color }} />)}</div>}
      {option.preview === "type" && <div className="miniType" style={fontStyle}><b>Aa</b><span>Design words, distinctly.</span></div>}
      {option.preview === "layout" && <div className={`miniLayout layout-${effect.layout ?? "sidebar"}`}><span /><span /><span /><span /></div>}
      {option.preview === "button" && <div className="miniControl" style={{ borderRadius: effect.radius ?? 10, minHeight: effect.controlHeight ?? 40 }}>Explore <ArrowRight size={14} /></div>}
      {option.preview === "motion" && <div className={`miniMotion motion-${effect.motion ?? "quiet"}`}><span /><i /><b /></div>}
      {option.preview === "space" && <div className="miniSpace" style={{ gap: `${(effect.spacing ?? 1) * 8}px` }}><span /><span /><span /></div>}
      {option.preview === "image" && <div className={`miniImage image-${effect.imagery ?? "collage"}`}><Image src={effect.imagery === "hands" ? "/images/company-dna.png" : effect.imagery === "still-life" ? "/images/type-still-life.png" : "/images/hero-collage.png"} alt="" fill sizes="150px" /></div>}
      {(option.preview === "style" || option.preview === "surface") && <div className={`miniSurface surface-${effect.surface ?? "paper"}`}><span /><span /><b /></div>}
      {option.preview === "voice" && <div className={`miniVoice voice-${effect.voice ?? "warm"}`}><b>{effect.voice === "plain" ? "Start here." : effect.voice === "premium" ? "A considered edit." : "Make room for ideas."}</b><span>One clear next step</span></div>}
    </div>
  );
}

function OptionCard({ option, checked, onToggle }: { option: DesignOption; checked: boolean; onToggle: (id: string) => void }) {
  return (
    <label className={`optionCard ${checked ? "selected" : ""}`}>
      <input type="checkbox" checked={checked} onChange={() => onToggle(option.id)} />
      <span className="checkMark" aria-hidden="true">{checked && <Check size={15} weight="bold" />}</span>
      <OptionPreview option={option} />
      <span className="optionCopy">
        <strong>{option.title}</strong>
        <span>{option.description}</span>
        <small>{option.group}</small>
      </span>
    </label>
  );
}

function CatalogSection({ section, selected, onToggle, featuredImage }: { section: DesignSection; selected: Set<string>; onToggle: (id: string) => void; featuredImage?: { src: string; alt: string } }) {
  return (
    <section className="catalogSection" id={section.id} data-section>
      <header className="sectionHeader">
        <div>
          <span className="sectionNumber">{String(section.order).padStart(2, "0")}</span>
          <p className="eyebrow">{section.eyebrow}</p>
          <h2>{section.title}</h2>
        </div>
        <p>{section.introduction}</p>
      </header>
      {featuredImage && (
        <figure className="chapterPhoto">
          <Image src={featuredImage.src} alt={featuredImage.alt} fill sizes="(max-width: 780px) 100vw, 80vw" />
        </figure>
      )}
      {section.optionGroups.map((group) => (
        <div className="optionGroup" key={group.name}>
          <div className="groupTitle"><h3>{group.name}</h3><span>{group.options.length} ideas</span></div>
          <div className="optionGrid">
            {group.options.map((option) => <OptionCard key={option.id} option={option} checked={selected.has(option.id)} onToggle={onToggle} />)}
          </div>
        </div>
      ))}
    </section>
  );
}

const previewCopy: Record<PreviewDirection["voice"], { eyebrow: string; headline: string; body: string; cta: string }> = {
  plain: { eyebrow: "A clearer way forward", headline: "Make the next move obvious.", body: "Give people one useful path, then make it easy to take.", cta: "Get started" },
  warm: { eyebrow: "A little room to think", headline: "A useful idea is taking shape.", body: "Collect the details that feel right and make a direction you can share.", cta: "See the direction" },
  editorial: { eyebrow: "Field note 01", headline: "An interface with a point of view.", body: "Shape rhythm, contrast, and a little tension into something unmistakably yours.", cta: "Read the edit" },
  precise: { eyebrow: "System status: ready", headline: "Every decision has a job.", body: "A concise interface is easier to scan, use, and improve.", cta: "Review system" },
  premium: { eyebrow: "The considered edit", headline: "Less, with intention.", body: "A restrained system lets texture, proportion, and language do the work.", cta: "Discover more" },
  community: { eyebrow: "Made for the conversation", headline: "Bring more people into the room.", body: "Clear signals and generous actions make participation feel natural.", cta: "Join in" },
};

const previewImage = (imagery: PreviewDirection["imagery"]) => {
  if (imagery === "hands") return "/images/company-dna.png";
  if (imagery === "still-life" || imagery === "diagram") return "/images/type-still-life.png";
  return "/images/hero-collage.png";
};

function DirectionCanvas({ direction, applied, open, onClose }: { direction: PreviewDirection; applied: boolean; open: boolean; onClose: () => void }) {
  const copy = previewCopy[direction.voice];
  return (
    <aside className={`directionDock ${open ? "open" : ""}`} aria-label="Live direction preview">
      <div className="directionDockHead">
        <div><p className="eyebrow">Live direction</p><strong>{applied ? "Applied to Atlas" : "Previewing your draft"}</strong></div>
        <button className="iconButton directionClose" onClick={onClose} aria-label="Close live preview"><X size={18} /></button>
      </div>
      <div className={`directionCanvas surface-${direction.surface} layout-${direction.layout} motion-${direction.motion} density-${direction.density}`} style={previewStyle(direction)}>
        <div className="canvasNav"><b>luma</b><span>Journal</span><span>Library</span><i /></div>
        <div className="canvasBody">
          <div className="canvasCopy"><p>{copy.eyebrow}</p><h2>{copy.headline}</h2><span>{copy.body}</span><button style={{ minHeight: direction.controlHeight, borderRadius: direction.radius }}>{copy.cta} <ArrowRight size={14} /></button></div>
          {direction.imagery === "type-led" ? <div className="canvasTypeOnly" style={{ fontFamily: direction.displayFont }}>A<br />Z</div> : <figure className="canvasImage"><Image src={previewImage(direction.imagery)} alt="Original Taste Atlas editorial collage used in the live direction preview." fill sizes="360px" /></figure>}
          <div className="canvasCards"><article><span /> <b>Signal</b><small>Clear hierarchy</small></article><article><span /> <b>Rhythm</b><small>Useful pace</small></article></div>
        </div>
        <div className="canvasFooter"><span>{direction.activeOptionTitles.slice(-2).join(" · ") || "Start with an instinct"}</span><i><b /> <b /> <b /></i></div>
      </div>
      <p className="directionCaption" aria-live="polite">{direction.title}. Your newest compatible choice leads this visual preview.</p>
    </aside>
  );
}

function CompanyCard({ theme, active, customized, onApply }: { theme: CompanyTheme; active: boolean; customized: boolean; onApply: () => void }) {
  const style = { "--theme-font": theme.preview.fontStack, "--theme-radius": `${theme.preview.radius}px`, "--theme-height": `${theme.preview.controlHeight}px` } as React.CSSProperties;
  return (
    <article className={`companyCard ${active ? "active" : ""}`} style={style}>
      <div className="companyTop"><span>{active && customized ? "Customized" : active ? "Applied" : "Unofficial study"}</span><span>{theme.preview.baseTypeSize}px</span></div>
      <h3 style={{ fontFamily: theme.preview.fontStack }}>{theme.displayName}</h3>
      <p>{theme.summary}</p>
      <div className="typeSample" style={{ fontFamily: theme.preview.fontStack }}>Aa <small>012</small></div>
      <div className="colorStrip" aria-label="Theme color preview">
        {theme.preview.colors.map((color) => <span key={color} style={{ background: color }} />)}
      </div>
      <div className="companyMeta"><span>{theme.preview.spacing}</span><span>{theme.preview.density}</span></div>
      <button onClick={onApply}>{active ? "Preview study again" : "Preview study"}</button>
      <details><summary>About this study</summary><p>{theme.disclaimer}</p><a href={theme.inspirationUrl} target="_blank" rel="noreferrer">View public reference</a></details>
    </article>
  );
}

function CompanyDNA({ activeThemeId, selectedIds, onApply }: { activeThemeId: string | null; selectedIds: string[]; onApply: (id: string) => void }) {
  return (
    <section className="companySection" id="company-dna" data-section>
      <header className="sectionHeader companyHeader">
        <div><span className="sectionNumber">06</span><p className="eyebrow">Company DNA</p><h2>Study systems, not screenshots</h2></div>
        <p>Apply a recognizable product language as a starting recipe, then change every ingredient until it becomes yours.</p>
      </header>
      <figure className="companyPhoto"><Image src="/images/company-dna.png" alt="Hands comparing five unbranded interface style boards with palettes, buttons, and size scales." fill sizes="(max-width: 780px) 100vw, 80vw" /></figure>
      <p className="companyDisclaimer">These are independent educational studies. Taste Atlas is not affiliated with or endorsed by the companies named below, and uses no company logos or proprietary screenshots.</p>
      <div className="companyGrid">
        {companyThemes.map((theme) => (
          <CompanyCard key={theme.id} theme={theme} active={activeThemeId === theme.id} customized={isCompanyThemeCustomized(activeThemeId === theme.id ? theme.id : null, selectedIds)} onApply={() => onApply(theme.id)} />
        ))}
      </div>
    </section>
  );
}

function PromptDrawer({ open, prompt, onChange, onCopy, onClose }: { open: boolean; prompt: string; onChange: (value: string) => void; onCopy: () => void; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="drawerBackdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="promptDrawer" role="dialog" aria-modal="true" aria-labelledby="prompt-title">
        <div className="drawerHead"><div><p className="eyebrow">Your working brief</p><h2 id="prompt-title">Shape the prompt</h2></div><button className="iconButton" onClick={onClose} aria-label="Close prompt"><X size={22} /></button></div>
        <p>Edit anything. Your words remain until you change a selection.</p>
        <textarea value={prompt} onChange={(event) => onChange(event.target.value)} aria-label="Generated design prompt" />
        <div className="drawerActions"><button className="secondaryButton" onClick={onClose}>Keep exploring</button><button className="primaryButton" onClick={onCopy}><Copy size={18} /> Copy prompt</button></div>
      </section>
    </div>
  );
}

function PromptTray({ count, hasPendingApplication, onView, onPreview, onApply, onRevert, onClear }: { count: number; hasPendingApplication: boolean; onView: () => void; onPreview: () => void; onApply: () => void; onRevert: () => void; onClear: () => void }) {
  return (
    <div className={`promptTray ${count ? "visible" : ""}`} aria-live="polite">
      <div className="trayCount"><strong>{count}</strong><span>{count === 1 ? "ingredient" : "ingredients"}<small> ready to shape</small></span></div>
      <button className="clearButton" onClick={onClear} disabled={!count}>Clear</button>
      <button className="trayButton" onClick={onPreview}>Preview</button>
      {hasPendingApplication ? <button className="applyButton" onClick={onApply}>Apply to Atlas</button> : <button className="trayButton" onClick={onRevert} disabled={!count}>Applied</button>}
      <button className="primaryButton" onClick={onView}><Sparkle size={18} weight="fill" /> Shape my prompt</button>
    </div>
  );
}

export function TasteAtlasApp() {
  const [state, setState] = useState<SelectionState>(defaultSelectionState);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("styles");
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    const restored = restoreSelectionState(window.localStorage.getItem(STORAGE_KEY));
    const generated = buildDesignPrompt(restored.selectedIds, restored.activeCompanyThemeId);
    // Hydration is the deliberate boundary where browser-only persisted state enters the app.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({ ...restored, editablePrompt: restored.editablePrompt || generated });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.documentElement.dataset.theme = state.themePreference;
  }, [hydrated, state]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { rootMargin: "-20% 0px -65%", threshold: [0.05, 0.25] });
    document.querySelectorAll("[data-section]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const selected = useMemo(() => new Set(state.selectedIds), [state.selectedIds]);
  const draftDirection = useMemo(() => resolvePreviewDirection(state.selectedIds, state.activeCompanyThemeId), [state.activeCompanyThemeId, state.selectedIds]);
  const appliedDirection = useMemo(() => resolvePreviewDirection(state.appliedPreviewIds, state.appliedCompanyThemeId), [state.appliedCompanyThemeId, state.appliedPreviewIds]);
  const hasPendingApplication = state.selectedIds.join("|") !== state.appliedPreviewIds.join("|") || state.activeCompanyThemeId !== state.appliedCompanyThemeId;

  const replaceSelections = useCallback((ids: string[], activeCompanyThemeId: string | null = state.activeCompanyThemeId) => {
    setState((current) => ({ ...current, selectedIds: ids, activeCompanyThemeId, editablePrompt: buildDesignPrompt(ids, activeCompanyThemeId) }));
  }, [state.activeCompanyThemeId]);

  const toggleOption = (id: string) => {
    const next = new Set(state.selectedIds);
    if (next.has(id)) next.delete(id); else next.add(id);
    replaceSelections(Array.from(next));
    setPreviewOpen(true);
  };

  const applyTheme = (themeId: string) => {
    const next = applyCompanyTheme(themeId, state.selectedIds);
    replaceSelections(next, themeId);
    setPreviewOpen(true);
  };

  const applyRecipe = (optionIds: string[]) => {
    replaceSelections(optionIds, null);
    setPreviewOpen(true);
    window.setTimeout(() => document.getElementById("styles")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const applyDirection = () => {
    setState((current) => ({ ...current, appliedPreviewIds: [...current.selectedIds], appliedCompanyThemeId: current.activeCompanyThemeId }));
    setPreviewOpen(false);
  };

  const revertDirection = () => {
    setState((current) => ({
      ...current,
      selectedIds: [...current.appliedPreviewIds],
      activeCompanyThemeId: current.appliedCompanyThemeId,
      editablePrompt: buildDesignPrompt(current.appliedPreviewIds, current.appliedCompanyThemeId),
    }));
  };

  const clearAll = () => setState((current) => ({ ...current, selectedIds: [], appliedPreviewIds: [], activeCompanyThemeId: null, appliedCompanyThemeId: null, editablePrompt: buildDesignPrompt([]) }));

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(state.editablePrompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const toggleTheme = () => setState((current) => ({ ...current, themePreference: current.themePreference === "light" ? "dark" : "light" }));

  return (
    <div className="siteShell" id="top" style={state.appliedPreviewIds.length ? appliedAtlasStyle(appliedDirection) : undefined} data-atlas-motion={state.appliedPreviewIds.length ? appliedDirection.motion : "quiet"}>
      <Sidebar theme={state.themePreference} onToggleTheme={toggleTheme} />
      <MobileHeader theme={state.themePreference} onToggleTheme={toggleTheme} />
      <main>
        <section className="hero" id="atlas">
          <div className="heroCopy">
            <p className="eyebrow">A visual vocabulary for curious makers</p>
            <h1>Name the moves<br />you love.<br /><em>Use them</em><br />with confidence.</h1>
            <p>Turn visual instincts into a shared design language. Explore patterns, understand why they work, and shape a prompt that sounds like you.</p>
            <div className="heroGuide" role="region" aria-label="How Taste Atlas works">
              <div className="heroGuideHeading"><span>How it works</span><small>Three moves, one clear direction</small></div>
              <ol>
                <li><b>01</b><span><strong>Collect</strong>Choose the patterns that feel right.</span></li>
                <li><b>02</b><span><strong>Preview</strong>See your direction take shape live.</span></li>
                <li><b>03</b><span><strong>Apply</strong>Try it on Atlas, then copy your brief.</span></li>
              </ol>
            </div>
            <div className="heroActions"><a className="primaryButton heroButton" href="#styles">Build a direction <ArrowRight size={20} /></a><a className="heroTextLink" href="#how">See the full walkthrough</a></div>
          </div>
          <figure className="heroArt"><Image priority src="/images/hero-collage.png" alt="Hands arranging plum, coral, and sage design swatches beside a ceramic sculpture and a hand-drawn layout study." fill sizes="(max-width: 900px) 100vw, 62vw" /><figcaption><span>Make a visual direction</span><b>then make it usable.</b></figcaption></figure>
        </section>
        <section className="howStrip" id="how">
          <p className="stripLabel">How it works</p>
          <div><strong>01</strong><span><b>Collect what feels right</b>Save styles, colors, type, layouts, and details.</span></div>
          <div><strong>02</strong><span><b>Borrow a useful system</b>Apply a Company DNA study or build from scratch.</span></div>
          <div><strong>03</strong><span><b>Leave with real language</b>Copy a structured prompt and make it your own.</span></div>
        </section>
        <ChapterNav activeSection={activeSection} />
        <DirectionCanvas direction={draftDirection} applied={!hasPendingApplication && state.appliedPreviewIds.length > 0} open={previewOpen} onClose={() => setPreviewOpen(false)} />

        {designSections.map((section) => (
          <div key={section.id}>
            <CatalogSection section={section} selected={selected} onToggle={toggleOption} featuredImage={section.id === "typography" ? { src: "/images/type-still-life.png", alt: "Letterpress blocks, folded grid paper, and an abstract type specimen on peach and lavender paper." } : undefined} />
            {section.id === "layout" && <CompanyDNA activeThemeId={state.activeCompanyThemeId} selectedIds={state.selectedIds} onApply={applyTheme} />}
          </div>
        ))}

        <section className="recipesSection" id="recipes">
          <header className="sectionHeader"><div><p className="eyebrow">Ready-made recipes</p><h2>Start with a point of view</h2></div><p>Each recipe is a coherent set of ingredients. Apply one, then keep editing.</p></header>
          <div className="recipeGrid">{recipes.map((recipe, index) => <article key={recipe.id}><span>0{index + 1}</span><h3>{recipe.title}</h3><p>{recipe.description}</p><button onClick={() => applyRecipe(recipe.optionIds)}>Use this recipe <ArrowRight size={17} /></button></article>)}</div>
        </section>

        <section className="fieldNotes" id="prompting">
          <div><p className="eyebrow">Field notes</p><h2>A useful prompt has four pieces.</h2><ol><li><strong>Context</strong><span>What you are making, for whom, and on which surface.</span></li><li><strong>Direction</strong><span>The visual ingredients you selected here.</span></li><li><strong>References</strong><span>Products or systems that clarify the intended quality.</span></li><li><strong>Constraints</strong><span>What the result must avoid or protect.</span></li></ol></div>
          <figure><Image src="/images/closing-moodboard.png" alt="A finished moodboard of warm editorial photographs, color swatches, material samples, and layout sketches." fill sizes="(max-width: 780px) 100vw, 50vw" /></figure>
        </section>

        <section className="glossary" id="glossary"><p className="eyebrow">Pocket glossary</p><h2>Words that make feedback useful</h2><div>{[["Hierarchy", "The order in which the eye notices things."], ["Rhythm", "A repeated pattern of spacing, scale, and alignment."], ["Affordance", "A clue that makes an action look possible."], ["Density", "How much information occupies a given area."], ["Contrast", "Difference used to create emphasis and structure."], ["Restraint", "The discipline of leaving useful things out."]].map(([term, meaning]) => <article key={term}><h3>{term}</h3><p>{meaning}</p></article>)}</div></section>

        <footer id="about"><BrandMark /><p>Taste Atlas is an independent field guide for turning visual instinct into practical design language.</p><a href="#top">Back to the top</a></footer>
      </main>
      <PromptTray count={state.selectedIds.length} hasPendingApplication={hasPendingApplication} onView={() => setDrawerOpen(true)} onPreview={() => setPreviewOpen(true)} onApply={applyDirection} onRevert={revertDirection} onClear={clearAll} />
      <PromptDrawer open={drawerOpen} prompt={state.editablePrompt} onChange={(editablePrompt) => setState((current) => ({ ...current, editablePrompt }))} onCopy={copyPrompt} onClose={() => setDrawerOpen(false)} />
      {copied && <div className="toast"><Check size={17} /> Prompt copied</div>}
    </div>
  );
}
