const quotes = [
  "It is NEVER TRULY 'downtime.' My body is tense and on high alert anticipating hearing my name yelled from the other room.",
  "I genuinely feel like I've shaved years off my life just because I have to live my life in a sort of 24/7 high alert state. I've been doing this 6 years. My family still doesn't understand just how much it takes a toll on the human body.",
  "Married 55 years today. He slept until 3, then fell asleep in his chair after he had an English muffin with peanut butter and a banana. That's the one meal he will always eat. I put on 'easy listening' for him, and he's nodding away, off and on. All I feel is sad.",
  "I lied to myself the entire time she was sick - 'I've already come to terms that the mom I know and love is gone, so I am at peace if she passes.' I know every emotion I'm feeling is grief. I logically know that.",
  "I cry almost every night.",
  "I don't know why I wrote all of this - maybe just to get it off my chest? Help lessen the grief a little bit? I dunno. I don't think I'm ready for the finality of picking up her ashes because then I truly have to face that it's real.",
  "I work full time and already have my dad at home. I don't have any siblings or spouse to help me. If my mom can't walk and is losing weight from not eating - am I unreasonable for not trying to take this on?",
  "The woman who was my mom's primary caregiver is an actual saint. She was by my mom's side when she passed, she was at her service. She promised me she was going to check in on my dad. She truly became part of the family.",
  "Christine knew it was time and was trying to give her a few last good moments. She wheeled her out to the patio - one of her favorite places to sit. She said my mom didn't even fight her when washing her hair, and my mom fought her on everything.",
  "It's not her fault she's sick and that I'm the only support she has.",
  "I still feel some love for her. She seems a pitiful figure these days.",
  "The hardest part of my job isn't the care itself. It's watching families carry guilt they don't need to carry, or miss warning signs because nobody told them what to look for.",
  "Some family wounds never truly heal. They just grow older alongside the people forced to carry them.",
  "After almost 10 years I finally won a Daisy Award. I came in this morning to all the admins on the unit staring at me and thought I was finally getting fired and escorted off the unit.",
  "I joked that she was a good Catholic by dying on Sunday.",
  "They call me a hero. 'Think about how much a service like this costs.' - Exactly. Hire someone to do this instead of throwing your kid into the meat grinder.",
  "I can almost taste freedom.",
  "I felt very blindsided and a lil squirrely but now I get to look at a banner and a weird lil statue.",
  "I'm apparently the go-to chore monkey and housesitter because no one understands how much time is eaten up by this, being the taxi driver, the house cleaner, the dish washer, the laundromat, the gardener, the babysitter. 'Oh you're a caregiver? That must mean you sit around doing nothing.'",
  "People think caregiving is only about medicine, doctor visits, changing clothes, and cleaning up accidents. What they don't understand is that caregiving can reopen wounds a family buried decades ago.",
  "Dad's on a fixed pension and refuses to ask for help so I just cover it quietly from Atlanta and don't make a thing of it.",
  "I will NEVER forget how I've been cheated, unpaid, prevented from moving upwards in life for 6 fucking years.",
  "I work overseas and luckily my company let me WFH for now so I could come back and help out. Since then I've basically been running around nonstop. Hospitals, government offices applying for aid, handling my dad's work stuff, scheduling appointments, driving him to physio and follow-ups.",
  "I clean the toilet before I use it each and every time.",
  "I squeezed her hand, told her Happy Mother's Day and that I loved her.",
  "I get paid to care for other people's parents. After 4 years, here's what I wish every adult child knew.",
  "That's the one meal he will always eat.",
  "I know I made the decision with love and good intentions. But if there's one thing I've learned, it's this: Sometimes 'keeping someone at home' is not automatically the better outcome.",
  "She truly became part of the family.",
  "Still... she quietly shows up with food and keeps wipes, gloves, pull-ups, extra clothes, and discreet caregiving supplies in her car because she knows somebody has to help.",
  "I feel like my whole life got put on hold overnight. I wanted to change jobs this year but now I can't. I cancelled a Europe trip I'd been looking forward to because I felt too guilty to go. I already struggled with depression and eczema before this and now both have gotten so much worse.",
  "I'm just so tired. I feel trapped.",
  "Part of me resents my dad too. The stroke was caused by AFib, probably linked to years of excessive drinking. We fought with him about alcohol for YEARS and he never listened.",
  "My brother has basically disappeared ever since getting a new girlfriend. He barely comes home now. I resent him so much for it. Honestly I feel like I'll never forgive him.",
  "She was always so sharp. She was an executive at a bank and a bodybuilder and now she just does nothing and has the same conversations over and over. She would never want to be like this.",
  "I've been waking up early every day even if it makes me sleep deprived so that I can get at least two hours completely to myself. This helps a little, but I'm still so overwhelmed all the time.",
  "I still feel like I'm drowning.",
  "I think it's possible that with the alcohol out of her system, her cognition has improved somewhat. I'm an only child. She's a divorced alcoholic who has alienated everyone. Next stop, she has to live with me I guess. I'm not turning her over to the state.",
  "I try to give her a few last good moments.",
  "I don't think I'm ready for the finality.",
  "I'm carrying the resentment from the relationship, the grief from the breakup, and the burnout from caregiving. All at once.",
  "It's not her fault.",
  "I want control over my own home someday. I want a toilet I can use without inspecting and cleaning first.",
  "I've spent countless hours with my mom and dad over the last several weeks. We have said multiple goodbyes. We have said multiple 'I love you's.",
  "No more surveys. We are caregivers supporting other caregivers. That's it.",
  "They desperately want to stay in their own home.",
  "What's really difficult is doing all of this for a person who was extremely controlling, prone to outbursts of extreme anger, and financially abusive to everyone in our family. And yet. Here we are.",
  "Caregiving can reopen wounds a family buried decades ago.",
  "We see you all and appreciate you."
];

