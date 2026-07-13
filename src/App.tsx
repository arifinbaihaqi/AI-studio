import React, { useState, useEffect, useRef } from "react";
import { 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Star, 
  Award, 
  RotateCcw, 
  Eraser, 
  ArrowLeft, 
  ArrowRight, 
  BookOpen, 
  Search, 
  Image as ImageIcon, 
  PenTool, 
  Smile, 
  Trophy,
  CheckCircle,
  HelpCircle,
  Play
} from "lucide-react";

// ==========================================
// 1. DATA ALFABET INDONESIA UNTUK ANAK TK
// ==========================================
interface AlphabetItem {
  letter: string;
  word: string;
  emoji: string;
  syllables: string;
  funFact: string;
}

const ALPHABET_DATA: AlphabetItem[] = [
  { letter: "A", word: "Apel", emoji: "🍎", syllables: "A - P - E - L", funFact: "Apel buah merah manis yang renyah dan menyehatkan tubuhmu!" },
  { letter: "B", word: "Buku", emoji: "📖", syllables: "B - U - K - U", funFact: "Membaca buku membuka jendela dunia dan membuatmu pintar!" },
  { letter: "C", word: "Ceri", emoji: "🍒", syllables: "C - E - R - I", funFact: "Buah ceri itu kecil, bulat, manis, dan warnanya merah cerah!" },
  { letter: "D", word: "Domba", emoji: "🐑", syllables: "D - O - M - B - A", funFact: "Domba punya bulu tebal seperti kapas yang sangat lembut!" },
  { letter: "E", word: "Elang", emoji: "🦅", syllables: "E - L - A - N - G", funFact: "Burung elang terbang sangat tinggi di langit dengan sayapnya yang gagah!" },
  { letter: "F", word: "Foto", emoji: "📷", syllables: "F - O - T - O", funFact: "Ayo tersenyum! Kamera foto menyimpan kenangan indah bersama keluarga!" },
  { letter: "G", word: "Gajah", emoji: "🐘", syllables: "G - A - J - A - H", funFact: "Gajah adalah hewan darat terbesar yang punya belalai panjang dan telinga lebar!" },
  { letter: "H", word: "Harimau", emoji: "🐯", syllables: "H - A - R - I - M - A - U", funFact: "Harimau adalah kucing raksasa yang gagah dengan garis hitam-oranye di badannya!" },
  { letter: "I", word: "Ikan", emoji: "🐟", syllables: "I - K - A - N", funFact: "Ikan berenang lincah di dalam air menggunakan sirip dan ekornya!" },
  { letter: "J", word: "Jerapah", emoji: "🦒", syllables: "J - E - R - A - P - A - H", funFact: "Jerapah adalah hewan paling tinggi di dunia, lehernya sangat panjang!" },
  { letter: "K", word: "Kucing", emoji: "🐱", syllables: "K - U - C - I - N - G", funFact: "Kucing adalah hewan lucu berbulu yang mengeong lembut: Meow!" },
  { letter: "L", word: "Lemon", emoji: "🍋", syllables: "L - E - M - O - N", funFact: "Lemon berwarna kuning cerah, rasanya asam segar dan kaya vitamin C!" },
  { letter: "M", word: "Monyet", emoji: "🐒", syllables: "M - O - N - Y - E - T", funFact: "Monyet suka memanjat pohon dan makanan kesukaannya adalah pisang yang manis!" },
  { letter: "N", word: "Nanas", emoji: "🍍", syllables: "N - A - N - A - S", funFact: "Nanas bermahkota daun hijau, kulitnya bersisik tapi dalamnya manis segar!" },
  { letter: "O", word: "Obor", emoji: "🔦", syllables: "O - B - O - R", funFact: "Obor atau senter memberikan cahaya terang benderang saat gelap gulita!" },
  { letter: "P", word: "Pisang", emoji: "🍌", syllables: "P - I - S - A - N - G", funFact: "Pisang buah berkulit kuning yang lembut, manis, dan memberi banyak energi!" },
  { letter: "Q", word: "Quran", emoji: "📖", syllables: "Q - U - R - A - N", funFact: "Kitab suci Al-Quran yang berisi petunjuk hidup yang indah dan damai!" },
  { letter: "R", word: "Roti", emoji: "🍞", syllables: "R - O - T - I", funFact: "Roti panggang yang hangat sangat lezat disantap untuk sarapan pagi!" },
  { letter: "S", word: "Sapi", emoji: "🐄", syllables: "S - A - P - I", funFact: "Sapi makan rumput hijau yang subur dan menghasilkan susu putih segar!" },
  { letter: "T", word: "Topi", emoji: "🎩", syllables: "T - O - P - I", funFact: "Gunakan topi di kepalamu agar terlindung dari teriknya sinar matahari!" },
  { letter: "U", word: "Ular", emoji: "🐍", syllables: "U - L - A - R", funFact: "Ular berjalan meliuk-liuk di tanah tanpa kaki dengan sangat unik!" },
  { letter: "V", word: "Vas", emoji: "🏺", syllables: "V - A - S", funFact: "Vas bunga yang cantik ditaruh di atas meja untuk memperindah ruangan kita!" },
  { letter: "W", word: "Wortel", emoji: "🥕", syllables: "W - O - R - T - E - L", funFact: "Wortel berwarna oranye terang, sangat baik dikonsumsi agar mata sehat jernih!" },
  { letter: "X", word: "Xilofon", emoji: "🪘", syllables: "X - I - L - O - F - O - N", funFact: "Xilofon adalah alat musik pukul yang mengeluarkan nada indah berdenting!" },
  { letter: "Y", word: "Yo-yo", emoji: "🪀", syllables: "Y - O - Y - O", funFact: "Yo-yo adalah mainan bulat bertali yang bisa berputar naik turun dengan seru!" },
  { letter: "Z", word: "Zebra", emoji: "🦓", syllables: "Z - E - B - R - A", funFact: "Zebra adalah sepupu kuda yang memiliki corak belang hitam-putih yang keren!" }
];

