# Implementation Plan: German Lesson 6 - Angular PWA

## Overview
- **Framework:** Angular 17+ (standalone components)
- **Styling:** SCSS with CSS variables for theming
- **PWA:** Angular service worker for offline caching
- **TTS:** Web Speech API (de-DE)
- **Deployment:** GitHub Pages via `angular-cli-ghpages`

---

## Project Structure

```
german-lesson-6/
├── src/
│   ├── app/
│   │   ├── app.component.ts          # Main app shell
│   │   ├── app.routes.ts             # Route definitions
│   │   ├── app.config.ts             # App configuration
│   │   │
│   │   ├── components/
│   │   │   ├── nav/                  # Navigation bar
│   │   │   ├── vocab-card/           # Reusable vocabulary card
│   │   │   ├── grammar-box/          # Grammar explanation box
│   │   │   ├── dialog-panel/         # Dialog display with speakers
│   │   │   ├── speak-button/         # TTS trigger button
│   │   │   └── progress-bar/         # Section progress indicator
│   │   │
│   │   ├── pages/
│   │   │   ├── intro/                # Welcome/start page
│   │   │   ├── orte/                 # Medical places section
│   │   │   ├── koerper/              # Body parts section
│   │   │   ├── dialog/               # Zahnarzt dialog section
│   │   │   ├── lied/                 # Song section
│   │   │   ├── wollen/               # Verb conjugation section
│   │   │   ├── weg/                  # Directions section
│   │   │   └── spiele/               # Games hub
│   │   │
│   │   ├── games/
│   │   │   ├── vocab-match/          # Game 1: Vocabulary matching
│   │   │   ├── body-quiz/            # Game 2: Body parts quiz
│   │   │   ├── wollen-fill/          # Game 3: Conjugation fill-in
│   │   │   ├── listen-challenge/     # Game 4: Listening quiz
│   │   │   └── direction-nav/        # Game 5: Direction navigator
│   │   │
│   │   ├── services/
│   │   │   ├── tts.service.ts        # Text-to-speech wrapper
│   │   │   ├── game.service.ts       # Score/progress management
│   │   │   └── data.service.ts       # Lesson content data
│   │   │
│   │   └── data/
│   │       ├── vocabulary.ts         # All vocab items
│   │       ├── dialogs.ts            # Dialog texts
│   │       └── games.ts              # Game questions/answers
│   │
│   ├── styles/
│   │   ├── _variables.scss           # Colors, fonts, spacing
│   │   ├── _mixins.scss              # Responsive helpers
│   │   └── styles.scss               # Global styles
│   │
│   ├── assets/
│   │   └── icons/                    # PWA icons
│   │
│   ├── index.html
│   ├── manifest.webmanifest          # PWA manifest
│   └── ngsw-config.json              # Service worker config
│
├── angular.json
├── package.json
└── tsconfig.json
```

---

## Implementation Phases

### Phase 1: Project Setup (15 min)
1. Create Angular project with standalone components
2. Configure SCSS, routing
3. Add PWA support (`@angular/pwa`)
4. Set up GitHub Pages deployment config
5. Create base layout (header, nav, main, footer)

### Phase 2: Core Services (20 min)
1. **TTS Service**
   - Wrapper for Web Speech API
   - Language setting: de-DE
   - Queue management for long texts
   - Rate/pitch controls

2. **Data Service**
   - Static data for vocabulary, dialogs, song lyrics
   - Structured interfaces (VocabItem, DialogLine, etc.)

3. **Game Service**
   - Score tracking
   - Progress storage (localStorage)
   - Streak calculation

### Phase 3: Reusable Components (30 min)
1. **VocabCard** - displays word with article color coding, click-to-speak
2. **GrammarBox** - highlighted explanation boxes
3. **DialogPanel** - speaker bubbles with translations
4. **SpeakButton** - consistent TTS trigger
5. **ProgressBar** - shows completion across sections

### Phase 4: Content Pages (60 min)
Build each section page:

| Page | Time | Key Features |
|------|------|--------------|
| Intro | 5 min | Welcome, learning goals list |
| Orte | 10 min | Vocab grid, grammar box, listening text |
| Körper | 10 min | Two-column singular/plural, article colors |
| Dialog | 10 min | Comic-style panels, full dialog player |
| Lied | 10 min | Verse/refrain layout, illness vocab grid |
| Wollen | 10 min | Conjugation table, example sentences |
| Weg | 10 min | Direction cards, map dialog |

### Phase 5: Games (60 min)
Priority order:

| Game | Time | Complexity |
|------|------|------------|
| Vocab Match | 15 min | Drag-drop or click pairs |
| Body Quiz | 15 min | Image + 4 options |
| Wollen Fill | 10 min | Fill blank with correct form |
| Listen Challenge | 10 min | TTS + 4 options |
| Direction Nav | 10 min | Simple step-by-step (stretch goal) |

### Phase 6: Polish & Deploy (20 min)
1. Responsive testing (mobile-first)
2. PWA manifest icons
3. Service worker caching config
4. Build & deploy to GitHub Pages
5. Test on actual devices

---

## Data Structures

```typescript
interface VocabItem {
  german: string;
  bulgarian: string;
  article?: 'der' | 'die' | 'das';
  plural?: string;
  emoji?: string;
}

interface DialogLine {
  speaker: string;
  text: string;
  translation?: string;
}

interface GameQuestion {
  id: number;
  type: 'match' | 'quiz' | 'fill' | 'listen';
  question: string;
  options: string[];
  correct: number | string;
  audio?: string;
}

interface GameScore {
  game: string;
  score: number;
  stars: number;
  timestamp: Date;
}
```

---

## Styling Guidelines

### Colors (no emoji, playful but content-focused)
```scss
$primary: #4A90D9;      // Calm blue
$secondary: #7BC47F;    // Soft green
$accent: #F5A623;       // Warm orange for highlights
$bg-light: #F8FAFC;     // Light background
$text-dark: #2D3748;    // Dark text

// Article colors (standard German teaching)
$masculine: #4299E1;    // Blue for der
$feminine: #ED64A6;     // Pink for die  
$neuter: #48BB78;       // Green for das
$plural: #9F7AEA;       // Purple for plural die
```

### Typography
- Font: 'Nunito' or system-ui
- Large touch targets (min 44px)
- High contrast for readability

### Layout
- Mobile-first (min-width: 320px)
- Breakpoints: 480px, 768px, 1024px
- Card-based design for content sections

---

## PWA Configuration

### manifest.webmanifest
```json
{
  "name": "Lektion 6: Wie geht's dir?",
  "short_name": "Lektion 6",
  "start_url": "/german-lesson-6/",
  "display": "standalone",
  "background_color": "#F8FAFC",
  "theme_color": "#4A90D9",
  "icons": [...]
}
```

### Service Worker Strategy
- **App Shell**: Cache index, styles, scripts (cache-first)
- **Data**: Cache vocabulary/dialog data (cache-first)
- **TTS**: Online only (cannot cache speech synthesis)

---

## Deployment

```bash
# Build for production
ng build --configuration production --base-href /german-lesson-6/

# Deploy to GitHub Pages
npx angular-cli-ghpages --dir=dist/german-lesson-6/browser
```

---

## Timeline Summary

| Phase | Duration | Cumulative |
|-------|----------|------------|
| Setup | 15 min | 0:15 |
| Services | 20 min | 0:35 |
| Components | 30 min | 1:05 |
| Pages | 60 min | 2:05 |
| Games (3 core) | 40 min | 2:45 |
| Polish & Deploy | 20 min | 3:05 |
| Games (2 extra) | 20 min | 3:25 |

**Total: ~3.5 hours for full implementation**

---

## Risk Mitigation

1. **Time crunch**: Games 4-5 are stretch goals, can launch with 3
2. **TTS issues**: Fallback to "copy text" if Speech API unavailable
3. **PWA caching**: Test thoroughly, clear cache between deploys
4. **Mobile testing**: Use Chrome DevTools device mode early

---

## Questions Resolved
- Tech stack: Angular 17+ standalone
- Games: Start with 3, aim for 5
- Style: Content-focused with playful elements, no emoji
- PWA: Yes, basic offline support