const bubbleStyles = [
  { bg: "rgba(218, 215, 202, 0.58)", font: "Georgia, serif" },
  { bg: "rgba(218, 215, 202, 0.52)", font: "Georgia, serif" },
  { bg: "rgba(218, 215, 202, 0.62)", font: "Georgia, serif" },
  { bg: "rgba(218, 215, 202, 0.48)", font: "Georgia, serif" },
  { bg: "rgba(218, 215, 202, 0.56)", font: "Georgia, serif" },
  { bg: "rgba(218, 215, 202, 0.5)", font: "Georgia, serif" }
];

const sceneImageAssets = {
  house: "assets/backgrounds/distant-house-under-stars.png",
  apartment: "assets/backgrounds/one-lit-apartment-window.png",
  shore: "assets/backgrounds/dark-shoreline-before-dawn.png",
  suburban: "assets/backgrounds/one-lit-suburban-house.png",
  foggySuburban: "assets/backgrounds/foggy-suburban-house.png",
  hospital: "assets/backgrounds/hospital-night-street.png",
  window: "assets/backgrounds/kitchen-window-2am.png"
};

const motionScenes = new Set(["suburban", "foggySuburban"]);

const curatedElevenVoices = [
  { voice_id: "ThT5KcBeYPX3keUQqHPh", name: "Dorothy - mature narration", labels: { gender: "female", age: "mature", use_case: "narration", tone: "calm" } },
  { voice_id: "XrExE9yKIg1WjnnlVkGX", name: "Matilda - calm narration", labels: { gender: "female", use_case: "narration", tone: "calm" } },
  { voice_id: "pMsXgVXv3BLzUgSXRplE", name: "Serena - restrained narration", labels: { gender: "female", use_case: "narration", tone: "soft" } },
  { voice_id: "21m00Tcm4TlvDq8ikWAM", name: "Rachel - neutral narration", labels: { gender: "female", use_case: "narration", tone: "neutral" } },
  { voice_id: "onwK4e9ZLuTAKqWW03F9", name: "Daniel - tired male narration", labels: { gender: "male", use_case: "narration", tone: "soft mature tired" } },
  { voice_id: "ErXwobaYiN019PkySvjV", name: "Antoni - quiet male narration", labels: { gender: "male", use_case: "narration", tone: "calm low restrained" } }
];