// ==========================================
// 2. SINTEZATOR SUARA NATIVE (WEB AUDIO API)
// ==========================================
class SoundEffects {
  private ctx: AudioContext | null = null;
  public isMuted: boolean = false;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  playSuccess() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
      notes.forEach((freq, index) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + index * 0.08);
        gain.gain.setValueAtTime(0.1, now + index * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, now + index * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(now + index * 0.08);
        osc.stop(now + index * 0.08 + 0.25);
      });
    } catch (e) {
      console.error(e);
    }
  }

  playFail() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(250, now);
      osc.frequency.linearRampToValueAtTime(120, now + 0.35);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {
      console.error(e);
    }
  }

  playPop() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(500, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.08);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {
      console.error(e);
    }
  }

  playApplause() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const baseFreqs = [523.25, 659.25, 783.99, 1046.50, 1318.51]; 
      for (let i = 0; i < 10; i++) {
        const freq = baseFreqs[i % 5] * (1 + Math.random() * 0.08);
        const timeOffset = i * 0.06;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + timeOffset);
        gain.gain.setValueAtTime(0.08, now + timeOffset);
        gain.gain.exponentialRampToValueAtTime(0.01, now + timeOffset + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + timeOffset);
        osc.stop(now + timeOffset + 0.2);
      }
    } catch (e) {
      console.error(e);
    }
  }
}

const sfx = new SoundEffects();

