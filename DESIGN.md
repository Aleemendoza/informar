# DESIGN.md

# Provincial Information Platform, News Ecosystem & Editorial Intelligence System

# Design System Inspired by Editorial

> Category: Creative & Artistic
> Magazine-inspired editorial layout with refined serif typography, structured grids, and elegant reading experiences.

## 1. Visual Theme & Atmosphere

Magazine-inspired editorial layout with refined serif typography, structured grids, and elegant reading experiences.

- **Visual style:** modern, editorial
- **Color stance:** primary, secondary, neutral, success
- **Design intent:** Keep outputs recognizable to this style family while preserving usability and readability.

## 2. Color

- **Primary:** `#111111` — Token from style foundations.
- **Secondary:** `#F1F1F1` — Token from style foundations.
- **Success:** `#16A34A` — Token from style foundations.
- **Warning:** `#D97706` — Token from style foundations.
- **Danger:** `#DC2626` — Token from style foundations.
- **Surface:** `#FFFFFF` — Token from style foundations.
- **Text:** `#111827` — Token from style foundations.
- **Neutral:** `#FFFFFF` — Derived from the surface token for official format compatibility.

- Favor Primary (#111111) for CTA emphasis.
- Use Surface (#FFFFFF) for large backgrounds and cards.
- Keep body copy on Text (#111827) for legibility.

## 3. Typography

- **Scale:** 14/16/18/24/32/40
- **Families:** primary=Gelasio, display=Gelasio, mono=Ubuntu Mono
- **Weights:** 100, 200, 300, 400, 500, 600, 700, 800, 900
- Headings should carry the style personality; body text should optimize scanability and contrast.

## 4. Spacing & Grid

- **Spacing scale:** 8pt baseline grid
- Keep vertical rhythm consistent across sections and components.
- Align columns and modules to a predictable grid; avoid ad-hoc offsets.

## 5. Layout & Composition

- Prefer clear content blocks with consistent internal padding.
- Keep hierarchy obvious: headline → support text → primary action.
- Use whitespace to separate concerns before adding borders or shadows.

## 6. Components

- Buttons: primary action uses `#111111`; secondary actions stay neutral.
- Inputs: strong focus-visible states, clear labels, and predictable error messaging.
- Cards/sections: use consistent radii, spacing, and elevation strategy across the page.

## 7. Motion & Interaction

- Use subtle transitions that emphasize Primary (#111111) as the interaction signal.
- Default to short, purposeful transitions (150–250ms) with stable easing.
- Ensure hover, focus-visible, active, disabled, and loading states are explicit.

## 8. Voice & Brand

- Tone should reflect the visual style: concise, confident, and product-specific.
- Keep microcopy action-oriented and avoid generic filler language.
- Preserve the style identity in headlines while keeping UI labels literal and clear.

## 9. Anti-patterns

- Do not introduce off-palette colors when an existing token can solve the problem.
- Do not flatten hierarchy by using the same type size/weight for all text.
- Do not add decorative effects that reduce readability or accessibility.
- Do not mix unrelated visual metaphors in the same interface.


## 1. Product Vision

Build a modern digital information ecosystem for the province of Jujuy.

This platform is NOT a traditional newspaper, blog or WordPress portal.

The system must function as:

- a provincial real-time information hub
- a geolocated news platform
- a civic intelligence system
- a multimedia storytelling platform
- a mobile-first editorial product
- a territorial visualization system
- a modern citizen communication infrastructure

The experience should feel closer to:

- Apple News
- Bloomberg
- Notion
- The Verge
- Linear
- modern social platforms
- premium SaaS products

The objective is to create the most modern provincial information platform in Argentina.

The platform must combine:

- journalism
- territorial information
- AI assistance
- maps
- multimedia
- alerts
- editorial workflows
- analytics
- citizen usability
- real-time operations

The product should prioritize:

- clarity
- speed
- visual storytelling
- trust
- territorial understanding
- discoverability
- retention
- shareability
- accessibility

The user should understand what is happening in the province in less than 10 seconds.

---

# 2. Product Philosophy

Traditional provincial news portals are visually outdated, slow, overloaded with banners and organized like chronological blogs.

This platform must avoid:

- old newspaper aesthetics
- cluttered interfaces
- heavy layouts
- desktop-first experiences
- giant ad blocks
- poor typography
- intrusive popups
- generic templates
- rigid government aesthetics
- visual noise
- outdated navigation systems

The system should feel:

- alive
- immersive
- fast
- editorial
- cinematic
- premium
- intuitive
- informative
- modern
- mobile-native

The platform should behave like a modern product, not a legacy media site.

---

# 3. Core Product Modules

The platform must include:

1. Public News Platform
2. Geolocated Provincial Map
3. Editorial CMS / Admin Panel
4. AI Editorial Assistant
5. Real-Time Alerts System
6. Multimedia Infrastructure
7. Search Engine
8. Municipality Pages
9. Category Pages
10. Breaking News System
11. Notifications Infrastructure
12. Analytics Dashboard
13. Advertising & Sponsorship System
14. User Accounts & Preferences
15. Social Distribution System
16. SEO Engine
17. Content Automation Pipelines
18. Video & Streaming Support
19. Event System
20. Tourism & Provincial Services Integration

---

# 4. Visual Direction

The platform should feel institutional and trustworthy without looking bureaucratic.

The visual language must communicate:

- credibility
- territorial presence
- modern journalism
- provincial identity
- accessibility
- speed
- transparency
- technological sophistication

The interface should mix:

- editorial layouts
- immersive sections
- visual storytelling
- maps
- modular cards
- cinematic imagery
- responsive grids
- contextual panels
- real-time information blocks

Only the home page should contain a cinematic large hero.

Secondary pages must use contextual headers adapted to the task.

Examples:

- Home → immersive dynamic hero
- News Detail → editorial reading-first layout
- Municipality → territorial overview layout
- Map → fullscreen exploration-first layout
- Search → utility-first layout
- Alerts → urgency-first layout
- Tourism → visual discovery layout
- Video → media-first layout

The design must alternate between:

- warm light sections
- premium dark sections
- editorial neutral surfaces

This rhythm is important to avoid visual flatness.

# 6. Typography Rules

## Font Families

### Display
- Inter
- SF Pro Display
- Helvetica Neue

### Body
- Inter
- SF Pro Text
- Helvetica Neue

---

## Typography Hierarchy

| Role | Size | Weight |
|---|---|---|
| Hero Display | 64px | 800 |
| Section Hero | 40px | 700 |
| Section Heading | 32px | 700 |
| Card Heading | 24px | 600 |
| Large Body | 18px | 400 |
| Default Body | 16px | 400 |
| Small Labels | 13px | 500 |
| Navigation | 14px | 500 |

---

## Typography Principles

- Headlines must feel compact and strong.
- Avoid excessive paragraph widths.
- Large editorial titles should dominate visually.
- Metadata must remain visually secondary.
- Reading experience must be optimized for mobile.
- Avoid tiny typography.
- Avoid newspaper-like dense columns.

---

# 7. UX Principles

## Mobile First Mandatory

The majority of users will access from:

- low-end Android devices
- mobile data
- unstable internet connections

Performance is mandatory.

The system should feel instant.

Target:

- initial load under 2 seconds
- Lighthouse mobile score above 90
- optimized hydration
- lazy loading everywhere
- progressive media loading
- CDN caching

---

## Interaction Philosophy

Users should:

- discover quickly
- understand context immediately
- consume content effortlessly
- navigate without friction
- share instantly
- interact naturally

The interface should reduce cognitive overload.

Avoid:

- excessive menus
- deep navigation trees
- visual clutter
- repetitive cards
- generic blog layouts

---

# 8. Home Page Architecture

The homepage is the most important screen.

It should behave as a live provincial dashboard.

Sections should include:

1. Breaking News Hero
2. Latest Important News
3. News Near You
4. Provincial Map Overview
5. Trending Topics
6. Most Shared
7. Municipality Highlights
8. Weather & Routes
9. Events Agenda
10. Tourism Highlights
11. Videos & Shorts
12. Public Works
13. Economic Updates
14. Service Alerts
15. Editorial Picks
16. Emergency Notifications
17. Live Streams

The homepage should prioritize:

- hierarchy
- urgency
- readability
- scanning speed
- discoverability

The homepage must NOT be a chronological feed.

---

# 9. News Detail Page

Every news article should feel premium and immersive.

Each article page should include:

- large editorial title
- subtitle
- author
- publication date
- update timestamp
- municipality
- estimated reading time
- hero image or video
- body content
- inline media
- related articles
- AI summary
- AI context timeline
- tags
- geolocation map
- share buttons
- comments (optional)
- source references
- topic relations
- related videos
- push notification CTA

The reading experience must feel modern and distraction-free.

Avoid:

- intrusive banners
- popup spam
- cluttered sidebars
- excessive widgets

# 11. Multimedia Experience

The platform should heavily prioritize visual storytelling.

Support:

- vertical videos
- drone footage
- reels
- galleries
- panoramas
- livestreams
- image stories
- before/after comparisons
- short documentaries

Media should never feel secondary.

Media infrastructure must support:

- adaptive streaming
- progressive loading
- responsive optimization
- CDN delivery
- automatic compression
- WebP/AVIF generation

---

# 12. AI Integration

AI must be integrated into the editorial workflow.

This is NOT optional.

---

## AI for Editors

The system should support:

- automatic summaries
- title suggestions
- SEO generation
- tag extraction
- category classification
- municipality detection
- sentiment analysis
- duplicate detection
- entity extraction
- political tone detection
- social caption generation
- push notification generation
- article relationship detection

---

## AI for Readers

Users should be able to:

- summarize articles
- ask questions
- understand context
- see timelines
- explore related stories
- request simpler explanations

Examples:

- Explain this in simple words
- What happened before this?
- What impact does this have?
- Which municipalities are affected?

---

# 13. Admin Panel Philosophy

The admin panel must behave like a modern SaaS product.

It should NOT feel like:

- WordPress
- old CMS systems
- admin templates from 2015

It should feel closer to:

- Linear
- Notion
- Stripe Dashboard
- modern editorial systems

---

# 14. Admin Roles

Roles:

- Super Admin
- Editorial Director
- Editor
- Journalist
- Moderator
- Social Media Manager
- Commercial Manager
- Analytics Manager

Role system must use RBAC.

---

# 15. Admin Features

The admin panel must include:

## Editorial Management

- create article
- edit article
- schedule publication
- drafts
- approval flow
- archive system
- revisions history
- collaborative editing

---

## Media Management

- upload images
- upload videos
- optimize media automatically
- crop editor
- thumbnail generation
- AI alt text generation

---

## AI Tools

- summarize article
- rewrite headline
- generate SEO
- classify content
- generate social captions
- suggest tags

---

## Alert Management

- emergency alerts
- breaking news push
- municipality alerts
- route alerts
- climate alerts

---

## Analytics

- article performance
- traffic analytics
- user retention
- reading time
- geographic usage
- push notification metrics
- social engagement

---

# 16. Search System

Search must be fast and intelligent.

Search should support:

- articles
- municipalities
- tags
- events
- authors
- categories
- locations

Features:

- autocomplete
- semantic search
- trending queries
- typo tolerance
- filters
- recent searches

---

# 17. Municipality Pages

Each municipality should have its own landing page.

Municipality pages should include:

- latest news
- alerts
- map
- events
- weather
- tourism
- videos
- infrastructure updates
- statistics

These pages should become SEO acquisition engines.

---

# 18. SEO Requirements

SEO is critical.

Every article must support:

- clean URLs
- metadata
- Open Graph
- Twitter Cards
- JSON-LD NewsArticle
- canonical URLs
- sitemap generation
- RSS feeds
- breadcrumbs
- structured data

The platform should be optimized for:

- Google Discover
- mobile indexing
- fast crawling
- social previews

---

# 19. Notifications Infrastructure

Support:

- Web Push
- Email
- Telegram
- WhatsApp optional

Notification categories:

- breaking news
- climate alerts
- route status
- political updates
- municipality alerts
- tourism updates

---

# 20. Advertising System

The monetization system must be modern and non-invasive.

Avoid giant spam banners.

Advertising should feel integrated.

Support:

- premium placements
- sponsored content
- municipality sponsors
- local business ads
- contextual advertising
- geographic campaigns

---

# 21. Infrastructure Requirements

## Frontend

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- React Query

---

## Backend

Recommended:

- FastAPI or NestJS
- REST or hybrid GraphQL
- Redis
- Queue workers
- scheduled jobs

---

## Database

- PostgreSQL
- PostGIS

---

## Storage

- Cloudflare R2
- S3 compatible storage

---

## Deployment

- Vercel
- Cloudflare
- Railway
- Fly.io
- dedicated VPS for workers

---

## Monitoring

- Sentry
- Grafana
- PostHog
- structured logs

---

# 22. Performance Requirements

Mandatory:

- Lighthouse > 90 mobile
- lazy loading
- edge caching
- ISR/SSR
- image optimization
- route prefetching
- low hydration cost
- optimized fonts
- streaming UI where possible

The site must feel instantaneous.

---

# 23. Security Requirements

Mandatory:

- RBAC
- secure auth
- session protection
- audit logs
- rate limiting
- sanitization
- XSS protection
- CSRF protection
- automatic backups
- moderation tools

---

# 24. Accessibility Requirements

The platform must support:

- keyboard navigation
- screen readers
- contrast accessibility
- reduced motion mode
- large tap targets
- responsive typography
- semantic HTML

Accessibility is mandatory.

---

# 25. Technical Philosophy

The platform must be:

- scalable
- modular
- reusable
- maintainable
- observable
- production-ready
- API-first
- mobile-first
- AI-ready
- SEO-first

The architecture should support future expansion into:

- additional provinces
- mobile apps
- TV integrations
- smart city integrations
- analytics products
- government dashboards
- citizen participation systems

---

# 26. Final Directive

This project should not be approached as a simple digital newspaper.

It should be approached as:

- a provincial operating system for information
- a territorial intelligence platform
- a modern media ecosystem
- a civic communication infrastructure
- a scalable digital product

Every design and engineering decision must prioritize:

- speed
- clarity
- trust
- immersion
- discoverability
- usability
- mobile experience
- editorial efficiency
- scalability
- visual quality
- operational performance

