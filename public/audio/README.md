// README for Audio Files

# StemFlow Demo Audio Files

This directory contains demo audio stems for the StemFlow application.

## Required Audio Files

To make the app fully functional, place the following audio files in their respective directories:

### Vocals (/audio/vocals/)

- midnight-serenade.mp3
- summer-nights.mp3
- electric-dreams.mp3
- lost-in-you.mp3

### Drums (/audio/drums/)

- trap-essentials.mp3
- lofi-grooves.mp3
- future-bass.mp3
- house-rhythm.mp3

### Melody (/audio/melody/)

- synth-wave.mp3
- piano-dreams.mp3
- guitar-sunset.mp3
- edm-arps.mp3

## Audio Format Requirements

- Format: MP3 or WAV
- Sample Rate: 44.1kHz recommended
- Bitrate: 128kbps or higher
- Duration: 15-60 seconds (loops automatically)
- Mono or Stereo: Both work

## Getting Demo Audio

### Option 1: Use Free Royalty-Free Music Sites

- Freesound.org (requires attribution)
- Incompetech.com
- Bensound.com
- Purple Planet Music

### Option 2: Generate with AI

- Suno.ai
- Udio.com
- MusicGen (Meta)

### Option 3: Use Sample Packs

- Splice.com (requires subscription)
- Looperman.com (free)

## Important Note

The current implementation uses placeholder paths. Once you add real audio files:

1. Place files in the correct subdirectories
2. Ensure file names match exactly
3. The Web Audio API will automatically load and play them
4. Files will loop automatically when playing

## For Development/Testing

You can use any audio files temporarily by renaming them to match the expected names, or modify the file paths in `/src/data/stems.ts`.
