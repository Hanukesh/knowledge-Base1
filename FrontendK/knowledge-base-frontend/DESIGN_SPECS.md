# 🎨 Knowledge Base - Visual Design Specifications

## Design System

### Layout Grid
- **Max Content Width**: 1200px
- **Padding**: 30px on desktop, 15px on mobile
- **Gutter**: 20-30px between elements
- **Column Gap**: 25px (cards and grid items)

### Spacing Scale
```
xs:  4px
sm:  8px
md: 12px
lg: 15px
xl: 20px
2xl: 30px
3xl: 40px
4xl: 60px
```

### Border Radius
```
Small:   4px  (minimal rounding)
Medium:  8px  (form inputs, small cards)
Large:  10px  (article cards)
XLarge: 15px  (sections)
Full:   25px  (buttons, badges)
```

### Box Shadows
```
Subtle:  0 2px 8px rgba(0,0,0,0.08)
Medium:  0 5px 15px rgba(0,0,0,0.1)
Strong:  0 10px 25px rgba(102,126,234,0.3)
Heavy:   0 15px 40px rgba(0,0,0,0.1)
```

## Typography System

### Font Family
```
Primary: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen'
Fallback: Arial, sans-serif
```

### Font Scale
```
H1: 48px / 700 weight / 1.2 line-height
H2: 28px / 700 weight / 1.4 line-height
H3: 20px / 600 weight / 1.4 line-height
H4: 18px / 600 weight / 1.4 line-height
Body: 14px / 400 weight / 1.6 line-height
Small: 12px / 400 weight / 1.5 line-height
```

## Color System

### Primary Gradient
```
Start: #667eea (Periwinkle)
End:   #764ba2 (Purple)
Angle: 135deg
Usage: Headers, primary buttons, accents
```

### Neutral Palette
```
Dark:      #333 (Text)
Medium:    #666 (Secondary text)
Light:     #999 (Tertiary text)
Lighter:   #ccc (Borders)
Lightest:  #f0f0f0 (Backgrounds)
White:     #ffffff (Cards, inputs)
```

### Background Colors
```
Primary BG: #f5f7fa
Secondary BG: #c3cfe2
Card BG: #ffffff
Input BG: #fafafa (focus: #ffffff)
```

### Status Colors
```
Published: 
  Background: #d4edda
  Text: #155724
  Border: #c3e6cb

Draft:
  Background: #fff3cd
  Text: #856404
  Border: #ffeeba

Archived:
  Background: #e2e3e5
  Text: #383d41
  Border: #d6d8db

Error:
  Background: #f8d7da
  Text: #721c24
  Border: #f5c6cb

Success:
  Background: #d4edda
  Text: #155724
  Border: #c3e6cb
```

## Button System

### Button Sizes
```
Small:  padding 10px 15px, font-size 12px
Medium: padding 12px 20px, font-size 13px
Large:  padding 12px 30px, font-size 14px
XLarge: padding 12px 30px, font-size 16px (full width mobile)
```

### Button States
```
Default: Solid color, no shadow
Hover:   Lifted 2-3px, enhanced shadow
Active:  Color invert, no lift
Disabled: Opacity 0.6, cursor not-allowed
```

### Button Variants

**Primary Button**
```
Background: linear-gradient(135deg, #667eea, #764ba2)
Color: white
Hover Shadow: 0 10px 25px rgba(102,126,234,0.4)
```

**Secondary Button**
```
Background: white
Color: #667eea
Border: 2px solid #667eea
Hover Background: #667eea
Hover Color: white
```

**Ghost Button**
```
Background: rgba(255,255,255,0.2)
Color: white
Border: 2px solid transparent
Hover Background: rgba(255,255,255,0.3)
```

## Form Elements

### Input Styling
```
Padding: 12px 15px
Border: 2px solid #e0e0e0
Border-radius: 8px
Background: #fafafa
Focus Border: #667eea
Focus Shadow: 0 0 0 3px rgba(102,126,234,0.1)
Transition: all 0.3s ease
Font-size: 14px
```

