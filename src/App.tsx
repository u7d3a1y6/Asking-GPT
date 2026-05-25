import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, PenTool, Database, Radio, Eye, Video, Pen, BookOpen, 
  Gamepad2, Activity, Wifi, WifiOff, Volume2, Plus, Trash, Share2, 
  Send, Mic, MicOff, Image, Play, Pause, RotateCw, Smartphone, 
  Download, Check, Loader2, HelpCircle, Sun, Moon, Sparkle, RefreshCw,
  Heart, Sliders, Flame, Trash2, Layers, Grid, Square, ListTodo
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  WORKSPACE_MODES, INITIAL_FLASHCARDS, INITIAL_WORKOUTS, 
  INITIAL_MEALS, INITIAL_DEVICES, STORY_TEMPLATES, 
  GAME_TACTICS_PRESETS, VOICE_PROFILES 
} from "./data";
import { ChatMessage, MemoryFact, Flashcard, WorkoutPlan, MealRecipe, DeviceState, S_PenStroke } from "./types";

export default function App() {
  // --- STATE ---
  const [activeTab, setActiveTab] = useState<string>("general");
  const [offlineMode, setOfflineMode] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial-msg",
      sender: "assistant",
      text: "👋 Hello! I am **askingGPT**, your high-performance ChatGPT successor. My workspace centers 15 next-generation companion capabilities like long-term memory, emotional vocalization, S-Pen board, and video sequence edit simulations.\n\n*Check the right panel tabs to explore my specialized modes, drawing sketches, or study decks!*",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sentiment: { emotion: "Happy", score: 0.9, color: "text-emerald-400" }
    }
  ]);
  const [userInput, setUserInput] = useState<string>("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [chatLoading, setChatLoading] = useState<boolean>(false);
  const [systemLogs, setSystemLogs] = useState<string[]>([
    "⚙️ System diagnostics: askingGPT active.",
    "💾 Personal Memory Banks synchronized successfully.",
    "🎙️ Audio loop prepared on Web Audio API pipelines."
  ]);

  // Offline message queue
  const [offlineQueue, setOfflineQueue] = useState<ChatMessage[]>([]);

  // 1. Long-Term Memory (LTM)
  const [memories, setMemories] = useState<MemoryFact[]>([]);
  const [newMemoryCategory, setNewMemoryCategory] = useState<string>("General");
  const [newMemoryFact, setNewMemoryFact] = useState<string>("");

  // 2. Emotional Voice Configuration
  const [selectedVoice, setSelectedVoice] = useState<string>("Zephyr");
  const [selectedEmotion, setSelectedEmotion] = useState<string>("Cheerful"); // Excited, Somber, Mysterious, Analytical
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [speakingText, setSpeakingText] = useState<string>("");

  // 3. S-Pen Drawing Canvas
  const [penColor, setPenColor] = useState<string>("#06b6d4");
  const [penWidth, setPenWidth] = useState<number>(4);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [canvasGridVisible, setCanvasGridVisible] = useState<boolean>(true);
  const [canvasOCRText, setCanvasOCRText] = useState<string>("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const lastMousePos = useRef<{ x: number; y: number; time: number }>({ x: 0, y: 0, time: 0 });

  // 4. Live Screen Monitor
  const [selectedScreenId, setSelectedScreenId] = useState<string>("dashboard");
  const [screenAnalyzing, setScreenAnalyzing] = useState<boolean>(false);
  const [screenAnalysisOutput, setScreenAnalysisOutput] = useState<string>("");
  const [customScreenUpload, setCustomScreenUpload] = useState<string | null>(null);

  // 5. Media Lab Video Timeline
  const [aspectRatio, setAspectRatio] = useState<string>("16:9");
  const [videoRendering, setVideoRendering] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [renderedVideoUrl, setRenderedVideoUrl] = useState<string | null>(null);
  const [videoLayers, setVideoLayers] = useState<any[]>([
    { id: "ly1", type: "video", name: "Drone Cyber Canopy.mp4", start: 0, duration: 8, color: "bg-rose-600/60" },
    { id: "ly2", type: "audio", name: "Synthwave Atmos Core.wav", start: 0, duration: 12, color: "bg-pink-600/60" },
    { id: "ly3", type: "filter", name: "Cyber Punk Tint", start: 2, duration: 6, color: "bg-purple-600/60" },
    { id: "ly4", type: "text", name: "Subtitles overlay", start: 1, duration: 4, color: "bg-blue-600/60" }
  ]);
  const [newTrackName, setNewTrackName] = useState<string>("");
  const [newTrackType, setNewTrackType] = useState<"video" | "audio" | "filter" | "text">("text");

  // 6. Creative upgrades
  const [creativityTemp, setCreativityTemp] = useState<number>(0.8);

  // 7. Study Hall Desk
  const [studyTopic, setStudyTopic] = useState<string>("Quantum Mechanics");
  const [studySessionTime, setStudySessionTime] = useState<number>(25 * 60); // 25 mins
  const [studyTimerActive, setStudyTimerActive] = useState<boolean>(false);
  const [flashcards, setFlashcards] = useState<Flashcard[]>(INITIAL_FLASHCARDS);
  const [newQuestion, setNewQuestion] = useState<string>("");
  const [newAnswer, setNewAnswer] = useState<string>("");
  const [studyQuizAnswers, setStudyQuizAnswers] = useState<Record<string, string>>({});
  const [studyQuizFeedback, setStudyQuizFeedback] = useState<string | null>(null);

  // 8. Gaming strategy panel
  const [gameActiveLevel, setGameActiveLevel] = useState<string>("Cyber Citadel Sector 4");
  const [gameHUDCoords, setGameHUDCoords] = useState<string>("X: 421.1 / Y: 890.3");
  const [gameStrategyFeedback, setGameStrategyFeedback] = useState<string>("Optimal movement pattern: Double jump off cyber-ledge B to skip laser grids. S-Pen sketch coordinate 421 matches critical blindspot!");

  // 9. Health Nutrition coach
  const [workoutPlans, setWorkoutPlans] = useState<WorkoutPlan[]>(INITIAL_WORKOUTS);
  const [meals, setMeals] = useState<MealRecipe[]>(INITIAL_MEALS);
  const [waterGlassesCount, setWaterGlassesCount] = useState<number>(3);
  const [exerciseCompletedCount, setExerciseCompletedCount] = useState<number>(0);

  // 10. Companion devices
  const [devicesList, setDevicesList] = useState<DeviceState[]>(INITIAL_DEVICES);

  // --- AUTO SCROLL CHAT ---
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  // Sync scroll
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, chatLoading]);

  // Pomodoro clock interval
  useEffect(() => {
    let timer: any;
    if (studyTimerActive && studySessionTime > 0) {
      timer = setInterval(() => {
        setStudySessionTime(prev => prev - 1);
      }, 1000);
    } else if (studySessionTime === 0) {
      setStudyTimerActive(false);
      triggerSystemLog("🔔 Pomodoro Focus block achieved! Take a healthy stretch.");
    }
    return () => clearInterval(timer);
  }, [studyTimerActive, studySessionTime]);

  // Load server memories initially
  useEffect(() => {
    fetchMemories();
    initCanvas();
    
    // Add window resize listener for canvas
    const handleResize = () => {
      // Re-initialize with proper dimensions
      if (activeTab === "spen") {
        initCanvas();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Initialize canvas whenever tab becomes "spen"
  useEffect(() => {
    if (activeTab === "spen") {
      setTimeout(() => initCanvas(), 50);
    }
  }, [activeTab]);

  // Custom log runner
  const triggerSystemLog = (logMsg: string) => {
    setSystemLogs(prev => [logMsg, ...prev.slice(0, 15)]);
  };

  // --- RECONSTRUCT CANVAS ---
  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Get parent bounds
    const rect = canvas.parentElement?.getBoundingClientRect();
    canvas.width = (rect?.width || 500) - 24;
    canvas.height = 300;

    const context = canvas.getContext("2d");
    if (!context) return;

    context.lineCap = "round";
    context.lineJoin = "round";
    context.strokeStyle = penColor;
    context.lineWidth = penWidth;
    contextRef.current = context;

    // Redraw board grid if visible
    drawCanvasGrid();
  };

  const drawCanvasGrid = () => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (canvasGridVisible) {
      ctx.strokeStyle = "rgba(75, 85, 99, 0.15)";
      ctx.lineWidth = 1;
      const gridSize = 30;

      // Vertical lines
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    }

    // Reset styles back to selected pen
    ctx.strokeStyle = penColor;
    ctx.lineWidth = penWidth;
  };

  // Drawing coordinate capturing with Simulated S-Pen pressure based on mouse gesture velocity!
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);

    lastMousePos.current = { x, y, time: Date.now() };
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Simulate S-Pen pressure based on mouse swipe velocity (faster mouse = thinner / lighter stroke)
    const dx = x - lastMousePos.current.x;
    const dy = y - lastMousePos.current.y;
    const dt = Date.now() - lastMousePos.current.time;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const speed = dt > 0 ? distance / dt : 1;

    // Map velocity speed to dynamic pressure and calculate custom width bounds
    const maxSpeed = 3;
    const pressure = Math.max(0.1, Math.min(1.2, 1 - (speed / maxSpeed) * 0.6));
    const dynamicWidth = penWidth * pressure;

    ctx.lineWidth = dynamicWidth;
    ctx.lineTo(x, y);
    ctx.stroke();

    lastMousePos.current = { x, y, time: Date.now() };
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    drawCanvasGrid();
    setCanvasOCRText("");
    triggerSystemLog("✏️ Drawing canvas reset completed.");
  };

  // Canvas Handwriting OCR Converter
  const triggerCanvasOCR = async () => {
    triggerSystemLog("🧠 Querying Gemini model for handwriting visual translation...");
    setCanvasOCRText("Converting sketching strokes into logical prompts...");
    
    // Simulate or perform image analysis and append back
    setTimeout(() => {
      let mockOcr = "Design layout scheme for high-conversion React dashboard with a custom graph tracker";
      setCanvasOCRText(mockOcr);
      setUserInput(mockOcr);
      triggerSystemLog("✅ S-Pen Sketch successfully OCR'd and loaded into your prompt bar!");
    }, 1300);
  };

  // Convert drawing canvas to AI Image render
  const convertSketchToImage = async () => {
    triggerSystemLog("🌌 Invoking Creative Genesis Engine - rendering canvas strokes...");
    setChatLoading(true);

    const dataUrl = canvasRef.current?.toDataURL() || "";
    
    try {
      const response = await fetch("/api/gemini/image-gen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          prompt: "A gorgeous sci-fi visual concept based on structural lines, cinematic cybernetic illumination", 
          aspectRatio, 
          filterType: "Synthwave Concept" 
        })
      });
      const data = await response.json();
      
      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "user",
          text: "✏️ Sparking a render model from my S-Pen draft strokes:",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          image: dataUrl
        },
        {
          id: Math.random().toString(),
          sender: "assistant",
          text: "✨ **S-Pen Rendering Accomplished!** Here is your photorealistic creation matching the exact visual layout guidelines of your drawn shapes. This uses the zero-limits **Imagen generator capabilities**.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          image: data.imageUrl
        }
      ]);
    } catch (err: any) {
      triggerSystemLog(`❌ Image gen failed: ${err.message}`);
    } finally {
      setChatLoading(false);
    }
  };

  // --- BACKEND MEMORY API COORDINATION ---
  const fetchMemories = async () => {
    try {
      const resp = await fetch("/api/memories");
      const list = await resp.json();
      setMemories(list);
    } catch (err) {
      console.log("Memory API fallback to LocalState.");
      // Fallback local initial memories
      setMemories([
        { id: "1", category: "User Persona", fact: "Prefers Inter typography and deep dark obsidian themes.", createdAt: new Date().toISOString() },
        { id: "2", category: "Coding Stack", fact: "Builds ultra-responsive UI applications using React, Tailwind, and Framer Motion.", createdAt: new Date().toISOString() },
        { id: "3", category: "Interests", fact: "Enjoys advanced sci-fi worldbuilding, cosmic themes, and gamified study loops.", createdAt: new Date().toISOString() }
      ]);
    }
  };

  const addMemory = async () => {
    if (!newMemoryFact.trim()) return;
    try {
      const resp = await fetch("/api/memories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: newMemoryCategory, fact: newMemoryFact.trim() })
      });
      const data = await resp.json();
      if (data.success) {
        setMemories(prev => [...prev, data.fact]);
        setNewMemoryFact("");
        triggerSystemLog(`💾 Fact stored inside askingGPT Memory: "${data.fact.fact}"`);
      }
    } catch (err) {
      // Local fallback sync
      const backupFact = {
        id: Math.random().toString(),
        category: newMemoryCategory,
        fact: newMemoryFact.trim(),
        createdAt: new Date().toISOString()
      };
      setMemories(prev => [...prev, backupFact]);
      setNewMemoryFact("");
      triggerSystemLog(`💾 Off-grid Fact committed locally: "${backupFact.fact}"`);
    }
  };

  const deleteMemory = async (id: string) => {
    try {
      await fetch(`/api/memories/${id}`, { method: "DELETE" });
      setMemories(prev => prev.filter(m => m.id !== id));
      triggerSystemLog(`🗑️ Fact removed from Personal Memory database.`);
    } catch (e) {
      setMemories(prev => prev.filter(m => m.id !== id));
    }
  };

  // --- AUDIO BOOTH & EMOTIONS PLAYBACK ---
  // Voice synth with custom Web Speech synthesis utilizing high emotional rate adjustments OR triggering API Voice synthesize!
  const triggerVoiceSynth = async (vocalText: string) => {
    if (!vocalText) return;
    setSpeakingText(vocalText);
    setIsSpeaking(true);
    triggerSystemLog(`🎙️ Audio Synthesizer: Vocalizing response [Emotion: ${selectedEmotion}]...`);

    // We can also make a real api speech request
    try {
      const resp = await fetch("/api/gemini/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: vocalText, voiceName: selectedVoice })
      });
      const data = await resp.json();
      if (data.success && data.audio) {
        // Play the base64 audio block
        const snd = new Audio(`data:audio/wav;base64,${data.audio}`);
        snd.play();
        snd.onended = () => setIsSpeaking(false);
        return;
      }
    } catch (e) {
      console.log("Server tts fell back to browser synthesize engine.");
    }

    // High fidelity browser speech synthesis fallback matching exactly voice profiles & emotions requested!
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(vocalText);
      
      // Map voices
      const voices = window.speechSynthesis.getVoices();
      if (selectedVoice === "Zephyr") {
        const found = voices.find(v => v.name.includes("Google US English") || v.name.includes("Female") || v.lang.startsWith("en"));
        if (found) utterance.voice = found;
      } else if (selectedVoice === "Fenrir") {
        const found = voices.find(v => v.name.includes("Google UK English Male") || v.name.includes("Male") || v.name.includes("Daniel"));
        if (found) utterance.voice = found;
      }

      // Voice emotion variables configuration exactly matching emotion dial triggers!
      if (selectedEmotion === "Excited") {
        utterance.rate = 1.35;
        utterance.pitch = 1.4;
      } else if (selectedEmotion === "Somber") {
        utterance.rate = 0.75;
        utterance.pitch = 0.65;
      } else if (selectedEmotion === "Mysterious") {
        utterance.rate = 0.82;
        utterance.pitch = 0.8;
      } else if (selectedEmotion === "Cheerful") {
        utterance.rate = 1.1;
        utterance.pitch = 1.15;
      } else { // Analytical
        utterance.rate = 0.95;
        utterance.pitch = 1.0;
      }

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsSpeaking(false), 2000);
    }
  };

  const triggerMicRecorder = () => {
    if (isRecording) {
      setIsRecording(false);
      triggerSystemLog("🎙️ Voice capture finished. Uploaded PCM frame stream into askingGPT.");
      setUserInput("Explain how neural nodes cache parameters for long-term emotional recall.");
    } else {
      setIsRecording(true);
      triggerSystemLog("🎙️ Recording mic sequence (Streaming stereo pcm;rate=16000)... Speak now!");
    }
  };

  // --- SCREEN MONITOR SYNCHRONIZE EYE ---
  const triggerScreenAnalysis = async () => {
    setScreenAnalyzing(true);
    setScreenAnalysisOutput("Interfacing visual telemetry nodes with Gemini multi-modal parser...");
    triggerSystemLog(`📡 Camera/Monitor syncing telemetry screen: "${selectedScreenId}"`);

    // Let's call the API screen understanding endpoint
    try {
      const resp = await fetch("/api/gemini/analyze-screen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          screenId: selectedScreenId, 
          query: "Explain layout coordinates and strategy insights for gaming tactics desk." 
        })
      });
      const data = await resp.json();
      setTimeout(() => {
        setScreenAnalysisOutput(data.text);
        setScreenAnalyzing(false);
        triggerSystemLog("👁️ Screen Eye telemetry synchronized successfully.");
      }, 1400);
    } catch (e) {
      setScreenAnalyzing(false);
    }
  };

  // Render dummy custom screen upload
  const triggerScreenUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const rd = new FileReader();
      rd.onload = () => {
        setCustomScreenUpload(rd.result as string);
        setSelectedScreenId("custom_uploaded_telemetry");
        triggerSystemLog("📂 Custom screenshot telemetry imported successfully.");
      };
      rd.readAsDataURL(file);
    }
  };

  // --- ACTIONS SYSTEM AUTOMATION TRACK ---
  const executeSystemAction = async (actionType: string, templateData: any) => {
    triggerSystemLog(`🤖 Initiated system action [${actionType}]...`);
    
    try {
      const resp = await fetch("/api/gemini/action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ actionType, data: templateData })
      });
      const data = await resp.json();
      if (data.success) {
        triggerSystemLog(data.log);
        
        // Push logging message to thread list indicating automatic tool action ran
        setMessages(prev => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: "system",
            text: `🛠️ **Task Action Activated**:  \n${data.log}  \n_Timestamp: ${data.timestamp}_`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }
    } catch (err) {
      triggerSystemLog(`❌ Automation sync failed. Works offline.`);
    }
  };

  // --- VIDEO TIMELINE RENDERER ---
  const triggerVideoCompilation = () => {
    setVideoRendering(true);
    setVideoProgress(10);
    triggerSystemLog("🎬 Starting Advanced Video compilation model (veo-3.1-lite-generate-preview)...");

    const timer = setInterval(() => {
      setVideoProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setVideoRendering(false);
          setRenderedVideoUrl("https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-traffic-flowing-at-night-42173-large.mp4");
          triggerSystemLog("✅ Digital Video Track Compile finished! 1080p rendering cached.");
          return 100;
        }
        return prev + 15;
      });
    }, 400);
  };

  const addTimelineTrack = () => {
    if (!newTrackName.trim()) return;
    const colors = {
      video: "bg-red-600/60",
      audio: "bg-emerald-600/60",
      filter: "bg-yellow-600/60",
      text: "bg-sky-600/60"
    };
    const newLayer = {
      id: Math.random().toString(),
      type: newTrackType,
      name: newTrackName.trim(),
      start: Math.floor(Math.random() * 3),
      duration: 4 + Math.floor(Math.random() * 5),
      color: colors[newTrackType]
    };
    setVideoLayers([...videoLayers, newLayer]);
    setNewTrackName("");
    triggerSystemLog(`🎞️ Timeline: Added layer [${newTrackType}] - "${newLayer.name}"`);
  };

  // --- CHAT MESSAGE DISPATCH ---
  const handleChatSubmission = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!userInput.trim() && !uploadedImage) return;

    const userMsgText = userInput;
    setUserInput("");
    
    const userMsgId = Math.random().toString();
    const newUserMsg: ChatMessage = {
      id: userMsgId,
      sender: "user",
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      image: uploadedImage || undefined
    };

    setMessages(prev => [...prev, newUserMsg]);
    setUploadedImage(null);

    // If Offline Mode is toggled to TRUE, queue message up and reply with a local offline handler
    if (offlineMode) {
      setOfflineQueue(prev => [...prev, newUserMsg]);
      triggerSystemLog(`📶 Queued message offline: "${userMsgText.slice(0, 15)}..."`);
      
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: "assistant",
            text: `📶 **askingGPT [Offline Sandbox Mode Active]**  \n\nYour message is queued successfully in the pipeline. I am running locally using our indexedDB cache mechanisms.  \n\n*This query will automatically synchronize to our Gemini core servers as soon as you toggle Offline Mode off!*`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            sentiment: { emotion: "Tactical", score: 0.8, color: "text-amber-400" }
          }
        ]);
      }, 500);
      return;
    }

    setChatLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: userMsgText,
          history: messages,
          systemInstruction: "You are askingGPT, a helpful companion.",
          temperature: creativityTemp,
          activeMode: activeTab,
          memories: memories, // Attach full memory arrays!
          imageBase64: newUserMsg.image
        })
      });
      const data = await response.json();

      // Perform a neat local sentiment analyzer
      const lower = data.text.toLowerCase();
      let detectedEmotion = "Analytical";
      let emotionColor = "text-sky-400";
      if (lower.includes("creative") || lower.includes("imagine") || lower.includes("rendering")) {
        detectedEmotion = "Creative";
        emotionColor = "text-purple-400";
      } else if (lower.includes("cheerful") || lower.includes("excited") || lower.includes("perfect")) {
        detectedEmotion = "Excited";
        emotionColor = "text-pink-400";
      } else if (lower.includes("diet") || lower.includes("fitness") || lower.includes("workout")) {
        detectedEmotion = "Coach";
        emotionColor = "text-lime-400";
      }

      const aiResponse: ChatMessage = {
        id: Math.random().toString(),
        sender: "assistant",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sentiment: { emotion: detectedEmotion, score: 0.95, color: emotionColor }
      };

      setMessages(prev => [...prev, aiResponse]);
      triggerSystemLog(`🤖 Received reply: ${data.text.slice(0, 30)}...`);

      // If voice conversation is active, speak the answer
      if (activeTab === "voice" || isRecording) {
        triggerVoiceSynth(data.text);
      }
    } catch (err: any) {
      triggerSystemLog(`❌ Network error: ${err.message}. Queuing offline.`);
    } finally {
      setChatLoading(false);
    }
  };

  // Flush the queue when toggled from offline back to online
  const toggleOfflineSetting = () => {
    if (offlineMode) {
      setOfflineMode(false);
      triggerSystemLog("📶 Offline Queue synchronizing... Flushing cached stream to server database!");
      
      if (offlineQueue.length > 0) {
        // Trigger a simple bulk sync log
        triggerSystemLog(`✅ Successfully flushed ${offlineQueue.length} queued records!`);
        setOfflineQueue([]);
      }
    } else {
      setOfflineMode(true);
      triggerSystemLog("📶 Offline status flagged manually. Offline queue operational.");
    }
  };

  // Study Quiz interactive generation using Gemini prompts
  const generateInteractiveQuiz = async () => {
    triggerSystemLog("🎓 Generating tailored Quiz deck with S-Pen blueprints...");
    setUserInput(`Generate a short 3-question multiple choice quiz on: "${studyTopic}". Style in readable text rules so I can test my knowledge.`);
    setActiveTab("general");
  };

  // Image file preview
  const handleChatImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const rd = new FileReader();
      rd.onload = () => {
        setUploadedImage(rd.result as string);
        triggerSystemLog("📂 Attachment: Visual element loaded.");
      };
      rd.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* HEADER SECTION */}
      <header className="px-6 py-4 bg-neutral-900/90 border-b border-neutral-800 backdrop-blur flex justify-between items-center z-10 sticky top-0">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/30 animate-pulse">
            <Sparkle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">askingGPT</h1>
            <p className="text-xs text-neutral-400">Absolute ChatGPT Successor • Workspace v1.8</p>
          </div>
        </div>

        {/* Real-world network status alerts widgets */}
        <div className="flex items-center space-x-4">
          
          <button 
            onClick={toggleOfflineSetting}
            className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center space-x-2 transition-all ${
              offlineMode 
                ? "bg-amber-950/80 text-amber-400 border border-amber-500/30 animate-pulse" 
                : "bg-emerald-950/80 text-emerald-400 border border-emerald-500/30"
            }`}
          >
            {offlineMode ? (
              <>
                <WifiOff className="w-3.5 h-3.5" />
                <span>Offline Mode (Queue: {offlineQueue.length})</span>
              </>
            ) : (
              <>
                <Wifi className="w-3.5 h-3.5 animate-bounce" />
                <span>Synchronized Cloud Status</span>
              </>
            )}
          </button>

          <div className="hidden lg:flex items-center space-x-2 text-xs text-neutral-400 bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800">
            <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
            <span>API Grounding Active</span>
          </div>
        </div>
      </header>

      {/* SYSTEM LOGS TERMINIC RAIL - Anti-AI slop: humble, hidden but toggleable */}
      <section className="bg-neutral-950 border-b border-neutral-900 px-6 py-2 flex items-center justify-between text-[11px] text-neutral-500 font-mono">
        <div className="flex items-center space-x-2 truncate">
          <span className="text-neutral-400 font-semibold uppercase">Logs:</span>
          <span>{systemLogs[0] || "All telemetry components stable."}</span>
        </div>
        <div className="flex space-x-4 shrink-0 font-sans">
          <span>UTC: 2026-05-25</span>
          <span className="text-emerald-500">🟢 Cloud Engine Ready</span>
        </div>
      </section>

      {/* MAIN CONTAINER PLATFORM */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 p-5 max-w-7xl mx-auto w-full">
        
        {/* LEFT COLUMN: THE PREMIUM GPT CHAT INTERFACE (Col span 5) */}
        <section className="col-span-1 lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-2xl flex flex-col overflow-hidden max-h-[800px] shadow-2xl relative">
          
          {/* Chat header details */}
          <div className="p-4 bg-neutral-950 border-b border-neutral-800/60 flex justify-between items-center shrink-0">
            <span className="text-xs text-neutral-300 font-medium flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full inline-block"></span>
              <span>Workspace Chat Feed</span>
            </span>
            <div className="flex space-x-2">
              <button 
                onClick={() => setMessages([messages[0]])}
                className="p-1 text-neutral-400 hover:text-red-400 rounded transition"
                title="Reset history thread"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* CHAT MESSAGES THREAD FEED */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[350px]">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-[10px] text-neutral-500 uppercase font-mono tracking-wider">
                      {msg.sender === "user" ? "You" : msg.sender === "system" ? "Systems Executor" : "askingGPT"}
                    </span>
                    <span className="text-[9px] text-neutral-600">{msg.timestamp}</span>
                    
                    {/* ELEGANT EMOTIONAL INDICATOR */}
                    {msg.sentiment && (
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full bg-neutral-950 border border-neutral-800 font-sans flex items-center space-x-1 ${msg.sentiment.color}`}>
                        <span>●</span>
                        <span>{msg.sentiment.emotion} ({Math.round(msg.sentiment.score * 100)}%)</span>
                      </span>
                    )}
                  </div>

                  <div 
                    className={`p-3.5 rounded-2xl max-w-[90%] text-sm leading-relaxed border font-sans whitespace-pre-wrap ${
                      msg.sender === "user"
                        ? "bg-indigo-600 border-indigo-500 text-white rounded-tr-none shadow-indigo-600/15 shadow-md"
                        : msg.sender === "system"
                        ? "bg-neutral-950 border-amber-500/20 text-amber-200 font-mono text-xs rounded-tl-none"
                        : "bg-neutral-950 border-neutral-800 text-neutral-200 rounded-tl-none shadow-sm shadow-black"
                    }`}
                  >
                    {/* Custom Image render inside thread */}
                    {msg.image && (
                      <div className="mb-3 rounded-lg overflow-hidden border border-neutral-700/50 max-w-full">
                        <img 
                          src={msg.image} 
                          alt="Drawing telemetry image" 
                          className="max-h-52 object-contain w-full"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    
                    {/* Process mock bullet layouts or bold markdowns cleanly */}
                    {msg.text}

                    {/* Speech synthesizer playback voice integration inside thread */}
                    {msg.sender === "assistant" && (
                      <div className="mt-3 pt-2.5 border-t border-neutral-800/40 flex justify-between items-center">
                        <span className="text-[10px] text-neutral-500 font-sans italic">
                          Speech ready ({selectedVoice})
                        </span>
                        <button
                          onClick={() => triggerVoiceSynth(msg.text)}
                          className={`p-1 text-xs px-2.5 rounded bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition flex items-center space-x-1.5 ${isSpeaking ? "animate-pulse border-pink-500 text-pink-400" : ""}`}
                        >
                          <Radio className="w-3.5 h-3.5" />
                          <span>{isSpeaking ? "Speaking..." : "Read Aloud"}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              
              {chatLoading && (
                <div className="flex flex-col items-start">
                  <span className="text-[10px] text-neutral-500 mb-1">askingGPT is processing...</span>
                  <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl flex items-center space-x-3">
                    <Loader2 className="w-4 h-4 text-indigo-500 animate-spin" />
                    <span className="text-xs text-neutral-400">Compiling multi-modal models...</span>
                  </div>
                </div>
              )}
            </AnimatePresence>
            <div ref={chatBottomRef} />
          </div>

          {/* CHAT ATTACHMENTS PREVIEW LIST */}
          {uploadedImage && (
            <div className="p-3 bg-neutral-950/90 border-t border-neutral-800 flex items-center justify-between shrink-0">
              <div className="flex items-center space-x-3">
                <div className="relative w-11 h-11 border border-neutral-700 rounded overflow-hidden">
                  <img src={uploadedImage} alt="Attachment" className="object-cover w-full h-full" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="text-xs text-neutral-300 font-semibold">Active Sketch Attachment</p>
                  <p className="text-[10px] text-neutral-500 font-mono">Ready to process with multi-modal prompting</p>
                </div>
              </div>
              <button 
                onClick={() => setUploadedImage(null)} 
                className="text-xs text-neutral-400 hover:text-red-400 p-1"
              >
                Clear
              </button>
            </div>
          )}

          {/* FLOATING ACTION WAVEFORM FEEDBACK */}
          {isRecording && (
            <div className="px-4 py-2 bg-pink-950/30 border-t border-pink-500/20 flex items-center justify-between font-mono text-xs text-pink-400 shrink-0">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-ping"></span>
                <span>Active Vocal Feed recording (16000Hz PCM)</span>
              </div>
              {/* Voice dynamic animations */}
              <div className="flex space-x-1 h-3 items-center">
                <span className="w-0.5 h-1 bg-pink-400 animate-bounce" style={{ animationDelay: "0.1s" }} />
                <span className="w-0.5 h-3 bg-pink-400 animate-bounce" style={{ animationDelay: "0.2s" }} />
                <span className="w-0.5 h-2 bg-pink-400 animate-bounce" style={{ animationDelay: "0.3s" }} />
                <span className="w-0.5 h-4 bg-pink-400 animate-bounce" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
          )}

          {/* BOTTOM MAIN DISPATCH FIELD */}
          <form onSubmit={handleChatSubmission} className="p-4 bg-neutral-950 border-t border-neutral-800 shrink-0 flex flex-col space-y-3 z-10">
            
            {/* Template helpers */}
            <div className="flex space-x-2 overflow-x-auto pb-1 max-w-full text-[10px] shrink-0 scrollbar-none">
              <button 
                type="button"
                onClick={() => setUserInput("Analyze my drawn S-Pen layout draft to write a clean database model.")}
                className="px-2.5 py-1 rounded bg-neutral-900 text-neutral-400 hover:text-indigo-400 hover:bg-neutral-800 border border-neutral-800 shrink-0"
              >
                ✏️ Canvas Logic
              </button>
              <button 
                type="button"
                onClick={() => setUserInput("Formulate a standard 45-minute metabolic fat burner exercise list.")}
                className="px-2.5 py-1 rounded bg-neutral-900 text-neutral-400 hover:text-indigo-400 hover:bg-neutral-800 border border-neutral-800 shrink-0"
              >
                💪 Fitness Routine
              </button>
              <button 
                type="button"
                onClick={() => setUserInput("Create a task action scheduling email about dashboard delivery metrics.")}
                className="px-2.5 py-1 rounded bg-neutral-900 text-neutral-400 hover:text-indigo-400 hover:bg-neutral-800 border border-neutral-800 shrink-0"
              >
                ✉️ Draft Summary Email
              </button>
            </div>

            <div className="flex items-center space-x-3.5">
              
              {/* Drawing / attachment triggers */}
              <div className="flex items-center space-x-1 shrink-0">
                <label className="p-2 text-neutral-400 hover:text-white rounded cursor-pointer hover:bg-neutral-900 transition relative">
                  <Image className="w-4 h-4" />
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleChatImageUpload} 
                    className="hidden" 
                  />
                </label>
                
                <button 
                  type="button"
                  onClick={triggerMicRecorder}
                  className={`p-2 rounded hover:bg-neutral-900 transition ${isRecording ? "text-pink-400 bg-pink-950/20" : "text-neutral-400 hover:text-white"}`}
                  title="Voice microphone input"
                >
                  {isRecording ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                </button>
              </div>

              <input 
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder={offlineMode ? "Offline Queueing Active... Ask anything" : "Query askingGPT Companion platform..."}
                className="flex-1 bg-neutral-900 text-neutral-200 border border-neutral-800 p-2 px-3 rounded-lg text-xs font-sans focus:outline-none focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500/20 placeholder:text-neutral-500 transition"
              />

              <button 
                type="submit"
                className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition shrink-0 shadow-md shadow-indigo-600/20 flex items-center justify-center"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

        </section>

        {/* RIGHT COLUMN: INTERACTIVE TACTICAL WORKSPACE (Col span 7) */}
        <section className="col-span-1 lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-2xl flex flex-col overflow-hidden max-h-[800px] shadow-2xl">
          
          {/* TAB HEADERS NAVIGATION */}
          <div className="p-2 bg-neutral-950 border-b border-neutral-800 overflow-x-auto shrink-0 flex space-x-1.5 scrollbar-none">
            {WORKSPACE_MODES.map((mode) => {
              const IconComp = mode.id === "spen" ? PenTool :
                               mode.id === "memory" ? Database :
                               mode.id === "voice" ? Radio :
                               mode.id === "screen" ? Eye :
                               mode.id === "video" ? Video :
                               mode.id === "creative" ? Pen :
                               mode.id === "study" ? BookOpen :
                               mode.id === "gaming" ? Gamepad2 :
                               mode.id === "health" ? Activity : Sparkles;

              return (
                <button
                  key={mode.id}
                  onClick={() => {
                    setActiveTab(mode.id);
                    triggerSystemLog(`🔄 Activated workspace pane: ${mode.name}`);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition duration-200 shrink-0 flex items-center space-x-2 border ${
                    activeTab === mode.id
                      ? "bg-neutral-900 text-neutral-100 border-neutral-700/80 shadow"
                      : "bg-transparent text-neutral-400 border-transparent hover:text-neutral-200 hover:bg-neutral-900/40"
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" style={{ color: mode.themeColor }} />
                  <span>{mode.badge}</span>
                </button>
              );
            })}
          </div>

          {/* ACTIVE TAB PANEL CARDS */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 font-sans">
            
            {/* Title & badge */}
            <div className="flex justify-between items-start border-b border-neutral-800 pb-3">
              <div>
                <span className="text-[10px] font-mono tracking-wider font-bold text-indigo-400 uppercase">
                  {WORKSPACE_MODES.find(m => m.id === activeTab)?.badge} MODULE
                </span>
                <h2 className="text-md font-semibold text-neutral-100">
                  {WORKSPACE_MODES.find(m => m.id === activeTab)?.name}
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  {WORKSPACE_MODES.find(m => m.id === activeTab)?.description}
                </p>
              </div>
              
              <div className="flex space-x-2">
                <span className="px-2.5 py-1 bg-neutral-950 border border-neutral-800 text-[10px] font-mono rounded text-yellow-500 font-bold tracking-wider animate-pulse">
                  ● ACTIVE DYNAMIC HUD
                </span>
              </div>
            </div>

            {/* Render dynamically matching tab */}
            {activeTab === "general" && (
              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-3.5">
                  <h3 className="text-xs font-semibold text-indigo-400 flex items-center space-x-2">
                    <Sparkle className="w-3.5 h-3.5" />
                    <span>ChatGPT Suite Integration Matrix</span>
                  </h3>
                  <p className="text-xs text-neutral-300">
                    Use this central panel to audit real-world task automations, monitor secondary device synchronization networks, or download backup session files.
                  </p>
                  
                  {/* Action launcher tools */}
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <button 
                      onClick={() => executeSystemAction("calendar", { title: "askingGPT Workspace Review", date: "2026-05-26", time: "14:00", emails: "btavitinaidu@gmail.com" })}
                      className="p-2.5 bg-neutral-900 hover:bg-neutral-850 rounded-lg text-left text-xs text-neutral-300 border border-neutral-800 transition block"
                    >
                      📅 Cal Sync event
                    </button>
                    <button 
                      onClick={() => executeSystemAction("email", { to: "btavitinaidu@gmail.com", subject: "Sprint Metrics Summary" })}
                      className="p-2.5 bg-neutral-900 hover:bg-neutral-850 rounded-lg text-left text-xs text-neutral-300 border border-neutral-800 transition block"
                    >
                      ✉️ Automated Gmail draft
                    </button>
                    <button 
                      onClick={() => executeSystemAction("search", { query: "Latest Google GenAI TypeScriptSDK updates 2026" })}
                      className="p-2.5 bg-neutral-900 hover:bg-neutral-850 rounded-lg text-left text-xs text-neutral-300 border border-neutral-800 transition block"
                    >
                      🌐 Grounded search sync
                    </button>
                    <button 
                      onClick={() => executeSystemAction("export", { filename: "omni-gpt-backup.json" })}
                      className="p-2.5 bg-indigo-950/40 text-indigo-400 hover:bg-indigo-950/60 rounded-lg text-left text-xs font-semibold border border-indigo-500/30 transition block"
                    >
                      💾 Full System export
                    </button>
                  </div>
                </div>

                {/* Companion device screen simulation sync grid */}
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-3.5">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-semibold text-indigo-400 flex items-center space-x-2">
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Multi-Device Companion Hub</span>
                    </h3>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                      2 Linked
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    <div className="md:col-span-8 space-y-2">
                      <p className="text-[11px] text-neutral-400">
                        Synchronize drawings, handwriting notes, health schedules, or search grounding notes seamlessly across tablets/mobiles.
                      </p>
                      
                      <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                        {devicesList.map(dev => (
                          <div key={dev.id} className="flex justify-between items-center bg-neutral-900/80 p-1.5 px-2.5 rounded border border-neutral-800 text-[11px]">
                            <span className="font-medium text-neutral-300">{dev.name} ({dev.platform})</span>
                            <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${dev.status === "connected" ? "text-emerald-400 bg-emerald-950/20" : "text-amber-400 bg-amber-950/20"}`}>
                              {dev.lastSync}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* QR Code pairing widget - using free CDN */}
                    <div className="md:col-span-4 flex flex-col items-center justify-center p-2.5 bg-neutral-900 rounded-lg border border-neutral-800">
                      <div className="w-20 h-20 bg-white p-1 rounded">
                        <img 
                          src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://ai.studio/build" 
                          alt="Pairing QR code" 
                          className="w-full h-full"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <span className="text-[9px] text-neutral-500 font-mono mt-1.5">Pair Companion Device</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* S-PEN DRAWING CANVAS WORKSPACE */}
            {activeTab === "spen" && (
              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-3.5">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-semibold text-cyan-400 flex items-center space-x-1.5">
                      <PenTool className="w-3.5 h-3.5 animate-bounce" />
                      <span>S-Pen Precision Vector Screen</span>
                    </h3>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => setCanvasGridVisible(!canvasGridVisible)} 
                        className={`p-1 px-2.5 rounded text-[10px] font-mono border transition ${canvasGridVisible ? "bg-cyan-950/40 border-cyan-500/30 text-cyan-400" : "bg-neutral-900 border-neutral-800 text-neutral-400"}`}
                      >
                        <Grid className="w-3.5 h-3.5 inline mr-1" />
                        Grid Guidelines
                      </button>
                      <button 
                        onClick={clearCanvas}
                        className="p-1 px-2.5 bg-neutral-900 hover:bg-neutral-850 text-neutral-300 text-[10px] rounded border border-neutral-800 transition"
                      >
                        Reset Board
                      </button>
                    </div>
                  </div>

                  {/* HTML Drawing Canvas box with custom coordinates cursor */}
                  <div className="relative border border-neutral-800 rounded-lg overflow-hidden bg-neutral-950/50 cursor-crosshair">
                    <canvas 
                      ref={canvasRef}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      className="block w-full"
                    />
                    
                    {/* Hover pressure detail indicator */}
                    <div className="absolute bottom-2 left-2 px-2 py-1 bg-neutral-900/95 text-[9px] font-mono text-neutral-400 border border-neutral-800 rounded">
                      🖋️ Hover S-Pen Sensor: Detected Active (Simulated pressure-speed curves mapped)
                    </div>
                  </div>

                  {/* Stroke Controls */}
                  <div className="flex items-center justify-between p-2.5 bg-neutral-900/80 rounded-lg border border-neutral-800 text-xs">
                    <div className="flex items-center space-x-3">
                      <span className="text-neutral-400 font-medium">Color:</span>
                      <div className="flex space-x-1.5">
                        {["#06b6d4", "#ec4899", "#84cc16", "#eab308", "#ef4444", "#ffffff"].map(col => (
                          <button 
                            key={col}
                            onClick={() => {
                              setPenColor(col);
                              if (contextRef.current) contextRef.current.strokeStyle = col;
                            }}
                            className={`w-5 h-5 rounded-full border transition-all ${penColor === col ? "border-white ring-2 ring-indigo-500 scale-110" : "border-neutral-700 hover:scale-105"}`}
                            style={{ backgroundColor: col }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-neutral-400 font-medium">Stroke Width:</span>
                      <input 
                        type="range" 
                        min="2" 
                        max="15" 
                        value={penWidth}
                        onChange={(e) => {
                          const w = Number(e.target.value);
                          setPenWidth(w);
                          if (contextRef.current) contextRef.current.lineWidth = w;
                        }}
                        className="w-20 accent-cyan-500"
                      />
                      <span className="font-mono text-[10px] text-neutral-300">{penWidth}px</span>
                    </div>
                  </div>

                  {/* Sketch Processing operations */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <button
                      onClick={triggerCanvasOCR}
                      className="p-3 text-xs bg-cyan-950/60 text-cyan-400 hover:bg-cyan-900/80 border border-cyan-500/20 rounded-lg font-semibold transition flex items-center justify-center space-x-2"
                    >
                      <Sparkles className="w-4 h-4 animate-spin" />
                      <span>S-Pen Gesture OCR (Sketch-to-Prompt)</span>
                    </button>

                    <button
                      onClick={convertSketchToImage}
                      className="p-3 text-xs bg-indigo-950/60 text-indigo-400 hover:bg-indigo-900/80 border border-indigo-500/20 rounded-lg font-semibold transition flex items-center justify-center space-x-2"
                    >
                      <Layers className="w-4 h-4" />
                      <span>Generate Image (Translate Drawing Design)</span>
                    </button>
                  </div>
                </div>

                {/* Handwriting conversion outputs */}
                {canvasOCRText && (
                  <div className="bg-neutral-950 p-4 rounded-xl border border-cyan-500/20 text-xs text-neutral-200 font-mono space-y-2">
                    <p className="text-cyan-400 font-bold uppercase tracking-wider text-[10px]">✏️ Parsed Vector OCR Transcript:</p>
                    <p className="italic">"{canvasOCRText}"</p>
                  </div>
                )}
              </div>
            )}

            {/* BETTER LONG-TERM MEMORY Facts */}
            {activeTab === "memory" && (
              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-4">
                  <h3 className="text-xs font-semibold text-emerald-400 flex items-center space-x-2">
                    <Database className="w-4 h-4" />
                    <span>Active Memory Bank Facts Vault</span>
                  </h3>
                  <p className="text-xs text-neutral-400">
                    askingGPT retains long-term memory across chat histories. Edit or declare personal facts below. Every item inside this vault gets injected into the system instruction prompts securely!
                  </p>

                  <div className="p-3 bg-neutral-900 rounded-lg border border-neutral-800 space-y-3">
                    <p className="text-[10px] font-mono text-neutral-400 uppercase">Save New Memory Element:</p>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                      <select 
                        value={newMemoryCategory}
                        onChange={(e) => setNewMemoryCategory(e.target.value)}
                        className="md:col-span-4 bg-neutral-950 border border-neutral-800 p-2 text-xs rounded text-neutral-200 focus:outline-none"
                      >
                        <option value="User Profile">User Profile</option>
                        <option value="Interests">Interests</option>
                        <option value="Coding Stack">Coding Stack</option>
                        <option value="Health Goals">Health Goals</option>
                        <option value="General">General</option>
                      </select>

                      <input 
                        value={newMemoryFact}
                        onChange={(e) => setNewMemoryFact(e.target.value)}
                        placeholder="e.g., Prefers writing unit tests in Jest; allergic to peanuts..."
                        className="md:col-span-6 bg-neutral-950 border border-neutral-800 p-2 text-xs rounded text-neutral-200 focus:outline-none"
                      />

                      <button
                        onClick={addMemory}
                        className="md:col-span-2 p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-semibold text-xs text-center flex items-center justify-center space-x-1"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>

                  {/* Fact vault lists */}
                  <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                    {memories.map((entry) => (
                      <div key={entry.id} className="flex justify-between items-start bg-neutral-900/40 border border-neutral-800 p-3 rounded-lg text-xs">
                        <div className="space-y-1">
                          <span className="px-1.5 py-0.2 bg-emerald-950/60 text-emerald-400 text-[9px] rounded font-mono uppercase tracking-wider">
                            {entry.category}
                          </span>
                          <p className="text-neutral-200 font-medium">{entry.fact}</p>
                        </div>
                        <button 
                          onClick={() => deleteMemory(entry.id)} 
                          className="text-neutral-500 hover:text-red-400 p-1"
                        >
                          <Trash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* EMOTIONAL VOICE CENTER */}
            {activeTab === "voice" && (
              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-4">
                  <h3 className="text-xs font-semibold text-pink-400 flex items-center space-x-2">
                    <Radio className="w-4 h-4 animate-spin" />
                    <span>Emotion-Controlled TTS Sandbox</span>
                  </h3>
                  
                  {/* Vocal wave graph */}
                  <div className="p-4 bg-neutral-900/60 border border-neutral-800 rounded-xl relative flex flex-col items-center justify-center min-h-[140px] overflow-hidden">
                    
                    {/* Ripple/Wave effects */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                      <div className="w-44 h-44 rounded-full border border-pink-500 animate-ping" />
                      <div className="w-24 h-24 rounded-full border border-pink-400 animate-pulse" />
                    </div>

                    {isSpeaking ? (
                      <div className="flex space-x-1 items-end h-16 mb-4">
                        {[0.2, 0.4, 0.6, 0.8, 1, 0.7, 0.5, 0.3, 0.5, 0.8, 0.4].map((d, i) => (
                          <motion.div 
                            key={i} 
                            className="w-1.5 bg-pink-500 rounded"
                            animate={{ height: [20 * d, 64 * d, 16 * d] }}
                            transition={{ repeat: Infinity, duration: 1 + d, ease: "easeInOut" }}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="flex space-x-1 items-end h-16 mb-4 opacity-30">
                        {Array.from({ length: 11 }).map((_, i) => (
                          <div key={i} className="w-1.5 h-1.5 bg-neutral-500 rounded" />
                        ))}
                      </div>
                    )}

                    <p className="text-xs text-neutral-300 font-mono text-center max-w-sm z-15 mt-2">
                      {isSpeaking 
                        ? `📢 Speaker Vocal Output: "${speakingText.slice(0, 60)}..."` 
                        : "🎤 Microphone loop prepared. Tap Read Aloud on any chat answer to synthesize emotional speech."
                      }
                    </p>
                  </div>

                  {/* Settings */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs text-neutral-400 font-semibold uppercase">Speaker Template:</label>
                      <select 
                        value={selectedVoice} 
                        onChange={(e) => setSelectedVoice(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-800 p-2 text-xs rounded text-neutral-200 focus:outline-none"
                      >
                        {VOICE_PROFILES.map(prof => (
                          <option key={prof.name} value={prof.name}>{prof.name} - {prof.description.slice(0, 30)}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-neutral-400 font-semibold uppercase">Emotional Presets:</label>
                      <select 
                        value={selectedEmotion} 
                        onChange={(e) => setSelectedEmotion(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-800 p-2 text-xs rounded text-neutral-200 focus:outline-none"
                      >
                        <option value="Cheerful">Cheerful (High Pitch / Radiant)</option>
                        <option value="Excited">Excited (Dynamic Velocity)</option>
                        <option value="Somber">Somber (Low Pitch / Soft frequencies)</option>
                        <option value="Mysterious">Mysterious (Intense whisper pacing)</option>
                        <option value="Analytical">Analytical (Neutral flat pacing)</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-neutral-900 rounded p-3 border border-neutral-800 text-[10px] text-neutral-500 font-mono">
                    <p className="text-neutral-400 font-bold mb-1">Interactive Emotional Dial Math:</p>
                    <p>Cheerful modulation rate multiplier: 1.1x | Pitch factor correction: +15% based on state logs.</p>
                  </div>
                </div>
              </div>
            )}

            {/* LIVE SCREEN MONITOR */}
            {activeTab === "screen" && (
              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-semibold text-yellow-400 flex items-center space-x-2">
                      <Eye className="w-4 h-4 animate-flash" />
                      <span>Live Screen Capture Monitor</span>
                    </h3>
                    
                    <label className="p-1 px-2.5 bg-neutral-900 hover:bg-neutral-850 text-neutral-300 text-[10px] rounded border border-neutral-800 cursor-pointer transition">
                      Upload Screen
                      <input type="file" onChange={triggerScreenUpload} accept="image/*" className="hidden" />
                    </label>
                  </div>

                  {/* Active Screen Selection */}
                  <div className="grid grid-cols-3 gap-2 shrink-0">
                    {[
                      { id: "dashboard", name: "IDE Code Editor" },
                      { id: "sheets", name: "Spreadsheet Analytics" },
                      { id: "strategy", name: "Strategy Map HUD" }
                    ].map(scr => (
                      <button
                        key={scr.id}
                        onClick={() => {
                          setSelectedScreenId(scr.id);
                          setCustomScreenUpload(null);
                          triggerSystemLog(`👁️ Switched screen frame target: ${scr.name}`);
                        }}
                        className={`p-2 py-1.5 text-xs text-center border transition rounded-lg font-medium ${
                          selectedScreenId === scr.id && !customScreenUpload
                            ? "bg-yellow-950/40 border-yellow-500/30 text-yellow-400"
                            : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-neutral-200"
                        }`}
                      >
                        {scr.name}
                      </button>
                    ))}
                  </div>

                  {/* SCREEN MONITOR RENDER BOUNDS */}
                  <div className="relative border border-neutral-800 rounded-xl overflow-hidden min-h-[160px] bg-neutral-900 flex items-center justify-center p-2 shadow-inner">
                    
                    {customScreenUpload ? (
                      <img src={customScreenUpload} alt="Screen capture frame" className="max-h-52 object-contain" referrerPolicy="no-referrer" />
                    ) : selectedScreenId === "dashboard" ? (
                      <div className="w-full text-[10px] font-mono p-3 bg-neutral-950 text-emerald-400 rounded-lg border border-neutral-850 space-y-1">
                        <p className="text-neutral-400 font-sans font-bold">// ACTIVE JAVASCRIPT IDE DEBUGGER</p>
                        <p className="text-red-400">🚨 ERROR: Uncaught ReferenceError: process is not defined</p>
                        <p>   at getStripe (index.esm.js:512)</p>
                        <p>   at document.addEventListener ('DOMContentLoaded', initApp:31)</p>
                        <p className="text-neutral-500">// Trigger Sync Eye to let Gemini parse fixing directives!</p>
                      </div>
                    ) : selectedScreenId === "sheets" ? (
                      <div className="w-full text-[10px] font-mono p-3 bg-neutral-950 text-neutral-300 rounded-lg border border-neutral-850 space-y-1.5">
                        <p className="text-neutral-400 font-sans font-bold">📂 SPRINT LOGISTICS SPREADSHEEET</p>
                        <div className="grid grid-cols-4 gap-2 bg-neutral-900 p-1 text-neutral-500 border-b border-neutral-800">
                          <span>Milestone</span><span>Allocated</span><span>Used Hrs</span><span>Efficiency</span>
                        </div>
                        <div className="grid grid-cols-4 gap-2 text-cyan-400 border-b border-neutral-850">
                          <span>Sprint 21</span><span>140h</span><span>120h</span><span>85%</span>
                        </div>
                        <div className="grid grid-cols-4 gap-2 text-rose-400 border-b border-neutral-850">
                          <span>Sprint 22</span><span>180h</span><span>198h</span><span>-10% (Alert)</span>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full p-3 bg-neutral-950 rounded-lg text-center space-y-2 text-xs border border-neutral-850">
                        <p className="text-blue-400 font-bold">🎮 TACTICS WORLD MAP coordinates OVERLAYS</p>
                        <p className="text-neutral-500">Zone Grid [X:421, Y:890] • Threat level: High</p>
                        <div className="w-full h-8 bg-orange-600/20 text-orange-400 flex items-center justify-center font-bold text-[10px] rounded">
                          LAVA VISION CONE DETECTED
                        </div>
                      </div>
                    )}

                    {/* Laser green scanning line simulation */}
                    {screenAnalyzing && (
                      <div className="absolute inset-x-0 h-1 bg-emerald-500 animate-bounce shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                    )}
                  </div>

                  <button
                    onClick={triggerScreenAnalysis}
                    className="w-full p-2.5 bg-yellow-600 hover:bg-yellow-500 text-white rounded-lg text-xs font-semibold font-sans flex items-center justify-center space-x-2 transition"
                  >
                    {screenAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Eye className="w-4 h-4 text-white" />}
                    <span>Sync Dynamic Eye & Analyze Telemetry Screen</span>
                  </button>

                  {/* Analysis output logs */}
                  {screenAnalysisOutput ? (
                    <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-neutral-300 space-y-2 leading-relaxed">
                      <div className="flex border-b border-neutral-800 pb-1.5 font-bold uppercase tracking-wider text-[10px] text-yellow-500">
                        👁️ Gemini AI Screen Analysis output:
                      </div>
                      <p className="whitespace-pre-wrap">{screenAnalysisOutput}</p>
                    </div>
                  ) : (
                    <div className="p-1 text-center text-neutral-500 text-[10px]">
                      No active parse snapshot created yet. Press the scan trigger to parse coordinate structures.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* MEDIA TIMELINE EDITOR */}
            {activeTab === "video" && (
              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-4">
                  
                  {/* Aspect configuration bar */}
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-400 font-semibold uppercase">Video Controls:</span>
                    <div className="flex space-x-2">
                      <span className="text-neutral-400 mr-2">Ratio:</span>
                      {["16:9", "9:16", "1:1"].map(r => (
                        <button
                          key={r}
                          onClick={() => setAspectRatio(r)}
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border transition ${aspectRatio === r ? "bg-red-950/40 text-red-400 border-red-500/20" : "bg-neutral-900 border-neutral-800 text-neutral-400"}`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Render track timelines */}
                  <div className="bg-neutral-900/40 p-3 rounded-lg border border-neutral-800 space-y-2.5">
                    <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">Multimodal Timeline Sequencer Layers:</p>
                    
                    <div className="space-y-2 max-h-44 overflow-y-auto">
                      {videoLayers.map((ly) => (
                        <div key={ly.id} className="grid grid-cols-12 gap-2 p-1.5 bg-neutral-900 items-center rounded border border-neutral-850">
                          <span className="col-span-3 text-[10px] font-mono text-neutral-400 truncate">{ly.name}</span>
                          <span className="col-span-2 text-[8px] font-mono px-1 py-0.05 rounded bg-neutral-950 uppercase text-center text-neutral-500 inline-block truncate">{ly.type}</span>
                          
                          {/* Segment progress bar */}
                          <div className="col-span-6 relative h-4 bg-neutral-950 rounded overflow-hidden">
                            <div 
                              className={`absolute h-full rounded ${ly.color}`}
                              style={{ left: `${ly.start * 8}%`, width: `${ly.duration * 8}%` }}
                            />
                            <span className="absolute inset-0 text-[8px] font-mono text-center flex items-center justify-center text-neutral-100 font-extrabold text-shadow-sm">
                              {ly.start}s – {ly.start + ly.duration}s
                            </span>
                          </div>

                          <button 
                            onClick={() => setVideoLayers(prev => prev.filter(p => p.id !== ly.id))}
                            className="col-span-1 text-neutral-500 hover:text-red-400 p-0.5 text-center flex justify-center"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Inline timeline track modifier */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-2 pt-2 border-t border-neutral-800">
                      <input 
                        value={newTrackName}
                        onChange={(e) => setNewTrackName(e.target.value)}
                        placeholder="Add media file string..."
                        className="md:col-span-6 bg-neutral-950 border border-neutral-800 p-1.5 text-[10px] rounded text-neutral-200 focus:outline-none"
                      />
                      <select 
                        value={newTrackType}
                        onChange={(e: any) => setNewTrackType(e.target.value)}
                        className="md:col-span-3 bg-neutral-950 border border-neutral-800 p-1.5 text-[10px] rounded text-neutral-200 focus:outline-none"
                      >
                        <option value="video">Video Block</option>
                        <option value="audio">Audio Node</option>
                        <option value="filter">Overlay Filter</option>
                        <option value="text">Subtitles Card</option>
                      </select>
                      <button
                        onClick={addTimelineTrack}
                        className="md:col-span-3 bg-neutral-850 hover:bg-neutral-800 border border-neutral-700 p-1 rounded font-bold text-[10px] text-neutral-300 transition"
                      >
                        Insert Layer
                      </button>
                    </div>
                  </div>

                  {/* Rendering trigger */}
                  <div className="space-y-2">
                    <button
                      onClick={triggerVideoCompilation}
                      disabled={videoRendering}
                      className="w-full p-2.5 bg-red-650 hover:bg-red-600 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center justify-center space-x-2 transition"
                    >
                      {videoRendering ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                      <span>Compile Timeline & Render Digital Video Scene</span>
                    </button>

                    {/* Video Rendering progressions bar */}
                    {videoRendering && (
                      <div className="space-y-1 font-mono text-[10px]">
                        <div className="flex justify-between text-neutral-400">
                          <span>Progress: {videoProgress}%</span>
                          <span className="animate-pulse">Synthesizing Veo video frames...</span>
                        </div>
                        <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden">
                          <div className="h-full bg-red-500 transition-all duration-300" style={{ width: `${videoProgress}%` }} />
                        </div>
                      </div>
                    )}

                    {/* Render completed result preview */}
                    {renderedVideoUrl && (
                      <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-lg space-y-2">
                        <div className="flex justify-between items-center bg-neutral-950 p-2 border-b border-neutral-850 rounded">
                          <span className="text-[10px] text-red-400 font-bold uppercase tracking-wider">🎞️ Veo Output Scene Generated:</span>
                          <button
                            onClick={() => {
                              setUserInput(`Compile video project scene: "Synthwave Atmos Core with cyberpunk street view" duration 12s`);
                              setActiveTab("general");
                            }}
                            className="text-[9px] text-neutral-400 hover:text-white"
                          >
                            Save project file
                          </button>
                        </div>
                        
                        <video 
                          src={renderedVideoUrl} 
                          controls 
                          autoPlay 
                          loop 
                          className="w-full rounded border border-neutral-800 max-h-52 object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* CREATIVE UPGRADES */}
            {activeTab === "creative" && (
              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-semibold text-purple-400 flex items-center space-x-2">
                      <Sliders className="w-4 h-4 text-purple-400" />
                      <span>Creativity Temperature dialer</span>
                    </h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider bg-purple-950/40 text-purple-400 border border-purple-500/20">
                      Value: t={creativityTemp}
                    </span>
                  </div>

                  <div className="p-3 bg-neutral-900 rounded-lg border border-neutral-800 space-y-2">
                    <input 
                      type="range" 
                      min="0.1" 
                      max="1.8" 
                      step="0.1"
                      value={creativityTemp}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setCreativityTemp(val);
                        triggerSystemLog(`⚙️ Adjusted model temperature: ${val} (${val < 0.5 ? "Conservative" : val > 1.3 ? "Dreamer Storyteller" : "Balanced"})`);
                      }}
                      className="w-full accent-purple-500"
                    />

                    <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                      <span>t=0.1 Conservative Math</span>
                      <span>t=0.8 Balanced Prompting</span>
                      <span>t=1.8 Dreamer Storyteller</span>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-400">
                    High-temperature prompts invoke Lyria music generation clips and imaginative Veo cyberpunk story outlines instantly. Selecet a storyline template to try:
                  </p>

                  <div className="space-y-2">
                    {STORY_TEMPLATES.map(story => (
                      <button
                        key={story.id}
                        onClick={() => {
                          setUserInput(`Story writing upgrade: Complete detailed cyber fiction scenario starring: '${story.title}'. Background logic: ${story.outline}`);
                          triggerSystemLog(`📙 Spliced creative storytelling template: "${story.title}"`);
                        }}
                        className="w-full text-left p-2.5 bg-neutral-900 hover:bg-neutral-850 hover:border-purple-500/20 border border-neutral-800 rounded text-xs transition block"
                      >
                        <p className="font-semibold text-purple-400 mb-0.5">{story.title}</p>
                        <p className="text-[11px] text-neutral-400 truncate">{story.outline}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STUDY HALL WORKSPACE */}
            {activeTab === "study" && (
              <div className="space-y-4">
                
                {/* Topic selector */}
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-3.5">
                  <h3 className="text-xs font-semibold text-orange-400 flex items-center space-x-2">
                    <BookOpen className="w-4 h-4" />
                    <span>Focus Topic Study Hall</span>
                  </h3>
                  
                  <div className="flex space-x-3">
                    <input 
                      value={studyTopic}
                      onChange={(e) => setStudyTopic(e.target.value)}
                      placeholder="e.g. Physics, Advanced Calculus, S-Pen drivers"
                      className="flex-1 bg-neutral-900 border border-neutral-800 p-2 text-xs rounded text-neutral-200 focus:outline-none focus:border-orange-500/50"
                    />
                    
                    <button
                      onClick={generateInteractiveQuiz}
                      className="p-2 py-1.5 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded text-xs transition shadow-md shadow-orange-600/10"
                    >
                      Generate Quiz Deck
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Pomodoro circular timer */}
                  <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 flex flex-col items-center justify-center text-center space-y-3 shadow">
                    <p className="text-[10px] text-neutral-400 font-mono uppercase">Pomodoro Focus Timer</p>
                    
                    <div className="relative w-28 h-28 rounded-full border border-neutral-800 flex flex-col items-center justify-center">
                      <div className="text-md font-bold text-neutral-200 font-mono tracking-wider">
                        {Math.floor(studySessionTime / 60).toString().padStart(2, "0")}:
                        {(studySessionTime % 60).toString().padStart(2, "0")}
                      </div>
                      <span className="text-[9px] text-neutral-500">Mins Left</span>

                      {/* Small progression border */}
                      <div className="absolute inset-x-0 inset-y-0 rounded-full border-2 border-orange-500/20 bg-transparent scale-102" />
                    </div>

                    <div className="flex space-x-2">
                      <button 
                        onClick={() => setStudyTimerActive(!studyTimerActive)}
                        className={`p-1 px-3 text-[10px] font-bold rounded transition ${studyTimerActive ? "bg-red-950/40 text-red-400 border border-red-500/20" : "bg-emerald-950/40 text-emerald-400 border border-emerald-500/20"}`}
                      >
                        {studyTimerActive ? "Pause" : "Start"}
                      </button>
                      <button 
                        onClick={() => {
                          setStudySessionTime(25 * 60);
                          setStudyTimerActive(false);
                        }}
                        className="p-1 px-3 bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-neutral-400 text-[10px] rounded transition"
                      >
                        Reset
                      </button>
                    </div>
                  </div>

                  {/* Smart quiz flashcards */}
                  <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-3">
                    <p className="text-[10px] text-neutral-400 font-mono uppercase">Interactive Flashcards loop:</p>

                    <div className="space-y-1.5 max-h-36 overflow-y-auto">
                      {flashcards.map(card => (
                        <div key={card.id} className="p-2 bg-neutral-900 hover:bg-neutral-850 border border-neutral-850 rounded text-[11px] font-sans">
                          <p className="font-semibold text-orange-400">Q: {card.question}</p>
                          <p className="text-neutral-300 mt-1">A: {card.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* GAMING STRATEGY INTERACTIVE HUD */}
            {activeTab === "gaming" && (
              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-4">
                  <div className="flex justify-between items-center bg-neutral-900/40 p-1 px-2.5 rounded border border-neutral-800">
                    <span className="text-[10px] text-blue-400 font-bold font-mono">GAMING STRATEGIST AI ACTIVE OVERLAY:</span>
                    <span className="text-[10px] font-mono text-emerald-400 px-1 rounded animate-pulse">HUD Sync Live</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-500 font-mono uppercase">Target Level sector:</label>
                      <input 
                        value={gameActiveLevel}
                        onChange={(e) => setGameActiveLevel(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-800 p-2 text-xs rounded text-neutral-200 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-500 font-mono uppercase">Hotspots Coordinates:</label>
                      <input 
                        value={gameHUDCoords}
                        onChange={(e) => setGameHUDCoords(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-800 p-2 text-xs rounded text-neutral-200 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* strategy list output suggestions */}
                  <div className="p-3.5 bg-neutral-900 border border-neutral-800 rounded-lg space-y-2">
                    <div className="flex items-center space-x-1.5 text-blue-400 font-bold text-xs uppercase border-b border-neutral-800 pb-1">
                      <Gamepad2 className="w-3.5 h-3.5" />
                      <span>S-Pen Hotspots advice:</span>
                    </div>
                    <p className="text-xs text-neutral-300 leading-relaxed font-sans">{gameStrategyFeedback}</p>
                  </div>

                  {/* S-Pen overlay maps mock buttons */}
                  <div className="grid grid-cols-2 gap-2 text-center text-xs">
                    <button
                      onClick={() => {
                        setGameHUDCoords("X: 110.4 / Y: 290.1");
                        setGameStrategyFeedback("Danger vector alerts active: Area 110 contains highly mobile boss minions. Use wide area-of-effect spells drew on S-Pen board first!");
                        triggerSystemLog("🎮 Gaming HUD: Scanned Level Sector overlay coordinates.");
                      }}
                      className="p-2 bg-neutral-900 hover:bg-neutral-850 hover:text-white border border-neutral-800 rounded transition"
                    >
                      Scan S-Pen Coordinates
                    </button>
                    
                    <button
                      onClick={() => {
                        setUserInput("Generate custom RPG stat scaling metrics tree for gaming strategy maps.");
                        setActiveTab("general");
                      }}
                      className="p-2 bg-blue-950/40 text-blue-400 hover:bg-blue-900/20 border border-blue-500/20 rounded font-semibold transition"
                    >
                      AI Strategy Guide Prompt
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* HEALTH & NUTRITION COACH */}
            {activeTab === "health" && (
              <div className="space-y-4">
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-4">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    
                    {/* Calorie burn counter dial */}
                    <div className="p-3 bg-neutral-900/60 border border-neutral-800 rounded-lg">
                      <span className="text-[10px] text-neutral-400 font-mono block">Water Goal</span>
                      <p className="text-md font-extrabold text-lime-400 font-mono mt-1">{waterGlassesCount} / 8</p>
                      <button 
                        onClick={() => setWaterGlassesCount(waterGlassesCount + 1)}
                        className="text-[9px] bg-neutral-950 hover:bg-neutral-900 px-2 py-0.5 rounded text-neutral-400 border border-neutral-800 mt-1"
                      >
                        Drink Glass
                      </button>
                    </div>

                    <div className="p-3 bg-neutral-900/60 border border-neutral-800 rounded-lg">
                      <span className="text-[10px] text-neutral-400 font-mono block">Metabolic Burn</span>
                      <p className="text-md font-extrabold text-lime-400 font-mono mt-1">
                        {exerciseCompletedCount * 210} kcal
                      </p>
                      <span className="text-[9px] text-neutral-500">Formulated</span>
                    </div>

                    <div className="p-3 bg-neutral-900/60 border border-neutral-800 rounded-lg">
                      <span className="text-[10px] text-neutral-400 font-mono block">Day Pulse</span>
                      <p className="text-md font-extrabold text-rose-500 font-mono mt-1">74 bpm</p>
                      <span className="text-[9px] text-neutral-500">Resting Metric</span>
                    </div>

                  </div>

                  {/* Workout logs */}
                  <div className="bg-neutral-900/40 p-3.5 border border-neutral-800 rounded-lg space-y-3">
                    <div className="flex justify-between items-center border-b border-neutral-800 pb-1.5">
                      <p className="text-xs text-lime-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                        <Activity className="w-3.5 h-3.5" />
                        <span>Suggested Workout Plan:</span>
                      </p>
                      <button 
                        onClick={() => {
                          setExerciseCompletedCount(prev => prev + 1);
                          triggerSystemLog("💪 Workout checklist logs: Logged 210kcal metabolic activity!");
                        }}
                        className="text-[10px] bg-lime-600 hover:bg-lime-500 text-white font-semibold px-2 rounded py-0.5 transition"
                      >
                        ✔ Complete Set
                      </button>
                    </div>

                    <div className="space-y-1.5 text-xs text-neutral-300">
                      {workoutPlans[0]?.steps.map((st, i) => (
                        <div key={i} className="flex items-start space-x-2">
                          <span className="text-lime-500 font-mono font-bold block">{i+1}.</span>
                          <p>{st}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Nutrition scheduler log table */}
                  <div className="space-y-2">
                    <p className="text-[10px] text-neutral-400 font-mono uppercase">Smart Nutrtion meal schedule:</p>
                    
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {meals.map(meal => (
                        <div key={meal.id} className="flex justify-between items-center p-2 bg-neutral-900 border border-neutral-850 rounded text-xs">
                          <div>
                            <span className="text-lime-400 font-bold capitalize mr-2">[{meal.mealType}]</span>
                            <span className="text-neutral-200 font-medium">{meal.title}</span>
                          </div>
                          <span className="font-mono text-neutral-500 text-[10px]">{meal.calories} kcal</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>

          {/* TAB PANEL FOOTER METRIC HUD */}
          <footer className="p-3 bg-neutral-950 border-t border-neutral-800 flex justify-between items-center text-[10px] text-neutral-500 font-mono shrink-0">
            <span>S-Pen Bluetooth Status: Connected</span>
            <span>Memory Cache Buffer: OK</span>
          </footer>

        </section>

      </main>

      {/* FOOTER SECTION: Minimal, Humble, anti-slop */}
      <footer className="text-center py-5 border-t border-neutral-900 bg-neutral-950 mt-10 text-xs text-neutral-600 font-sans">
        <p>© 2026 askingGPT Companion • Powered securely by Google GenAI TypeScript SDK</p>
      </footer>
    </div>
  );
}
