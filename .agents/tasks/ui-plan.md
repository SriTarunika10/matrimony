# UI Refactor Implementation Plan — Vallalar Matrimony

## Constraints (critical — must hold across every change)
- Pure visual/structural refactor only. All prop names, state variables, handlers, and callback
  signatures must remain **identical**.
- Do **not** modify `src/data/mockProfiles.js`.
- Do **not** add new npm dependencies.
- Keep all features working: login/admin/member views, registration wizard, shortlist, interest,
  chat, kundli, filters.
- `Navbar.jsx` is **not** imported anywhere in the app. Its code is kept as-is; the navigation
  lives inside `App.jsx`'s `<header>`.

## Color Token Reference (read this before touching any file)

| Hardcoded hex | Tailwind class to use |
|---|---|
| `#874812` | `bg-sandal-700` / `text-sandal-700` / `border-sandal-700` |
| `#2B2118` | `text-content-primary` |
| `#66574A` | `text-content-secondary` |
| `#8F7F72` | `text-content-muted` |
| `#EAE1D3` | `border-line` *(see note below)* |
| `#A46116` | `bg-sandal-600` / `text-sandal-600` / `border-sandal-600` |
| `#FAF4EB` | `bg-sandal-100` or `bg-sandal-light` |
| `#F5EFE6` | `bg-surface-secondary` |
| `#FAF6F0` | `bg-surface-main` |

**`border-line` resolution note:** `tailwind.config.js` defines `colors.line.DEFAULT = '#EAE1D3'`.
Tailwind v3 auto-generates `border-line` from `colors.line.DEFAULT`. This is confirmed valid.
Use `border-line` everywhere. If, after testing, the border does not render (JIT miss), add a
`// FALLBACK` comment and use `border-[#EAE1D3]` on that specific element only.

**`brand-*` tokens in MessagesView** do not exist in the config. Replace with sandal tokens
(see item 7 below).

---

## Item 1 — `tailwind.config.js`: verify and patch missing tokens

**What:** The config already has all required tokens. Two additions are needed:
1. Add `sandal-950` explicitly (currently missing; used as text color in `Navbar.jsx`'s
   desktop nav but Navbar is unused — still add for completeness).
2. Add a `safelist` entry to force JIT to generate `border-line` and `ring-sandal-600/30`
   since those are dynamically assembled class strings in some components.

**Files:** `tailwind.config.js`

**Exact changes:**

```js
// In theme.extend.colors.sandal, add:
950: '#3A1E08',

// After theme: { extend: { ... } } at top level, add:
safelist: [
  'border-line',
  'ring-sandal-600/30',
],
```

**Verify:** `npm run build` completes without error. Inspect `dist/assets/*.css` and confirm
`border-line` is present (`Select-String "EAE1D3" dist/assets/*.css`).

---

## Item 2 — `App.jsx`: header + mobile nav strip + admin banner + footer type scale

**What to fix:**

### 2a. Header — replace inline styles with Tailwind tokens

Locate every `style={{ ... }}` in the `<header>` block and replace:

| Location | Old inline style | New classes |
|---|---|---|
| Logo icon `<div>` | `style={{ backgroundColor: '#874812', color: '#F59E0B' }}` | `className` add `bg-sandal-700 text-jyothi` |
| Brand name `<span>` | `style={{ color: '#2B2118' }}` | add `text-content-primary` |
| Sanmarga pill `<div>` | `bg-[#FAF4EB] border border-[#EAE1D3]` (already class-based, keep) | no change needed |
| Sanmarga pill `<span>` | `text-[#A46116]` | replace with `text-sandal-600` |
| Tamil subtitle `<p>` | `text-[11px]` size + `text-[#A46116]` | keep `text-[11px]` size, replace color with `text-sandal-600` |
| Active nav button | `style={isActive ? { backgroundColor: '#874812' } : {}}` | replace style prop with conditional class `${isActive ? 'bg-sandal-700 text-white shadow-xs' : 'text-content-secondary hover:text-content-primary hover:bg-sandal-100'}` — **remove the `style` prop entirely** |
| Active nav button inactive text | `text-[#66574A] hover:text-[#2B2118] hover:bg-[#FAF4EB]` | replace with `text-content-secondary hover:text-content-primary hover:bg-sandal-100` |
| "Create Account" button | `text-[#66574A]`, `hover:text-[#2B2118]`, `hover:bg-[#FAF4EB]`, `border-[#EAE1D3]` | `text-content-secondary hover:text-content-primary hover:bg-sandal-100 border-line` |
| `<UserPlus>` icon | `text-[#A46116]` | `text-sandal-600` |
| "Institutional Verification" icon | `text-[#A46116]` | `text-sandal-600` |
| "Institutional Verification" text | `text-[#66574A]` | `text-content-secondary` |

Also upgrade nav button text: change `text-xs font-semibold` to `text-sm font-semibold` for
the desktop member nav buttons.

### 2b. Mobile nav strip (NEW)

