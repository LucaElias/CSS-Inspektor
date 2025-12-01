/**
 * CSS-Inspektor - Interaktives Debugging-Tool
 * Ein didaktisches Tool zur visuell-haptischen Erschließung von CSS-Layouts
 */

// ============================================
// Configuration Constants
// ============================================

const CONFIG = {
    TOLERANCE: {
        BOX_MODEL: 2,
        FLEXBOX_GAP: 2
    },
    VISUALIZATION: {
        MIN_PADDING: 5,
        SCALE_FACTOR: 0.5
    },
    TIMING: {
        HIGHLIGHT_DURATION: 1000,
        COPY_FEEDBACK_DURATION: 2000
    }
};

// Default items array for Flexbox
const DEFAULT_FLEX_ITEMS = [
    { grow: 0, shrink: 1, align: 'auto' },
    { grow: 0, shrink: 1, align: 'auto' },
    { grow: 0, shrink: 1, align: 'auto' }
];

// ============================================
// Challenge Data - Didaktisch strukturiert
// ============================================

const challenges = {
    1: [ // Level 1: Box-Model
        {
            id: 1,
            title: "Der enge Button",
            description: "Ein Kunde beschwert sich: 'Der Button sieht so gequetscht aus, der Text klebt ja fast am Rand!' Schau dir das Ziel an und passe deinen Button entsprechend an.",
            target: { padding: 20, margin: 0, border: 0, radius: 0 },
            initial: { padding: 10, margin: 0, border: 0, radius: 0 },
            tolerance: 2,
            hints: [
                "Padding ist der Innenabstand - der Raum zwischen dem Text und dem Rand des Buttons.",
                "Bewege den Padding-Slider nach rechts, um den Innenabstand zu vergrößern.",
                "Der grüne Bereich in der Box-Visualisierung zeigt Padding an."
            ],
            successMessage: "Super! Der Button hat jetzt mehr 'Atemraum'. Padding vergrößert die Box von innen."
        },
        {
            id: 2,
            title: "Abstand zum Nachbarn",
            description: "Das Design-Team meldet: 'Der Button klebt direkt am nächsten Element. Da muss Luft zwischen!' Vergleiche mit dem Ziel.",
            target: { padding: 20, margin: 30, border: 0, radius: 0 },
            initial: { padding: 20, margin: 0, border: 0, radius: 0 },
            tolerance: 2,
            hints: [
                "Margin ist der Außenabstand - er schafft Platz zwischen diesem Element und anderen.",
                "Margin 'drückt' andere Elemente weg, ohne die Größe des Buttons zu verändern.",
                "Der orange Bereich in der Box-Visualisierung zeigt Margin an."
            ],
            successMessage: "Perfekt! Margin schafft Abstand nach außen, ohne das Element selbst zu verändern."
        },
        {
            id: 3,
            title: "Der deutliche Rahmen",
            description: "Feedback vom UX-Review: 'Der Button braucht eine klare Abgrenzung, man sieht kaum wo er aufhört.' Sieh dir das Ziel an.",
            target: { padding: 20, margin: 30, border: 4, radius: 0 },
            initial: { padding: 20, margin: 30, border: 0, radius: 0 },
            tolerance: 1,
            hints: [
                "Border liegt zwischen Padding und Margin.",
                "Ein Rahmen macht das Element optisch deutlicher abgegrenzt.",
                "Der gelbe Bereich in der Box-Visualisierung zeigt Border an."
            ],
            successMessage: "Richtig! Border ist der sichtbare Rahmen und liegt zwischen Padding und Margin."
        },
        {
            id: 4,
            title: "Abgerundete Ecken",
            description: "Der Art Director sagt: 'Diese kantigen Ecken passen nicht zum modernen Look unserer Seite.' Das Ziel zeigt dir, wie es aussehen soll.",
            target: { padding: 20, margin: 30, border: 4, radius: 12 },
            initial: { padding: 20, margin: 30, border: 4, radius: 0 },
            tolerance: 2,
            hints: [
                "Border-radius rundet die Ecken ab.",
                "Je höher der Wert, desto runder werden die Ecken.",
                "Ohne border-radius sind alle Ecken 90° scharf."
            ],
            successMessage: "Wunderbar! Abgerundete Ecken machen Buttons freundlicher und moderner."
        },
        {
            id: 5,
            title: "Die perfekte Kombination",
            description: "Neuer Auftrag: Ein komplett neuer Button muss her! Der Kunde hat dir einen Screenshot geschickt (siehe Ziel). Baue ihn nach.",
            target: { padding: 25, margin: 15, border: 3, radius: 8 },
            initial: { padding: 10, margin: 0, border: 0, radius: 0 },
            tolerance: 2,
            hints: [
                "Kombiniere alle vier Eigenschaften.",
                "Arbeite systematisch: erst Padding, dann Margin, dann Border, dann Radius.",
                "Vergleiche deinen Button visuell mit dem Ziel."
            ],
            successMessage: "Ausgezeichnet! Du verstehst jetzt das Box-Model: Content → Padding → Border → Margin."
        }
    ],
    2: [ // Level 2: Flexbox Basics
        {
            id: 1,
            title: "Aktiviere Flexbox",
            description: "Die Elemente sind untereinander. Aktiviere Flexbox (display: flex), damit sie nebeneinander stehen.",
            target: { display: 'flex', direction: 'row', justify: 'flex-start', align: 'stretch', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            initial: { display: 'block', direction: 'row', justify: 'flex-start', align: 'stretch', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            hints: [
                "Mit display: flex wird ein Container zum Flex-Container.",
                "Flex-Items werden standardmäßig in einer Reihe (row) angeordnet.",
                "Beobachte: Bei display: block sind Elemente untereinander (Block-Ebene).",
                "Lösung: Ändere display von 'block' auf 'flex'."
            ],
            successMessage: "Genau! display: flex ist der erste Schritt zu flexiblen Layouts."
        },
        {
            id: 2,
            title: "Elemente zentrieren",
            description: "Zentriere die Elemente horizontal mit justify-content: center.",
            target: { display: 'flex', direction: 'row', justify: 'center', align: 'stretch', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            initial: { display: 'flex', direction: 'row', justify: 'flex-start', align: 'stretch', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            hints: [
                "justify-content steuert die Verteilung entlang der Hauptachse.",
                "Bei flex-direction: row ist die Hauptachse horizontal.",
                "Stell dir vor: justify-content = 'Wie verteile ich den Platz horizontal?'",
                "Lösung: Wähle bei justify-content 'center' aus."
            ],
            successMessage: "Perfekt! justify-content: center zentriert Elemente auf der Hauptachse."
        },
        {
            id: 3,
            title: "Gleichmäßige Verteilung",
            description: "Verteile die Elemente gleichmäßig mit space-between.",
            target: { display: 'flex', direction: 'row', justify: 'space-between', align: 'stretch', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            initial: { display: 'flex', direction: 'row', justify: 'center', align: 'stretch', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            hints: [
                "space-between verteilt den freien Platz zwischen den Elementen.",
                "Das erste Element ist ganz links, das letzte ganz rechts.",
                "Dieses Pattern ist perfekt für Navigationsleisten!",
                "Lösung: Wähle bei justify-content 'space-between' aus."
            ],
            successMessage: "Richtig! space-between ist ideal für Navigationsleisten."
        },
        {
            id: 4,
            title: "Vertikale Ausrichtung",
            description: "Richte die Elemente vertikal mittig aus mit align-items: center.",
            target: { display: 'flex', direction: 'row', justify: 'space-between', align: 'center', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            initial: { display: 'flex', direction: 'row', justify: 'space-between', align: 'stretch', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            hints: [
                "align-items steuert die Ausrichtung auf der Querachse.",
                "Bei flex-direction: row ist die Querachse vertikal.",
                "Merke: justify = Hauptachse, align = Querachse.",
                "Lösung: Wähle bei align-items 'center' aus."
            ],
            successMessage: "Super! align-items: center ist perfekt für vertikale Zentrierung."
        },
        {
            id: 5,
            title: "Abstände mit Gap",
            description: "Füge einen gleichmäßigen Abstand von 25px zwischen den Elementen hinzu.",
            target: { display: 'flex', direction: 'row', justify: 'space-between', align: 'center', gap: 25, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            initial: { display: 'flex', direction: 'row', justify: 'space-between', align: 'center', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            hints: [
                "gap setzt einen gleichmäßigen Abstand zwischen allen Flex-Items.",
                "Im Gegensatz zu margin wirkt gap nur zwischen Elementen, nicht am Rand.",
                "gap ist die modernste Art für Abstände - kein margin-Hack mehr nötig!",
                "Lösung: Setze den Gap-Slider auf 25."
            ],
            successMessage: "Ausgezeichnet! gap ist die moderne Art, Abstände in Flexbox zu definieren."
        }
    ],
    3: [ // Level 3: Flexbox Advanced
        {
            id: 1,
            title: "Spalten statt Zeilen",
            description: "Ändere die Richtung zu einer Spalte (column).",
            target: { display: 'flex', direction: 'column', justify: 'flex-start', align: 'stretch', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            initial: { display: 'flex', direction: 'row', justify: 'flex-start', align: 'stretch', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            hints: [
                "flex-direction: column ändert die Hauptachse auf vertikal.",
                "Beachte: Bei column dreht sich auch die Bedeutung von justify-content und align-items um!",
                "Die Hauptachse geht dann von oben nach unten statt von links nach rechts.",
                "Lösung: Wähle bei flex-direction 'column' aus."
            ],
            successMessage: "Richtig! Bei column fließen Elemente von oben nach unten."
        },
        {
            id: 2,
            title: "Ein Element wächst",
            description: "Lass das erste Element (Item 1) den verfügbaren Platz ausfüllen (flex-grow: 1).",
            target: { display: 'flex', direction: 'row', justify: 'flex-start', align: 'stretch', gap: 10, items: [{ grow: 1, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            initial: { display: 'flex', direction: 'row', justify: 'flex-start', align: 'stretch', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            selectedItem: 1,
            hints: [
                "Wähle Item 1 aus und setze flex-grow auf 1.",
                "flex-grow bestimmt, wie viel vom freien Platz ein Element bekommt."
            ],
            successMessage: "Super! flex-grow: 1 lässt das Element wachsen und den Platz ausfüllen."
        },
        {
            id: 3,
            title: "Alle wachsen gleich",
            description: "Lass alle drei Elemente gleich viel wachsen (flex-grow: 1 für alle).",
            target: { display: 'flex', direction: 'row', justify: 'flex-start', align: 'stretch', gap: 10, items: [{ grow: 1, shrink: 1, align: 'auto' }, { grow: 1, shrink: 1, align: 'auto' }, { grow: 1, shrink: 1, align: 'auto' }] },
            initial: { display: 'flex', direction: 'row', justify: 'flex-start', align: 'stretch', gap: 10, items: [{ grow: 1, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            hints: [
                "Setze flex-grow: 1 für Item 2 und Item 3.",
                "Wenn alle denselben flex-grow-Wert haben, teilen sie sich den Platz gleichmäßig."
            ],
            successMessage: "Perfekt! Gleiche flex-grow-Werte = gleichmäßige Verteilung."
        },
        {
            id: 4,
            title: "Ein Element steht allein",
            description: "Richte Item 2 am unteren Rand aus (align-self: flex-end).",
            target: { display: 'flex', direction: 'row', justify: 'flex-start', align: 'flex-start', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'flex-end' }, { grow: 0, shrink: 1, align: 'auto' }] },
            initial: { display: 'flex', direction: 'row', justify: 'flex-start', align: 'flex-start', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            selectedItem: 2,
            hints: [
                "Wähle Item 2 und ändere align-self auf flex-end.",
                "align-self überschreibt align-items für einzelne Elemente."
            ],
            successMessage: "Genau! align-self ermöglicht individuelle Ausrichtung pro Element."
        },
        {
            id: 5,
            title: "Komplexes Layout",
            description: "Erstelle: direction=row, justify=space-around, align=center, gap=15px, Item 1 mit flex-grow: 2.",
            target: { display: 'flex', direction: 'row', justify: 'space-around', align: 'center', gap: 15, items: [{ grow: 2, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            initial: { display: 'flex', direction: 'row', justify: 'flex-start', align: 'stretch', gap: 10, items: [{ grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }, { grow: 0, shrink: 1, align: 'auto' }] },
            hints: [
                "Arbeite systematisch: erst Container-Eigenschaften, dann Item-Eigenschaften.",
                "flex-grow: 2 bedeutet, das Element bekommt doppelt so viel Platz wie flex-grow: 1."
            ],
            successMessage: "Hervorragend! Du beherrschst jetzt die wichtigsten Flexbox-Konzepte!"
        }
    ],
    4: [ // Level 4: Code Transfer - Mit Scaffolding (Lückentext → freier Code)
        {
            id: 1,
            title: "Lückentext: Button-Styling",
            description: "Fülle die Lücken aus: padding soll 15px 30px sein, border-radius soll 8px sein.",
            targetCode: { padding: '15px 30px', 'border-radius': '8px' },
            initial: `.button {
  padding: ___;
  border-radius: ___;
}`,
            hints: [
                "Ersetze die ___ mit den richtigen Werten.",
                "padding kann zwei Werte haben: vertikal horizontal (z.B. 15px 30px)",
                "Vergiss nicht die Einheit 'px' bei den Werten!",
                "Lösung: padding: 15px 30px; und border-radius: 8px;"
            ],
            successMessage: "Super! Du verstehst die CSS-Syntax. Weiter zum nächsten Level!"
        },
        {
            id: 2,
            title: "Teilweise vorgegeben: Flexbox",
            description: "Ergänze den Code: justify-content soll center sein, align-items soll center sein.",
            targetCode: { display: 'flex', 'justify-content': 'center', 'align-items': 'center' },
            initial: `.container {
  display: flex;
  justify-content: ___;
  align-items: ___;
}`,
            hints: [
                "display: flex ist bereits gesetzt - Flexbox ist aktiv!",
                "justify-content: center zentriert horizontal (Hauptachse)",
                "align-items: center zentriert vertikal (Querachse)",
                "Lösung: Beide Lücken mit 'center' füllen."
            ],
            successMessage: "Perfekt! Das ist das klassische Zentrierungs-Pattern in CSS."
        },
        {
            id: 3,
            title: "Freier Code: Einfaches Layout",
            description: "Schreibe selbst: display: flex; gap: 20px;",
            targetCode: { display: 'flex', gap: '20px' },
            initial: `.cards {

}`,
            hints: [
                "Syntax: eigenschaft: wert;",
                "Erst display: flex; dann gap: 20px;",
                "Jede Zeile endet mit einem Semikolon (;)",
                "Lösung: display: flex; und gap: 20px;"
            ],
            successMessage: "Ausgezeichnet! Du schreibst jetzt selbstständig CSS!"
        },
        {
            id: 4,
            title: "Freier Code: Komplettes Layout",
            description: "Erstelle komplett selbst: display: flex; flex-direction: column; gap: 16px; padding: 24px;",
            targetCode: { display: 'flex', 'flex-direction': 'column', gap: '16px', padding: '24px' },
            initial: `.layout {

}`,
            hints: [
                "Beginne mit display: flex;",
                "flex-direction: column macht vertikale Anordnung",
                "gap: 16px; für Abstände zwischen Elementen",
                "padding: 24px; für Innenabstand"
            ],
            successMessage: "Großartig! Du hast den Übergang von GUI zu Code vollständig gemeistert!"
        }
    ]
};

// ============================================
// Application State
// ============================================

const state = {
    currentLevel: 1,
    currentChallenge: 0,
    currentHintIndex: 0,
    attempts: 0,
    completedChallenges: [],

    // Box Model State
    boxModel: {
        padding: 10,
        margin: 0,
        border: 0,
        radius: 0
    },

    // Flexbox State
    flexbox: {
        display: 'flex',
        direction: 'row',
        justify: 'flex-start',
        align: 'stretch',
        gap: 10,
        items: [
            { grow: 0, shrink: 1, align: 'auto' },
            { grow: 0, shrink: 1, align: 'auto' },
            { grow: 0, shrink: 1, align: 'auto' }
        ]
    },

    selectedItem: 1,
    highlightedProperty: null
};

// ============================================
// DOM Elements
// ============================================

const elements = {
    // Panes
    targetPreview: document.getElementById('targetPreview'),
    livePreview: document.getElementById('livePreview'),
    codeDisplay: document.getElementById('codeDisplay'),
    boxModelViz: document.getElementById('boxModelViz'),

    // Target Values Display (Level 1)
    targetPadding: document.getElementById('targetPadding'),
    targetMargin: document.getElementById('targetMargin'),
    targetBorder: document.getElementById('targetBorder'),
    targetRadius: document.getElementById('targetRadius'),

    // Box-Model Visualization Values
    bmMarginVal: document.getElementById('bmMarginVal'),
    bmBorderVal: document.getElementById('bmBorderVal'),
    bmPaddingVal: document.getElementById('bmPaddingVal'),

    // Level Navigation
    levelButtons: document.querySelectorAll('.level-btn'),

    // Box Model Controls
    boxModelControls: document.getElementById('boxModelControls'),
    paddingSlider: document.getElementById('paddingSlider'),
    paddingValue: document.getElementById('paddingValue'),
    marginSlider: document.getElementById('marginSlider'),
    marginValue: document.getElementById('marginValue'),
    borderSlider: document.getElementById('borderSlider'),
    borderValue: document.getElementById('borderValue'),
    radiusSlider: document.getElementById('radiusSlider'),
    radiusValue: document.getElementById('radiusValue'),

    // Flexbox Basic Controls
    flexboxBasicsControls: document.getElementById('flexboxBasicsControls'),
    displaySelect: document.getElementById('displaySelect'),
    flexDirectionSelect: document.getElementById('flexDirectionSelect'),
    justifyContentSelect: document.getElementById('justifyContentSelect'),
    alignItemsSelect: document.getElementById('alignItemsSelect'),
    gapSlider: document.getElementById('gapSlider'),
    gapValue: document.getElementById('gapValue'),

    // Flexbox Advanced Controls
    flexboxAdvancedControls: document.getElementById('flexboxAdvancedControls'),
    itemButtons: document.querySelectorAll('.item-btn'),
    flexGrowSlider: document.getElementById('flexGrowSlider'),
    flexGrowValue: document.getElementById('flexGrowValue'),
    flexShrinkSlider: document.getElementById('flexShrinkSlider'),
    flexShrinkValue: document.getElementById('flexShrinkValue'),
    alignSelfSelect: document.getElementById('alignSelfSelect'),

    // Code Transfer Controls
    codeTransferControls: document.getElementById('codeTransferControls'),
    codeEditor: document.getElementById('codeEditor'),
    applyCodeBtn: document.getElementById('applyCodeBtn'),
    hintBtn: document.getElementById('hintBtn'),

    // Challenge Section
    challengeNumber: document.getElementById('challengeNumber'),
    challengeText: document.getElementById('challengeText'),
    taskHints: document.getElementById('taskHints'),
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    checkSolutionBtn: document.getElementById('checkSolutionBtn'),
    skipChallengeBtn: document.getElementById('skipChallengeBtn'),
    prevChallengeBtn: document.getElementById('prevChallengeBtn'),

    // Feedback
    feedbackSection: document.getElementById('feedbackSection'),
    feedbackContent: document.getElementById('feedbackContent'),

    // Modals
    successModal: document.getElementById('successModal'),
    successMessage: document.getElementById('successMessage'),
    nextChallengeBtn: document.getElementById('nextChallengeBtn'),
    replayBtn: document.getElementById('replayBtn'),
    levelCompleteModal: document.getElementById('levelCompleteModal'),
    levelCompleteMessage: document.getElementById('levelCompleteMessage'),
    completedChallengesEl: document.getElementById('completedChallenges'),
    attemptCountEl: document.getElementById('attemptCount'),
    nextLevelBtn: document.getElementById('nextLevelBtn'),
    reviewLevelBtn: document.getElementById('reviewLevelBtn'),

    // Tooltip
    tooltip: document.getElementById('tooltip'),
    copyCodeBtn: document.getElementById('copyCodeBtn')
};

// ============================================
// Initialization
// ============================================

function init() {
    setupEventListeners();
    loadLevel(1);
    updateAllViews();
}

function setupEventListeners() {
    // Level Navigation
    elements.levelButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const level = parseInt(btn.dataset.level);
            if (!btn.classList.contains('locked')) {
                loadLevel(level);
            }
        });
    });

    // Box Model Sliders
    setupSlider(elements.paddingSlider, elements.paddingValue, 'px', (value) => {
        state.boxModel.padding = value;
        highlightProperty('padding');
        updateAllViews();
    });

    setupSlider(elements.marginSlider, elements.marginValue, 'px', (value) => {
        state.boxModel.margin = value;
        highlightProperty('margin');
        updateAllViews();
    });

    setupSlider(elements.borderSlider, elements.borderValue, 'px', (value) => {
        state.boxModel.border = value;
        highlightProperty('border');
        updateAllViews();
    });

    setupSlider(elements.radiusSlider, elements.radiusValue, 'px', (value) => {
        state.boxModel.radius = value;
        highlightProperty('border-radius');
        updateAllViews();
    });

    // Flexbox Basic Controls (optional - for future levels)
    elements.displaySelect?.addEventListener('change', (e) => {
        state.flexbox.display = e.target.value;
        highlightProperty('display');
        updateAllViews();
    });

    elements.flexDirectionSelect?.addEventListener('change', (e) => {
        state.flexbox.direction = e.target.value;
        highlightProperty('flex-direction');
        updateAllViews();
    });

    elements.justifyContentSelect?.addEventListener('change', (e) => {
        state.flexbox.justify = e.target.value;
        highlightProperty('justify-content');
        updateAllViews();
    });

    elements.alignItemsSelect?.addEventListener('change', (e) => {
        state.flexbox.align = e.target.value;
        highlightProperty('align-items');
        updateAllViews();
    });

    setupSlider(elements.gapSlider, elements.gapValue, 'px', (value) => {
        state.flexbox.gap = value;
        highlightProperty('gap');
        updateAllViews();
    });

    // Item Selection (optional - for future levels)
    elements.itemButtons?.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.itemButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.selectedItem = parseInt(btn.dataset.item);
            updateItemControls();
        });
    });

    // Flexbox Item Controls (optional - for future levels)
    setupSlider(elements.flexGrowSlider, elements.flexGrowValue, '', (value) => {
        state.flexbox.items[state.selectedItem - 1].grow = value;
        highlightProperty('flex-grow');
        updateAllViews();
    });

    setupSlider(elements.flexShrinkSlider, elements.flexShrinkValue, '', (value) => {
        state.flexbox.items[state.selectedItem - 1].shrink = value;
        highlightProperty('flex-shrink');
        updateAllViews();
    });

    elements.alignSelfSelect?.addEventListener('change', (e) => {
        state.flexbox.items[state.selectedItem - 1].align = e.target.value;
        highlightProperty('align-self');
        updateAllViews();
    });

    // Code Editor
    elements.applyCodeBtn?.addEventListener('click', applyCode);
    elements.hintBtn?.addEventListener('click', showHint);

    // Challenge Actions
    elements.checkSolutionBtn?.addEventListener('click', checkSolution);
    elements.skipChallengeBtn?.addEventListener('click', skipChallenge);
    elements.prevChallengeBtn?.addEventListener('click', prevChallenge);

    // Modal Actions
    elements.nextChallengeBtn?.addEventListener('click', nextChallenge);
    elements.replayBtn?.addEventListener('click', replayChallenge);
    elements.nextLevelBtn?.addEventListener('click', goToNextLevel);
    elements.reviewLevelBtn?.addEventListener('click', reviewLevel);

    // Copy Code Button
    elements.copyCodeBtn?.addEventListener('click', copyCode);

    // Info Button Tooltips
    document.querySelectorAll('.info-btn').forEach(btn => {
        btn.addEventListener('mouseenter', showTooltip);
        btn.addEventListener('mouseleave', hideTooltip);
        btn.addEventListener('focus', showTooltip);
        btn.addEventListener('blur', hideTooltip);
    });

    // Control Group Highlighting
    document.querySelectorAll('.control-group').forEach(group => {
        const property = group.dataset.property;
        if (property) {
            group.addEventListener('mouseenter', () => {
                highlightProperty(property);
            });
            group.addEventListener('mouseleave', () => {
                clearHighlight();
            });
        }
    });
}

function setupSlider(slider, output, unit, callback) {
    if (!slider || !output) return;

    const updateValue = () => {
        const value = parseInt(slider.value);
        output.textContent = value + unit;
        callback(value);
    };

    slider.addEventListener('input', updateValue);
    slider.addEventListener('change', updateValue);
}

// ============================================
// Level Management
// ============================================

function loadLevel(level) {
    state.currentLevel = level;
    state.currentChallenge = 0;
    state.attempts = 0;
    state.completedChallenges = [];

    // Update level buttons
    elements.levelButtons.forEach(btn => {
        btn.classList.remove('active');
        if (parseInt(btn.dataset.level) === level) {
            btn.classList.add('active');
        }
    });

    // Show/hide control sections based on level
    if (elements.boxModelControls) {
        elements.boxModelControls.classList.toggle('hidden', level > 1);
    }
    if (elements.flexboxBasicsControls) {
        elements.flexboxBasicsControls.classList.toggle('hidden', level !== 2 && level !== 3);
    }
    if (elements.flexboxAdvancedControls) {
        elements.flexboxAdvancedControls.classList.toggle('hidden', level !== 3);
    }
    if (elements.codeTransferControls) {
        elements.codeTransferControls.classList.toggle('hidden', level !== 4);
    }

    // Load first challenge
    loadChallenge(0);
}

function loadChallenge(index) {
    const levelChallenges = challenges[state.currentLevel];
    if (!levelChallenges || index >= levelChallenges.length) {
        showLevelComplete();
        return;
    }

    const challenge = levelChallenges[index];
    state.currentChallenge = index;
    state.currentHintIndex = 0; // Reset hint index for new challenge

    // Update challenge UI
    elements.challengeNumber.textContent = `${index + 1}/${levelChallenges.length}`;
    elements.challengeText.textContent = challenge.description;

    // Update progress bar and text
    const progress = (index / levelChallenges.length) * 100;
    elements.progressFill.style.width = `${progress}%`;
    if (elements.progressText) {
        elements.progressText.textContent = `${Math.round(progress)}% abgeschlossen`;
    }

    // Clear task hints area
    if (elements.taskHints) {
        elements.taskHints.innerHTML = '';
    }

    // Enable/disable back button
    if (elements.prevChallengeBtn) {
        elements.prevChallengeBtn.disabled = (index === 0);
    }

    // Reset state to initial values
    if (state.currentLevel === 1) {
        state.boxModel = { ...challenge.initial };
        updateBoxModelControls();
    } else if (state.currentLevel === 2 || state.currentLevel === 3) {
        state.flexbox = JSON.parse(JSON.stringify(challenge.initial));
        // Ensure items array exists (critical fix for Level 2/3 consistency)
        if (challenge.initial.items) {
            state.flexbox.items = JSON.parse(JSON.stringify(challenge.initial.items));
        } else {
            // Reset to default items if challenge doesn't define items
            state.flexbox.items = JSON.parse(JSON.stringify(DEFAULT_FLEX_ITEMS));
        }
        updateFlexboxControls();
    } else if (state.currentLevel === 4) {
        elements.codeEditor.value = challenge.initial;
    }

    // Update views
    updateAllViews();
    renderTarget(challenge);
    hideFeedback();
}

// ============================================
// View Updates
// ============================================

function updateAllViews() {
    updateLivePreview();
    updateCodeDisplay();
    updateBoxModelVisualization();
}

function updateLivePreview() {
    const preview = elements.livePreview;
    preview.innerHTML = '';

    if (state.currentLevel === 1) {
        // Box Model Preview - Button
        const button = document.createElement('button');
        button.className = 'demo-button';
        button.textContent = 'Klick mich';
        button.style.padding = `${state.boxModel.padding}px`;
        button.style.margin = `${state.boxModel.margin}px`;
        button.style.borderWidth = `${state.boxModel.border}px`;
        button.style.borderRadius = `${state.boxModel.radius}px`;

        // Add highlight class if property is highlighted
        if (state.highlightedProperty === 'padding') {
            button.classList.add('highlight-padding');
        } else if (state.highlightedProperty === 'margin') {
            button.classList.add('highlight-margin');
        } else if (state.highlightedProperty === 'border') {
            button.classList.add('highlight-border');
        }

        preview.appendChild(button);
    } else if (state.currentLevel >= 2) {
        // Flexbox Preview
        const container = document.createElement('div');
        container.className = 'demo-flex-container';
        container.style.display = state.flexbox.display;
        container.style.flexDirection = state.flexbox.direction;
        container.style.justifyContent = state.flexbox.justify;
        container.style.alignItems = state.flexbox.align;
        container.style.gap = `${state.flexbox.gap}px`;

        // Add highlighting classes for Flexbox properties
        if (state.highlightedProperty) {
            container.classList.add(`highlight-${state.highlightedProperty}`);
        }

        // Create flex items
        for (let i = 0; i < 3; i++) {
            const item = document.createElement('div');
            item.className = 'demo-flex-item';
            item.textContent = `Item ${i + 1}`;

            if (state.flexbox.items && state.flexbox.items[i]) {
                item.style.flexGrow = state.flexbox.items[i].grow;
                item.style.flexShrink = state.flexbox.items[i].shrink;
                if (state.flexbox.items[i].align !== 'auto') {
                    item.style.alignSelf = state.flexbox.items[i].align;
                }
            }

            if (i + 1 === state.selectedItem && state.currentLevel === 3) {
                item.classList.add('selected');
            }

            container.appendChild(item);
        }

        // Add axis indicators for educational purpose
        if (state.flexbox.display === 'flex') {
            const mainAxisLabel = document.createElement('div');
            mainAxisLabel.className = 'axis-indicator axis-main';
            mainAxisLabel.textContent = state.flexbox.direction.includes('row') ? '← Hauptachse →' : '↑ Hauptachse ↓';
            container.appendChild(mainAxisLabel);

            const crossAxisLabel = document.createElement('div');
            crossAxisLabel.className = 'axis-indicator axis-cross';
            crossAxisLabel.textContent = state.flexbox.direction.includes('row') ? '↑ Querachse ↓' : '← Querachse →';
            container.appendChild(crossAxisLabel);
        }

        preview.appendChild(container);
    }
}

function updateCodeDisplay() {
    const code = elements.codeDisplay.querySelector('code');
    let css = '';

    if (state.currentLevel === 1) {
        css = generateBoxModelCSS();
    } else if (state.currentLevel >= 2) {
        css = generateFlexboxCSS();
    }

    code.innerHTML = highlightCSS(css);
}

function generateBoxModelCSS() {
    const { padding, margin, border, radius } = state.boxModel;
    // Vollständiges CSS mit wichtigen Properties hervorgehoben
    // Unwichtige Properties werden als "dimmed" markiert
    return `.btn {
<dim>  background: #6366f1;</dim>
<dim>  color: white;</dim>
<dim>  font-size: 1rem;</dim>
<dim>  cursor: pointer;</dim>
  padding: ${padding}px;
  margin: ${margin}px;
  border: ${border}px solid #ef4444;
  border-radius: ${radius}px;
}`;
}

function generateFlexboxCSS() {
    const { display, direction, justify, align, gap, items } = state.flexbox;
    let css = `.container {
  display: ${display};`;

    if (display === 'flex') {
        css += `
  flex-direction: ${direction};
  justify-content: ${justify};
  align-items: ${align};
  gap: ${gap}px;`;
    }

    css += '\n}';

    if (state.currentLevel === 3 && items) {
        items.forEach((item, i) => {
            if (item.grow !== 0 || item.shrink !== 1 || item.align !== 'auto') {
                css += `\n\n.item-${i + 1} {`;
                if (item.grow !== 0) css += `\n  flex-grow: ${item.grow};`;
                if (item.shrink !== 1) css += `\n  flex-shrink: ${item.shrink};`;
                if (item.align !== 'auto') css += `\n  align-self: ${item.align};`;
                css += '\n}';
            }
        });
    }

    return css;
}

function highlightCSS(css) {
    // Handle dimmed sections first
    let result = css.replace(/<dim>(.*?)<\/dim>/gs, (match, content) => {
        // Apply syntax highlighting inside dimmed sections
        const highlighted = content
            .replace(/([a-z-]+):/g, '<span class="code-property">$1</span>:')
            .replace(/: ([^;]+);/g, ': <span class="code-value">$1</span>;');
        return `<span class="code-dimmed">${highlighted}</span>`;
    });

    // Simple syntax highlighting for non-dimmed parts
    result = result
        .replace(/([a-z-]+):/g, (match, p1) => {
            // Skip if already inside a span
            return `<span class="code-property">${p1}</span>:`;
        })
        .replace(/: ([^;<]+);/g, ': <span class="code-value">$1</span>;')
        .replace(/(\.[\w-]+)/g, '<span class="code-selector">$1</span>')
        .replace(/([{}])/g, '<span class="code-punctuation">$1</span>');

    return result;
}

function updateBoxModelVisualization() {
    if (state.currentLevel !== 1) return;

    const { padding, margin, border } = state.boxModel;

    // Update the value displays in the box model diagram
    if (elements.bmMarginVal) elements.bmMarginVal.textContent = margin;
    if (elements.bmBorderVal) elements.bmBorderVal.textContent = border;
    if (elements.bmPaddingVal) elements.bmPaddingVal.textContent = padding;

    // Update CSS custom properties for dynamic sizing
    const bmMargin = document.querySelector('.bm-margin');
    const bmBorder = document.querySelector('.bm-border');
    const bmPadding = document.querySelector('.bm-padding');

    if (bmMargin) bmMargin.style.padding = `${Math.max(16, margin * 0.5)}px`;
    if (bmBorder) bmBorder.style.borderWidth = `${Math.max(2, border)}px`;
    if (bmPadding) bmPadding.style.padding = `${Math.max(12, padding * 0.4)}px`;
}

function updateBoxModelControls() {
    elements.paddingSlider.value = state.boxModel.padding;
    elements.paddingValue.textContent = `${state.boxModel.padding}px`;
    elements.marginSlider.value = state.boxModel.margin;
    elements.marginValue.textContent = `${state.boxModel.margin}px`;
    elements.borderSlider.value = state.boxModel.border;
    elements.borderValue.textContent = `${state.boxModel.border}px`;
    elements.radiusSlider.value = state.boxModel.radius;
    elements.radiusValue.textContent = `${state.boxModel.radius}px`;
}

function updateFlexboxControls() {
    elements.displaySelect.value = state.flexbox.display;
    elements.flexDirectionSelect.value = state.flexbox.direction;
    elements.justifyContentSelect.value = state.flexbox.justify;
    elements.alignItemsSelect.value = state.flexbox.align;
    elements.gapSlider.value = state.flexbox.gap;
    elements.gapValue.textContent = `${state.flexbox.gap}px`;

    updateItemControls();
}

function updateItemControls() {
    if (state.currentLevel !== 3) return;

    const item = state.flexbox.items[state.selectedItem - 1];
    if (item) {
        elements.flexGrowSlider.value = item.grow;
        elements.flexGrowValue.textContent = item.grow;
        elements.flexShrinkSlider.value = item.shrink;
        elements.flexShrinkValue.textContent = item.shrink;
        elements.alignSelfSelect.value = item.align;
    }
}

function renderTarget(challenge) {
    const preview = elements.targetPreview;
    preview.innerHTML = '';

    if (state.currentLevel === 1) {
        const button = document.createElement('button');
        button.className = 'demo-button';
        button.textContent = 'Klick mich';
        button.style.padding = `${challenge.target.padding}px`;
        button.style.margin = `${challenge.target.margin}px`;
        button.style.borderWidth = `${challenge.target.border}px`;
        button.style.borderRadius = `${challenge.target.radius}px`;
        preview.appendChild(button);

        // Update target values display
        if (elements.targetPadding) elements.targetPadding.textContent = `${challenge.target.padding}px`;
        if (elements.targetMargin) elements.targetMargin.textContent = `${challenge.target.margin}px`;
        if (elements.targetBorder) elements.targetBorder.textContent = `${challenge.target.border}px`;
        if (elements.targetRadius) elements.targetRadius.textContent = `${challenge.target.radius}px`;
    } else if (state.currentLevel >= 2) {
        const container = document.createElement('div');
        container.className = 'demo-flex-container';
        container.style.display = challenge.target.display;
        container.style.flexDirection = challenge.target.direction;
        container.style.justifyContent = challenge.target.justify;
        container.style.alignItems = challenge.target.align;
        container.style.gap = `${challenge.target.gap}px`;

        for (let i = 0; i < 3; i++) {
            const item = document.createElement('div');
            item.className = 'demo-flex-item';
            item.textContent = `Item ${i + 1}`;

            if (challenge.target.items && challenge.target.items[i]) {
                item.style.flexGrow = challenge.target.items[i].grow;
                item.style.flexShrink = challenge.target.items[i].shrink;
                if (challenge.target.items[i].align !== 'auto') {
                    item.style.alignSelf = challenge.target.items[i].align;
                }
            }

            container.appendChild(item);
        }

        preview.appendChild(container);
    }
}

// ============================================
// Challenge Logic
// ============================================

function checkSolution() {
    state.attempts++;
    const challenge = challenges[state.currentLevel][state.currentChallenge];

    let isCorrect = false;

    if (state.currentLevel === 1) {
        isCorrect = checkBoxModelSolution(challenge);
    } else if (state.currentLevel === 2 || state.currentLevel === 3) {
        isCorrect = checkFlexboxSolution(challenge);
    } else if (state.currentLevel === 4) {
        isCorrect = checkCodeSolution(challenge);
    }

    if (isCorrect) {
        showSuccess(challenge.successMessage);
        state.completedChallenges.push(state.currentChallenge);
    } else {
        showFeedback('error', 'Noch nicht ganz richtig. Vergleiche dein Ergebnis mit dem Ziel und versuche es erneut.');
    }
}

function checkBoxModelSolution(challenge) {
    // Spezifische Toleranzen pro Property
    const tolerances = {
        padding: 3,   // ±3px
        margin: 3,    // ±3px
        border: 1,    // ±1px (strenger für Border)
        radius: 2     // ±2px
    };

    return (
        Math.abs(state.boxModel.padding - challenge.target.padding) <= tolerances.padding &&
        Math.abs(state.boxModel.margin - challenge.target.margin) <= tolerances.margin &&
        Math.abs(state.boxModel.border - challenge.target.border) <= tolerances.border &&
        Math.abs(state.boxModel.radius - challenge.target.radius) <= tolerances.radius
    );
}

function checkFlexboxSolution(challenge) {
    const target = challenge.target;

    // Check container properties
    if (state.flexbox.display !== target.display) return false;
    if (state.flexbox.direction !== target.direction) return false;
    if (state.flexbox.justify !== target.justify) return false;
    if (state.flexbox.align !== target.align) return false;
    if (Math.abs(state.flexbox.gap - target.gap) > 2) return false;

    // Check item properties if present
    if (target.items) {
        for (let i = 0; i < target.items.length; i++) {
            const current = state.flexbox.items[i];
            const targetItem = target.items[i];

            if (current.grow !== targetItem.grow) return false;
            if (current.shrink !== targetItem.shrink) return false;
            if (current.align !== targetItem.align) return false;
        }
    }

    return true;
}

function checkCodeSolution(challenge) {
    const code = elements.codeEditor.value.toLowerCase();
    const targetProps = challenge.targetCode;

    for (const [prop, value] of Object.entries(targetProps)) {
        const pattern = new RegExp(`${prop}\\s*:\\s*${value}`, 'i');
        if (!pattern.test(code)) {
            return false;
        }
    }

    return true;
}

function showSuccess(message) {
    elements.successMessage.textContent = message;
    elements.successModal.classList.remove('hidden');
}

function showFeedback(type, message) {
    elements.feedbackSection.classList.remove('hidden', 'success', 'error', 'hint');
    elements.feedbackSection.classList.add(type);
    elements.feedbackContent.textContent = message;
}

function hideFeedback() {
    elements.feedbackSection.classList.add('hidden');
}

function showHint() {
    const challenge = challenges[state.currentLevel][state.currentChallenge];

    if (state.currentHintIndex < challenge.hints.length) {
        const hint = challenge.hints[state.currentHintIndex];

        // Add hint to the task hints area only
        if (elements.taskHints) {
            const hintElement = document.createElement('div');
            hintElement.className = 'hint-item';
            hintElement.innerHTML = `<span class="hint-icon">💡</span> ${hint}`;
            elements.taskHints.appendChild(hintElement);
        }

        state.currentHintIndex++;
    } else {
        // Only show feedback when no more hints available
        showFeedback('hint', 'Keine weiteren Hinweise verfügbar.');
    }
}

function nextChallenge() {
    elements.successModal.classList.add('hidden');
    loadChallenge(state.currentChallenge + 1);
}

function replayChallenge() {
    elements.successModal.classList.add('hidden');
    loadChallenge(state.currentChallenge);
}

function skipChallenge() {
    loadChallenge(state.currentChallenge + 1);
}

function prevChallenge() {
    if (state.currentChallenge > 0) {
        loadChallenge(state.currentChallenge - 1);
    }
}

function showLevelComplete() {
    elements.completedChallengesEl.textContent = state.completedChallenges.length;
    elements.attemptCountEl.textContent = state.attempts;
    elements.levelCompleteModal.classList.remove('hidden');

    // Unlock next level
    if (state.currentLevel < 4) {
        const nextLevelBtn = document.querySelector(`[data-level="${state.currentLevel + 1}"]`);
        if (nextLevelBtn) {
            nextLevelBtn.classList.remove('locked');
            const lockIcon = nextLevelBtn.querySelector('.lock-icon');
            if (lockIcon) lockIcon.remove();
        }
    }
}

function goToNextLevel() {
    elements.levelCompleteModal.classList.add('hidden');
    if (state.currentLevel < 4) {
        loadLevel(state.currentLevel + 1);
    }
}

function reviewLevel() {
    elements.levelCompleteModal.classList.add('hidden');
    loadChallenge(0);
}

// ============================================
// Code Editor (Level 4)
// ============================================

function applyCode() {
    const code = elements.codeEditor.value;

    // Parse and apply the code
    try {
        const styles = parseCSS(code);
        applyStylesToPreview(styles);
        showFeedback('success', 'Code wurde angewendet!');
    } catch (error) {
        showFeedback('error', 'Fehler im Code: ' + error.message);
    }
}

function parseCSS(code) {
    const styles = {};
    const propertyRegex = /([a-z-]+)\s*:\s*([^;]+);/gi;
    let match;

    while ((match = propertyRegex.exec(code)) !== null) {
        styles[match[1].trim()] = match[2].trim();
    }

    return styles;
}

function applyStylesToPreview(styles) {
    const preview = elements.livePreview;
    const element = preview.firstElementChild;

    if (!element) return;

    for (const [prop, value] of Object.entries(styles)) {
        element.style[prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = value;
    }
}

// ============================================
// Visual Highlighting
// ============================================

function highlightProperty(property) {
    state.highlightedProperty = property;

    // Clear previous highlights
    document.querySelectorAll('.control-group').forEach(group => {
        group.classList.remove('active');
    });

    // Highlight active control group
    const controlGroup = document.querySelector(`[data-property="${property}"]`);
    if (controlGroup) {
        controlGroup.classList.add('active');
    }

    updateLivePreview();

    // Clear highlight after delay
    clearTimeout(state.highlightTimeout);
    state.highlightTimeout = setTimeout(clearHighlight, 1000);
}

function clearHighlight() {
    state.highlightedProperty = null;
    document.querySelectorAll('.control-group').forEach(group => {
        group.classList.remove('active');
    });
    updateLivePreview();
}

// ============================================
// Tooltip System
// ============================================

function showTooltip(event) {
    const btn = event.target;
    const text = btn.dataset.tooltip;

    if (!text) return;

    elements.tooltip.textContent = text;
    elements.tooltip.classList.add('visible');

    const rect = btn.getBoundingClientRect();
    elements.tooltip.style.top = `${rect.bottom + 10}px`;
    elements.tooltip.style.left = `${rect.left - 100}px`;
}

function hideTooltip() {
    elements.tooltip.classList.remove('visible');
}

// ============================================
// Utility Functions
// ============================================

function copyCode() {
    const code = elements.codeDisplay.textContent;
    navigator.clipboard.writeText(code).then(() => {
        elements.copyCodeBtn.textContent = '✓';
        setTimeout(() => {
            elements.copyCodeBtn.textContent = '📋';
        }, 2000);
    });
}

// ============================================
// Start Application
// ============================================

document.addEventListener('DOMContentLoaded', init);
