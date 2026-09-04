# Graph Report - src  (2026-08-30)

## Corpus Check
- Corpus is ~5,626 words - fits in a single context window. You may not need a graph.

## Summary
- 60 nodes · 121 edges · 12 communities (10 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- UI Primitives
- Portfolio Patterns
- Case Study Data
- App Foundation
- Home Editorial
- Locale Rendering
- Case Study UI
- Badge Primitive
- Button Primitive

## God Nodes (most connected - your core abstractions)
1. `cn()` - 22 edges
2. `Badge()` - 6 edges
3. `Button()` - 6 edges
4. `usePortfolioLocale()` - 5 edges
5. `ArrowLink()` - 4 edges
6. `NavigationLink()` - 4 edges
7. `CaseStudyPage()` - 3 edges
8. `Locale` - 3 edges
9. `EditorialHeader()` - 3 edges
10. `ContactLink()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `ProjectMedia()` --calls--> `cn()`  [EXTRACTED]
  components/portfolio-patterns.tsx → lib/utils.ts
- `Home()` --calls--> `usePortfolioLocale()`  [EXTRACTED]
  app/page.tsx → hooks/use-portfolio-locale.ts
- `ArrowLink()` --calls--> `cn()`  [EXTRACTED]
  components/portfolio-patterns.tsx → lib/utils.ts
- `Badge()` --calls--> `cn()`  [EXTRACTED]
  components/ui/badge.tsx → lib/utils.ts
- `Button()` --calls--> `cn()`  [EXTRACTED]
  components/ui/button.tsx → lib/utils.ts

## Import Cycles
- None detected.

## Communities (12 total, 2 thin omitted)

### Community 0 - "UI Primitives"
Cohesion: 0.29
Nodes (9): Card(), CardContent(), CardFooter(), CardHeader(), Navigation(), NavigationLink(), navigationLinkVariants, Separator() (+1 more)

### Community 1 - "Portfolio Patterns"
Cohesion: 0.31
Nodes (7): ArrowLinkProps, HeaderProps, ProjectMedia(), ProjectMediaProps, SheetContent(), SheetHeader(), SheetTitle()

### Community 2 - "Case Study Data"
Cohesion: 0.40
Nodes (3): CaseCopy, caseStudies, CaseStudy

### Community 3 - "App Foundation"
Cohesion: 0.40
Nodes (3): metadata, notoSansThai, viewport

### Community 4 - "Home Editorial"
Cohesion: 0.40
Nodes (3): homeCopy, ContactLink(), EditorialFooter()

### Community 5 - "Locale Rendering"
Cohesion: 0.40
Nodes (4): Home(), CaseStudyPage(), Locale, usePortfolioLocale()

### Community 6 - "Case Study UI"
Cohesion: 0.40
Nodes (3): mevoteCopy, ArrowLink(), EditorialHeader()

## Knowledge Gaps
- **9 isolated node(s):** `notoSansThai`, `metadata`, `viewport`, `homeCopy`, `mevoteCopy` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `UI Primitives` to `Button Primitive`, `Portfolio Patterns`, `Case Study UI`, `Badge Primitive`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Why does `Badge()` connect `Badge Primitive` to `UI Primitives`, `Portfolio Patterns`, `Home Editorial`, `Case Study UI`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Why does `Button()` connect `Button Primitive` to `UI Primitives`, `Portfolio Patterns`, `Home Editorial`, `Case Study UI`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **What connects `notoSansThai`, `metadata`, `viewport` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._