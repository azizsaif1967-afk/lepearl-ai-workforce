import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Mic, Volume2, VolumeX, Sparkles } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import "./voicebot.css";

interface Msg { role: "user" | "bot"; content: string; }

const GREETING =
  "Hi, I'm Pearl, the AI concierge for Le Pearl Fashion. Ask me how any of the 13 agents work, or how AI runs a 2026 retail company. You can type or tap the mic to talk.";

const SUGGESTIONS = [
  "How does the CV agent work?",
  "What is the size × colour matrix?",
  "Can AI write our purchase orders?",
  "كيف تساعد الذكاء الاصطناعي متجرنا؟",
];

// Web Speech API typings are loose; cast to any.
const SR: any =
  typeof window !== "undefined"
    ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    : null;

export function VoiceBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "bot", content: GREETING }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [speakOn, setSpeakOn] = useState(true);
  const bodyRef = useRef<HTMLDivElement>(null);
  const recRef = useRef<any>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  const speak = useCallback((text: string) => {
    if (!speakOn || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    // pick an Arabic voice if the text is Arabic
    const isArabic = /[\u0600-\u06FF]/.test(text);
    u.lang = isArabic ? "ar-SA" : "en-US";
    u.rate = 1.02;
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang.startsWith(isArabic ? "ar" : "en"));
    if (match) u.voice = match;
    window.speechSynthesis.speak(u);
  }, [speakOn]);

  const send = useCallback(async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");
    const next = [...msgs, { role: "user" as const, content: q }];
    setMsgs(next);
    setBusy(true);
    try {
      const res = await apiRequest("POST", "/api/chat", {
        messages: next.map((m) => ({ role: m.role === "bot" ? "assistant" : "user", content: m.content })),
      });
      const data = await res.json();
      const reply = data.reply || "Sorry, please try again.";
      setMsgs((m) => [...m, { role: "bot", content: reply }]);
      speak(reply);
    } catch {
      setMsgs((m) => [...m, { role: "bot", content: "The live AI concierge runs on the app backend. On this static demo site it's a preview — open the in-app version for live replies. Marhaba! I'm Pearl, your Le Pearl concierge." }]);
    } finally {
      setBusy(false);
    }
  }, [msgs, busy, speak]);

  const toggleMic = () => {
    if (!SR) {
      setMsgs((m) => [...m, { role: "bot", content: "Voice input isn't supported in this browser — please type instead. (Try Chrome.)" }]);
      return;
    }
    if (listening) { recRef.current?.stop(); return; }
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e: any) => {
      const t = e.results[0][0].transcript;
      setInput(t);
      send(t);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  if (!open) {
    return (
      <button className="vb-fab" onClick={() => setOpen(true)} aria-label="Open AI concierge" data-testid="button-voicebot-open">
        <span className="vb-pulse"><MessageCircle size={20} /></span>
        Talk to Pearl
      </button>
    );
  }

  return (
    <div className="vb-panel" role="dialog" aria-label="Pearl AI concierge">
      <div className="vb-head">
        <span className="vb-avatar"><Sparkles size={18} /></span>
        <div>
          <h3>Pearl · AI Concierge</h3>
          <p>Live demo · English &amp; العربية</p>
        </div>
        <button className="vb-close" onClick={() => { window.speechSynthesis?.cancel(); setOpen(false); }} aria-label="Close" data-testid="button-voicebot-close">
          <X size={18} />
        </button>
      </div>

      <div className="vb-body" ref={bodyRef}>
        {msgs.map((m, i) => (
          <div key={i} className={`vb-msg ${m.role}`} data-testid={`vb-msg-${m.role}-${i}`}>{m.content}</div>
        ))}
        {busy && (
          <div className="vb-msg bot"><span className="vb-typing"><span /><span /><span /></span></div>
        )}
      </div>

      {msgs.length <= 1 && (
        <div className="vb-suggest">
          {SUGGESTIONS.map((s) => (
            <button key={s} className="vb-chip" onClick={() => send(s)} data-testid="vb-suggestion">{s}</button>
          ))}
        </div>
      )}

      <div className="vb-foot">
        <button
          className={`vb-btn vb-mic ${listening ? "listening" : ""}`}
          onClick={toggleMic}
          aria-label={listening ? "Stop listening" : "Speak"}
          data-testid="button-voicebot-mic"
        >
          <Mic size={18} />
        </button>
        <input
          className="vb-input"
          value={input}
          placeholder={listening ? "Listening…" : "Ask Pearl anything…"}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send(input)}
          data-testid="input-voicebot"
        />
        <button className="vb-btn" onClick={() => send(input)} disabled={busy || !input.trim()} aria-label="Send" data-testid="button-voicebot-send">
          <Send size={16} />
        </button>
      </div>
      <button className="vb-toggle-speak" onClick={() => { setSpeakOn((s) => !s); window.speechSynthesis?.cancel(); }} style={{ alignSelf: "center", marginBottom: 8 }} data-testid="button-voicebot-speak">
        {speakOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
        {speakOn ? "Voice replies on" : "Voice replies off"}
      </button>
    </div>
  );
}
