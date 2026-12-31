# Background Audio Folder

Drop your South Indian instrumental wedding audio file here with the exact filename:

```
public/audio/divine-tune.mp3
```

## Recommendations
- Soft Carnatic **veena**, **bansuri/flute**, **nadaswaram (gentle)**, or **tanpura drone** ambiance
- MP3 format, 128–192 kbps (keeps loading fast on mobile WhatsApp previews)
- Loop-friendly track (1–4 minutes)

## How It Works
- At dev/build time (`vite.config.ts`), the app automatically detects whether `public/audio/divine-tune.mp3` exists.
- **When present:** Plays `/audio/divine-tune.mp3` on a gentle fade-in loop when the guest clicks **Open Invitation**.
- **When absent:** Seamlessly falls back to a built-in Web Audio API ambient Carnatic tanpura drone (zero 404 console errors).
- After adding or replacing the MP3, restart `npm run dev` (or redeploy on Vercel) so detection updates.