The existing desktop nav is `hidden md:flex`. Add a horizontally-scrollable strip below
the header for mobile, visible only `md:hidden`. Insert it **inside the `<header>`**, after the
`<div className="flex items-center justify-between h-20">` closing `</div>`, before the outer
`</div>` and `</header>`:

```jsx
{authSession?.role === 'member' && (
  <nav className="md:hidden flex overflow-x-auto no-scrollbar gap-1 pb-2 pt-1 border-t border-line">
    {[
      { id: 'matches', label: `Matches`, icon: Sparkles },
      { id: 'search',  label: 'Search',  icon: Search },
      { id: 'kundli',  label: 'Jaatagam', icon: Moon },
      { id: 'chat',    label: 'Messages', icon: MessageCircle },
    ].map((item) => {
      const Icon = item.icon;
      const isActive = activeTab === item.id;
      return (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
            isActive
              ? 'bg-sandal-700 text-white'
              : 'text-content-secondary hover:bg-sandal-100'
          }`}
        >
          <Icon className="w-3.5 h-3.5" />
          <span>{item.label}</span>
        </button>
      );
    })}
  </nav>
)}
```

### 2c. Admin banner (VIEW 2 inline banner)

Replace:
```jsx
<div
  className="bg-white border p-4 rounded-xl flex items-center justify-between text-xs"
  style={{ borderColor: '#EAE1D3' }}
>
  <div className="flex items-center gap-2">
    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#874812' }} />
    <span className="font-semibold" style={{ color: '#2B2118' }}>
```
With:
```jsx
<div className="bg-white border border-line p-4 rounded-xl flex items-center justify-between text-sm">
  <div className="flex items-center gap-2">
    <span className="w-2.5 h-2.5 rounded-full bg-sandal-700" />
    <span className="font-semibold text-content-primary">
