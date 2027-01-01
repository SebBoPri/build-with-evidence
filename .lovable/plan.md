# Small additions: availability, copy email, footer year

Three small additions that help a recruiter or hiring manager act quickly, without changing the calm layout.

## What changes for a visitor

1. **Availability line on the home page**
   - A quiet line in the opening section, next to the "Explore selected work" button: a small coral dot followed by "Open to Product Manager roles in Stockholm".
   - Same wording as the line already on the About page, so nothing new is claimed.
   - On phones it sits under the button, on tablet and desktop beside it.

2. **Copy email button in the Contact box**
   - The blue Contact box gets a third button, "Copy email", beside "Email me" and "LinkedIn".
   - One click copies your address. The button then reads "Copied" for about two seconds and goes back.
   - If a browser refuses to copy, the button shows the address itself so it can be selected by hand.
   - The Contact box is shared, so this appears on Home, About and every case page.

3. **Footer year**
   - "© 2026 Sebastian Bouvier" becomes "© 2027 Sebastian Bouvier" on every page.

Fonts, colours, spacing, section order and all existing text stay as they are.

## Left out, and why

- **"How I work" strip.** I suggested it, but you removed a very similar section earlier because it felt generic. I am dropping the idea.
- **CV download.** Waits for your PDF. Send it and I add the link to the Contact box and the About page.
- **Thinking section.** Waits for your first real note or topic. I will not publish empty slots or write notes in your name.
- **Quick scan line on the Work page.** Already covered: each case row there shows its type, context and year.

## Technical details

- `src/routes/index.tsx`: wrap the hero button and a new availability `<p>` in a `flex flex-wrap items-center gap-x-5 gap-y-3` row. Dot is a `bg-personal-coral` span with `aria-hidden`; text uses the existing small muted style at 13 px or larger.
- `src/components/site/personal-shell.tsx`:
  - New small `CopyEmailButton` client component using `navigator.clipboard.writeText(PORTFOLIO_EMAIL)` inside the click handler only (no browser access during server render), with `aria-live="polite"` on the label so screen readers hear "Copied", and the same outline pill style and focus ring as the LinkedIn button.
  - Fallback state on a rejected promise: show the address as selectable text.
  - Footer text to 2027.
- No new dependencies, no backend.

## Checks in the running site

- At 375, 768 and 1440: availability line visible in the opening section, no sideways overflow, button row in the Contact box wraps cleanly.
- Click "Copy email" with clipboard permission granted: clipboard holds the address and the label reads "Copied", then returns.
- Keyboard: the new button is reachable with Tab and shows the focus ring.
- Footer shows 2027 on Home, About and one case page.
- Build clean.
