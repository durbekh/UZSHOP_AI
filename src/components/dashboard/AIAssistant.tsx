import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { aiProvider } from '@/services/ai';
import { cn, generateId } from '@/lib/utils';
import type { ChatMessage } from '@/types';

const SUGGESTED_PROMPTS = [
  'Doʻkonimni qanday rivojlantiraman?',
  'Mahsulot uchun taʼrif yoz',
  'Reklama matni yarat',
  'Savdolarimni tahlil qil',
];

export function AIAssistant() {
  const { activeStore, activeStoreProducts, activeStoreOrders } = useApp();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_welcome',
      role: 'assistant',
      content:
        'Assalomu alaykum! Men UZSHOP AI yordamchingizman. Doʻkoningiz savdosini tahlil qilish, mahsulot taʼrifi yoki reklama matni yozishda yordam beraman.',
      timestamp: new Date().toISOString(),
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendPrompt = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || streaming) return;

    const userMsg: ChatMessage = {
      id: generateId('usr_msg'),
      role: 'user',
      content: clean,
      timestamp: new Date().toISOString(),
    };
    const assistantId = generateId('ai_msg');
    const placeholderMsg: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg, placeholderMsg]);
    setInput('');
    setStreaming(true);

    try {
      await aiProvider.chat(
        clean,
        {
          store: activeStore,
          products: activeStoreProducts,
          orders: activeStoreOrders,
        },
        (partial) => {
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, content: partial } : m))
          );
        }
      );
    } finally {
      setStreaming(false);
    }
  };

  return (
    <>
      {/* Floating trigger button */}
      <div className="fixed bottom-20 right-4 z-40 lg:bottom-6 lg:right-6">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="AI yordamchini ochish"
          className="ai-gradient group flex h-12 items-center gap-2 rounded-full px-4 text-sm font-medium text-white shadow-glow transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          {open ? (
            <X className="h-4 w-4" strokeWidth={1.8} />
          ) : (
            <Sparkles className="h-4 w-4" strokeWidth={1.8} />
          )}
          <span className="hidden sm:inline">{open ? 'Yopish' : 'AI Yordamchi'}</span>
        </button>
      </div>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-36 right-4 z-50 flex h-[480px] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-[20px] border border-border bg-surface shadow-elevated lg:bottom-20 lg:right-6"
          >
            {/* Header */}
            <div className="ai-gradient flex items-center justify-between px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20">
                  <Bot className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold">UZSHOP AI Yordamchi</p>
                  <p className="text-[11px] text-white/80">
                    {activeStore?.name ?? 'Doʻkon'} boʻyicha onlayn
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Yopish"
                className="rounded-lg p-1 text-white/80 hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-background p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'flex',
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  <div
                    className={cn(
                      'max-w-[85%] whitespace-pre-line rounded-[14px] px-3.5 py-2.5 text-xs leading-relaxed',
                      msg.role === 'user'
                        ? 'bg-foreground text-white'
                        : 'border border-border bg-surface text-foreground shadow-soft'
                    )}
                  >
                    {msg.content || (
                      <span className="inline-flex items-center gap-1 text-muted">
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
                        <span
                          className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary"
                          style={{ animationDelay: '0.12s' }}
                        />
                        <span
                          className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary"
                          style={{ animationDelay: '0.24s' }}
                        />
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Suggested Prompts */}
            <div className="border-t border-border bg-surface px-3 pt-2.5 pb-1">
              <div className="flex gap-1.5 overflow-x-auto pb-1.5">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={streaming}
                    onClick={() => sendPrompt(prompt)}
                    className="shrink-0 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-foreground hover:border-primary hover:text-primary transition-colors disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="flex items-center gap-2 border-t border-border bg-surface p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Savolingizni yozing..."
                className="h-9 flex-1 rounded-[10px] border border-border bg-background px-3 text-xs text-foreground placeholder:text-muted/70 focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || streaming}
                aria-label="Yuborish"
                className="ai-gradient flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-white disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