```
Also replace `style={{ color: '#66574A' }}` on the right-side `<span>` with `className="text-content-secondary"`.

### 2d. Footer — type scale upgrade

- Section heading `<h4>` elements: change `text-[11px]` → `text-xs` (they are already `uppercase tracking-wider font-semibold text-content-primary` — that's fine).
- Body list items `<li>`: keep `text-xs` (already correct).
- Brand name in footer `<span>`: keep `text-sm font-bold text-content-primary` (already correct).
- Footer tagline `<p>` with Tamil motto: keep `text-[11px] text-content-muted font-tamil` (this is a micro-label, acceptable).
- Copyright line: keep `text-xs text-content-muted`.

**Files:** `src/App.jsx`

**Verify:** `npm run build` succeeds. Run `npm run dev`, log in as member, resize to < 768 px —
the mobile nav strip appears below the header with correct sandal active state. Resize to ≥ 768 px —
the strip disappears and the desktop nav shows.

---

## Item 3 — `LoginPage.jsx`: color tokens + input focus states + tab switcher + type scale

**What to fix:**

### 3a. Left panel (lg:col-span-5)

Replace all inline styles:

| Old | New |
|---|---|
| `style={{ backgroundColor: '#FAF4EB', borderRight: '1px solid #EAE1D3' }}` | `className` add `bg-sandal-100 border-r border-line` — remove `style` prop |
| `style={{ backgroundColor: '#874812', color: '#F59E0B' }}` on logo icon | add classes `bg-sandal-700 text-jyothi` — remove `style` |
| `style={{ color: '#2B2118' }}` on h1 | `text-content-primary` |
| `style={{ color: '#A46116' }}` on "Samarasa..." | `text-sandal-600` |
| `style={{ color: '#66574A' }}` on description p | `text-content-secondary` |
| Creed card: `style={{ border: '1px solid #EAE1D3' }}` | add `border border-line` |
| `text-[#A46116]` on flame label | `text-sandal-600` |
| `style={{ color: '#2B2118' }}` on blockquote | `text-content-primary` |
| `style={{ color: '#8F7F72' }}` on attribution | `text-content-muted` |
| `text-[#A46116]` on manthiram | `text-sandal-600` |
| Trust note `style={{ borderTop: '1px solid #EAE1D3', color: '#66574A' }}` | add classes `border-t border-line text-content-secondary` — remove style prop |
| `style={{ color: '#A46116' }}` on ShieldCheck | `text-sandal-600` |
| `text-[#8F7F72]` on Tamil label | `text-content-muted` |
| Sanmarga pill `text-[#A46116]` | `text-sandal-600` |

### 3b. Right panel — header

Replace:
- `style={{ color: '#2B2118' }}` on h2 "Welcome Back" → `text-content-primary`
- `style={{ color: '#66574A' }}` on "Don't have an account?" → `text-content-secondary`
- `style={{ color: '#874812' }}` on "Register here" link → `text-sandal-700`
- `style={{ borderBottom: '1px solid #EAE1D3' }}` on mobile header div → `border-b border-line`
- `style={{ color: '#2B2118' }}` on mobile brand h1 → `text-content-primary`
- `text-[#A46116]` on mobile Tamil subtitle → `text-sandal-600`

Upgrade h2 from `text-2xl font-bold` to `text-2xl font-bold` (keep) but increase login form
heading `h4` tags in register section from `text-sm font-bold` to `text-base font-bold` for
question headings.

### 3c. Segmented tab switcher — remove inline style, use Tailwind

The two tab buttons currently use:
```jsx
style={
  loginRole === 'admin'
    ? { backgroundColor: '#874812', color: '#FFFFFF' }
    : { backgroundColor: 'transparent', color: '#66574A' }
}
```

Replace with conditional className (no `style` prop):
```jsx
className={`h-10 rounded-md transition-all text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-xs ${
  loginRole === 'admin'
    ? 'bg-sandal-700 text-white'
    : 'bg-transparent text-content-secondary hover:text-content-primary'
}`}
```
Apply the same pattern to the Member Login tab (replace `loginRole === 'member'` check).

### 3d. Input fields — size + focus ring

For every `<input>` and `<select>` in the login/register form, change `text-xs` to `text-sm`
and add focus ring classes. The pattern:

```jsx
// BEFORE
className="w-full h-11 pl-10 pr-3.5 rounded-lg text-xs focus:outline-none transition"
style={{ border: '1px solid #EAE1D3', backgroundColor: '#FFFFFF', color: '#2B2118' }}

// AFTER
className="w-full h-11 pl-10 pr-3.5 rounded-lg text-sm bg-white text-content-primary border border-line focus:outline-none focus:ring-2 focus:ring-sandal-600/30 focus:border-sandal-600 transition"
// (remove style prop entirely)
```

Apply this pattern to:
- Admin email input
- Admin passkey input
- Member ID input
- Member password input
- All `<input>` fields in register steps 1–7 (`h-10` variants → keep h-10, change `text-xs` → `text-sm`)
- All `<select>` fields in register steps

Also update all `<label>` tags from `text-xs font-semibold` → `text-sm font-semibold`.

### 3e. Submit buttons

Change `text-xs font-semibold` on the main submit button → `text-sm font-semibold`.

### 3f. Remaining inline styles in register section

- Progress bar bg div: `style={{ backgroundColor: '#FAF4EB', border: '1px solid #EAE1D3' }}` → add `bg-sandal-100 border border-line`
- Progress fill div: `style={{ backgroundColor: '#874812', width: ... }}` — keep the dynamic `width` style but replace the color: `className="h-1.5 bg-sandal-700 transition-all duration-300"` + `style={{ width: ... }}` only
- Register step outer container: `style={{ border: '1px solid #EAE1D3' }}` on the main card → `border border-line`
- Jaatagam upload drop zone: `style={{ borderColor: '#A46116', backgroundColor: '#FAF4EB' }}` → `border-sandal-600 bg-sandal-100` (class `border-2 border-dashed rounded-lg`)
- Upload icon: `style={{ color: '#874812' }}` → `text-sandal-700`
- Upload filename: `style={{ color: '#2B2118' }}` → `text-content-primary`
- Review section box: `style={{ backgroundColor: '#FAF4EB', border: '1px solid #EAE1D3' }}` → `bg-sandal-100 border border-line`
- Step controls `border-t` div: `style={{ borderColor: '#EAE1D3' }}` → add class `border-line`
- Previous/Cancel/Save Draft buttons: replace `border-[#EAE1D3]`, `text-[#66574A]`, `hover:text-[#2B2118]`, `hover:bg-[#FAF4EB]` with `border-line text-content-secondary hover:text-content-primary hover:bg-sandal-100`
- Save & Next / Submit button: `style={{ backgroundColor: '#874812' }}` → `bg-sandal-700`
- Q6 non-veg radio container: `style={{ backgroundColor: '#FAF4EB', border: '1px solid #EAE1D3' }}` → `bg-sandal-100 border border-line`
- Q6 label "No": `style={{ color: '#874812' }}` → `text-sandal-700`
- Q6 label "Yes": `style={{ color: '#A46116' }}` → `text-sandal-600`
- Q3 religion input: `style={{ ..., color: '#874812' }}` → add class `text-sandal-700`
- RegisterSuccess div: `style={{ backgroundColor: '#FAF4EB', color: '#874812' }}` on icon wrapper → `bg-sandal-100 text-sandal-700`
- RegisterSuccess h3: `style={{ color: '#2B2118' }}` → `text-content-primary`
- RegisterSuccess p: `style={{ color: '#66574A' }}` → `text-content-secondary`
- RegisterSuccess button: `style={{ backgroundColor: '#874812' }}` → `bg-sandal-700`
- "Return to Admin Sign In" button text size: `text-xs` → `text-sm`

**Files:** `src/components/LoginPage.jsx`

**Verify:** `npm run dev`. Open login page. Admin tab / Member tab switching shows sandal active
state without inline styles. Click all 7 register steps — all inputs show sandal focus ring on
focus. No `style={{ color/background }}` props remain (grep: `grep -n "style={{" src/components/LoginPage.jsx` should return 0 or only the `width` dynamic style on the progress bar).

---

## Item 4 — `ProfileCard.jsx`: layout + type scale + action button restructure

**What to fix:**

### 4a. Card container
- Already has `rounded-xl border border-[#EAE1D3]` — replace `border-[#EAE1D3]` with `border-line` and `hover:border-[#A46116]` with `hover:border-sandal-600`.

### 4b. Photo overlay — name size
- `<h3>` for name: change `text-base font-semibold` → `text-lg font-semibold` for better legibility.
- Age/location line: change `text-xs text-slate-200` → `text-sm text-slate-200`.

### 4c. Top badge strip
- `bg-[#874812] text-white` on "Jeeva Karunyam" badge → `bg-sandal-700 text-white`.
- Badge text size: `text-[10px]` is acceptable for overlay badges (keep).

### 4d. Body padding
- Change `p-4 sm:p-5` on the body div → `p-5` (remove the `p-4` smaller breakpoint, use `p-5` as the floor).

### 4e. Astrological strip
- Change `text-xs` font on the strip content (Raasi/Star span) → `text-sm`.
- "Jaatagam View →" link: `text-[11px] font-semibold text-[#874812]` → `text-sm font-semibold text-sandal-700`.

### 4f. Career/details section
- `text-xs text-[#66574A]` outer div → `text-sm text-content-secondary`.
- Job span: `text-[#2B2118] font-medium` → `text-content-primary font-medium`.
- `text-[#8F7F72] font-normal` → `text-content-muted font-normal`.
- IndianRupee icon color `text-[#A46116]` → `text-sandal-600`.
- Salary span: `font-semibold text-[#2B2118]` → `font-semibold text-content-primary`.
- MapPin icon `text-[#8F7F72]` → `text-content-muted`.
- Address span `text-[#66574A]` → `text-content-secondary`.

### 4g. Tags
- Badge bg/border: `bg-[#FAF4EB] text-[#66574A] border-[#EAE1D3]` → `bg-sandal-100 text-content-secondary border-line`.
- Tag text size: keep `text-[10px]` (micro-pill, acceptable).

### 4h. Action button restructure
Current: flex row with `flex-1 h-9` Express Interest + two small icon buttons.

New layout: "Express Interest" becomes full-width primary CTA. Chat and Bio-Data become a
pair of compact icon-only or icon+label buttons below, with less visual weight.

Replace the action buttons `<div>` with:
```jsx
<div className="pt-3 border-t border-line space-y-2">
  {/* Primary CTA — full width */}
  <button
    onClick={handleInterest}
    className={`w-full h-10 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
      interestSent
        ? 'bg-sandal-100 text-sandal-700 border border-line'
        : 'bg-sandal-700 text-white hover:opacity-95'
    }`}
  >
    {interestSent ? (
      <><Check className="w-4 h-4 stroke-[2.5]" /><span>Interest Sent</span></>
    ) : (
      <><Heart className="w-4 h-4 fill-white/20" /><span>Express Interest</span></>
    )}
  </button>

  {/* Secondary row — icon buttons */}
  <div className="flex items-center gap-2">
    <button
      onClick={() => onSendMessage(profile)}
      className="flex-1 h-9 rounded-lg border border-line text-content-secondary hover:text-content-primary hover:bg-sandal-100 transition cursor-pointer flex items-center justify-center gap-1.5 text-sm font-medium"
      title="Chat Coordination"
    >
      <MessageSquare className="w-3.5 h-3.5" />
      <span>Message</span>
    </button>
    <button
      onClick={() => onViewProfile(profile)}
      className="flex-1 h-9 rounded-lg border border-line text-content-primary hover:bg-sandal-100 text-sm font-medium flex items-center justify-center gap-1.5 transition cursor-pointer"
    >
      <Eye className="w-3.5 h-3.5 text-content-muted" />
      <span>Bio-Data</span>
    </button>
  </div>
</div>
```

