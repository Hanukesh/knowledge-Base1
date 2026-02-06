# 🎨 Knowledge Base - Visual Component Guide

## Component Overview Diagram

```
┌─────────────────────────────────────────────────┐
│              KNOWLEDGE BASE APP                 │
├─────────────────────────────────────────────────┤
│  📚 Knowledge Base     [Home] [Articles] ...     │  ← Header
│  Your resource hub                               │
├─────────────────────────────────────────────────┤
│                                                   │
│                 MAIN CONTENT AREA                │
│                                                   │
│         (One section visible at a time)          │
│                                                   │
│  ┌─────────────────────────────────────────┐   │
│  │  Welcome to Our Knowledge Base          │   │ ← Hero (Home)
│  │  Browse Articles  |  Search Knowledge   │   │
│  │                                         │   │
│  │  [📄] Articles  [🔍] Search  [✍️] ...  │   │
│  └─────────────────────────────────────────┘   │
│                                                   │
│  OR                                              │
│                                                   │
│  ┌────────┐  ┌────────┐  ┌────────┐            │
│  │Article │  │Article │  │Article │  ...      │ ← Articles Grid
│  │  Card  │  │  Card  │  │  Card  │            │
│  └────────┘  └────────┘  └────────┘            │
│                                                   │
├─────────────────────────────────────────────────┤
│  © 2024 Knowledge Base. All rights reserved.    │ ← Footer
└─────────────────────────────────────────────────┘
```

## Header Component

```
┌──────────────────────────────────────────────────────────────┐
│ 📚 Knowledge Base              Home  Articles  Search  ...    │
│ Your comprehensive resource hub                             │
└──────────────────────────────────────────────────────────────┘
  └─ Sticky/Fixed Position
  └─ Gradient Background (Purple #667eea to #764ba2)
  └─ Active Tab Highlighted in White
```

## Article Card Component

```
┌─────────────────────────────────┐
│  Article Title Goes Here        │
│                                 │
│  Article content preview that  │
│  might span multiple lines but  │
│  gets truncated at 3 lines...   │
│                                 │
│  [tag1] [tag2] [tag3]          │
│                                 │
│  By Author Name  •  2/5/2024   │
└─────────────────────────────────┘
  Hover Effect: Lifts up with shadow
```

## Search Interface

```
┌──────────────────────────────────────┐
│ 🔍 Search Articles                   │
├──────────────────────────────────────┤
│                                      │
│  ┌────────────────────────────────┐ │
│  │ Enter keywords to search...    │ │
│  └────────────────────────────────┘ │
│            [SEARCH BUTTON]           │
│                                      │
│  Found 3 results:                   │
│                                      │
│  ┌────────────────────────────────┐ │
│  │ Result Title                   │ │
│  │ Result preview snippet...      │ │
│  │ By Author • 2/5/2024          │ │
│  └────────────────────────────────┘ │
│                                      │
│  ┌────────────────────────────────┐ │
│  │ Another Result                 │ │
│  │ More preview content...        │ │
│  │ By Author • 2/4/2024          │ │
│  └────────────────────────────────┘ │
└──────────────────────────────────────┘
```

## Create Article Form

```
┌────────────────────────────────────────┐
│ ✏️ Create New Article                  │
├────────────────────────────────────────┤
│                                        │
│ Article Title *                        │
│ ┌────────────────────────────────────┐ │
│ │ Enter article title                │ │
│ └────────────────────────────────────┘ │
│                                        │
│ Content *                              │
│ ┌────────────────────────────────────┐ │
│ │ Write your article content here...│ │
│ │ [textarea - multiline]             │ │
│ │                                    │ │
│ └────────────────────────────────────┘ │
│                                        │
│ Author              Role               │
│ ┌──────────────────────────────────┐   │
│ │ Admin           │ Trainer (v)    │   │
│ └──────────────────────────────────┘   │
│                                        │
│ Tags                                   │
│ ┌────────────────────────────────────┐ │
│ │ tutorial, javascript, react...     │ │
│ └────────────────────────────────────┘ │
│                                        │
│ [CREATE ARTICLE]  [CLEAR FORM]        │
└────────────────────────────────────────┘
```

## Admin Panel

```
┌─────────────────────────────────────────┐
│ ⚙️ Admin Panel                          │
├─────────────────────────────────────────┤
│ [All 5] [Published 2] [Draft 3]        │
│                                         │
│ ┌────────────────┐  ┌────────────────┐ │
│ │ Article Title  │  │ Another Title  │ │
│ │ PUBLISHED      │  │ DRAFT          │ │
│ │                │  │                │ │
│ │ By Admin       │  │ By User        │ │
│ │ Role: Trainer  │  │ Role: Developer│ │
│ │ 2/5/2024       │  │ 2/4/2024       │ │
│ │                │  │                │ │
│ │ Tags: a, b, c  │  │ Tags: x, y, z  │ │
│ │                │  │                │ │
│ │ [UNPUBLISH]    │  │ [PUBLISH]      │ │
│ └────────────────┘  └────────────────┘ │
│                                         │
│ ┌────────────────┐                     │
│ │ Article Three  │                     │
│ │ DRAFT          │                     │
│ │ [PUBLISH]      │                     │
│ └────────────────┘                     │
└─────────────────────────────────────────┘
  └─ Filter buttons with count indicators
  └─ Color-coded status badges
  └─ Action buttons for publish/unpublish
```