const bubbleField = document.querySelector("#bubbleField");
const appShell = document.querySelector("#appShell");
const sceneSelect = document.querySelector("#sceneSelect");
const ambientLayer = document.querySelector(".ambient-layer");
const backgroundMotion = document.createElement("div");
const togglePanel = document.querySelector("#togglePanel");
const quickAddToggle = document.querySelector("#quickAddToggle");
const quickAddPanel = document.querySelector("#quickAddPanel");
const openQuickAdd = document.querySelector("#openQuickAdd");
const whisperAll = document.querySelector("#whisperAll");
const stopWhispers = document.querySelector("#stopWhispers");
const testSound = document.querySelector("#testSound");
const elevenKey = document.querySelector("#elevenKey");
const loadElevenVoices = document.querySelector("#loadElevenVoices");
const voiceStatus = document.querySelector("#voiceStatus");
const voiceSelect = document.querySelector("#voiceSelect");
const testVoice = document.querySelector("#testVoice");
const voicePlayer = document.querySelector("#voicePlayer");
const voiceVolume = document.querySelector("#voiceVolume");
const voiceVolumeValue = document.querySelector("#voiceVolumeValue");
const quoteInput = document.querySelector("#quoteInput");
const addQuote = document.querySelector("#addQuote");
const playlistInput = document.querySelector("#playlistInput");
const setPlaylist = document.querySelector("#setPlaylist");
const spotifyFrame = document.querySelector("#spotifyFrame");
const spotifyLink = document.querySelector("#spotifyLink");
const canvas = document.querySelector("#nightCanvas");
const ctx = canvas.getContext("2d");

let elevenVoices = [...curatedElevenVoices];
let stars = [];
let timers = [];
let isPlaying = false;
let activeAudio = null;
let quoteIndex = 0;
let activeBubbleCount = 0;
let bubbleDriftTimers = new WeakMap();
let quoteCursor = 0;
let quoteDeck = [];
let sequenceToken = 0;
const activeCloudSlots = new Set();
const cloudSlots = [
  { left: 6, top: 24 },
  { left: 58, top: 28 },
  { left: 30, top: 62 }
];

function setupBackgroundMotion() {
  backgroundMotion.className = "background-motion";
  backgroundMotion.setAttribute("aria-hidden", "true");
  backgroundMotion.innerHTML = '<div class="porch-glow"></div><div class="fog-bands"></div>';

  Array.from({ length: 18 }, (_, index) => {
    const leaf = document.createElement("span");
    leaf.className = "motion-leaf";
    leaf.style.setProperty("--start-x", `${Math.round(Math.random() * 100)}vw`);
    leaf.style.setProperty("--end-x", `${Math.round(Math.random() * 28 - 14)}vw`);
    leaf.style.setProperty("--fall-duration", `${18 + Math.random() * 15}s`);
    leaf.style.setProperty("--fall-delay", `${index * -1.7}s`);
    leaf.style.setProperty("--leaf-size", `${5 + Math.random() * 7}px`);
    leaf.style.setProperty("--leaf-opacity", `${0.18 + Math.random() * 0.22}`);
    leaf.style.setProperty("--leaf-tilt", `${Math.round(Math.random() * 140 - 70)}deg`);
    backgroundMotion.appendChild(leaf);
  });

  ambientLayer.appendChild(backgroundMotion);
}

function syncBackgroundMotion(scene) {
  backgroundMotion.hidden = !motionScenes.has(scene);
}

function applyScene(scene) {
  ambientLayer.dataset.scene = scene;
  syncBackgroundMotion(scene);
  const imagePath = sceneImageAssets[scene];
  if (!imagePath) {
    ambientLayer.classList.remove("has-image");
    ambientLayer.style.removeProperty("--scene-image");
    return;
  }

  const image = new Image();
  image.onload = () => {
    if (sceneSelect.value !== scene) return;
    ambientLayer.style.setProperty("--scene-image", `url("${imagePath}")`);
    ambientLayer.classList.add("has-image");
  };
  image.onerror = () => {
    ambientLayer.classList.remove("has-image");
    ambientLayer.style.removeProperty("--scene-image");
  };
  image.src = imagePath;
}

function sizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.floor(rect.width * scale);
  canvas.height = Math.floor(rect.height * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  stars = Array.from({ length: Math.floor(rect.width / 7) }, () => ({
    x: Math.random() * rect.width,
    y: Math.random() * rect.height * 0.72,
    r: Math.random() * 1.6 + 0.25,
    a: Math.random() * 0.65 + 0.15
  }));
  drawNight();
}

function drawNight() {
  const rect = canvas.getBoundingClientRect();
  ctx.clearRect(0, 0, rect.width, rect.height);
  const sky = ctx.createLinearGradient(0, 0, 0, rect.height);
  sky.addColorStop(0, "#080a14");
  sky.addColorStop(0.5, "#0b1020");
  sky.addColorStop(1, "#030405");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, rect.width, rect.height);

  stars.forEach((star) => {
    ctx.beginPath();
    ctx.fillStyle = `rgba(255, 247, 214, ${star.a})`;
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  });
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function pickNextQuote() {
  if (!quoteDeck.length) {
    quoteDeck = shuffle(quotes);
  }
  const quote = quoteDeck.shift();
  quoteIndex = quotes.indexOf(quote);
  return quote;
}