### 4i. Shortlist button overlay
- `bg-[#C27D24] text-white` active state → `bg-brass text-white`.

**Files:** `src/components/ProfileCard.jsx`

**Verify:** `npm run dev`. Log in as member. Cards show larger name text in photo overlay.
"Express Interest" is full-width. Message/Bio-Data are equal-width secondary buttons below it.
Hover states show sandal background.

---

## Item 5 — `DashboardMatches.jsx`: color tokens + grid gap + card gap

**What to fix:**

### 5a. Welcome banner
- `border border-[#EAE1D3]` → `border border-line`
- `bg-[#FAF4EB] text-[#874812] border border-[#EAE1D3]` on badge → `bg-sandal-100 text-sandal-700 border border-line`
- `h1` text: change `text-xl sm:text-2xl font-bold` to `text-2xl sm:text-3xl font-bold`
- `text-xs leading-relaxed text-[#66574A]` on motto p → `text-sm leading-relaxed text-content-secondary`
- Trust badges: `text-xs font-medium text-[#874812] bg-[#FAF4EB] px-2.5 py-1 rounded border border-[#EAE1D3]` → `text-sm font-medium text-sandal-700 bg-sandal-100 px-2.5 py-1 rounded border border-line`
- `text-[#A46116]` on ShieldCheck → `text-sandal-600`
- `text-[#66574A] bg-[#FAF4EB] border-[#EAE1D3]` on other trust spans → `text-content-secondary bg-sandal-100 border-line`