// Floating Star Type
interface FloatingStar {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

export default function App() {
  // ==========================================
  // 3. SELEKSI STATE UTAMA
  // ==========================================
  const [score, setScore] = useState<number>(() => {
    const saved = localStorage.getItem("pintar_huruf_score");
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [mode, setMode] = useState<"belajar" | "cari" | "tebak" | "tulis">("belajar");
  const [currentLetterIdx, setCurrentLetterIdx] = useState<number>(0);
  const [ttsSpeaking, setTtsSpeaking] = useState<boolean>(false);
  const [stars, setStars] = useState<FloatingStar[]>([]);
  const [companionText, setCompanionText] = useState<string>("Halo! Aku Boni 🐻 Ayo kita belajar sambil bermain huruf!");
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
  const [speechTranscript, setSpeechTranscript] = useState<string>("");

  // Game 1: Cari Huruf States
  const [game1TargetLetter, setGame1TargetLetter] = useState<string>("");
  const [game1Options, setGame1Options] = useState<string[]>([]);
  const [game1Feedback, setGame1Feedback] = useState<{ isCorrect: boolean | null; msg: string }>({ isCorrect: null, msg: "" });

  // Game 2: Tebak Gambar States
  const [game2TargetIdx, setGame2TargetIdx] = useState<number>(0);
  const [game2Options, setGame2Options] = useState<number[]>([]);
  const [game2Feedback, setGame2Feedback] = useState<{ isCorrect: boolean | null; msg: string }>({ isCorrect: null, msg: "" });

  // Game 3: Tebalkan Huruf (Drawing Canvas) States
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [brushColor, setBrushColor] = useState<string>("#FFB347"); // default amber
  const [brushSize, setBrushSize] = useState<number>(14);
  const [isCanvasClean, setIsCanvasClean] = useState<boolean>(true);
  const [canvasFeedback, setCanvasFeedback] = useState<string>("");

  // Save score to localStorage
  useEffect(() => {
    localStorage.setItem("pintar_huruf_score", score.toString());
    
    // Check Badge achievements
    const badges: string[] = [];
    if (score >= 20) badges.push("🎖️ Petualang Cilik");
    if (score >= 80) badges.push("🏆 Sahabat Huruf");
    if (score >= 180) badges.push("👑 Pakar Alfabat");
    if (score >= 300) badges.push("✨ Raja/Ratu Membaca");
    setUnlockedBadges(badges);
  }, [score]);

  // Sync mute with Audio Context
  useEffect(() => {
    sfx.isMuted = isMuted;
  }, [isMuted]);

  // Generate a random game round whenever the mode is selected
  useEffect(() => {
    if (mode === "cari") {
      generateGame1Round();
    } else if (mode === "tebak") {
      generateGame2Round();
    } else if (mode === "tulis") {
      initCanvas();
      setCanvasFeedback("");
      setCompanionText("Boni ingin melihat tulisanmu! Yuk, tebalkan huruf di layar menggunakan krayon warna-warni! 🎨");
    } else {
      // Belajar mode - greet and speak automatically when changing index
      const item = ALPHABET_DATA[currentLetterIdx];
      setCompanionText(`Ini huruf ${item.letter}. ${item.letter} untuk ${item.word}! 🐻`);
    }
  }, [mode, currentLetterIdx]);

  // Trigger speech on letter changes in 'Belajar' mode
  const currentItem = ALPHABET_DATA[currentLetterIdx];

  // ==========================================
  // 4. SPEECH SYNTHESIS HELPER
  // ==========================================
  const handleSpeak = (textToSpeak: string, captionText?: string) => {
    if (!("speechSynthesis" in window)) {
      alert("Browser kamu belum mendukung suara. Gunakan Google Chrome terbaru!");
      return;
    }
    
    // Cancel prior speech
    window.speechSynthesis.cancel();
    setTtsSpeaking(true);
    setSpeechTranscript(captionText || textToSpeak);

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = "id-ID";
    
    // Attempt to locate Indonesian Voice
    const voices = window.speechSynthesis.getVoices();
    const indonesianVoice = voices.find(v => 
      v.lang.startsWith("id") || 
      v.lang.includes("id-ID") || 
      v.name.toLowerCase().includes("indonesia")
    );
    
    if (indonesianVoice) {
      utterance.voice = indonesianVoice;
    }
    
    utterance.rate = 0.8;  // Slightly slow & adorable for kids
    utterance.pitch = 1.35; // Cute, cheerful child voice pitch
    
    utterance.onend = () => {
      setTtsSpeaking(false);
      setSpeechTranscript("");
    };

    utterance.onerror = () => {
      setTtsSpeaking(false);
      setSpeechTranscript("");
    };

    window.speechSynthesis.speak(utterance);
  };

  // Speaks current letter details
  const speakCurrentItem = () => {
    const item = ALPHABET_DATA[currentLetterIdx];
    const phrase = `Huruf ${item.letter}... ${item.letter} untuk ${item.word}. ${item.funFact}`;
    handleSpeak(phrase, `${item.letter} untuk ${item.word}!`);
  };

  // Speak companion text
  const speakCompanion = (text: string) => {
    handleSpeak(text, text);
  };

  // Helper to spawn floating reward stars in arbitrary position
  const spawnStars = (e: React.MouseEvent<any> | null, count: number = 6) => {
    const emojis = ["⭐", "✨", "🌟", "🎈", "❤️", "🎯"];
    const newStars: FloatingStar[] = [];
    const clientX = e ? e.clientX : window.innerWidth / 2;
    const clientY = e ? e.clientY : window.innerHeight / 2 - 100;

    for (let i = 0; i < count; i++) {
      newStars.push({
        id: Math.random() + i,
        x: clientX + (Math.random() - 0.5) * 120,
        y: clientY + (Math.random() - 0.5) * 120,
        emoji: emojis[Math.floor(Math.random() * emojis.length)]
      });
    }

    setStars(prev => [...prev, ...newStars]);
    // Clean up stars after animation ends
    setTimeout(() => {
      setStars(prev => prev.filter(st => !newStars.find(n => n.id === st.id)));
    }, 1000);
  };

  // ==========================================
  // 5. GAME 1 LOGIC: CARI HURUF
  // ==========================================
  const generateGame1Round = () => {
    sfx.playPop();
    setGame1Feedback({ isCorrect: null, msg: "" });
    
    // Choose a random letter from data
    const targetItem = ALPHABET_DATA[Math.floor(Math.random() * ALPHABET_DATA.length)];
    const target = targetItem.letter;
    
    // Generate options: 1 correct, 3 random incorrect
    const optionsSet = new Set<string>();
    optionsSet.add(target);
    
    while (optionsSet.size < 4) {
      const randomLetter = ALPHABET_DATA[Math.floor(Math.random() * ALPHABET_DATA.length)].letter;
      optionsSet.add(randomLetter);
    }
    
    const optionsArray = Array.from(optionsSet);
    // Shuffle options array
    optionsArray.sort(() => Math.random() - 0.5);
    
    setGame1TargetLetter(target);
    setGame1Options(optionsArray);

    const question = `Ayo cari Huruf ${target}!`;
    setCompanionText(`Ayo cari dan sentuh Balon Huruf ${target}! Di mana ya? 🎈`);
    handleSpeak(question, `Cari Huruf ${target}!`);
  };

  const handleGame1Answer = (selectedLetter: string, e: React.MouseEvent) => {
    if (game1Feedback.isCorrect !== null) return; // Block double clicking

    if (selectedLetter === game1TargetLetter) {
      sfx.playSuccess();
      spawnStars(e, 8);
      setScore(prev => prev + 10);
      setGame1Feedback({ 
        isCorrect: true, 
        msg: "YEEEY! KAMU BENAR! 🎉 Kamu mendapatkan 10 Bintang!" 
      });
      
      const praises = [
        "Hebat sekali! Kamu pintar sekali!",
        "Luar biasa! Betul, itu huruf yang dicari!",
        "Keren! Kamu berhasil menemukan hurufnya!"
      ];
      const randomPraise = praises[Math.floor(Math.random() * praises.length)];
      setCompanionText(`🐻 Boni berkata: "${randomPraise}"`);
      handleSpeak(randomPraise, "Hebat! Kamu benar!");
    } else {
      sfx.playFail();
      setGame1Feedback({ 
        isCorrect: false, 
        msg: "Ups! Coba lagi ya, jangan menyerah! 💪" 
      });
      setCompanionText(`Boni percaya kamu pasti bisa! Cari Huruf ${game1TargetLetter} ya! 🐻`);
      handleSpeak(`Bukan yang itu sayang, ayo coba lagi mencari huruf ${game1TargetLetter}!`);
    }
  };

  // ==========================================
  // 6. GAME 2 LOGIC: TEBAK GAMBAR
  // ==========================================
  const generateGame2Round = () => {
    sfx.playPop();
    setGame2Feedback({ isCorrect: null, msg: "" });

    // Target index
    const targetIdx = Math.floor(Math.random() * ALPHABET_DATA.length);
    const targetItem = ALPHABET_DATA[targetIdx];

    // Generate options: target index, plus 2 distinct incorrect indexes
    const optionsSet = new Set<number>();
    optionsSet.add(targetIdx);

    while (optionsSet.size < 3) {
      const randomIdx = Math.floor(Math.random() * ALPHABET_DATA.length);
      optionsSet.add(randomIdx);
    }

    const optionsArray = Array.from(optionsSet);
    optionsArray.sort(() => Math.random() - 0.5);

    setGame2TargetIdx(targetIdx);
    setGame2Options(optionsArray);

    const questionText = `Mana benda yang dimulai dengan huruf ${targetItem.letter}?`;
    setCompanionText(`Tolong bantu Boni! Gambar mana yang depannya huruf ${targetItem.letter}? 🤔`);
    handleSpeak(questionText, `Mulai dengan huruf ${targetItem.letter}?`);
  };

  const handleGame2Answer = (selectedIdx: number, e: React.MouseEvent) => {
    if (game2Feedback.isCorrect !== null) return;

    if (selectedIdx === game2TargetIdx) {
      sfx.playSuccess();
      spawnStars(e, 8);
      setScore(prev => prev + 10);
      setGame2Feedback({
        isCorrect: true,
        msg: `HEBAT! Benar sekali, ${ALPHABET_DATA[selectedIdx].word} dimulai dengan huruf ${ALPHABET_DATA[selectedIdx].letter}! 🌟`
      });
      setCompanionText(`Wah! Kamu luar biasa pintar! Dapat 10 Bintang lagi! 🐻🎈`);
      handleSpeak(`Hebat! ${ALPHABET_DATA[selectedIdx].word} memang dimulai dengan huruf ${ALPHABET_DATA[selectedIdx].letter}!`, "Yey, kamu pintar!");
    } else {
      sfx.playFail();
      setGame2Feedback({
        isCorrect: false,
        msg: `Aduh! ${ALPHABET_DATA[selectedIdx].word} dimulai dengan huruf ${ALPHABET_DATA[selectedIdx].letter}. Coba cari yang lain!`
      });
      setCompanionText(`Yuk coba cari gambar lain yang diawali dengan huruf ${ALPHABET_DATA[game2TargetIdx].letter}!`);
      handleSpeak(`Bukan, itu diawali huruf ${ALPHABET_DATA[selectedIdx].letter}. Ayo temukan yang diawali huruf ${ALPHABET_DATA[game2TargetIdx].letter}!`);
    }
  };

  // ==========================================
  // 7. GAME 3 LOGIC: TEBALKAN HURUF (CANVAS)
  // ==========================================
  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear and set standard scale
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setIsCanvasClean(true);
  };

  // Drawing mouse/touch handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setIsDrawing(true);
    setIsCanvasClean(false);
    sfx.playPop();

    const coords = getEventCoords(e, canvas);
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const coords = getEventCoords(e, canvas);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const getEventCoords = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>, 
    canvas: HTMLCanvasElement
  ) => {
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) {
      // Touch events
      if (e.touches.length === 0) return { x: 0, y: 0 };
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    } else {
      // Mouse events
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }
  };