function reserveCloudSlot() {
  const availableSlot = cloudSlots.findIndex((slot, index) => !activeCloudSlots.has(index));
  const slotIndex = availableSlot === -1 ? Math.floor(randomBetween(0, cloudSlots.length)) : availableSlot;
  activeCloudSlots.add(slotIndex);
  return { index: slotIndex, ...cloudSlots[slotIndex] };
}

function createBubble(text, index) {
  const style = bubbleStyles[index % bubbleStyles.length];
  const fromLeft = Math.random() > 0.5;
  const slot = reserveCloudSlot();
  const bubble = document.createElement("button");
  bubble.className = "bubble";
  bubble.type = "button";
  bubble.textContent = text;
  bubble.dataset.quote = text;
  bubble.dataset.slot = String(slot.index);
  bubble.style.setProperty("--cloud-color", style.bg);
  bubble.style.fontFamily = style.font;
  bubble.style.left = `${slot.left + randomBetween(-2, 2)}%`;
  bubble.style.top = `${slot.top + randomBetween(-2, 2)}%`;
  bubble.style.setProperty("--tilt", `${randomBetween(-4, 4)}deg`);
  bubble.style.setProperty("--move-duration", `${Math.round(randomBetween(10000, 20000))}ms`);
  bubble.style.setProperty("--fade-duration", `${Math.round(randomBetween(7000, 13000))}ms`);
  bubble.style.setProperty("--drift-duration", `${Math.round(randomBetween(14000, 24000))}ms`);
  bubble.style.setProperty("--entry-x", fromLeft ? "-135vw" : "135vw");
  bubble.style.setProperty("--entry-y", `${randomBetween(-8, 10)}vh`);
  bubble.style.setProperty("--exit-x", fromLeft ? "110vw" : "-110vw");
  bubble.style.setProperty("--exit-y", `${randomBetween(-16, 12)}vh`);
  bubble.addEventListener("click", () => speak(text, index));
  bubbleField.appendChild(bubble);
  activeBubbleCount += 1;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => bubble.classList.add("is-present"));
  });
  startBubbleDrift(bubble);

  return bubble;
}

function setPanelCollapsed(isCollapsed) {
  appShell.classList.toggle("controls-collapsed", isCollapsed);
  togglePanel.setAttribute("aria-expanded", String(!isCollapsed));
  togglePanel.textContent = isCollapsed ? "Show controls" : "Hide controls";
}

function setQuickAddOpen(isOpen) {
  quickAddPanel.classList.toggle("is-open", isOpen);
  quickAddToggle.setAttribute("aria-expanded", String(isOpen));
  quickAddToggle.textContent = isOpen ? "Close voice input" : "Add caregiver voice";
  if (isOpen) quoteInput.focus();
}

function startBubbleDrift(bubble) {
  const drift = () => {
    if (!bubble.isConnected || bubble.classList.contains("is-leaving")) return;
    const slot = cloudSlots[Number(bubble.dataset.slot)] || { left: 34, top: 42 };
    const left = Math.max(2, Math.min(76, slot.left + randomBetween(-4, 4)));
    const top = Math.max(18, Math.min(82, slot.top + randomBetween(-4, 4)));
    bubble.style.left = `${left}%`;
    bubble.style.top = `${top}%`;
    const timer = window.setTimeout(drift, randomBetween(12000, 19000));
    timers.push(timer);
    bubbleDriftTimers.set(bubble, timer);
  };
  const timer = window.setTimeout(drift, randomBetween(11000, 18000));
  timers.push(timer);
  bubbleDriftTimers.set(bubble, timer);
}