### 5b. Sub-tabs
- Active: `style={...? { backgroundColor: '#874812' } : {}}` → replace with `${isActive ? 'bg-sandal-700 text-white shadow-xs' : 'text-content-secondary hover:text-content-primary hover:bg-sandal-100'}` — **remove style prop**.
- Sub-tab text: `text-xs font-semibold` → `text-sm font-semibold`.

### 5c. Register button
- `border border-[#EAE1D3]`, `text-[#2B2118]`, `hover:bg-[#FAF4EB]` → `border border-line text-content-primary hover:bg-sandal-100`
- `text-[#A46116]` on UserPlus → `text-sandal-600`
- Button text: `text-xs font-semibold` → `text-sm font-semibold`

### 5d. Filter chips
- Active: `style={{ backgroundColor: '#874812', borderColor: '#874812' }}` → remove style, add `bg-sandal-700 border-sandal-700 text-white`
- Inactive: `bg-white text-[#66574A] border-[#EAE1D3] hover:border-[#A46116]` → `bg-white text-content-secondary border-line hover:border-sandal-600`
- Chip text: `text-xs font-medium` → `text-sm font-medium`

### 5e. Card grid gap
- `gap-5` → `gap-6`

### 5f. Empty state
- `border border-[#EAE1D3]` → `border border-line`
- `h3` text: `font-semibold text-sm text-[#2B2118]` → `font-semibold text-sm text-content-primary`
- `p` text: `text-xs text-[#8F7F72]` → `text-sm text-content-muted`
- Button: `style={{ backgroundColor: '#874812' }}` → `bg-sandal-700`; `text-xs font-semibold` → `text-sm font-semibold`

**Files:** `src/components/DashboardMatches.jsx`

**Verify:** `npm run dev`. Matches page shows larger heading and body text. Gap between cards
is visually larger. Active filter chip uses sandal bg with no inline style.

---

## Item 6 — `ProfileDetailModal.jsx`: color tokens + type scale

**What to fix:**

### 6a. Header area
- Approved badge: `style={{ backgroundColor: '#FAF4EB', color: '#874812' }}` → `bg-sandal-100 text-sandal-700` (remove style prop). `border-[#EAE1D3]` → `border-line`. `text-[#A46116]` on CheckCircle2 → `text-sandal-600`.

### 6b. Profile summary
- Photo caption badge: `font-semibold text-content-secondary bg-surface-secondary px-2.5 py-1 rounded border border-line` — `text-[11px]` → `text-xs` (fine as a micro badge, already `text-[11px]` → upgrade to `text-xs`).
- `h2 text-xl` → `text-2xl` for the name inside the modal.
- Role/age `p`: `text-xs text-content-secondary` → `text-sm text-content-secondary`.
- Address `p`: `text-xs text-content-secondary` → `text-sm text-content-secondary`.
- MapPin: `text-content-muted` already correct.

### 6c. Sanmarga details box
- All `text-xs` label/value pairs → `text-sm`.

### 6d. Jaatagam row
- Raasi text: `font-semibold text-content-primary` already set, also `text-[10px]` label → `text-xs`.
- "Inspect Chart" button: `text-xs font-medium` → `text-sm font-medium`. `bg-evergreen` → `bg-sandal-700`. `hover:bg-evergreen-dark` → `hover:bg-sandal-800`.

### 6e. Career records section
- Heading `text-xs` → `text-sm`.
- Label spans `text-[10px]` → `text-xs`.
- Value `<strong>` tags: already `text-content-primary` — add `text-sm`.
- Annual income strong `text-evergreen` → `text-sandal-700`.

### 6f. Contact modal (the sub-dialog)
- All `text-[#2B2118]` → `text-content-primary`.
- All `text-[#66574A]` → `text-content-secondary`.
- `bg-[#FAF4EB]`, `border border-[#EAE1D3]` → `bg-sandal-100 border border-line`.
- Phone numbers `font-mono font-semibold text-[#2B2118]` → `font-mono font-semibold text-content-primary`.
- `text-[11px]` on address section → `text-xs`.
- Close button: `style={{ backgroundColor: '#874812' }}` → `bg-sandal-700`; `text-xs font-semibold` → `text-sm font-semibold`.

### 6g. Footer actions
- "Contact Family" border/hover: `border-line hover:bg-surface-secondary` already token-based — keep.
- Phone icon `text-evergreen-muted` → `text-sandal-600`.
- CTA "Express Interest": `style={interestSent ? ... : { backgroundColor: '#874812' }}` → remove style prop, use:
  ```jsx
  className={`h-9 px-4 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition cursor-pointer ${
    interestSent
      ? 'bg-sandal-100 text-sandal-700 border border-line'
      : 'bg-sandal-700 text-white hover:opacity-95'
  }`}
  ```
- Remaining `border-[#EAE1D3]` on the sent state → already handled by the class above.

**Files:** `src/components/ProfileDetailModal.jsx`

**Verify:** `npm run dev`. Open any profile detail modal. No `style={{ color/background }}` props
remain except none. Type is larger and legible. Jaatagam chart toggle works. Contact sub-dialog
shows sandal tokens.