  const handleFinishTracing = (e: React.MouseEvent) => {
    if (isCanvasClean) {
      setCanvasFeedback("Gambar dulu garis tebalanmu sebelum klik selesai! ✍️");
      return;
    }
    sfx.playApplause();
    spawnStars(e, 10);
    setScore(prev => prev + 15);
    setCanvasFeedback("LUAR BIASA! Gambar tebalanmu sungguh rapi dan indah! ⭐ +15 Bintang!");
    setCompanionText("Boni bangga sekali padamu! Tulisanmu sangat bagus, ayo terus menulis huruf! 🐻🎨");
    handleSpeak("Wah, luar biasa! Tulisanmu sungguh rapi dan indah sekali! Hebat!", "Wah, rapi sekali!");
  };

  // Navigate letters in Learn Mode
  const prevLetter = () => {
    sfx.playPop();
    setCurrentLetterIdx(prev => (prev === 0 ? ALPHABET_DATA.length - 1 : prev - 1));
  };

  const nextLetter = () => {
    sfx.playPop();
    setCurrentLetterIdx(prev => (prev === ALPHABET_DATA.length - 1 ? 0 : prev + 1));
  };

  const selectMode = (newMode: "belajar" | "cari" | "tebak" | "tulis") => {
    sfx.playPop();
    setMode(newMode);
  };