async function driftBubbleTurns(bubble, minTurns = 2, maxTurns = 3) {
  const turns = Math.floor(randomBetween(minTurns, maxTurns + 1));
  for (let turn = 0; turn < turns; turn += 1) {
    if (!bubble.isConnected || bubble.classList.contains("is-leaving")) return;
    const slot = cloudSlots[Number(bubble.dataset.slot)] || { left: 34, top: 42 };
    const left = Math.max(2, Math.min(76, slot.left + randomBetween(-5, 5)));
    const top = Math.max(18, Math.min(82, slot.top + randomBetween(-5, 5)));
    bubble.style.setProperty("--drift-duration", `${Math.round(randomBetween(11000, 17000))}ms`);
    bubble.style.left = `${left}%`;
    bubble.style.top = `${top}%`;
    await delay(randomBetween(11000, 17000));
  }
}

function shouldLeaveSilenceGap() {
  return Math.random() < 0.38;
}

function removeBubble(bubble) {
  const driftTimer = bubbleDriftTimers.get(bubble);
  if (driftTimer) window.clearTimeout(driftTimer);
  bubbleDriftTimers.delete(bubble);
  if (bubble.dataset.slot) activeCloudSlots.delete(Number(bubble.dataset.slot));
  bubble.remove();
  activeBubbleCount = Math.max(0, activeBubbleCount - 1);
}

function delay(ms) {
  return new Promise((resolve) => {
    timers.push(window.setTimeout(resolve, ms));
  });
}

function voiceVolumeLevel() {
  return Number(voiceVolume.value) / 100;
}

async function speakWithElevenLabs(text, voice) {
  const key = elevenKey.value.trim();
  if (!key) {
    throw new Error("Add an ElevenLabs API key before starting the voices.");
  }

  const payload = {
    text,
    model_id: "eleven_multilingual_v2",
      voice_settings: {
        stability: 0.95,
        similarity_boost: 0.58,
        style: 0,
        speed: 0.78,
        use_speaker_boost: false
      }
  };
  const localProxy = location.protocol.startsWith("http");
  voiceStatus.textContent = `Requesting audio from ElevenLabs for ${voice.name}...`;
  const response = await fetch(localProxy ? `/api/elevenlabs/tts/${voice.voice_id}` : `https://api.elevenlabs.io/v1/text-to-speech/${voice.voice_id}`, {
    method: "POST",
    headers: localProxy ? { "Content-Type": "application/json" } : { "Content-Type": "application/json", "xi-api-key": key },
    body: JSON.stringify(localProxy ? { apiKey: key, payload } : payload)
  });

  if (!response.ok) {
    if (response.status === 402) {
      throw new Error("ElevenLabs returned 402: your account likely needs credits, billing, or a usage-limit increase.");
    }
    const errorText = await response.text().catch(() => "");
    throw new Error(`ElevenLabs request failed (${response.status}). ${errorText.slice(0, 120)}`);
  }

  const blob = await response.blob();
  if (!blob.size) {
    throw new Error("ElevenLabs returned an empty audio file.");
  }

  const audioUrl = URL.createObjectURL(blob);
  if (voicePlayer.src && voicePlayer.src.startsWith("blob:")) {
    URL.revokeObjectURL(voicePlayer.src);
  }

  voicePlayer.src = audioUrl;
  voicePlayer.load();
  activeAudio = voicePlayer;
  activeAudio.volume = voiceVolumeLevel();
  voiceStatus.textContent = `Audio generated (${Math.round(blob.size / 1024)} KB). Playing now...`;

  await new Promise((resolve, reject) => {
    activeAudio.addEventListener("ended", resolve, { once: true });
    activeAudio.addEventListener("error", reject, { once: true });
    activeAudio.play().catch((error) => {
      voiceStatus.textContent = "Audio generated, but the browser blocked autoplay. Press play on the voice player.";
      resolve();
    });
  });

  activeAudio = null;
}

async function speak(text, voiceOffset = 0) {
  const voice = elevenVoices[(Number(voiceSelect.value) + voiceOffset) % elevenVoices.length];
  try {
    await speakWithElevenLabs(text, voice);
  } catch (error) {
    voiceStatus.textContent = `${error.message} ElevenLabs is required for this artwork.`;
  }
}

async function testSelectedVoice() {
  stopCurrentAudio();
  voiceStatus.textContent = "Testing selected ElevenLabs voice...";
  const voice = elevenVoices[Number(voiceSelect.value)] || elevenVoices[0];
  try {
    await speakWithElevenLabs("It is 2 AM, and I am still here.", voice);
    voiceStatus.textContent = "Voice test succeeded. The ElevenLabs API is connected.";
  } catch (error) {
    voiceStatus.textContent = `${error.message} Check credits, billing, API key, or usage limits.`;
  }
}