---

## Item 7 — `MessagesView.jsx`: replace `brand-*` and `rose-*` tokens, align to sandal theme

The entire component uses a rose/brand color scheme that is completely disconnected from the app's
sandal palette. `brand-*` tokens don't exist in the config and render as invisible/black.

**What to fix:**

### 7a. Outer container
- `rounded-3xl border border-rose-100 shadow-md` → `rounded-2xl border border-line shadow-sm`

### 7b. Left contacts list
- `bg-slate-50/50` on sidebar → `bg-sandal-50/50` — but `sandal-50` is `#FDFBF7` from config — use `bg-surface-glow` (which = `#FDFBF7`).
- `border-r border-slate-100` → `border-r border-line`
- Contacts header: `text-base` heading → keep `text-base`, `text-slate-900` → `text-content-primary`, `text-slate-500` → `text-content-muted`
- `divide-y divide-slate-100` → `divide-y divide-line/40`
- Active chat item: `bg-rose-50/80 border-l-4 border-brand-600` → `bg-sandal-100/80 border-l-4 border-sandal-700`
- Inactive hover: `hover:bg-slate-100/60` → `hover:bg-sandal-50`
- Partner name: `text-slate-900 text-xs` → `text-content-primary text-sm`
- Role line: `text-[11px] text-slate-500` → `text-xs text-content-muted`
- Last message preview: `text-xs text-slate-600` → `text-sm text-content-secondary`
- Timestamp: `text-[10px] text-slate-400` → `text-[10px] text-content-muted`
- Avatar ring: `ring-brand-100` → `ring-sandal-200`
- Unread badge: `bg-brand-600` → `bg-sandal-700`
- Safety tip box: `bg-rose-50/60 border-t border-rose-100 text-brand-900` → `bg-sandal-100/60 border-t border-line text-content-primary`
- Safety ShieldAlert: `text-brand-600` → `text-sandal-600`

### 7c. Chat conversation header
- `bg-white/90 backdrop-blur-sm border-b border-slate-100` → keep white/backdrop but `border-slate-100` → `border-line`
- `text-slate-900 text-sm` on partner name → `text-content-primary text-sm`
- Online status: `text-emerald-600` → keep (green for online is universally understood, semantic color — OK to leave)
- Call button borders: `border-slate-200` → `border-line`; hover `hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200` → keep (semantic)
- Video button hover: `hover:bg-rose-50 hover:text-brand-600 hover:border-brand-200` → `hover:bg-sandal-100 hover:text-sandal-700 hover:border-sandal-300`
- Avatar ring: `ring-brand-200` → `ring-sandal-200`

### 7d. Messages stream
- `bg-slate-50/30` bubble area → `bg-surface-main/30`
- Encrypted notice: `text-slate-400` → `text-content-muted`, `border-slate-200` → `border-line`
- My bubble: `bg-brand-600 text-white rounded-br-none` → `bg-sandal-700 text-white rounded-br-none`
- My bubble timestamp: `text-rose-200` → `text-sandal-100`
- Other bubble: `bg-white text-slate-800 border border-slate-200/80` → `bg-white text-content-primary border border-line/60`
- Other timestamp: `text-slate-400` → `text-content-muted`
- Message text size: `text-xs sm:text-sm` → `text-sm` (uniform)

### 7e. Quick prompts bar
- `bg-slate-50/80 border-t border-slate-100` → `bg-sandal-100/40 border-t border-line`
- Label: `text-slate-400` → `text-content-muted`
- Prompt buttons: `bg-white hover:bg-rose-50 text-slate-700 hover:text-brand-700 border-slate-200 hover:border-brand-300` → `bg-white hover:bg-sandal-100 text-content-secondary hover:text-sandal-700 border-line hover:border-sandal-300`

### 7f. Chat input bar
- `border-t border-slate-100` → `border-t border-line`
- Input: `border-slate-200 focus:ring-brand-500 bg-slate-50/50` → `border-line focus:ring-sandal-600/30 focus:border-sandal-600 bg-sandal-50`
- Input `text-xs sm:text-sm` → `text-sm`
- Send button: `bg-brand-600 hover:bg-brand-700` → `bg-sandal-700 hover:bg-sandal-800`

**Files:** `src/components/MessagesView.jsx`

**Verify:** `npm run dev`. Navigate to Messages tab. Chat bubbles render in sandal brown (not
invisible/black from undefined brand token). Contacts list has correct sandal active state.
Send a test message — it appears correctly styled.

---

## Item 8 — `SearchFilterView.jsx`: color tokens + type scale

**What to fix:**

### 8a. Search header banner
- `h2 text-xl font-bold text-content-primary` → `text-2xl font-bold text-content-primary`
- `p text-xs text-content-secondary` → `text-sm text-content-secondary`
- Search input: `border-line text-xs bg-white focus:border-line-active focus:outline-none` → keep token classes, change `text-xs` → `text-sm`, add `focus:ring-2 focus:ring-sandal-600/30`

