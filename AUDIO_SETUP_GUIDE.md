# 🎵 StemFlow - Real Audio Implementation Guide

## ✅ What's Now Working

The app now has a **fully functional audio engine** with:

1. **Real Audio Playback** - Using Web Audio API
2. **Multi-Track Mixing** - Play vocals, drums, and melody simultaneously
3. **Live Vibe Controls** - Adjust tempo in real-time (Chill to Hype slider)
4. **Volume Controls** - Master volume and mute functionality
5. **Audio Preloading** - Stems load in background when you swipe
6. **Looping** - All tracks loop seamlessly
7. **Story Protocol Integration** - Mint remixes as NFTs with IP licensing

## 🎧 Current Audio Setup

The app is using **free demo music from SoundHelix** (royalty-free) for testing:

- 12 different tracks distributed across vocals, drums, and melody stems
- Fully playable and mixable
- Works out of the box

## 🔧 How to Add Your Own Music

### Option 1: Replace URLs in Code (Recommended for Quick Testing)

Edit `src/data/stems.ts` and replace the `audioUrl` for each stem:

```typescript
{
  id: 'vocals-1',
  title: 'Your Song Name',
  audioUrl: 'https://your-cdn.com/path/to/audio.mp3', // Change this
  // ... other properties
}
```

### Option 2: Use Local Files

1. **Place audio files** in `public/audio/` subdirectories:

   ```
   public/audio/
   ├── vocals/
   │   ├── midnight-serenade.mp3
   │   ├── summer-nights.mp3
   │   ├── electric-dreams.mp3
   │   └── lost-in-you.mp3
   ├── drums/
   │   ├── trap-essentials.mp3
   │   ├── lofi-grooves.mp3
   │   ├── future-bass.mp3
   │   └── house-rhythm.mp3
   └── melody/
       ├── synth-wave.mp3
       ├── piano-dreams.mp3
       ├── guitar-sunset.mp3
       └── edm-arps.mp3
   ```

2. **Update URLs** in `src/data/stems.ts`:
   ```typescript
   audioUrl: '/audio/vocals/midnight-serenade.mp3',
   ```

### Option 3: Host on Cloud Storage

Upload to services like:

- AWS S3 (enable CORS)
- Cloudinary
- Google Cloud Storage
- Vercel Blob Storage

Then use the CDN URLs in the code.

## 📋 Audio File Requirements

### Format

- **Preferred:** MP3 (best compatibility)
- **Alternative:** WAV, OGG, M4A

### Specifications

- **Sample Rate:** 44.1kHz or 48kHz
- **Bitrate:** 128kbps minimum (320kbps recommended)
- **Duration:** 15-60 seconds (will loop automatically)
- **Channels:** Mono or Stereo (both work)

### File Naming

- Use lowercase
- No spaces (use hyphens or underscores)
- Example: `vocal-track-1.mp3`

## 🎼 Getting Music Stems

### Free Royalty-Free Sources

1. **Freesound.org**

   - Huge library of free sounds
   - Requires attribution for some tracks
   - Download individual stems

2. **Looperman.com**

   - Free loops and samples
   - Great for drums and melodies
   - Community-created

3. **Incompetech.com**

   - Royalty-free music by Kevin MacLeod
   - Can extract stems with audio software

4. **Purple Planet Music**
   - Free background music
   - Good for melodic content

### AI-Generated Music

1. **Suno.ai**

   - Generate full songs
   - Can export stems separately
   - High quality output

2. **Udio.com**

   - Similar to Suno
   - Create custom tracks

3. **MusicGen (Meta)**
   - Open-source AI music generation
   - Run locally or use Hugging Face

### Paid Sample Packs

1. **Splice.com**

   - Professional quality stems
   - Subscription required
   - Royalty-free for use

2. **Sounds.com**
   - Expansive library
   - Individual stem purchases

## 🛠️ Creating Your Own Stems

### Using DAW Software

If you have music production software (FL Studio, Ableton, Logic Pro):

1. **Export individual tracks** as separate files:

   - Vocals only → `vocals.mp3`
   - Drums only → `drums.mp3`
   - Melody/instruments → `melody.mp3`

2. **Ensure they're synchronized**:
   - All tracks should start at the same point
   - Same BPM and duration
   - This allows perfect mixing

### Using Stem Separation Tools

Extract stems from existing songs (for personal use only):

1. **Spleeter (Free)**

   ```bash
   pip install spleeter
   spleeter separate -p spleeter:4stems audio.mp3 -o output/
   ```

