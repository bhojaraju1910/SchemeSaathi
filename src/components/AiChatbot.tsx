import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../api/axios';
import { useCompare } from '../context/CompareContext';
import CategoryIcon from './CategoryIcon';
import {
  AlertCircleIcon,
  ChevronRightIcon,
  CloseIcon,
  LoaderIcon,
  SendIcon,
  SparklesIcon,
} from './Icons';

interface SuggestedSchemeItem {
  _id: string;
  slug: string;
  title: string;
  category: string;
  level: 'central' | 'state';
  state: string;
  translations?: {
    kn?: { title?: string };
    hi?: { title?: string };
    te?: { title?: string };
  };
}

interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestedSchemes?: SuggestedSchemeItem[];
  followUps?: string[];
  isError?: boolean;
  failedPrompt?: string;
}

export const AiChatbot: React.FC = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { compareIds } = useCompare();

  const lang = (['en', 'kn', 'hi', 'te'].includes(i18n.language) ? i18n.language : 'en') as
    | 'en'
    | 'kn'
    | 'hi'
    | 'te';

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const hasBottomBar =
    (compareIds.length > 0 && location.pathname !== '/compare') ||
    location.pathname.startsWith('/schemes/');

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, sending, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const starterPrompts = [
    t('chatbot.starter1'),
    t('chatbot.starter2'),
    t('chatbot.starter3'),
    t('chatbot.starter4'),
  ];

  const handleNewChat = () => {
    setMessages([]);
    setInput('');
    inputRef.current?.focus();
  };

  const sendMessage = async (rawText: string, isRetry = false) => {
    const trimmed = rawText.trim();
    if (!trimmed || sending) return;

    const historyForRequest = messages
      .filter((m) => !m.isError)
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    if (!isRetry) {
      const userMsg: ChatMessageItem = {
        id: `u_${Date.now()}`,
        role: 'user',
        content: trimmed,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
    } else {
      // Remove previous error bubble before retrying
      setMessages((prev) => prev.filter((m) => !m.isError));
    }

    setSending(true);
    try {
      const res = await api.post('/chat', {
        message: trimmed,
        language: lang,
        history: historyForRequest,
      });

      const data = res.data || {};
      const assistantMsg: ChatMessageItem = {
        id: `a_${Date.now()}`,
        role: 'assistant',
        content:
          typeof data.reply === 'string' && data.reply.trim()
            ? data.reply
            : t('chatbot.errorFallback'),
        suggestedSchemes: Array.isArray(data.suggestedSchemes) ? data.suggestedSchemes : [],
        followUps: Array.isArray(data.followUps) ? data.followUps : [],
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      const serverMsg =
        err?.response?.data?.message ||
        (err?.message && err.message !== 'NON_JSON_HTML_RESPONSE' ? err.message : null) ||
        t('chatbot.errorFallback');

      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'assistant',
          content: String(serverMsg),
          isError: true,
          failedPrompt: trimmed,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const getLocalizedTitle = (scheme: SuggestedSchemeItem) => {
    if (lang === 'kn' && scheme.translations?.kn?.title) {
      return scheme.translations.kn.title;
    }
    if (lang === 'hi' && scheme.translations?.hi?.title) {
      return scheme.translations.hi.title;
    }
    if (lang === 'te' && scheme.translations?.te?.title) {
      return scheme.translations.te.title;
    }
    return scheme.title;
  };

  const positionClass = hasBottomBar
    ? 'bottom-20 right-3 sm:right-6'
    : 'bottom-4 right-3 sm:bottom-6 sm:right-6';

  return (
    <div className={`ai-chatbot-widget no-print fixed ${positionClass} z-50`}>
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={t('chatbot.launcherLabel')}
          data-testid="ai-chatbot-launcher"
          className="min-h-[48px] pl-2.5 pr-4 sm:pr-5 py-2 rounded-full bg-[var(--navy)] text-[var(--cream)] border border-[var(--line-dark)] shadow-[var(--shadow-float)] hover:bg-[var(--navy-2)] transition-transform duration-150 hover:-translate-y-0.5 inline-flex items-center gap-2.5 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full bg-[var(--accent)] text-[var(--navy)] inline-flex items-center justify-center shrink-0">
            <SparklesIcon size={17} />
          </span>
          <span className="text-sm font-bold whitespace-nowrap hidden sm:inline">
            {t('chatbot.launcherLabel')}
          </span>
          <span className="text-sm font-bold whitespace-nowrap sm:hidden">
            {t('chatbot.launcherShort')}
          </span>
        </button>
      ) : (
        <section
          role="dialog"
          aria-label={t('chatbot.title')}
          data-testid="ai-chatbot-drawer"
          className="w-[calc(100vw-1.5rem)] sm:w-[410px] h-[min(590px,calc(100dvh-6.5rem))] flex flex-col rounded-[18px] overflow-hidden border border-[var(--line)] bg-[var(--cream)] shadow-[var(--shadow-float)]"
        >
          {/* Dark Navy Editorial Header */}
          <header className="hero-editorial-bg text-[var(--cream)] px-4 py-3.5 border-b border-[var(--line-dark)] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-[var(--accent)] text-[var(--navy)] inline-flex items-center justify-center shrink-0">
                <SparklesIcon size={18} />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-sm sm:text-base font-bold text-[var(--cream)] truncate leading-snug">
                  {t('chatbot.title')}
                </h2>
                <p className="text-[11px] text-[var(--muted-dark)] truncate">
                  {t('chatbot.subtitle')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleNewChat}
                  className="min-h-[36px] px-2.5 rounded-full border border-[var(--line-dark)] text-[11px] font-semibold text-[var(--cream)] hover:border-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t('chatbot.newChat')}
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t('chatbot.close')}
                data-testid="ai-chatbot-close"
                className="min-h-[38px] min-w-[38px] rounded-full border border-[var(--line-dark)] text-[var(--cream)] hover:bg-[var(--navy-2)] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <CloseIcon size={17} />
              </button>
            </div>
          </header>

          {/* Messages Feed */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-4 bg-[var(--cream)]"
            aria-live="polite"
          >
            {/* Greeting Message */}
            <div className="flex items-start gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[var(--navy)] text-[var(--accent)] inline-flex items-center justify-center shrink-0 mt-0.5">
                <SparklesIcon size={14} />
              </span>
              <div className="space-y-3 min-w-0 flex-1">
                <div className="rounded-[14px] rounded-tl-[4px] bg-[var(--paper)] border border-[var(--line)] px-3.5 py-3 text-sm text-[var(--navy)] leading-relaxed shadow-[var(--shadow-paper)]">
                  <p>{t('chatbot.greeting')}</p>
                </div>

                {messages.length === 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-[var(--muted)]">
                      {t('chatbot.starterHeading')}
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {starterPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => sendMessage(prompt)}
                          disabled={sending}
                          className="min-h-[40px] px-3.5 py-2 rounded-[12px] bg-[var(--paper)] border border-[var(--line)] hover:border-[var(--navy)] text-left text-xs font-semibold text-[var(--navy)] transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Conversation History */}
            {messages.map((msg, idx) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-[14px] rounded-br-[4px] bg-[var(--navy)] text-[var(--cream)] px-3.5 py-2.5 text-sm leading-relaxed">
                      {msg.content}
                    </div>
                  </div>
                );
              }

              if (msg.isError) {
                return (
                  <div key={msg.id} className="flex items-start gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-[var(--error-bg)] border border-[var(--error-border)] text-[var(--error)] inline-flex items-center justify-center shrink-0 mt-0.5">
                      <AlertCircleIcon size={15} />
                    </span>
                    <div
                      role="alert"
                      className="flex-1 min-w-0 rounded-[14px] rounded-tl-[4px] bg-[var(--error-bg)] border border-[var(--error-border)] px-3.5 py-3 text-xs sm:text-sm text-[var(--error)] space-y-2"
                    >
                      <p className="font-semibold leading-snug">{msg.content}</p>
                      {msg.failedPrompt && (
                        <button
                          type="button"
                          onClick={() => sendMessage(msg.failedPrompt!, true)}
                          className="min-h-[34px] px-3 py-1 rounded-full bg-[var(--paper)] border border-[var(--error-border)] text-xs font-bold text-[var(--navy)] hover:border-[var(--navy)] cursor-pointer"
                        >
                          {t('chatbot.retry')}
                        </button>
                      )}
                    </div>
                  </div>
                );
              }

              const isLatestAssistant = idx === messages.length - 1;

              return (
                <div key={msg.id} className="flex items-start gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[var(--navy)] text-[var(--accent)] inline-flex items-center justify-center shrink-0 mt-0.5">
                    <SparklesIcon size={14} />
                  </span>

                  <div className="space-y-2.5 min-w-0 flex-1">
                    <div className="rounded-[14px] rounded-tl-[4px] bg-[var(--paper)] border border-[var(--line)] px-3.5 py-3 text-sm text-[var(--navy)] leading-relaxed shadow-[var(--shadow-paper)] whitespace-pre-line">
                      {msg.content}
                    </div>

                    {msg.suggestedSchemes && msg.suggestedSchemes.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                          {t('chatbot.matchedLabel')}
                        </p>
                        <div className="space-y-1.5">
                          {msg.suggestedSchemes.map((scheme) => (
                            <Link
                              key={scheme.slug || scheme._id}
                              to={`/schemes/${scheme._id || scheme.slug}`}
                              onClick={() => setIsOpen(false)}
                              className="group flex items-center justify-between gap-2.5 p-2.5 rounded-[12px] bg-[var(--paper)] border border-[var(--line)] hover:border-[var(--navy)] transition-colors"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <CategoryIcon kind={scheme.category} size={15} withChip />
                                <div className="min-w-0">
                                  <p className="text-xs font-bold text-[var(--navy)] group-hover:text-[var(--accent-ink)] truncate">
                                    {getLocalizedTitle(scheme).split('(')[0].trim()}
                                  </p>
                                  <p className="text-[11px] text-[var(--muted)] truncate">
                                    {scheme.level === 'central'
                                      ? t('schemesPage.levelCentral')
                                      : scheme.state}
                                  </p>
                                </div>
                              </div>
                              <ChevronRightIcon
                                size={15}
                                className="text-[var(--muted)] group-hover:text-[var(--navy)] shrink-0"
                              />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {isLatestAssistant && msg.followUps && msg.followUps.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-bold text-[var(--muted)]">
                          {t('chatbot.followUpLabel')}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.followUps.map((q) => (
                            <button
                              key={q}
                              type="button"
                              onClick={() => sendMessage(q)}
                              disabled={sending}
                              className="min-h-[34px] px-3 py-1 rounded-full bg-[var(--paper)] border border-[var(--line)] hover:border-[var(--navy)] text-[11px] font-semibold text-[var(--navy)] text-left transition-colors cursor-pointer disabled:opacity-50"
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {sending && (
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[var(--navy)] text-[var(--accent)] inline-flex items-center justify-center shrink-0">
                  <LoaderIcon size={14} />
                </span>
                <div className="rounded-[14px] bg-[var(--paper)] border border-[var(--line)] px-3.5 py-2.5 text-xs font-medium text-[var(--muted)]">
                  {t('chatbot.thinking')}
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <form
            onSubmit={handleSubmit}
            className="bg-[var(--paper)] border-t border-[var(--line)] p-3 space-y-2 shrink-0"
          >
            <div className="flex items-center gap-2">
              <label htmlFor="ai-chatbot-input" className="sr-only">
                {t('chatbot.inputPlaceholder')}
              </label>
              <input
                ref={inputRef}
                id="ai-chatbot-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('chatbot.inputPlaceholder')}
                maxLength={600}
                disabled={sending}
                className="editorial-input flex-1 min-w-0 !min-h-[44px] px-3.5 py-2 text-sm placeholder:text-[var(--muted)]"
              />
              <button
                type="submit"
                disabled={!input.trim() || sending}
                aria-label={t('chatbot.send')}
                data-testid="ai-chatbot-send"
                className="btn-accent-pill !min-h-[44px] px-4 inline-flex items-center justify-center gap-1.5 text-xs cursor-pointer disabled:opacity-50 shrink-0"
              >
                <SendIcon size={15} />
                <span>{t('chatbot.send')}</span>
              </button>
            </div>
            <p className="text-[10px] text-[var(--muted)] text-center leading-tight">
              {t('chatbot.disclaimer')}
            </p>
          </form>
        </section>
      )}
    </div>
  );
};

export default AiChatbot;