  return (
    <div id="app_root" className="min-h-screen bg-[#FEFAF0] font-sans flex items-center justify-center p-2 sm:p-4 md:p-6 text-[#5C4033] relative overflow-hidden selection:bg-[#FFD1A3]">
      
      {/* Dynamic Star Overlay Reward Animations */}
      {stars.map(star => (
        <span
          key={star.id}
          className="absolute z-50 text-4xl pointer-events-none animate-star-float"
          style={{ left: star.x, top: star.y }}
        >
          {star.emoji}
        </span>
      ))}

      {/* Main Responsive Game Board */}
      <div id="game_container" className="w-full max-w-[1024px] bg-white/40 backdrop-blur-md rounded-[32px] sm:rounded-[40px] border-4 border-[#EAD7C1] p-3 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6 shadow-2xl relative">
        
        {/* ==========================================
            A. HEADER SECTION
           ========================================== */}
        <header id="header_section" className="flex flex-col sm:flex-row justify-between items-center gap-3 bg-white/70 backdrop-blur-sm p-4 rounded-[28px] sm:rounded-[32px] border-2 border-[#EAD7C1] shadow-sm">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#FFB347] rounded-2xl flex items-center justify-center shadow-md animate-float-slow">
              <span className="text-2xl sm:text-3xl text-white font-bold font-mono">Abc</span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#5C4033] tracking-wide">Pintar Huruf</h1>
              <p className="text-xs sm:text-sm text-[#8B735B] font-semibold">Petualangan Belajar ABC Anak TK</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
            {/* Score Badge */}
            <div className="flex items-center gap-2 bg-[#FDF2E9] px-4 py-2 rounded-full border border-[#FFD1A3] shadow-inner">
              <span className="text-xl">⭐</span>
              <span className="font-extrabold text-[#D35400] text-sm sm:text-base">{score} Bintang</span>
            </div>

            {/* Badges Earned Container */}
            {unlockedBadges.length > 0 && (
              <div className="hidden md:flex items-center gap-1.5 bg-[#E7F3EF] px-3 py-1.5 rounded-full border border-[#B5D8B1] text-xs font-bold text-[#2D5A27]">
                <Award size={14} />
                <span>{unlockedBadges[unlockedBadges.length - 1].split(" ")[1]}</span>
              </div>
            )}

            {/* Mute Button */}
            <button 
              id="mute_toggle"
              onClick={() => {
                sfx.playPop();
                setIsMuted(!isMuted);
              }}
              title={isMuted ? "Suara Mati" : "Suara Aktif"}
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all shadow-md border-2 border-white ${isMuted ? 'bg-red-200 text-red-600' : 'bg-[#B5D8B1] text-[#2D5A27]'}`}
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          </div>
        </header>

        {/* ==========================================
            B. MAIN ACTIVITY AREA & SIDE PANEL
           ========================================== */}
        <main id="main_activity" className="flex-1 flex flex-col lg:flex-row gap-4 sm:gap-6">
          
          {/* Card Aktivitas Utama (Left Panel) */}
          <div id="primary_panel" className="flex-1 min-h-[380px] sm:min-h-[440px] bg-white rounded-[32px] sm:rounded-[40px] shadow-lg border-4 border-[#B5D8B1] flex flex-col p-4 sm:p-6 md:p-8 relative overflow-hidden transition-all">
            
            {/* Background design elements */}
            <div className="absolute -top-10 -right-10 w-36 h-36 bg-[#B5D8B1]/20 rounded-full pointer-events-none"></div>
            <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-[#FFD1A3]/30 rounded-full pointer-events-none"></div>

            {/* --------------------------------------
                MODE 1: BELAJAR HURUF (EXPLO)
               -------------------------------------- */}
            {mode === "belajar" && (
              <div id="mode_belajar" className="flex-1 flex flex-col items-center justify-between text-center animate-pop-in">
                <span className="text-xs uppercase font-bold text-[#8B735B] tracking-widest bg-[#F9F4EF] px-3 py-1 rounded-full border border-[#EAD7C1] mb-2">
                  Kenali Huruf ke-{currentLetterIdx + 1}
                </span>

                <div className="flex-1 flex flex-col items-center justify-center my-4">
                  {/* Huge visual display of Letter */}
                  <h2 
                    onClick={speakCurrentItem}
                    className="text-9xl sm:text-[150px] md:text-[180px] font-black text-[#5C4033] leading-none select-none hover:scale-105 transition-transform duration-200 cursor-pointer drop-shadow-sm filter flex items-baseline gap-2 justify-center"
                  >
                    <span>{currentItem.letter}</span>
                    <span className="text-5xl sm:text-7xl text-[#8B735B] font-bold">{currentItem.letter.toLowerCase()}</span>
                  </h2>

                  {/* Word-Object card helper with Syllables spelling */}
                  <div className="mt-4 sm:mt-6 bg-[#F9F4EF] px-6 sm:px-10 py-3 sm:py-5 rounded-2xl sm:rounded-3xl border-2 border-dashed border-[#8B735B] flex flex-col items-center shadow-inner relative group cursor-pointer hover:border-[#FFB347] transition-all" onClick={speakCurrentItem}>
                    <div className="text-5xl sm:text-6xl mb-2 sm:mb-3 transform group-hover:scale-125 transition-transform">{currentItem.emoji}</div>
                    <div className="text-xl sm:text-2xl font-black text-[#5C4033] tracking-widest uppercase mb-1">{currentItem.word}</div>
                    <div className="text-xs sm:text-sm font-bold text-[#8B735B] bg-white px-3 py-1 rounded-full">{currentItem.syllables}</div>
                  </div>
                </div>

                <div className="w-full max-w-md">
                  {/* Speaking Wave Indicator */}
                  {ttsSpeaking && (
                    <div className="flex items-center justify-center gap-1.5 mb-2 text-xs font-bold text-[#FFB347]">
                      <span className="w-1.5 h-3 bg-[#FFB347] rounded-full animate-pulse"></span>
                      <span className="w-1.5 h-4.5 bg-[#FFB347] rounded-full animate-pulse delay-75"></span>
                      <span className="w-1.5 h-3 bg-[#FFB347] rounded-full animate-pulse delay-150"></span>
                      <span className="ml-1">Boni sedang berbicara...</span>
                    </div>
                  )}

                  {/* Play speech button */}
                  <button
                    id="speak_letter_btn"
                    onClick={speakCurrentItem}
                    className="w-full flex items-center justify-center gap-3 bg-[#FFB347] active:scale-95 hover:bg-[#FFA524] transition-all text-white px-6 py-3.5 rounded-2xl shadow-md border-b-4 border-[#E67E22] font-black uppercase text-base sm:text-lg tracking-wider"
                  >
                    <Volume2 size={24} className="animate-bounce" />
                    <span>Dengarkan Suara</span>
                  </button>
                </div>
              </div>
            )}

            {/* --------------------------------------
                MODE 2: CARI HURUF GAME
               -------------------------------------- */}
            {mode === "cari" && (
              <div id="mode_cari" className="flex-1 flex flex-col justify-between items-center text-center animate-pop-in">
                <div className="text-center">
                  <span className="text-xs uppercase font-extrabold text-[#D35400] bg-[#FDF2E9] border border-[#FFD1A3] px-3 py-1 rounded-full">
                    Tantangan Boni: Cari Huruf!
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#5C4033] mt-3">
                    Mana Balon Huruf <span className="text-4xl sm:text-5xl text-[#FFB347] inline-block font-mono bg-[#FEFAF0] px-3.5 py-1 rounded-2xl border-2 border-[#EAD7C1] ml-1">{game1TargetLetter}</span> ?
                  </h2>
                </div>

                {/* Grid of floating balloon choices */}
                <div className="grid grid-cols-2 gap-4 sm:gap-6 my-6 w-full max-w-md">
                  {game1Options.map((option, idx) => {
                    // balloon style variables for children
                    const colors = [
                      "bg-[#FFD1A3] border-[#FFB347] hover:bg-[#FFC085]", 
                      "bg-[#BDE0FE] border-[#A2D2FF] hover:bg-[#A9D6FF]", 
                      "bg-[#FFC8DD] border-[#FFAFCC] hover:bg-[#FFB9D4]", 
                      "bg-[#C1E1C1] border-[#B5D8B1] hover:bg-[#AED9AE]"
                    ];
                    const balloonColor = colors[idx % colors.length];
                    
                    return (
                      <button
                        key={option + idx}
                        onClick={(e) => handleGame1Answer(option, e)}
                        disabled={game1Feedback.isCorrect !== null}
                        className={`aspect-square sm:h-36 rounded-full border-4 ${balloonColor} flex flex-col items-center justify-center text-5xl sm:text-6xl font-black text-[#5C4033] shadow-lg active:scale-90 transition-transform relative cursor-pointer outline-none select-none`}
                      >
                        {/* Balloon string visual */}
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-6 bg-[#8B735B]/30 rounded-full"></div>
                        <span className="font-mono">{option}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Feedback Panel */}
                <div className="w-full max-w-md">
                  {game1Feedback.isCorrect !== null ? (
                    <div className="animate-pop-in">
                      <p className={`text-base sm:text-lg font-black mb-3 ${game1Feedback.isCorrect ? 'text-green-600' : 'text-red-500'}`}>
                        {game1Feedback.msg}
                      </p>
                      <button
                        onClick={generateGame1Round}
                        className="w-full bg-[#B5D8B1] hover:bg-[#9DCFA7] text-[#2D5A27] font-black uppercase text-sm sm:text-base py-3 rounded-xl border-b-4 border-[#8EB489] transition-all"
                      >
                        {game1Feedback.isCorrect ? "Huruf Selanjutnya! ➡️" : "Coba Huruf Lain! 🔄"}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleSpeak(`Mana huruf ${game1TargetLetter}? Ayo sentuh balon huruf ${game1TargetLetter}!`)}
                      className="text-xs font-bold text-[#8B735B] hover:text-[#5C4033] flex items-center justify-center gap-1.5 mx-auto bg-[#F9F4EF] py-1.5 px-4 rounded-full border border-[#EAD7C1]"
                    >
                      <Volume2 size={14} />
                      Ulangi Petunjuk Suara
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* --------------------------------------
                MODE 3: TEBAK GAMBAR GAME
               -------------------------------------- */}
            {mode === "tebak" && (
              <div id="mode_tebak" className="flex-1 flex flex-col justify-between items-center text-center animate-pop-in">
                <div className="text-center">
                  <span className="text-xs uppercase font-extrabold text-[#2D5A27] bg-[#E7F3EF] border border-[#B5D8B1] px-3 py-1 rounded-full">
                    Tebak Gambar Pintar
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#5C4033] mt-3">
                    Mana yang dimulai huruf <span className="text-3xl sm:text-4xl text-[#D35400] font-mono bg-[#FDF2E9] px-3 py-0.5 rounded-xl border border-[#FFD1A3] ml-1">{ALPHABET_DATA[game2TargetIdx].letter}</span>?
                  </h2>
                </div>

                {/* Large visual options with cute animations */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 my-5 w-full">
                  {game2Options.map((optIdx) => {
                    const optionItem = ALPHABET_DATA[optIdx];
                    const isTarget = optIdx === game2TargetIdx;
                    
                    let bgBorderClass = "bg-white border-[#EAD7C1] hover:border-[#FFB347] hover:bg-[#FEFAF0]";
                    if (game2Feedback.isCorrect !== null) {
                      if (isTarget) {
                        bgBorderClass = "bg-green-50 border-green-500 text-green-700 shadow-green-100";
                      } else {
                        bgBorderClass = "bg-red-50 border-red-300 opacity-60 text-red-700";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={(e) => handleGame2Answer(optIdx, e)}
                        disabled={game2Feedback.isCorrect !== null}
                        className={`p-4 sm:p-5 rounded-2xl border-3 ${bgBorderClass} flex flex-col items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 shadow-md`}
                      >
                        <span className="text-6xl sm:text-7xl transform hover:scale-110 transition-transform duration-150">
                          {optionItem.emoji}
                        </span>
                        <span className="font-extrabold text-base sm:text-lg tracking-wide uppercase">
                          {optionItem.word}
                        </span>
                        <span className="text-xs text-[#8B735B] font-bold bg-[#F9F4EF] px-2 py-0.5 rounded-full border border-[#EAD7C1]">
                          Awalan: {optionItem.letter}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Feedback controller */}
                <div className="w-full max-w-md">
                  {game2Feedback.isCorrect !== null ? (
                    <div className="animate-pop-in">
                      <p className={`text-sm sm:text-base font-extrabold mb-3 ${game2Feedback.isCorrect ? 'text-green-600' : 'text-red-500'}`}>
                        {game2Feedback.msg}
                      </p>
                      <button
                        onClick={generateGame2Round}
                        className="w-full bg-[#B5D8B1] hover:bg-[#9DCFA7] text-[#2D5A27] font-black uppercase text-sm py-2.5 rounded-xl border-b-4 border-[#8EB489] transition-all"
                      >
                        Tebak Lagi! ➡️
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleSpeak(`Mana gambar benda yang depannya huruf ${ALPHABET_DATA[game2TargetIdx].letter}?`)}
                      className="text-xs font-bold text-[#8B735B] hover:text-[#5C4033] flex items-center justify-center gap-1.5 mx-auto bg-[#F9F4EF] py-1.5 px-4 rounded-full border border-[#EAD7C1]"
                    >
                      <Volume2 size={14} />
                      Ulangi Petunjuk Suara
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* --------------------------------------
                MODE 4: TEBALKAN HURUF (DRAWING)
               -------------------------------------- */}
            {mode === "tulis" && (
              <div id="mode_tulis" className="flex-1 flex flex-col justify-between items-center animate-pop-in">
                <div className="w-full flex justify-between items-center mb-1">
                  <span className="text-xs uppercase font-extrabold text-[#D35400] bg-[#FDF2E9] border border-[#FFD1A3] px-3 py-1 rounded-full">
                    Krayon & Tracing Huruf
                  </span>
                  <button
                    onClick={initCanvas}
                    className="flex items-center gap-1 text-xs font-bold text-[#8B735B] hover:text-[#5C4033] bg-[#F9F4EF] py-1 px-3 rounded-full border border-[#EAD7C1] transition-all active:scale-95"
                  >
                    <RotateCcw size={12} />
                    Hapus Semua
                  </button>
                </div>

                {/* Drawing board canvas container */}
                <div className="relative w-full max-w-lg bg-[#FAF6F0] rounded-2xl border-4 border-dashed border-[#8B735B]/40 my-3 flex items-center justify-center overflow-hidden aspect-video">
                  
                  {/* Backdrop template text for kindergarteners to trace */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                    <span className="text-[130px] sm:text-[160px] md:text-[180px] font-mono font-black tracking-widest text-[#5C4033]/8 italic border-b-4 border-dashed border-[#5C4033]/8">
                      {ALPHABET_DATA[currentLetterIdx].letter}
                      {ALPHABET_DATA[currentLetterIdx].letter.toLowerCase()}
                    </span>
                  </div>

                  {/* HTML5 Canvas on top of the trace pattern */}
                  <canvas
                    ref={canvasRef}
                    width={480}
                    height={270}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                    className="absolute inset-0 w-full h-full cursor-crosshair"
                  />
                  
                  {/* Visual Tip */}
                  {isCanvasClean && (
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#5C4033]/70 text-white text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full pointer-events-none animate-bounce">
                      Sentuh dan tebalkan huruf di atas dengan krayon! 👇
                    </div>
                  )}
                </div>

                {/* Drawing Toolkit panel */}
                <div className="w-full flex flex-col gap-3">
                  <div className="flex justify-between items-center gap-3 bg-[#F9F4EF] p-2 rounded-xl border border-[#EAD7C1] flex-wrap">
                    
                    {/* Crayon Colors */}
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <span className="text-xs font-bold text-[#8B735B]">Krayon:</span>
                      {[
                        { color: "#FF5E5E", name: "Merah" },
                        { color: "#3B82F6", name: "Biru" },
                        { color: "#10B981", name: "Hijau" },
                        { color: "#FFB347", name: "Oranye" },
                        { color: "#A855F7", name: "Ungu" },
                        { color: "#5C4033", name: "Cokelat" }
                      ].map((item) => (
                        <button
                          key={item.color}
                          onClick={() => {
                            sfx.playPop();
                            setBrushColor(item.color);
                          }}
                          style={{ backgroundColor: item.color }}
                          title={item.name}
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 cursor-pointer transition-all ${brushColor === item.color ? 'border-[#5C4033] scale-115 ring-2 ring-[#FFD1A3]' : 'border-white hover:scale-105'}`}
                        />
                      ))}
                    </div>

                    {/* Brush Size Picker */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#8B735B]">Ukuran:</span>
                      <button
                        onClick={() => {
                          sfx.playPop();
                          setBrushSize(8);
                        }}
                        className={`px-2 py-0.5 rounded text-xs font-bold border transition-all ${brushSize === 8 ? 'bg-[#5C4033] text-white' : 'bg-white text-[#5C4033]'}`}
                      >
                        Kecil
                      </button>
                      <button
                        onClick={() => {
                          sfx.playPop();
                          setBrushSize(14);
                        }}
                        className={`px-2 py-0.5 rounded text-xs font-bold border transition-all ${brushSize === 14 ? 'bg-[#5C4033] text-white' : 'bg-white text-[#5C4033]'}`}
                      >
                        Sedang
                      </button>
                      <button
                        onClick={() => {
                          sfx.playPop();
                          setBrushSize(22);
                        }}
                        className={`px-2 py-0.5 rounded text-xs font-bold border transition-all ${brushSize === 22 ? 'bg-[#5C4033] text-white' : 'bg-white text-[#5C4033]'}`}
                      >
                        Besar
                      </button>
                    </div>
                  </div>

                  {/* Submission and Feedback of tracing */}
                  {canvasFeedback ? (
                    <div className="animate-pop-in bg-[#E7F3EF] p-2.5 rounded-xl border border-[#B5D8B1] flex flex-col sm:flex-row items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-extrabold text-[#2D5A27]">{canvasFeedback}</span>
                      <button
                        onClick={() => {
                          sfx.playPop();
                          setCanvasFeedback("");
                          initCanvas();
                        }}
                        className="bg-white text-xs font-bold text-[#2D5A27] px-3 py-1.5 rounded-lg border border-[#B5D8B1]"
                      >
                        Coba Tulis Lagi! 🔄
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handleFinishTracing}
                      className="w-full flex items-center justify-center gap-2 bg-[#B5D8B1] hover:bg-[#9DCFA7] transition-all text-white py-3 rounded-xl border-b-4 border-[#8EB489] font-black uppercase tracking-wider text-sm sm:text-base"
                    >
                      <CheckCircle size={18} />
                      <span>Selesai Menebalkan! Lihat Nilai Boni ⭐</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Panel Samping (Right Panel): Menu Game & Boni si Beruang */}
          <div id="side_panel" className="w-full lg:w-[320px] flex flex-col gap-4 sm:gap-6">
            
            {/* 1. Menu Permainan Box */}
            <div className="bg-[#E7F3EF] p-4 sm:p-5 rounded-[28px] sm:rounded-[32px] border-2 border-[#B5D8B1] shadow-sm flex-1">
              <h3 className="text-[#2D5A27] font-black text-lg mb-3.5 flex items-center gap-2">
                <span>🎮</span> Main & Belajar Yuk!
              </h3>
              
              <div className="grid grid-cols-1 gap-2.5">
                {/* Mode 1: Explorer */}
                <button
                  id="btn_mode_belajar"
                  onClick={() => selectMode("belajar")}
                  className={`w-full text-left p-3.5 rounded-2xl flex items-center gap-3.5 transition-all duration-150 relative overflow-hidden ${
                    mode === "belajar"
                      ? "bg-white border-2 border-[#FFB347] shadow-md scale-102"
                      : "bg-white/80 hover:bg-white border border-[#C1E1C1]"
                  }`}
                >
                  <div className="w-10 h-10 bg-[#FFD1A3] rounded-xl flex items-center justify-center text-xl">📖</div>
                  <div>
                    <div className="font-extrabold text-sm text-[#5C4033]">Kenali Huruf A-Z</div>
                    <div className="text-[10px] text-[#8B735B] font-medium">Buku panduan suara bergambar</div>
                  </div>
                  {mode === "belajar" && <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xl">⭐</div>}
                </button>

                {/* Mode 2: Cari Huruf */}
                <button
                  id="btn_mode_cari"
                  onClick={() => selectMode("cari")}
                  className={`w-full text-left p-3.5 rounded-2xl flex items-center gap-3.5 transition-all duration-150 relative overflow-hidden ${
                    mode === "cari"
                      ? "bg-white border-2 border-[#FFB347] shadow-md scale-102"
                      : "bg-white/80 hover:bg-white border border-[#C1E1C1]"
                  }`}
                >
                  <div className="w-10 h-10 bg-[#BDE0FE] rounded-xl flex items-center justify-center text-xl">🎈</div>
                  <div>
                    <div className="font-extrabold text-sm text-[#5C4033]">Cari Balon Huruf</div>
                    <div className="text-[10px] text-[#8B735B] font-medium">Temukan huruf yang dicari Boni</div>
                  </div>
                  {mode === "cari" && <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xl">⭐</div>}
                </button>

                {/* Mode 3: Tebak Gambar */}
                <button
                  id="btn_mode_tebak"
                  onClick={() => selectMode("tebak")}
                  className={`w-full text-left p-3.5 rounded-2xl flex items-center gap-3.5 transition-all duration-150 relative overflow-hidden ${
                    mode === "tebak"
                      ? "bg-white border-2 border-[#FFB347] shadow-md scale-102"
                      : "bg-white/80 hover:bg-white border border-[#C1E1C1]"
                  }`}
                >
                  <div className="w-10 h-10 bg-[#FFC8DD] rounded-xl flex items-center justify-center text-xl">🧩</div>
                  <div>
                    <div className="font-extrabold text-sm text-[#5C4033]">Tebak Gambar Anak</div>
                    <div className="text-[10px] text-[#8B735B] font-medium">Cari gambar berawalan huruf</div>
                  </div>
                  {mode === "tebak" && <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xl">⭐</div>}
                </button>

                {/* Mode 4: Tulis/Tracing */}
                <button
                  id="btn_mode_tulis"
                  onClick={() => selectMode("tulis")}
                  className={`w-full text-left p-3.5 rounded-2xl flex items-center gap-3.5 transition-all duration-150 relative overflow-hidden ${
                    mode === "tulis"
                      ? "bg-white border-2 border-[#FFB347] shadow-md scale-102"
                      : "bg-white/80 hover:bg-white border border-[#C1E1C1]"
                  }`}
                >
                  <div className="w-10 h-10 bg-[#E7F3EF] rounded-xl flex items-center justify-center text-xl">✍️</div>
                  <div>
                    <div className="font-extrabold text-sm text-[#5C4033]">Tebalkan Huruf A-Z</div>
                    <div className="text-[10px] text-[#8B735B] font-medium">Belajar menulis pakai krayon</div>
                  </div>
                  {mode === "tulis" && <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xl">⭐</div>}
                </button>
              </div>
            </div>

            {/* 2. Boni si Beruang Companion Guidance Card */}
            <div className="bg-[#A2D2FF] p-5 rounded-[28px] sm:rounded-[32px] text-white flex flex-col items-center justify-center text-center shadow-md border-2 border-white/60 relative overflow-hidden">
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-white/15 rounded-full pointer-events-none"></div>
              
              <span className="text-5xl sm:text-6xl mb-2.5 animate-float-slow cursor-pointer" onClick={() => speakCompanion(companionText)}>
                🐻
              </span>
              
              <div className="bg-white/95 text-[#5C4033] px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold shadow-inner relative z-10 w-full min-h-[64px] flex items-center justify-center leading-relaxed">
                "{companionText}"
              </div>

              {speechTranscript && (
                <div className="mt-2 text-[10px] bg-black/10 px-2 py-0.5 rounded-full text-white/90">
                  🔊 "{speechTranscript}"
                </div>
              )}
            </div>
          </div>
        </main>

        {/* ==========================================
            C. BOTTOM NAVIGATION / PROGRESS CONTROLLER
           ========================================== */}
        <footer id="footer_section" className="h-auto md:h-24 flex flex-col md:flex-row items-center justify-between gap-4 p-4 md:px-6 bg-white/50 backdrop-blur-md rounded-[28px] sm:rounded-[32px] border-2 border-[#EAD7C1] shadow-sm">
          
          {/* Previous Letter Button */}
          <button 
            id="prev_letter_btn"
            onClick={prevLetter}
            className="w-full md:w-20 h-14 md:h-16 bg-white hover:bg-[#F9F4EF] active:scale-95 rounded-2xl border-b-4 border-[#DCD0C0] text-3xl flex items-center justify-center shadow-md cursor-pointer transition-all shrink-0"
            title="Huruf Sebelumnya"
          >
            ⬅️
          </button>
          
          {/* Learning Progress Track bar */}
          <div className="w-full flex-1 md:px-8">
            <div className="flex justify-between mb-1.5 text-xs font-black text-[#8B735B] uppercase tracking-wider">
              <span>Progres Belajar</span>
              <span className="bg-[#B5D8B1] text-white px-2.5 py-0.5 rounded-full text-[10px]">
                {currentLetterIdx + 1} dari 26 Huruf
              </span>
            </div>
            
            {/* Dynamic progress bar tracking A-Z learning */}
            <div className="w-full h-5 bg-[#EAD7C1]/60 rounded-full overflow-hidden p-0.5 border border-[#EAD7C1] shadow-inner relative">
              <div 
                className="h-full bg-gradient-to-r from-[#B5D8B1] to-[#9CD097] rounded-full flex justify-end items-center transition-all duration-300 shadow-md"
                style={{ width: `${((currentLetterIdx + 1) / 26) * 100}%` }}
              >
                <div className="w-3.5 h-3.5 bg-white rounded-full mr-0.5 shadow-sm animate-pulse"></div>
              </div>
            </div>

            {/* A-Z Mini Quick-Select letters grid */}
            <div className="hidden sm:flex gap-1 justify-between mt-2.5">
              {ALPHABET_DATA.map((item, index) => (
                <button
                  key={item.letter}
                  onClick={() => {
                    sfx.playPop();
                    setCurrentLetterIdx(index);
                  }}
                  className={`w-5 h-5 text-[10px] font-extrabold rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    index === currentLetterIdx
                      ? "bg-[#FFB347] text-white scale-120 border border-white"
                      : "bg-[#F9F4EF] text-[#8B735B] hover:bg-[#EAD7C1]"
                  }`}
                >
                  {item.letter}
                </button>
              ))}
            </div>
          </div>

          {/* Next Letter Button */}
          <button 
            id="next_letter_btn"
            onClick={nextLetter}
            className="w-full md:w-20 h-14 md:h-16 bg-[#B5D8B1] hover:bg-[#9DCFA7] active:scale-95 rounded-2xl border-b-4 border-[#8EB489] text-3xl flex items-center justify-center text-white shadow-md cursor-pointer transition-all shrink-0"
            title="Huruf Selanjutnya"
          >
            ➡️
          </button>
        </footer>

      </div>
    </div>
  );
}