async function testSoundOutput() {
  voiceStatus.textContent = "Playing a local test tone...";
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      voiceStatus.textContent = "This browser does not support the local sound test.";
      return;
    }

    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 220;
    gain.gain.value = Math.max(0.02, voiceVolumeLevel() * 0.22);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.65);
    oscillator.addEventListener("ended", () => {
      context.close();
      voiceStatus.textContent = "Local sound test finished. If you did not hear it, check browser tab mute, speaker output, and system volume.";
    });
  } catch (error) {
    voiceStatus.textContent = `${error.message} The browser may be blocking audio output.`;
  }
}

function stopCurrentAudio() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }
}

async function runQuoteCycle(text = pickNextQuote(), force = false) {
  const localIndex = quoteIndex;
  const bubble = createBubble(text, localIndex);
  await delay(randomBetween(6500, 10500));
  if (!isPlaying && !force) {
    bubble.classList.add("is-leaving");
    await delay(randomBetween(10000, 20000));
    removeBubble(bubble);
    return;
  }

  bubble.classList.add("is-speaking");
  await speak(text, localIndex);
  bubble.classList.remove("is-speaking");
  lingerAndRemoveBubble(bubble, force);
}

async function lingerAndRemoveBubble(bubble, force = false) {
  await driftBubbleTurns(bubble, 2, 3);
  bubble.style.setProperty("--move-duration", `${Math.round(randomBetween(22000, 32000))}ms`);
  bubble.style.setProperty("--fade-duration", `${Math.round(randomBetween(18000, 28000))}ms`);
  bubble.classList.add("is-leaving");
  await delay(randomBetween(22000, 32000));
  removeBubble(bubble);
  if (!force && shouldLeaveSilenceGap()) {
    await delay(3000);
  }
}

async function runCloudSequence() {
  const token = sequenceToken;
  while (isPlaying && token === sequenceToken) {
    if (activeBubbleCount < 3) {
      await runQuoteCycle();
    } else {
      await delay(1000);
    }
  }
}

async function playWhispers() {
  stopAllSpeech();
  isPlaying = true;
  whisperAll.textContent = "Voices playing";
  sequenceToken += 1;
  runCloudSequence();
}

function stopAllSpeech() {
  isPlaying = false;
  sequenceToken += 1;
  whisperAll.textContent = "Start voices";
  timers.forEach((timer) => window.clearTimeout(timer));
  timers = [];
  bubbleField.querySelectorAll(".bubble").forEach((bubble) => {
    bubble.classList.add("is-leaving");
    window.setTimeout(() => {
      removeBubble(bubble);
    }, 12000);
  });

  stopCurrentAudio();
}

function populateVoiceSelect() {
  voiceSelect.innerHTML = "";
  const options = elevenVoices;

  if (!options.length) {
    const option = document.createElement("option");
    option.value = "0";
    option.textContent = "Load ElevenLabs voices";
    voiceSelect.appendChild(option);
    return;
  }

  options.forEach((voice, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = voice.lang ? `${voice.name} (${voice.lang})` : voice.name;
    voiceSelect.appendChild(option);
  });
}

function rankElevenVoice(voice) {
  const text = `${voice.name || ""} ${Object.values(voice.labels || {}).join(" ")}`.toLowerCase();
  let score = 0;
  if (text.includes("female") || text.includes("woman")) score += 70;
  if (text.includes("male") || text.includes("man")) score += 24;
  if (text.includes("narration") || text.includes("narrator") || text.includes("audiobook") || text.includes("story")) score += 60;
  if (text.includes("middle") || text.includes("mature") || text.includes("older") || text.includes("elder")) score += 28;
  if (text.includes("whisper") || text.includes("breathy") || text.includes("frail") || text.includes("tired") || text.includes("weak") || text.includes("weary")) score += 48;
  if (text.includes("calm") || text.includes("soft") || text.includes("gentle") || text.includes("neutral") || text.includes("serious")) score += 30;
  if (text.includes("low") || text.includes("deep") || text.includes("grave") || text.includes("sad") || text.includes("somber") || text.includes("sombre")) score += 24;
  if (text.includes("young") || text.includes("child") || text.includes("teen")) score -= 28;
  if (text.includes("alice") || text.includes("bella")) score -= 80;
  if (text.includes("cheerful") || text.includes("excited") || text.includes("bright") || text.includes("upbeat") || text.includes("energetic") || text.includes("strong") || text.includes("confident")) score -= 58;
  return score;
}