2. **LALAL.AI (Web-based)**

   - Upload any song
   - AI extracts vocals, drums, bass, other
   - Free tier available

3. **Moises.ai**
   - Mobile and web app
   - Separate stems with AI
   - Free limited extractions

## ⚙️ How the Audio Engine Works

### Real-Time Mixing

```typescript
// When you press play:
1. Audio engine loads all selected stems
2. Syncs them to start together
3. Loops each track seamlessly
4. Applies vibe settings (tempo control)
5. Mixes to master output
```

### Vibe Slider Effects

| Vibe Setting   | Effect              |
| -------------- | ------------------- |
| 0-25 (Chill)   | 0.8x tempo (slower) |
| 25-50 (Mellow) | 0.9x tempo          |
| 50-75 (Groovy) | 1.0-1.1x tempo      |
| 75-100 (Hype)  | 1.2x tempo (faster) |

### Technical Implementation

- **Web Audio API** for playback and mixing
- **AudioContext** manages the audio graph
- **GainNode** for volume control per stem
- **AudioBufferSourceNode** for each playing stem
- **Looping** handled automatically by browser

## 🎨 Customizing Stems

Edit `src/data/stems.ts` to customize:

```typescript
{
  id: 'vocals-1',
  type: 'vocals',
  title: 'Your Track Name',        // Display name
  artist: DEMO_ARTISTS[0],          // Artist info
  bpm: 120,                         // Beats per minute
  key: 'Am',                        // Musical key
  duration: 180,                    // Length in seconds
  audioUrl: 'your-url.mp3',         // Audio file URL
  waveformData: generateWaveform(), // Visual waveform
  color: '#FF6B6B',                 // UI color theme
  ipAssetId: 'Story Protocol ID',   // Blockchain IP Asset
}
```

## 🚀 Testing Your Audio

1. **Start the dev server:**

   ```bash
   npm run dev
   ```

2. **Open in browser:**

   ```
   http://localhost:3000
   ```

3. **Test the mixer:**

   - Swipe to select different stems
   - Click play button
   - Adjust vibe slider
   - All stems should play in sync

4. **Check console for errors:**
   - Open DevTools (F12)
   - Look for "Failed to load stem" messages
   - Verify CORS if using external URLs

## 🔒 CORS Issues (External URLs)

If using audio from other domains, ensure:

1. **Server allows CORS:**

   ```
   Access-Control-Allow-Origin: *
   ```

2. **Or use a proxy:**
   - Next.js API route as proxy
   - Cloudflare Workers
   - CORS proxy services

## 📊 Performance Tips

1. **File Size:**

   - Keep stems under 5MB each
   - Use 128kbps MP3 for mobile
   - 320kbps for desktop

2. **Preloading:**

   - Audio preloads when you swipe stems
   - First play may have slight delay
   - Subsequent plays are instant

3. **Memory:**
   - Audio buffers stay in memory
   - Reset button clears all loaded audio
   - Helps with performance

## ✨ Features Now Working

✅ Play/Pause all stems simultaneously
✅ Adjust master volume
✅ Mute audio
✅ Change vibe (tempo adjustment)
✅ Swipe to browse different stems
✅ Auto-loop tracks
✅ Preload audio in background
✅ Story Protocol minting integration
✅ Responsive UI with glassmorphism design

## 🎯 Next Steps

1. **Add your audio files** using any method above
2. **Test the mixer** with real music
3. **Customize stem metadata** (titles, artists, colors)
4. **Connect wallet** to Story Protocol Odyssey testnet
5. **Mint your first remix** as an IP Asset NFT!

## 💡 Pro Tips

- **Use consistent BPM** across stems for best mixing
- **Match musical keys** for harmonic mixing
- **Normalize audio levels** so all stems are balanced
- **Add variety** - different moods, genres, tempos
- **Test on mobile** - audio works differently on iOS

## 🐛 Troubleshooting

**Audio doesn't play:**

- Check browser console for errors
- Verify file URLs are accessible
- Test URLs directly in browser
- Check file format compatibility

**Out of sync:**

- Ensure all stems have same start point
- Check for silence at track beginnings
- Verify sample rates match

**Performance issues:**

- Reduce audio file sizes
- Use compressed MP3 format
- Clear loaded stems with reset button

## 📞 Need Help?

- Check browser console for detailed error messages
- Verify audio files are properly encoded
- Test with the default SoundHelix demos first
- Ensure CORS is configured for external URLs

---

**The audio engine is production-ready!** Just add your music and start mixing. 🎧🔥
