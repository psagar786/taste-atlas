"use client";

import Image from "next/image";
import {
  ArrowRight,
  ArrowsOut,
  BookmarkSimple,
  Check,
  ClipboardText,
  Columns,
  Compass,
  Copy,
  DotsSixVertical,
  GridFour,
  ImageSquare,
  Info,
  Minus,
  Moon,
  Notebook,
  Palette,
  SidebarSimple,
  Sparkle,
  SquaresFour,
  Sun,
  TextT,
  User,
  WaveSine,
  X,
} from "@phosphor-icons/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { designSections, optionById } from "@/data/catalog";
import { companyThemes } from "@/data/company-themes";
import { recipes } from "@/data/recipes";
import { applyCompanyTheme, buildDesignPrompt, isCompanyThemeCustomized } from "@/lib/prompt";
import { appliedAtlasStyle, previewStyle, resolvePreviewDirection } from "@/lib/preview";
import { selectDesignOption } from "@/lib/selection";
import { defaultSelectionState, restoreSelectionState, STORAGE_KEY } from "@/lib/state";
import type { BriefContext, CompanyTheme, DesignOption, DesignOptionGroup, DesignSection, PreviewDirection, PreviewPanelState, SelectionState } from "@/types/design";

const sectionIcons: Record<string, typeof GridFour> = {
  styles: Sparkle, color: Palette, typography: TextT, themes: BookmarkSimple, layout: Columns,
  components: GridFour, motion: WaveSine, spacing: SquaresFour, imagery: ImageSquare, voice: ClipboardText,
};

const guidedIds = new Set(["styles", "color", "typography", "layout", "voice"]);

function useDialogFocus(open: boolean, onClose: () => void) {
  const dialogRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusable = () => Array.from(dialog?.querySelectorAll<HTMLElement>("button, input, textarea, summary, [href], [tabindex]:not([tabindex='-1'])") ?? []).filter((element) => !element.hasAttribute("disabled"));
    focusable()[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { onClose(); return; }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0]; const last = items.at(-1)!;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); previous?.focus(); };
  }, [open, onClose]);
  return dialogRef;
}

function BrandMark() {
  return <a className="brand" href="#top" aria-label="Taste Atlas home"><span className="brandTape" aria-hidden="true" /><span>Taste<br />Atlas</span></a>;
}