function balanceVoiceMix(rankedVoices) {
  const isMale = (voice) => `${voice.name || ""} ${Object.values(voice.labels || {}).join(" ")}`.toLowerCase().includes("male");
  const femaleVoices = rankedVoices.filter((voice) => !isMale(voice));
  const maleVoices = rankedVoices.filter(isMale);
  return [...femaleVoices.slice(0, 8), ...maleVoices.slice(0, 3), ...femaleVoices.slice(8), ...maleVoices.slice(3)];
}

async function loadElevenLabsVoices() {
  const key = elevenKey.value.trim();
  if (!key) {
    voiceStatus.textContent = "Paste an ElevenLabs API key first.";
    return;
  }

  voiceStatus.textContent = "Loading ElevenLabs voices...";

  try {
    const localProxy = location.protocol.startsWith("http");
    const response = await fetch(localProxy ? "/api/elevenlabs/voices" : "https://api.elevenlabs.io/v1/voices", {
      method: localProxy ? "POST" : "GET",
      headers: localProxy ? { "Content-Type": "application/json" } : { "xi-api-key": key },
      body: localProxy ? JSON.stringify({ apiKey: key }) : undefined
    });

    if (!response.ok) {
      throw new Error(`Could not load voices (${response.status}).`);
    }

    const data = await response.json();
    const rankedVoices = data.voices.map((voice) => ({
      voice_id: voice.voice_id,
      name: voice.name,
      labels: voice.labels || {}
    })).sort((a, b) => rankElevenVoice(b) - rankElevenVoice(a));
    const preferredVoices = rankedVoices.filter((voice) => rankElevenVoice(voice) >= 90);
    elevenVoices = balanceVoiceMix(preferredVoices.length >= 4 ? preferredVoices : rankedVoices);
    populateVoiceSelect();
    voiceStatus.textContent = `Loaded ${elevenVoices.length} voices, prioritizing wispy, tired, softer narration voices with more female than male voices.`;
  } catch (error) {
    voiceStatus.textContent = `${error.message} Check the key, network, or browser permissions.`;
  }
}

function toSpotifyEmbed(url) {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes("spotify.com")) return null;
    const parts = parsed.pathname.split("/").filter(Boolean);
    const playlistIndex = parts.indexOf("playlist");
    if (playlistIndex === -1 || !parts[playlistIndex + 1]) return null;
    return {
      link: `https://open.spotify.com/playlist/${parts[playlistIndex + 1]}`,
      embed: `https://open.spotify.com/embed/playlist/${parts[playlistIndex + 1]}`
    };
  } catch {
    return null;
  }
}

sceneSelect.addEventListener("change", () => {
  applyScene(sceneSelect.value);
  drawNight();
});

whisperAll.addEventListener("click", () => {
  if (!isPlaying) playWhispers();
});

stopWhispers.addEventListener("click", stopAllSpeech);
testSound.addEventListener("click", testSoundOutput);
togglePanel.addEventListener("click", () => {
  setPanelCollapsed(!appShell.classList.contains("controls-collapsed"));
});
quickAddToggle.addEventListener("click", () => {
  setQuickAddOpen(!quickAddPanel.classList.contains("is-open"));
});
openQuickAdd.addEventListener("click", () => {
  setPanelCollapsed(true);
  setQuickAddOpen(true);
});
loadElevenVoices.addEventListener("click", loadElevenLabsVoices);
testVoice.addEventListener("click", testSelectedVoice);
voiceVolume.addEventListener("input", () => {
  voiceVolumeValue.textContent = `${voiceVolume.value}%`;
  if (activeAudio) activeAudio.volume = voiceVolumeLevel();
});

addQuote.addEventListener("click", () => {
  const text = quoteInput.value.trim();
  if (!text) return;
  quotes.push(text);
  quoteDeck.push(text);
  quoteInput.value = "";
  runQuoteCycle(text, true);
});

setPlaylist.addEventListener("click", () => {
  const spotify = toSpotifyEmbed(playlistInput.value.trim());
  if (!spotify) return;
  spotifyFrame.src = spotify.embed;
  spotifyLink.href = spotify.link;
});

window.addEventListener("resize", sizeCanvas);

setupBackgroundMotion();
sizeCanvas();
applyScene(sceneSelect.value);
populateVoiceSelect();
