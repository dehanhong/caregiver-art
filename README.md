# 2AM: Voices from the Invisible Hours

Title: **2AM: Voices from the Invisible Hours**

Other title options:

- **Held Awake**
- **The Only Light On**
- **Whispers at 2:00 A.M.**
- **Invisible Labor, Audible Night**
- **When Care Has No Clock**

Short project description:

**2 AM** is an immersive digital artwork surfacing the hidden inner lives of
family caregivers. Against a nocturnal soundscape of nature, speech bubbles drift
through darkness - each carrying an unheard thought from someone who gives
everything, invisibly. We celebrate those who heal. We rarely acknowledge those
who hold them. **2 AM** asks us to stop, listen, and witness those who are always
present, yet rarely seen.

Open `index.html` in a browser to view the piece. For the most reliable
ElevenLabs voice playback, run the local server and open:

```powershell
node server.js
```

Then visit:

```text
http://localhost:4173
```

The default sound bed uses this Spotify playlist:
https://open.spotify.com/playlist/7zLWufOffnIgob0OlDTRNX

Voice notes:

- For natural spoken voices, paste an ElevenLabs API key, then click **Load
  solemn narration voices**.
- The browser's built-in synthetic voices have been removed from the artwork.
- The voice list is ranked toward female, narration, mature, sombre, neutral,
  calm, and lower profiles when that metadata is available from ElevenLabs.
- Voice volume is controlled inside the artwork. Spotify volume must be adjusted
  in Spotify or through the system sound mixer because Spotify embeds do not
  expose page-level volume control.
- Do not publish a public webpage with a private API key embedded in the code.
  This prototype only asks for the key in the browser while you are running it.