### 8b. Left filter sidebar
- Section heading in filter border: `text-xs` → `text-sm` on "Filter Parameters" label
- Reset button `style={{ color: '#874812' }}` → `text-sandal-700`; button text `text-xs` → `text-sm`
- `border-b border-[#EAE1D3]` → `border-b border-line`
- Label `text-xs font-medium text-content-primary` → `text-sm font-medium text-content-primary`
- Selects: `text-xs` → `text-sm`; `border-line` already correct; add `focus:ring-2 focus:ring-sandal-600/30`
- Veg checkbox label `text-xs font-medium` → `text-sm font-medium`

### 8c. Results header
- `text-xs` → `text-sm` on "Showing X Verified Profiles"
- `text-evergreen` on count strong → `text-sandal-700`

### 8d. Card grid gap
- `gap-4` → `gap-6` in the `sm:grid-cols-2 gap-4` grid

### 8e. Empty state
- `h3 text-sm` → `text-base`
- `p text-xs text-content-muted` → `text-sm text-content-muted`
- Reset button: `bg-evergreen` → `bg-sandal-700`; `hover:bg-evergreen-dark` → `hover:bg-sandal-800`; `text-xs font-semibold` → `text-sm font-semibold`

**Files:** `src/components/SearchFilterView.jsx`

**Verify:** `npm run dev`. Open Search tab. Filter labels are `text-sm`. Selects show sandal
focus ring. Search input updates filter results correctly.

---

## Item 9 — `KundliView.jsx`: color tokens + type scale

**What to fix:**

### 9a. Top banner
- `h2 text-xl font-bold` → `text-2xl font-bold`
- `p text-xs text-content-secondary` → `text-sm text-content-secondary`
- Badge: `text-xs font-semibold` → `text-sm font-semibold` (keep bg-evergreen-light text-evergreen — these are defined tokens, leave them)

### 9b. Candidate selector
- `text-xs font-medium text-content-secondary` on "Candidate:" → `text-sm`
- Badge `text-xs` → `text-sm`
- Label `text-xs text-content-muted` → `text-sm text-content-muted`
- Select `text-xs` → `text-sm`

### 9c. Left score gauge
- `text-xs font-medium text-content-muted` → `text-sm`
- Score breakdown box `text-xs` rows → `text-sm`; labels `text-[#66574A]` → `text-content-secondary`; values `text-[#2B2118]` → `text-content-primary`
- Dosham value: `style={{ color: '#874812' }}` → `text-sandal-700`
- Auspicious badge: `style={{ backgroundColor: '#FAF4EB', color: '#874812' }}` → `bg-sandal-100 text-sandal-700`
- Trust note box: `text-[#66574A]` → `text-content-secondary`; ShieldCheck `text-[#A46116]` → `text-sandal-600`

### 9d. Ashtakoota table
- `h3 text-sm` heading → keep `text-sm`
- Table header `th text-[10px]` → `text-xs`
- Table rows `td text-xs` → `text-sm`
- Status column `text-evergreen font-medium text-xs` → `text-sandal-700 font-medium text-sm`

**Files:** `src/components/KundliView.jsx`

**Verify:** `npm run dev`. Open Jaatagam tab. Table rows are `text-sm`. Score breakdown is
legible. Status column renders in sandal color. Switch match dropdown works.

---

## Item 10 — `AdminDashboard.jsx`: color tokens + type scale

**What to fix:**

### 10a. Header banner
- Badge: `bg-[#FAF4EB] text-[#874812] border border-[#EAE1D3]` → `bg-sandal-100 text-sandal-700 border border-line`
- `text-[#A46116]` on ShieldCheck → `text-sandal-600`
- `h1 text-xl font-bold text-[#2B2118]` → `text-2xl font-bold text-content-primary`
- `p text-xs text-[#66574A]` → `text-sm text-content-secondary`; `strong text-[#874812]` → `text-sandal-700`
- "Preview Customer View" button: `bg-[#FAF4EB] hover:bg-[#F5EFE6] border border-[#EAE1D3] text-[#2B2118]` → `bg-sandal-100 hover:bg-surface-secondary border border-line text-content-primary`; `text-xs font-semibold` → `text-sm font-semibold`

### 10b. Metric cards
- Active card: `bg-[#FAF4EB] border-[#874812]/50` → `bg-sandal-100 border-sandal-700/50`
- Inactive card hover: `border-[#EAE1D3] hover:border-[#A46116]` → `border-line hover:border-sandal-600`
- Card label `text-xs font-medium text-[#66574A]` → `text-sm font-medium text-content-secondary`
- Count `text-2xl font-bold text-[#2B2118]` → keep but no inline style
- Sub-label `text-[11px] text-[#8F7F72]` → `text-xs text-content-muted`
- ClockIcon `text-[#A46116]` → `text-sandal-600`; CheckCircle2 `text-[#874812]` → `text-sandal-700`

### 10c. Tab nav
- Active button: `style={...? { backgroundColor: '#874812' } : {}}` → remove style prop, use `${isActive ? 'bg-sandal-700 text-white shadow-xs' : 'text-content-secondary hover:text-content-primary hover:bg-sandal-100'}`
- Tab text: `text-xs font-semibold` → `text-sm font-semibold`
- Border `border-b border-[#EAE1D3]` → `border-b border-line`