## Color Scheme Reference

```
HEADER & PRIMARY ACTIONS
┌─────────────────────────────────────┐
│  Gradient: #667eea → #764ba2        │
│  [BUTTON TEXT: WHITE]               │
└─────────────────────────────────────┘

BACKGROUND
┌─────────────────────────────────────┐
│  #f5f7fa  (Light gray)              │
│  #c3cfe2  (Gradient secondary)      │
└─────────────────────────────────────┘

TEXT COLORS
┌─────────────────────────────────────┐
│  #333   - Primary text (dark)       │
│  #666   - Secondary text            │
│  #999   - Tertiary text (light)     │
└─────────────────────────────────────┘

STATUS BADGES
┌──────────────────────────────────────┐
│  ✓ PUBLISHED  (Green #d4edda)        │
│  ⊙ DRAFT      (Yellow #fff3cd)       │
│  ○ ARCHIVED   (Gray #e2e3e5)         │
│  ✕ ERROR      (Red #f8d7da)          │
└──────────────────────────────────────┘
```

## Responsive Behavior

### Desktop (1024px+)
```
┌──────────────────────────────────────────────┐
│ HEADER (Full width, sticky)                  │
├──────────────────────────────────────────────┤
│        [Card 1]  [Card 2]  [Card 3]          │
│        [Card 4]  [Card 5]  [Card 6]          │
│        [Card 7]  [Card 8]  [Card 9]          │
├──────────────────────────────────────────────┤
│ FOOTER                                       │
└──────────────────────────────────────────────┘
```

### Tablet (768px - 1024px)
```
┌────────────────────────────────┐
│ HEADER                         │
├────────────────────────────────┤
│   [Card 1]  [Card 2]           │
│   [Card 3]  [Card 4]           │
│   [Card 5]  [Card 6]           │
├────────────────────────────────┤
│ FOOTER                         │
└────────────────────────────────┘
```

### Mobile (<768px)
```
┌──────────────────┐
│ HEADER           │
│ (Stacked Nav)    │
├──────────────────┤
│ [Card 1]         │
│                  │
│ [Card 2]         │
│                  │
│ [Card 3]         │
│                  │
├──────────────────┤
│ FOOTER           │
└──────────────────┘
```

## Navigation States

### Default State
```
┌─────────────────────────────────────────┐
│ Home  |Articles|Search |Create |Admin  │
│ [__]   [__]    [__]    [__]    [__]    │
│ Gray | Gray    Gray    Gray    Gray    │
└─────────────────────────────────────────┘
```

### Active State (Articles Tab)
```
┌─────────────────────────────────────────┐
│ Home  |Articles|Search |Create |Admin  │
│ [__]   [████]  [__]    [__]    [__]    │
│ Gray | WHITE   Gray    Gray    Gray    │
│       (Purple Text)                    │
└─────────────────────────────────────────┘
```

### Hover State
```
┌─────────────────────────────────────────┐
│ Home  |Articles|Search |Create |Admin  │
│ [__]   [▓▓▓▓]  [__]    [__]    [__]    │
│ Gray | Darker | Gray    Gray    Gray   │
│       Gray                              │
└─────────────────────────────────────────┘
```

## Animation Timelines

### Card Hover Animation
```
Time:  0ms → 300ms
Effect: translateY(0px) → translateY(-8px)
Shadow: Light → Heavy
```

### Button Hover Animation
```
Time:  0ms → 300ms
Effect: translateY(0px) → translateY(-2px)
Shadow: Subtle → Medium
```

### Page Load Animation (Hero)
```
Time:  0ms → 600ms
Effect: Opacity 0% → 100%
        translateY(10px) → translateY(0px)
```

## Form Input States

### Default
```
┌────────────────────────────────┐
│ Normal input field             │
└────────────────────────────────┘
Border: #e0e0e0 | Background: #fafafa
```

### Focus
```
┌════════════════════════════════┐
│ Focused input field            │
└════════════════════════════════┘
Border: #667eea (2px) | Background: white
Shadow: 0 0 0 3px rgba(102,126,234,0.1)
```

### Error
```
┌────────────────────────────────┐
│ Error message input            │
└────────────────────────────────┘
Border: #dc3545 | Background: #fff5f5
```

## Typography Hierarchy

```
H1: 48px  LARGE HEADING
    ↓
H2: 28px  Section Titles
    ↓
H3: 20px  Card Titles
    ↓
H4: 18px  Sub-headings
    ↓
Body: 14px Regular Text
    ↓
Small: 12px Helper Text
```

---

**This visual guide helps understand the spatial layout and visual appearance of all components in the Knowledge Base application.**
