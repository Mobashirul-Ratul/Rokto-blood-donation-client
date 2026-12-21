"use client";
import { useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

interface Msg { role: "user" | "assistant"; content: string }

const SUGGESTIONS = ["Who can donate blood?", "How should I prepare?", "What happens after donating?"];
const INTRO: Msg = {
  role: "assistant",
  content: "Hi! Ask me anything about donating blood: eligibility, preparation, the process, or aftercare. I share general information only, so please see a healthcare professional for personal medical advice.",
};

export function Chatbot() {
  const [messages, setMessages] = useState<Msg[]>([INTRO]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages, busy]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    const next = [...messages, { role: "user", content } as Msg];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      // the intro message is UI-only, the API conversation must start with a user message
      const res = await api<{ reply: string }>("/chatbot", { method: "POST", body: { messages: next.slice(1) }, auth: false });
      setMessages([...next, { role: "assistant", content: res.reply }]);
    } catch (e) {
      setMessages([...next, { role: "assistant", content: e instanceof Error ? `Sorry, I couldn't answer that. ${e.message}` : "Sorry, something went wrong." }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="lg" className="fixed bottom-5 right-5 z-30 rounded-full shadow-lg bg-red-600" aria-label="Open blood donation assistant">
          <MessageCircle /> Ask Rokto
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-md bg-card sm:w-[26rem]">
        <div className="border-b p-4 pr-12">
          <SheetTitle className="font-display text-lg font-bold">Blood donation assistant</SheetTitle>
          <p className="text-xs text-muted-foreground">General information, not medical advice.</p>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((m, i) => (
            <div key={i} className={cn("max-w-[88%] whitespace-pre-wrap rounded-lg px-3 py-2 text-sm leading-relaxed", m.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted")}>
              {m.content}
            </div>
          ))}
          {busy && <div className="flex w-fit items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground"><Loader2 className="size-4 animate-spin" /> Thinking</div>}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {SUGGESTIONS.map((s) => <Button key={s} variant="outline" size="sm" onClick={() => send(s)}>{s}</Button>)}
            </div>
          )}
          <div ref={endRef} />
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t p-3">
          <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question" aria-label="Your question" maxLength={500} />
          <Button type="submit" size="icon" disabled={busy || !input.trim()} aria-label="Send"><Send /></Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
