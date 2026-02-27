# Specification

## Summary
**Goal:** Auto-play the background music as soon as the website is opened, without requiring a user click.

**Planned changes:**
- Update `MusicToggle.tsx` to attempt auto-play on component mount using the muted-autoplay technique (start muted, play, then unmute if successful)
- If autoplay is blocked by the browser, fall back to the existing lazy-load-on-first-click behaviour
- Ensure the toggle button correctly reflects the playing state when music is auto-playing
- Preserve `loop=true` and `preload='auto'` on the audio element

**User-visible outcome:** The birthday music starts playing automatically when the website is opened. The music toggle button shows the correct state, and the user can still pause or resume the music at any time.