### Textarea
```
Min-height: 150px
Resize: vertical
Same styling as input
```

### Select Dropdown
```
Same input styling
Appearance: none (custom)
Background-image: dropdown arrow
```

### Label
```
Display: block
Color: #333
Font-weight: 600
Font-size: 14px
Margin-bottom: 8px
Text-transform: uppercase
Letter-spacing: 0.5px
```

## Card Components

### Article Card
```
Padding: 25px
Border: 1px solid #e0e0e0
Border-radius: 10px
Box-shadow: 0 2px 8px rgba(0,0,0,0.08)
Hover:
  - Transform: translateY(-8px)
  - Box-shadow: 0 12px 24px rgba(102,126,234,0.15)
  - Border-color: #667eea
```

### Stat Card
```
Padding: 30px
Background: linear-gradient(135deg, #f5f7fa, #c3cfe2)
Border-radius: 15px
Box-shadow: none
Hover:
  - Transform: translateY(-8px)
  - Box-shadow: 0 15px 40px rgba(0,0,0,0.1)
```

### Admin Card
```
Same as article card
Additional border: 2px #e0e0e0
```

## Navigation

### Header
```
Height: auto (content-based)
Padding: 20px 30px
Background: linear-gradient(135deg, #667eea, #764ba2)
Position: sticky
Top: 0
Z-index: 100
Box-shadow: 0 4px 15px rgba(0,0,0,0.2)
```

### Nav Button
```
Background: rgba(255,255,255,0.2)
Color: white
Padding: 10px 20px
Border-radius: 25px
Font-size: 14px
Font-weight: 600
Text-transform: uppercase
Letter-spacing: 0.5px
Transition: all 0.3s ease
```

### Nav Button (Active)
```
Background: white
Color: #667eea
Border-color: white
```

## Responsive Grid

### Article Grid
```
Desktop (>1024px): 3 columns (auto-fill, minmax 300px)
Tablet (768-1024px): 2 columns
Mobile (<768px): 1 column
Gap: 25px
```

### Admin Grid
```
Desktop: 4 columns (320px minimum)
Tablet: 2 columns
Mobile: 1 column
Gap: 25px
```

## Footer

```
Height: auto
Padding: 30px
Background: #333
Color: white
Text-align: center
Margin-top: auto
Font-size: 14px
```

## Breakpoints

```
Mobile: max-width 768px
Tablet: 768px - 1024px
Desktop: 1024px+
```

## Animations

### Page Load
```
Name: fadeIn
Duration: 0.6s
Timing: ease-in
```

### Card Hover
```
Transform: translateY(-5px to -8px)
Duration: 0.3s
Timing: ease
```

### Button Hover
```
Transform: translateY(-2px to -3px)
Duration: 0.3s
Timing: ease
Box-shadow: enhanced
```

### Input Focus
```
Border-color: #667eea
Box-shadow: 0 0 0 3px rgba(102,126,234,0.1)
Duration: 0.3s
```

## Accessibility

### Color Contrast
- Text on background: 4.5:1 minimum
- Large text: 3:1 minimum
- Button text on button: 4.5:1 minimum

### Focus Indicators
- All interactive elements have visible focus states
- Focus outline: 2px solid #667eea
- Focus shadow: 0 0 0 3px rgba(102,126,234,0.2)

### Touch Targets
- Minimum size: 44x44px
- Spacing between: 8px minimum

### Semantic HTML
- Proper heading hierarchy (H1 → H2 → H3)
- Form labels linked with `for` attribute
- Buttons have descriptive text
- Links have proper `href` attributes

## Print Styles (Future)
```
Colors: Convert to grayscale
Shadows: Remove
Gradients: Convert to solid colors
Page breaks: After sections
```

---

**Version**: 1.0
**Last Updated**: February 5, 2026
**Status**: Production Ready
