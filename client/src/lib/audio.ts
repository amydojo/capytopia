import { Howl } from "howler";

const SOUNDS = {
  bgMusic: new Howl({
    src: ["/sounds/ambient.mp3"],
    loop: true,
    volume: 0.3,
    preload: false,
  }),
  click: new Howl({
    src: ["/sounds/click.mp3"],
    volume: 0.5,
    preload: false,
  }),
  success: new Howl({
    src: ["/sounds/success.mp3"],
    volume: 0.5,
    preload: false,
  }),
};

let isInitialized = false;

export async function initAudio() {
  if (isInitialized) return;

  // Only initialize after user interaction
  try {
    await new Promise((resolve) => {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (audioContext.state === "suspended") {
        const resume = () => {
          audioContext.resume();
          document.removeEventListener("click", resume);
          resolve(undefined);
        };
        document.addEventListener("click", resume);
      } else {
        resolve(undefined);
      }
    });

    // Load and play background music
    SOUNDS.bgMusic.load();
    SOUNDS.click.load();
    SOUNDS.success.load();
    isInitialized = true;

    // Start background music with fade in
    SOUNDS.bgMusic.fade(0, 0.3, 2000);
    SOUNDS.bgMusic.play();
  } catch (error) {
    console.error("Failed to initialize audio:", error);
  }
}

export function playSound(name: keyof typeof SOUNDS) {
  if (!isInitialized) return;
  SOUNDS[name].play();
}

export function stopSound(name: keyof typeof SOUNDS) {
  if (!isInitialized) return;
  SOUNDS[name].stop();
}

export function setVolume(volume: number) {
  if (!isInitialized) return;
  Object.values(SOUNDS).forEach(sound => sound.volume(volume));
}