### 10d. Profile list items
- Card container: `border border-line` already correct — no change.
- `h3 font-semibold text-sm text-content-primary` → `text-base`
- Role badge `text-[10px]` → `text-xs`
- Job/salary/education `p text-xs text-content-secondary` → `text-sm`
- Address `p text-xs` → `text-sm`; MapPin `text-content-muted` already correct.
- Submitted `text-[10px] text-content-muted` → `text-xs text-content-muted`

### 10e. Criteria box (center column)
- `text-xs space-y-1` rows → `text-sm`
- Labels `text-content-secondary` already correct.
- `text-evergreen` on "No (Pure Vegetarian)" → `text-sandal-700`
- Jaatagam link `style={{ color: '#874812' }}` → `text-sandal-700`; `text-xs font-semibold` → `text-sm font-semibold`
- Non-veg note `text-[10px]` → `text-xs`

### 10f. Approve / Reject buttons
- Approve: `style={{ backgroundColor: '#874812' }}` → `bg-sandal-700`; `text-xs` → `text-sm`
- Reject label: already `text-xs font-medium` → `text-sm font-medium`
- "Active in Directory" label: `style={{ color: '#874812' }}` → `text-sandal-700`; `text-xs` → `text-sm`
- Revoke/Re-Approve micro links: keep `text-[10px]` acceptable as a tertiary action

### 10g. Reject modal
- Modal heading `text-base` → `text-lg`
- `p text-xs` → `text-sm`
- Label `font-medium text-content-primary mb-1` → `text-sm font-medium`
- Textarea `text-xs` → `text-sm`
- Cancel button `text-xs` → `text-sm`
- Confirm button `text-xs font-semibold` → `text-sm font-semibold`

### 10h. Jaatagam inspection modal
- Heading `text-sm text-content-primary` → `text-base`
- `p text-xs` → `text-sm`
- Raasi/Nakshatram labels `text-[10px]` → `text-xs`
- Chart cells `text-[10px]` Tamil → keep (smallest allowable, inside the 4×4 grid)
- Close button `h-9 px-4 bg-evergreen text-white` → `bg-sandal-700`; `text-xs font-semibold` → `text-sm font-semibold`

### 10i. Empty state
- `text-sm font-semibold text-content-primary` → `text-base`
- `text-xs text-content-muted` → `text-sm`

**Files:** `src/components/AdminDashboard.jsx`

**Verify:** `npm run dev`. Log in as admin. All three metric tabs switch with sandal active state.
Profile rows show `text-sm`+ body text. Approve/reject flow completes successfully.

---

## Item 11 — `Navbar.jsx`: color token cleanup (cosmetic, file is currently unused)

Navbar.jsx is not imported in App.jsx and is not rendered. Nonetheless, clean it up so it
does not contain stale inline styles should it be added in future:
- The file already uses only `sandal-*` token classes. No inline styles exist. **No changes needed.**

**Files:** `src/components/Navbar.jsx` — no changes.

**Verify:** No action needed.

---

## Item 12 — Global spacing: `main` section padding and consistent px

In `App.jsx`, the `<main>` element has `px-4 sm:px-6 lg:px-8 py-6`. This is already correct.
Confirm each view component uses `space-y-6` as the outer gap. All six view wrappers
(`DashboardMatches`, `SearchFilterView`, `KundliView`, `MessagesView`, `AdminDashboard`,
and the Admin banner div) start with `space-y-6` or `space-y-4`. Upgrade the admin wrapper
`space-y-4` → `space-y-6` for consistency.

In `App.jsx`, in the admin VIEW 2 `<div className="space-y-4">`:
```jsx
// BEFORE
<div className="space-y-4">
// AFTER
<div className="space-y-6">
```

Also in VIEW 3 (member) `<div className="space-y-4">`:
```jsx
// BEFORE
<div className="space-y-4">
// AFTER
<div className="space-y-6">
```

**Files:** `src/App.jsx`

**Verify:** `npm run build` succeeds. Views have consistent vertical rhythm.

---

## Final verification

After all items are complete:

1. `npm run build` — must exit 0 with no errors.
2. `npm run dev` — open in browser.
3. Login as admin → approve/reject a profile → switch to customer view.
4. Login as member → check Matches, Search, Jaatagam, Messages tabs.
5. Open a profile detail modal → trigger Contact sub-dialog.
6. Resize to mobile width → confirm mobile nav strip visible and scrollable.
7. Run: `Select-String "style={{" src/App.jsx, src/components/LoginPage.jsx, src/components/ProfileCard.jsx, src/components/DashboardMatches.jsx, src/components/ProfileDetailModal.jsx, src/components/SearchFilterView.jsx, src/components/KundliView.jsx, src/components/MessagesView.jsx, src/components/AdminDashboard.jsx`
   — Only `LoginPage.jsx` should still have one hit (the progress bar `width` dynamic style).
   All other matches should be zero.