function Sidebar({ theme, onToggleTheme, onGuide }: { theme: SelectionState["themePreference"]; onToggleTheme: () => void; onGuide: () => void }) {
  return (
    <aside className="sidebar">
      <BrandMark />
      <p className="brandNote">A DIY design guide for turning instinct into useful direction.</p>
      <nav aria-label="Primary">
        <a className="sideLink active" href="#builder"><Compass size={20} /> Build your direction</a>
        <a className="sideLink" href="#quick-starts"><BookmarkSimple size={20} /> Quick starts</a>
        <a className="sideLink" href="#prompt-guide"><Notebook size={20} /> Prompt guide</a>
        <a className="sideLink" href="#design-words"><ClipboardText size={20} /> Design words explained</a>
        <span className="sideDivider" />
        <button className="sideLink sideLinkButton" onClick={onGuide}><Info size={20} /> Show guide</button>
        <a className="sideLink" href="#about"><User size={20} /> About</a>
      </nav>
      <div className="sidebarCredit"><span>Created by</span><strong>Sagar Paperwala</strong></div>
      <button className="themeButton sideTheme" onClick={onToggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
        {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}{theme === "light" ? "Dark" : "Light"}
      </button>
    </aside>
  );
}

function MobileHeader({ theme, onToggleTheme, onGuide }: { theme: SelectionState["themePreference"]; onToggleTheme: () => void; onGuide: () => void }) {
  return <header className="mobileHeader"><BrandMark /><div><button className="themeButton" onClick={onGuide} aria-label="Show guide"><Info size={18} /></button><button className="themeButton" onClick={onToggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>{theme === "light" ? <Moon size={18} /> : <Sun size={18} />}</button></div></header>;
}

function Hero() {
  const steps = [
    { number: "01", title: "Pick a look", text: "Choose one visual direction that feels close to your idea.", image: "/images/hero-collage.png" },
    { number: "02", title: "See it live", text: "Colors, type, layout, imagery, and motion update in the preview.", image: "/images/type-still-life.png" },
    { number: "03", title: "Apply and copy", text: "Try the direction on Atlas, then leave with a brief you can share.", image: "/images/closing-moodboard.png" },
  ];
  return (
    <section className="v2Hero" id="top">
      <div className="v2HeroCopy"><p className="eyebrow">A DIY design builder</p><h1>Shape a product people can <em>see</em> before you build it.</h1><p>No design vocabulary required. Make five simple choices, watch a real interface change, and copy a clear brief for your team or AI tool.</p><a className="primaryButton" href="#builder">Start with five choices <ArrowRight size={18} /></a></div>
      <div className="howCarousel" role="region" aria-label="How Taste Atlas works">
        {steps.map((step) => <article key={step.number}><figure><Image src={step.image} alt="" fill sizes="(max-width: 820px) 78vw, 24vw" /></figure><span>{step.number}</span><h2>{step.title}</h2><p>{step.text}</p></article>)}
      </div>
    </section>
  );
}

function ChapterNav({ activeSection, exploreAll }: { activeSection: string; exploreAll: boolean }) {
  const sections = exploreAll ? designSections : designSections.filter((section) => guidedIds.has(section.id));
  return <nav className="chapterNav" aria-label="Builder steps"><span className="chapterLabel">Your steps</span><div className="chapterScroller">{sections.map((section) => { const Icon = sectionIcons[section.id]; return <a key={section.id} href={`#${section.id}`} className={activeSection === section.id ? "active" : ""}><Icon size={18} /> {section.beginnerStep ? section.beginnerStep[0].toUpperCase() + section.beginnerStep.slice(1) : section.eyebrow}</a>; })}{exploreAll && <a href="#company-dna"><Sparkle size={18} /> Company DNA</a>}</div></nav>;
}

function OptionPreview({ option }: { option: DesignOption }) {
  const effect = option.previewEffect;
  const colors = effect.palette ?? ["#fffaf3", "#2f0b2f", "#c94332", "#c8b5df"];
  return (
    <div className={`optionPreview preview-${option.preview} graphic-${effect.graphicTreatment ?? "none"}`} aria-hidden="true">
      {option.preview === "color" && <div className="miniPalette">{colors.map((color, index) => <span key={`${color}-${index}`} style={{ background: color }} />)}</div>}
      {option.preview === "type" && <div className="miniType" style={{ fontFamily: effect.displayFont }}><b>Aa</b><span>Make the idea clear.</span></div>}
      {option.preview === "layout" && <div className={`miniLayout layout-${effect.layout}`}><span /><span /><span /><span /></div>}
      {option.preview === "button" && <div className={`miniControl surface-${effect.surface}`} style={{ borderRadius: effect.radius, minHeight: effect.controlHeight }}>Continue <ArrowRight size={14} /></div>}
      {option.preview === "motion" && <div className={`miniMotion motion-${effect.motion} scene-${effect.motionScene}`}><span /><i /><b /></div>}
      {option.preview === "space" && <div className="miniSpace" style={{ gap: `${(effect.spacing ?? 1) * 8}px` }}><span /><span /><span /></div>}
      {option.preview === "image" && <div className="miniImage">{effect.imagery === "type-led" ? <b className="typeLedSample">Aa</b> : <Image src={effect.imageryAsset ?? "/images/hero-collage.png"} alt="" fill sizes="180px" />}</div>}
      {(option.preview === "style" || option.preview === "surface") && <div className={`miniSurface surface-${effect.surface} layout-${effect.layout}`}><span /><span /><b /></div>}
      {option.preview === "voice" && <div className={`miniVoice voice-${effect.voice}`}><b>{effect.voice === "plain" ? "Start here." : effect.voice === "premium" ? "A considered edit." : "Make room for ideas."}</b><span>One clear next step</span></div>}
    </div>
  );
}

function OptionCard({ option, group, checked, onSelect }: { option: DesignOption; group: DesignOptionGroup; checked: boolean; onSelect: (id: string) => void }) {
  const isRadio = group.selectionMode === "single-group" || group.selectionMode === "single-section" || group.selectionMode === "exclusive";
  return (
    <label className={`optionCard ${checked ? "selected" : ""}`}>
      <input type={isRadio ? "radio" : "checkbox"} name={isRadio ? group.id : undefined} checked={checked} onChange={() => onSelect(option.id)} />
      <span className={`checkMark ${isRadio ? "radioMark" : ""}`} aria-hidden="true">{checked && <Check size={14} weight="bold" />}</span>
      <OptionPreview option={option} />
      <span className="optionCopy"><strong>{option.title}</strong><span>{option.description}</span><small>{option.group}</small></span>
    </label>
  );
}

function CatalogSection({ section, selected, onSelect }: { section: DesignSection; selected: Set<string>; onSelect: (id: string) => void }) {
  const title = section.beginnerStep === "look" ? "Pick the overall look" : section.beginnerStep === "colors" ? "Choose your color story" : section.beginnerStep === "type" ? "Choose how the words feel" : section.beginnerStep === "layout" ? "Choose how the page is arranged" : section.beginnerStep === "writing" ? "Choose how the product speaks" : section.title;
  return (
    <section className="catalogSection" id={section.id} data-section>
      <header className="sectionHeader"><div><span className="sectionNumber">{String(section.order).padStart(2, "0")}</span><p className="eyebrow">{section.beginnerStep ? `Guided step · ${section.beginnerStep}` : section.eyebrow}</p><h2>{title}</h2></div><p>{section.introduction}</p></header>
      {section.optionGroups.map((group) => {
        const visibleOptions = group.id === "motion-accessibility" ? [] : group.options;
        if (!visibleOptions.length) return <div className="alwaysOnNote" key={group.id}><Check size={18} /> Reduced-motion support is included automatically.</div>;
        return <fieldset className="optionGroup" key={group.id}><legend><span><b>{group.name}</b><small>{group.guidance}</small></span><em>{group.selectionMode === "multiple" ? "Choose any that help" : "Choose one"}</em></legend><div className="optionGrid">{visibleOptions.map((option) => <OptionCard key={option.id} option={option} group={group} checked={selected.has(option.id)} onSelect={onSelect} />)}</div></fieldset>;
      })}
    </section>
  );
}

const previewCopy: Record<PreviewDirection["voice"], { eyebrow: string; headline: string; body: string; cta: string }> = {
  plain: { eyebrow: "A clearer way forward", headline: "Make the next move obvious.", body: "Give people one useful path, then make it easy to take.", cta: "Get started" },
  warm: { eyebrow: "A little room to think", headline: "A useful idea is taking shape.", body: "Collect the details that feel right and make a direction you can share.", cta: "See the direction" },
  editorial: { eyebrow: "Field note 01", headline: "An interface with a point of view.", body: "Shape rhythm, contrast, and tension into something distinctly yours.", cta: "Read the edit" },
  precise: { eyebrow: "System status: ready", headline: "Every decision has a job.", body: "A concise interface is easier to scan, use, and improve.", cta: "Review system" },
  premium: { eyebrow: "The considered edit", headline: "Less, with intention.", body: "A restrained system lets texture, proportion, and language do the work.", cta: "Discover more" },
  community: { eyebrow: "Made for conversation", headline: "Bring more people into the room.", body: "Clear signals and generous actions make participation feel natural.", cta: "Join in" },
};

function DirectionCanvas({ direction, applied, panel, onPanel, onApply }: { direction: PreviewDirection; applied: boolean; panel: PreviewPanelState; onPanel: (patch: Partial<PreviewPanelState>) => void; onApply: () => void }) {
  const copy = previewCopy[direction.voice];
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  if (!panel.open) return <button className="previewRestore" onClick={() => onPanel({ open: true, minimized: false })}><Sparkle size={17} /> Live preview</button>;
  const startDrag = (event: React.PointerEvent) => {
    if (panel.dock !== "free" || window.innerWidth <= 820) return;
    drag.current = { dx: event.clientX - panel.x, dy: event.clientY - panel.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveDrag = (event: React.PointerEvent) => {
    if (!drag.current) return;
    onPanel({ x: Math.max(8, Math.min(window.innerWidth - 390, event.clientX - drag.current.dx)), y: Math.max(72, Math.min(window.innerHeight - 250, event.clientY - drag.current.dy)) });
  };
  const dockStyle = panel.dock === "free" ? { left: panel.x, top: panel.y, right: "auto" } : undefined;
  return (
    <aside className={`directionDock open dock-${panel.dock} ${panel.minimized ? "minimized" : ""} ${panel.expanded ? "expanded" : ""} mobile-${panel.mobileSnap}`} style={dockStyle} aria-label="Live direction preview">
      <div className="directionDockHead" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={() => { drag.current = null; }}>
        <DotsSixVertical className="dragHandle" size={18} /><div><p className="eyebrow">Live direction</p><strong>{applied ? "Applied to Atlas" : "Previewing your choices"}</strong></div>
        <div className="previewControls"><button onClick={() => onPanel({ dock: panel.dock === "right" ? "left" : panel.dock === "left" ? "free" : "right" })} aria-label="Change preview position"><SidebarSimple size={17} /></button><button onClick={() => onPanel({ minimized: !panel.minimized })} aria-label={panel.minimized ? "Restore preview" : "Minimize preview"}><Minus size={17} /></button><button onClick={() => onPanel({ expanded: !panel.expanded, minimized: false })} aria-label="Resize preview"><ArrowsOut size={17} /></button><button onClick={() => onPanel({ open: false })} aria-label="Close preview"><X size={17} /></button></div>
      </div>
      {!panel.minimized && <><div className={`directionCanvas surface-${direction.surface} layout-${direction.layout} motion-${direction.motion} scene-${direction.motionScene} graphic-${direction.graphicTreatment} density-${direction.density}`} style={previewStyle(direction)}>
        <div className="canvasNav"><b>luma</b><span>Journal</span><span>Library</span><i /></div><div className="canvasBody"><div className="canvasCopy"><p>{copy.eyebrow}</p><h2>{copy.headline}</h2><span>{copy.body}</span><button style={{ minHeight: direction.controlHeight, borderRadius: direction.radius }}>{copy.cta} <ArrowRight size={14} /></button></div>{direction.imagery === "type-led" ? <div className="canvasTypeOnly" style={{ fontFamily: direction.displayFont }}>A<br />Z</div> : <figure className="canvasImage"><Image src={direction.imageryAsset} alt="Original editorial image demonstrating the selected image direction." fill sizes="420px" /></figure>}<div className="canvasCards"><article><span /><b>Signal</b><small>Clear hierarchy</small></article><article><span /><b>Rhythm</b><small>Useful pace</small></article></div></div><div className="canvasFooter"><span>{direction.activeOptionTitles.slice(-2).join(" · ") || "Start with an instinct"}</span><i><b /><b /><b /></i></div>
      </div><p className="directionCaption" aria-live="polite">{direction.title}. The preview changes immediately.</p><button className="applyInsidePreview" onClick={onApply}><Sparkle size={16} /> {applied ? "Applied to Atlas" : "Apply to Atlas"}</button><div className="mobileSnapControls" aria-label="Preview height"><button onClick={() => onPanel({ mobileSnap: "peek" })}>Peek</button><button onClick={() => onPanel({ mobileSnap: "half" })}>Half</button><button onClick={() => onPanel({ mobileSnap: "full" })}>Full</button></div></>}
    </aside>
  );
}

function CompanyDNA({ activeThemeId, selectedIds, onApply }: { activeThemeId: string | null; selectedIds: string[]; onApply: (id: string) => void }) {
  return <section className="companySection" id="company-dna" data-section><header className="sectionHeader"><div><p className="eyebrow">Fine-tune · Company DNA</p><h2>Borrow a system, never a screenshot</h2></div><p>Choose one unofficial study as a practical starting point. You can change every choice afterward.</p></header><p className="companyDisclaimer">Independent educational studies only. No company logos, proprietary screenshots, affiliation, or endorsement.</p><div className="companyGrid">{companyThemes.map((theme) => <CompanyCard key={theme.id} theme={theme} active={theme.id === activeThemeId} customized={isCompanyThemeCustomized(theme.id === activeThemeId ? theme.id : null, selectedIds)} onApply={() => onApply(theme.id)} />)}</div></section>;
}

function CompanyCard({ theme, active, customized, onApply }: { theme: CompanyTheme; active: boolean; customized: boolean; onApply: () => void }) {
  return <article className={`companyCard ${active ? "active" : ""}`}><div className="companyTop"><span>{active && customized ? "Customized" : active ? "Previewing" : "Unofficial study"}</span><span>{theme.preview.baseTypeSize}px</span></div><h3 style={{ fontFamily: theme.preview.fontStack }}>{theme.displayName}</h3><p>{theme.summary}</p><div className="typeSample" style={{ fontFamily: theme.preview.fontStack }}>Aa <small>012</small></div><div className="colorStrip">{theme.preview.colors.map((color) => <span key={color} style={{ background: color }} />)}</div><div className="companyMeta"><span>{theme.preview.spacing}</span><span>{theme.preview.density}</span></div><button onClick={onApply}>{active ? "Preview again" : "Preview this study"}</button><details><summary>What is included?</summary><p>Font, color, primary button, spacing, density, and motion. {theme.disclaimer}</p></details></article>;
}

function Walkthrough({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useDialogFocus(open, onClose);
  if (!open) return null;
  return <div className="walkthroughBackdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section ref={dialogRef} className="walkthrough" role="dialog" aria-modal="true" aria-labelledby="guide-title"><button className="iconButton walkthroughClose" onClick={onClose} aria-label="Close guide"><X size={20} /></button><p className="eyebrow">A two-minute guide</p><h2 id="guide-title">You do not need to know design words.</h2><div className="walkthroughSteps"><article><span>1</span><h3>Choose one</h3><p>Start with the option that feels closest. You can replace it at any time.</p></article><article><span>2</span><h3>Watch the preview</h3><p>The live interface shows what the choice changes in practice.</p></article><article><span>3</span><h3>Apply it</h3><p>Try the direction on Taste Atlas without changing the catalog.</p></article><article><span>4</span><h3>Copy your brief</h3><p>Answer five plain questions and share the result with a person or AI tool.</p></article></div><button className="primaryButton" onClick={onClose}>Start choosing <ArrowRight size={17} /></button></section></div>;
}

function BriefDrawer({ open, state, onContext, onBrief, onPrompt, onCopy, onRemove, onClose }: { open: boolean; state: SelectionState; onContext: (key: keyof BriefContext, value: string) => void; onBrief: (value: string) => void; onPrompt: (value: string) => void; onCopy: () => void; onRemove: (id: string) => void; onClose: () => void }) {
  const dialogRef = useDialogFocus(open, onClose);
  if (!open) return null;
  const fields: Array<[keyof BriefContext, string, string]> = [["product", "What are you building?", "A meal-planning app"], ["audience", "Who is it for?", "Busy parents"], ["platform", "Which platform?", "Responsive website"], ["goal", "What should users accomplish?", "Plan a week of meals in five minutes"], ["constraints", "Anything to avoid? (optional)", "Avoid clutter and childish illustrations"]];
  return <div className="drawerBackdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section ref={dialogRef} className="promptDrawer briefDrawer" role="dialog" aria-modal="true" aria-labelledby="brief-title"><div className="drawerHead"><div><p className="eyebrow">Your shareable direction</p><h2 id="brief-title">Review my brief</h2></div><button className="iconButton" onClick={onClose} aria-label="Close brief"><X size={22} /></button></div><p>Answer in everyday language. Taste Atlas combines your answers with the visual choices you made.</p><div className="briefFields">{fields.map(([key, label, placeholder]) => <label key={key}><span>{label}</span>{key === "constraints" ? <textarea value={state.briefContext[key]} placeholder={placeholder} onChange={(event) => onContext(key, event.target.value)} /> : <input value={state.briefContext[key]} placeholder={placeholder} onChange={(event) => onContext(key, event.target.value)} />}</label>)}</div><div className="selectionChips" aria-label="Selected design choices">{state.selectedIds.map((id) => { const option = optionById.get(id); return option ? <button key={id} onClick={() => onRemove(id)} aria-label={`Remove ${option.title}`}>{option.title} <X size={12} /></button> : null; })}</div><label className="briefOutput"><span>Design brief</span><textarea aria-label="Design brief" value={state.editableBrief} onChange={(event) => onBrief(event.target.value)} /></label><details className="advancedPrompt"><summary>Advanced · AI-ready prompt</summary><textarea aria-label="AI-ready design prompt" value={state.editablePrompt} onChange={(event) => onPrompt(event.target.value)} /></details><div className="drawerActions"><button className="secondaryButton" onClick={onClose}>Keep exploring</button><button className="primaryButton" onClick={onCopy}><Copy size={18} /> Copy my design brief</button></div></section></div>;
}

function QuickStarts({ onApply }: { onApply: (ids: string[]) => void }) {
  return <section className="recipesSection" id="quick-starts"><header className="sectionHeader"><div><p className="eyebrow">Quick starts</p><h2>Begin with a complete example</h2></div><p>Preview a coherent set of choices, then adjust anything that does not feel right.</p></header><div className="recipeGrid">{recipes.map((recipe, index) => <article key={recipe.id}><figure><Image src={`/images/imagery/${String(index + 1).padStart(2, "0")}.jpg`} alt="" fill sizes="280px" /></figure><span>Starting point 0{index + 1}</span><h3>{recipe.title.replace(/^The /, "")}</h3><p>{recipe.description}</p><button onClick={() => onApply(recipe.optionIds)}>Preview this start <ArrowRight size={17} /></button></article>)}</div></section>;
}

function SupportingContent() {
  const words = [["Hierarchy", "What people notice first, second, and third."], ["Rhythm", "The repeated pace created by spacing and size."], ["Affordance", "A visual clue that makes an action look clickable."], ["Density", "How much information fits into one area."], ["Contrast", "Difference that creates emphasis and readable structure."], ["Restraint", "Leaving out what does not help the task."]];
  return <><section className="fieldNotes" id="prompt-guide"><div><p className="eyebrow">Prompt guide</p><h2>Give people or AI the context they need.</h2><ol><li><strong>Say what it is</strong><span>Name the product and the people using it.</span></li><li><strong>Name the outcome</strong><span>Describe the most important thing users should finish.</span></li><li><strong>Share the direction</strong><span>Use the visual choices you made here.</span></li><li><strong>Protect the edges</strong><span>Call out anything the result must avoid.</span></li></ol></div><figure><Image src="/images/closing-moodboard.png" alt="An original editorial moodboard combining photographs, color samples, materials, and layout notes." fill sizes="(max-width: 820px) 100vw, 50vw" /></figure></section><section className="glossary" id="design-words"><p className="eyebrow">Design words explained</p><h2>Useful language, in plain English</h2><div>{words.map(([term, meaning]) => <article key={term}><h3>{term}</h3><p>{meaning}</p></article>)}</div></section><section className="aboutSection" id="about"><div><p className="eyebrow">About Taste Atlas</p><h2>A bridge between “I like this” and “here is what to build.”</h2></div><div><p>Taste Atlas helps non-designers make visual decisions by showing each choice in a working interface. It turns those choices into a practical brief for collaborators and AI tools.</p><p>All writing and visual compositions are original. Photography is generated for this project or used under appropriate permission. Company DNA cards are independent educational studies—not affiliations, endorsements, logos, or copied product screens.</p><p className="authorLine">Created by <strong>Sagar Paperwala</strong>.</p></div></section></>;
}

function PromptTray({ count, onReview, onClear }: { count: number; onReview: () => void; onClear: () => void }) {
  return <div className="promptTray" aria-live="polite"><div className="trayCount"><strong>{count}</strong><span>{count === 1 ? "choice" : "choices"}<small> in your direction</small></span></div><button className="clearButton" onClick={onClear} disabled={!count}>Clear</button><button className="primaryButton" onClick={onReview}><Sparkle size={18} weight="fill" /> Review my brief</button></div>;
}

export function TasteAtlasApp() {
  const [state, setState] = useState<SelectionState>(defaultSelectionState);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("styles");
  const [announcement, setAnnouncement] = useState("");

  /* Browser persistence enters React at this deliberate hydration boundary. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => { const restored = restoreSelectionState(window.localStorage.getItem(STORAGE_KEY)); const generated = buildDesignPrompt(restored.selectedIds, restored.activeCompanyThemeId, restored.briefContext); setState({ ...restored, editableBrief: restored.editableBrief || generated.brief, editablePrompt: restored.editablePrompt || generated.advancedPrompt }); setGuideOpen(!restored.walkthroughSeen); setHydrated(true); }, []);
  /* eslint-enable react-hooks/set-state-in-effect */
  useEffect(() => { if (!hydrated) return; window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); document.documentElement.dataset.theme = state.themePreference; }, [hydrated, state]);
  useEffect(() => { const observer = new IntersectionObserver((entries) => { const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (visible?.target.id) setActiveSection(visible.target.id); }, { rootMargin: "-20% 0px -65%", threshold: [.05, .25] }); document.querySelectorAll("[data-section]").forEach((section) => observer.observe(section)); return () => observer.disconnect(); }, [state.exploreAll]);

  const selected = useMemo(() => new Set(state.selectedIds), [state.selectedIds]);
  const draftDirection = useMemo(() => resolvePreviewDirection(state.selectedIds, state.activeCompanyThemeId), [state.activeCompanyThemeId, state.selectedIds]);
  const appliedDirection = useMemo(() => resolvePreviewDirection(state.appliedPreviewIds, state.appliedCompanyThemeId), [state.appliedCompanyThemeId, state.appliedPreviewIds]);
  const applied = state.selectedIds.join("|") === state.appliedPreviewIds.join("|") && state.activeCompanyThemeId === state.appliedCompanyThemeId && state.appliedPreviewIds.length > 0;
  const visibleSections = state.exploreAll ? designSections : designSections.filter((section) => guidedIds.has(section.id));

  const updateGenerated = useCallback((current: SelectionState, ids: string[], themeId: string | null, context = current.briefContext) => { const output = buildDesignPrompt(ids, themeId, context); return { ...current, selectedIds: ids, activeCompanyThemeId: themeId, briefContext: context, editableBrief: output.brief, editablePrompt: output.advancedPrompt, previewPanel: { ...current.previewPanel, open: true } }; }, []);
  const selectOption = (id: string) => setState((current) => { const result = selectDesignOption(id, current.selectedIds); if (result.removedTitles.length) setAnnouncement(`${result.removedTitles.join(", ")} was replaced.`); return updateGenerated(current, result.selectedIds, current.activeCompanyThemeId); });
  const previewCompany = (themeId: string) => setState((current) => updateGenerated(current, applyCompanyTheme(themeId, current.selectedIds), themeId));
  const applyRecipe = (ids: string[]) => { setState((current) => updateGenerated(current, ids.reduce<string[]>((list, id) => selectDesignOption(id, list).selectedIds, []), null)); window.setTimeout(() => document.getElementById("styles")?.scrollIntoView({ behavior: "smooth" }), 50); };
  const updateContext = (key: keyof BriefContext, value: string) => setState((current) => updateGenerated(current, current.selectedIds, current.activeCompanyThemeId, { ...current.briefContext, [key]: value }));
  const applyDirection = () => setState((current) => ({ ...current, appliedPreviewIds: [...current.selectedIds], appliedCompanyThemeId: current.activeCompanyThemeId }));
  const clearAll = () => setState((current) => { const output = buildDesignPrompt([], null, current.briefContext); return { ...current, selectedIds: [], appliedPreviewIds: [], activeCompanyThemeId: null, appliedCompanyThemeId: null, editableBrief: output.brief, editablePrompt: output.advancedPrompt }; });
  const closeGuide = useCallback(() => { setGuideOpen(false); setState((current) => ({ ...current, walkthroughSeen: true })); }, []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const copyBrief = async () => { await navigator.clipboard.writeText(state.editableBrief); setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  const panelUpdate = (patch: Partial<PreviewPanelState>) => setState((current) => ({ ...current, previewPanel: { ...current.previewPanel, ...patch } }));
  const toggleTheme = () => setState((current) => ({ ...current, themePreference: current.themePreference === "light" ? "dark" : "light" }));

  return <div className="siteShell v2Shell" id="atlas" style={state.appliedPreviewIds.length ? appliedAtlasStyle(appliedDirection) : undefined} data-atlas-motion={state.appliedPreviewIds.length ? appliedDirection.motion : "quiet"} data-preview-dock={state.previewPanel.open && !state.previewPanel.minimized ? state.previewPanel.dock : "closed"}>
    <Sidebar theme={state.themePreference} onToggleTheme={toggleTheme} onGuide={() => setGuideOpen(true)} /><MobileHeader theme={state.themePreference} onToggleTheme={toggleTheme} onGuide={() => setGuideOpen(true)} /><main><Hero /><section className="builderIntro" id="builder"><div><p className="eyebrow">Your guided builder</p><h2>Five choices are enough to begin.</h2><p>Choose one answer in each step. Open Fine-tune only when you want more control.</p></div><div className="modeSwitch" role="group" aria-label="Builder detail"><button className={!state.exploreAll ? "active" : ""} onClick={() => setState((current) => ({ ...current, exploreAll: false }))}>Guided · 5 steps</button><button className={state.exploreAll ? "active" : ""} onClick={() => setState((current) => ({ ...current, exploreAll: true }))}>Explore all options</button></div></section><ChapterNav activeSection={activeSection} exploreAll={state.exploreAll} /><DirectionCanvas direction={draftDirection} applied={applied} panel={state.previewPanel} onPanel={panelUpdate} onApply={applyDirection} />{visibleSections.map((section) => <CatalogSection key={section.id} section={section} selected={selected} onSelect={selectOption} />)}{!state.exploreAll && <section className="fineTuneInvite"><p className="eyebrow">Want more control?</p><h2>Fine-tune buttons, motion, imagery, spacing, mood, and company-inspired systems.</h2><button className="primaryButton" onClick={() => setState((current) => ({ ...current, exploreAll: true }))}>Explore all options <ArrowRight size={18} /></button></section>}{state.exploreAll && <CompanyDNA activeThemeId={state.activeCompanyThemeId} selectedIds={state.selectedIds} onApply={previewCompany} />}<QuickStarts onApply={applyRecipe} /><SupportingContent /><footer className="mobileFooter"><BrandMark /><p>Created by <strong>Sagar Paperwala</strong></p><a href="#top">Back to top</a></footer></main><PromptTray count={state.selectedIds.length} onReview={() => setDrawerOpen(true)} onClear={clearAll} /><BriefDrawer open={drawerOpen} state={state} onContext={updateContext} onBrief={(editableBrief) => setState((current) => ({ ...current, editableBrief }))} onPrompt={(editablePrompt) => setState((current) => ({ ...current, editablePrompt }))} onCopy={copyBrief} onRemove={selectOption} onClose={closeDrawer} /><Walkthrough open={guideOpen} onClose={closeGuide} /><span className="srOnly" aria-live="polite">{announcement}</span>{copied && <div className="toast"><Check size={17} /> Design brief copied</div>}
  </div>;
}
