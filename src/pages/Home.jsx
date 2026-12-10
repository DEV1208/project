import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Video,
  Users,
  Mail,
  Check,
  Mic,
  VideoIcon,
  ShieldCheck,
  Clock,
  RotateCcw,
  Sparkles,
  RefreshCw,
  X
} from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [windowState, setWindowState] = useState('normal'); // 'normal' | 'minimized' | 'expanded' | 'closed'

  // Easter Egg: Interactive Corporate Jargon Translator
  const [jargonOpen, setJargonOpen] = useState(false);
  const [jargonIndex, setJargonIndex] = useState(0);
  const [isTranslated, setIsTranslated] = useState(false);

  const jargonExamples = [
    {
      buzzword: '“Let’s circle back and synergize our bandwidth offline.”',
      plain: '“Let’s discuss this one-on-one tomorrow after we check our schedules.”'
    },
    {
      buzzword: '“Per my last email, please advise at your earliest convenience.”',
      plain: '“Following up on Tuesday’s note—could you confirm by 3:00 PM today?”'
    },
    {
      buzzword: '“We need to boil the ocean to move the needle on this.”',
      plain: '“Let’s focus on the single highest-impact task first.”'
    }
  ];

  useEffect(() => {
    let buffer = '';
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      buffer = (buffer + e.key.toLowerCase()).slice(-6);
      if (buffer === 'jargon') {
        setJargonOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const nextJargon = () => {
    setIsTranslated(false);
    setJargonIndex((prev) => (prev + 1) % jargonExamples.length);
  };

  const topics = [
    {
      number: '01',
      title: 'Video Calls',
      tag: 'Synchronous Collaboration',
      description:
        'Learn how to schedule effective virtual meetings, prepare an agenda, communicate professionally, and follow proper meeting etiquette.',
      icon: Video,
      route: '/video-calls',
      features: [
        'Meeting preparation and scheduling',
        'Professional video call etiquette',
        'Following up after meetings'
      ],
      button: 'Explore Video Calls',
      theme: {
        card: 'bg-white dark:bg-[#16191E] border-zinc-300 dark:border-zinc-800 hover:border-rose-500/70 dark:hover:border-rose-400/45',
        number: 'group-hover:text-rose-600 dark:group-hover:text-rose-400',
        iconBox: 'bg-rose-50/80 text-rose-600 border-rose-200/80 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-400/20',
        tag: 'text-rose-600 dark:text-rose-400',
        divider: 'border-zinc-200 dark:border-zinc-800',
        check: 'text-rose-600 dark:text-rose-400',
        button:
          'border-zinc-300 group-hover:border-rose-600 dark:border-zinc-700 dark:group-hover:border-rose-400 bg-zinc-100 hover:bg-rose-600 group-hover:bg-rose-600 dark:bg-[#1E2229] dark:hover:bg-rose-400 dark:group-hover:bg-rose-400 text-zinc-900 hover:text-white group-hover:text-white dark:text-zinc-100 dark:hover:text-zinc-950 dark:group-hover:text-zinc-950 focus-visible:ring-rose-600'
      }
    },
    {
      number: '02',
      title: 'Customer Relations (CRM)',
      tag: 'Client & Support Operations',
      description:
        'Understand how businesses manage customer relationships, respond to support requests, and communicate important service updates.',
      icon: Users,
      route: '/crm',
      features: [
        'Understanding CRM systems',
        'Customer support communication',
        'Incident updates and notifications'
      ],
      button: 'Explore CRM',
      theme: {
        card: 'bg-white dark:bg-[#16191E] border-zinc-300 dark:border-zinc-800 hover:border-amber-500/70 dark:hover:border-amber-400/45',
        number: 'group-hover:text-amber-600 dark:group-hover:text-amber-400',
        iconBox: 'bg-amber-50/80 text-amber-700 border-amber-200/80 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-400/20',
        tag: 'text-amber-700 dark:text-amber-400',
        divider: 'border-zinc-200 dark:border-zinc-800',
        check: 'text-amber-600 dark:text-amber-400',
        button:
          'border-zinc-300 group-hover:border-amber-600 dark:border-zinc-700 dark:group-hover:border-amber-400 bg-zinc-100 hover:bg-amber-600 group-hover:bg-amber-600 dark:bg-[#1E2229] dark:hover:bg-amber-400 dark:group-hover:bg-amber-400 text-zinc-900 hover:text-white group-hover:text-white dark:text-zinc-100 dark:hover:text-zinc-950 dark:group-hover:text-zinc-950 focus-visible:ring-amber-600'
      }
    },
    {
      number: '03',
      title: 'Professional Emails',
      tag: 'Asynchronous Writing',
      description:
        'Discover how to write clear, respectful, and effective workplace emails that communicate information without unnecessary confusion.',
      icon: Mail,
      route: '/emails',
      features: [
        'Writing meaningful subject lines',
        'Professional greetings and closing',
        'Clear and concise communication'
      ],
      button: 'Explore Emails',
      theme: {
        card: 'bg-white dark:bg-[#16191E] border-zinc-300 dark:border-zinc-800 hover:border-emerald-600/70 dark:hover:border-emerald-400/45',
        number: 'group-hover:text-emerald-700 dark:group-hover:text-emerald-400',
        iconBox: 'bg-emerald-50/80 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-400/20',
        tag: 'text-emerald-700 dark:text-emerald-400',
        divider: 'border-zinc-200 dark:border-zinc-800',
        check: 'text-emerald-700 dark:text-emerald-400',
        button:
          'border-zinc-300 group-hover:border-emerald-700 dark:border-zinc-700 dark:group-hover:border-emerald-400 bg-zinc-100 hover:bg-emerald-700 group-hover:bg-emerald-700 dark:bg-[#1E2229] dark:hover:bg-emerald-400 dark:group-hover:bg-emerald-400 text-zinc-900 hover:text-white group-hover:text-white dark:text-zinc-100 dark:hover:text-zinc-950 dark:group-hover:text-zinc-950 focus-visible:ring-emerald-700'
      }
    }
  ];

  const isExpanded = windowState === 'expanded';
  const currentJargon = jargonExamples[jargonIndex];

  return (
    <div className="w-full text-left">
      <style>{`
        @keyframes panelReveal {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-panel-reveal {
          animation: panelReveal 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="pt-8 pb-20 border-b border-zinc-300 dark:border-zinc-800">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Editorial Typography */}
          <div
            className={`${
              isExpanded ? 'lg:col-span-12' : 'lg:col-span-6'
            } flex flex-col items-start transition-all duration-300 ease-out`}
          >
            <button
              type="button"
              onClick={() => setJargonOpen((prev) => !prev)}
              className="group inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-blue-500/10 border border-zinc-300 dark:border-blue-400/25 hover:border-blue-600 dark:hover:border-blue-400/60 text-blue-700 dark:text-blue-300 text-xs font-medium shadow-2xs dark:shadow-none mb-6 active:scale-95 transition-all duration-150 ease-out cursor-pointer"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-blue-700 dark:bg-blue-400 transition-transform duration-200 group-hover:scale-125"
                aria-hidden="true"
              />
              <span>COMM-1173 · Communication Strategies</span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                · Jargon Decoder
              </span>
            </button>

            {/* Interactive Easter Egg: Corporate Jargon -> Plain English Decoder */}
            {jargonOpen && (
              <div className="animate-panel-reveal w-full max-w-xl mb-6 rounded-2xl bg-white dark:bg-[#16191E] border border-blue-500/60 dark:border-blue-400/40 shadow-[0_8px_24px_rgba(29,78,216,0.1)] dark:shadow-none p-5">
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-2 text-xs font-medium text-blue-700 dark:text-blue-400">
                    <Sparkles size={14} aria-hidden="true" />
                    <span>Interactive Mini-Tool · Corporate Jargon Translator</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setJargonOpen(false)}
                    aria-label="Close jargon decoder"
                    className="p-1 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div
                  key={`${jargonIndex}-${isTranslated}`}
                  className="animate-panel-reveal p-3.5 rounded-xl bg-zinc-100/90 dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-800 mb-3"
                >
                  <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                    {isTranslated ? 'Clear Workplace English:' : 'Confusing Office Buzzwords:'}
                  </p>
                  <p
                    className={`text-sm font-medium leading-relaxed ${
                      isTranslated
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-zinc-900 dark:text-zinc-100'
                    }`}
                  >
                    {isTranslated ? currentJargon.plain : currentJargon.buzzword}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setIsTranslated((prev) => !prev)}
                    className="px-3.5 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-zinc-950 text-xs font-medium transition-colors cursor-pointer"
                  >
                    {isTranslated ? 'Show Original Jargon' : 'Translate to Plain English'}
                  </button>

                  <button
                    type="button"
                    onClick={nextJargon}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors cursor-pointer"
                  >
                    <RefreshCw size={12} aria-hidden="true" />
                    <span>Next Phrase ({jargonIndex + 1}/{jargonExamples.length})</span>
                  </button>
                </div>
              </div>
            )}

            <h1 className="text-5xl sm:text-6xl font-medium text-zinc-950 dark:text-white tracking-[-0.03em] leading-[1.06] mb-6">
              Remote{' '}
              <span className="text-blue-700 dark:text-blue-400 font-normal">
                Work Guide
              </span>
            </h1>

            <p className="text-lg text-zinc-800 dark:text-zinc-300 leading-relaxed mb-4 max-w-2xl">
             Communication skills are a core component of everyday work environments. With the continuing growth of technology, businesses have started to rely heavily on digital tools as a means of primary communication. Due to this, the importance of professional communication has become one of the most important aspects of remote work.            </p>

            <p className="text-base text-zinc-700 dark:text-zinc-400 leading-relaxed mb-4 max-w-2xl">
              This guide will walk you through three of the most important areas of workplace communication heavily used in remote-work settings: video calls, customer relationship management and professional emails. 
            </p>

           
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#workplace-modules"
                className="group px-6 py-3 bg-blue-700 hover:bg-blue-800 dark:bg-blue-500 dark:hover:bg-blue-400 active:scale-[0.98] text-white dark:text-zinc-950 font-medium rounded-lg border border-blue-800 dark:border-blue-400 shadow-sm transition-all duration-150 ease-out inline-flex items-center gap-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
              >
                <span>Explore all 3 modules</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Product Window with Working macOS Controls */}
          <div
            className={`${
              isExpanded ? 'lg:col-span-12' : 'lg:col-span-6'
            } w-full transition-all duration-300 ease-out`}
          >
            {windowState === 'closed' ? (
              <div className="animate-panel-reveal rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 p-6 flex items-center justify-between gap-4 shadow-2xs">
                <div>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    Simulator window closed
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Reopen to preview Video Calls, CRM, and Email etiquette examples.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWindowState('normal')}
                  className="px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-xs font-medium text-zinc-900 dark:text-zinc-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>Reopen Window</span>
                </button>
              </div>
            ) : (
              <div className="rounded-2xl bg-white dark:bg-[#16191E] text-zinc-900 dark:text-zinc-100 border border-zinc-300 dark:border-zinc-800 shadow-[0_8px_28px_rgba(9,9,11,0.09)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] overflow-hidden transition-all duration-300 ease-out">
                {/* Top App Window Bar with Functional macOS Buttons */}
                <div className="flex items-center justify-between px-4 py-3 bg-zinc-100 dark:bg-[#111317] border-b border-zinc-300 dark:border-zinc-800">
                  <div className="flex items-center gap-2" role="group" aria-label="Window controls">
                    <button
                      type="button"
                      onClick={() => setWindowState('closed')}
                      title="Close window"
                      aria-label="Close simulator window"
                      className="group relative w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-600 flex items-center justify-center transition-transform duration-150 active:scale-90 cursor-pointer"
                    >
                      <span className="opacity-0 group-hover:opacity-100 text-[8px] leading-none font-bold text-rose-950">
                        ×
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setWindowState(windowState === 'minimized' ? 'normal' : 'minimized')
                      }
                      title={windowState === 'minimized' ? 'Restore window' : 'Minimize window'}
                      aria-label={windowState === 'minimized' ? 'Restore simulator window' : 'Minimize simulator window'}
                      className="group relative w-3 h-3 rounded-full bg-amber-400 hover:bg-amber-500 flex items-center justify-center transition-transform duration-150 active:scale-90 cursor-pointer"
                    >
                      <span className="opacity-0 group-hover:opacity-100 text-[8px] leading-none font-bold text-amber-950">
                        −
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setWindowState(windowState === 'expanded' ? 'normal' : 'expanded')
                      }
                      title={windowState === 'expanded' ? 'Exit full width' : 'Expand window'}
                      aria-label={windowState === 'expanded' ? 'Restore default simulator size' : 'Expand simulator window'}
                      className="group relative w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center transition-transform duration-150 active:scale-90 cursor-pointer"
                    >
                      <span className="opacity-0 group-hover:opacity-100 text-[8px] leading-none font-bold text-emerald-950">
                        +
                      </span>
                    </button>
                  </div>

                  <span className="text-xs text-zinc-600 dark:text-zinc-400 font-medium truncate px-2">
                    RemoteConnect · Workplace Etiquette Simulator
                  </span>

                  <span className="text-xs text-blue-700 dark:text-blue-400 font-medium shrink-0">
                    Module 0{activeTab + 1}
                  </span>
                </div>

                {/* Collapsible Window Body */}
                <div
                  className={`transition-all duration-300 ease-out overflow-hidden ${
                    windowState === 'minimized'
                      ? 'max-h-0 opacity-0'
                      : 'max-h-[640px] opacity-100'
                  }`}
                >
                  {/* Unified Cobalt Channel Switcher Tabs */}
                  <div className="grid grid-cols-3 border-b border-zinc-300 dark:border-zinc-800 bg-zinc-100/70 dark:bg-[#13161B]">
                    {topics.map((topic, index) => {
                      const Icon = topic.icon;
                      const active = activeTab === index;

                      return (
                        <button
                          key={topic.route}
                          type="button"
                          onClick={() => setActiveTab(index)}
                          className={`flex items-center justify-center gap-2 py-3 px-3 text-xs font-medium border-b-2 transition-colors duration-150 ease-out cursor-pointer ${
                            active
                              ? 'border-blue-700 text-blue-700 dark:border-blue-400 dark:text-blue-300 bg-white dark:bg-[#16191E]'
                              : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                          }`}
                        >
                          <Icon size={14} aria-hidden="true" />
                          <span className="truncate">
                            {index === 0 ? 'Video Calls' : index === 1 ? 'CRM' : 'Emails'}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated Tab Content */}
                  <div key={activeTab} className="p-6 animate-panel-reveal">
                    {activeTab === 0 && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium text-zinc-950 dark:text-white">
                              Weekly Project Alignment
                            </p>
                            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                              Agenda circulated 24h in advance · 25 min scheduled
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-300 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-400/25 text-xs font-medium shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-700 dark:bg-blue-400" />
                            In Progress
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-xl bg-zinc-100/80 dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-800 p-4 flex flex-col justify-between h-28 transition-transform duration-200 hover:-translate-y-0.5">
                            <div className="flex items-center justify-between">
                              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-800 border border-blue-300 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/25 flex items-center justify-center text-xs font-medium">
                                AL
                              </span>
                              <Mic
                                size={14}
                                className="text-blue-700 dark:text-blue-400"
                                aria-hidden="true"
                              />
                            </div>
                            <div>
                              <p className="text-xs font-medium text-zinc-950 dark:text-zinc-200">
                                Alex Lin (Host)
                              </p>
                              <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                                Presenting agenda item #2
                              </p>
                            </div>
                          </div>

                          <div className="rounded-xl bg-zinc-100/80 dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-800 p-4 flex flex-col justify-between h-28 transition-transform duration-200 hover:-translate-y-0.5">
                            <div className="flex items-center justify-between">
                              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-800 border border-blue-300 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/25 flex items-center justify-center text-xs font-medium">
                                MR
                              </span>
                              <VideoIcon
                                size={14}
                                className="text-zinc-600 dark:text-zinc-400"
                                aria-hidden="true"
                              />
                            </div>
                            <div>
                              <p className="text-xs font-medium text-zinc-950 dark:text-zinc-200">
                                Maya Patel
                              </p>
                              <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                                Camera on · Muted while listening
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-xl bg-zinc-100/80 dark:bg-[#1E2229]/70 border border-zinc-300 dark:border-zinc-800 p-3.5 flex items-center justify-between gap-4">
                          <p className="text-xs text-zinc-700 dark:text-zinc-300">
                            Best practice: Summarize decisions and action owners in writing after the call.
                          </p>
                          <button
                            type="button"
                            onClick={() => navigate('/video-calls')}
                            className="group shrink-0 text-xs font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Lesson</span>
                            <ArrowUpRight
                              size={14}
                              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </button>
                        </div>
                      </div>
                    )}

                    {activeTab === 1 && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium text-zinc-950 dark:text-white">
                              Case #4082 · Service Incident Update
                            </p>
                            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                              CRM Customer Timeline · Priority Response
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-300 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-400/25 text-xs font-medium shrink-0">
                            <ShieldCheck size={13} />
                            Verified Update
                          </span>
                        </div>

                        <div className="rounded-xl bg-zinc-100/80 dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-800 p-4 space-y-3">
                          <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                            <span>Customer Support Specialist</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock size={12} /> 10:15 AM
                            </span>
                          </div>
                          <p className="text-xs text-zinc-900 dark:text-zinc-200 leading-relaxed">
                            “Thank you for reporting the checkout timeout. Our engineering team resolved the gateway delay at 10:05 AM, and your order is now confirmed.”
                          </p>
                          <div className="pt-2 border-t border-zinc-300 dark:border-zinc-700/80 flex flex-wrap gap-2">
                            <span className="text-[11px] px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-300 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/25">
1. Acknowledge issue
                            </span>
                            <span className="text-[11px] px-2 py-0.5 rounded bg-white text-zinc-800 border border-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700">
2. State clear resolution
                            </span>
                          </div>
                        </div>

                        <div className="rounded-xl bg-zinc-100/80 dark:bg-[#1E2229]/70 border border-zinc-300 dark:border-zinc-800 p-3.5 flex items-center justify-between gap-4">
                          <p className="text-xs text-zinc-700 dark:text-zinc-300">
                            Best practice: Log every customer touchpoint in the CRM for seamless team handoffs.
                          </p>
                          <button
                            type="button"
                            onClick={() => navigate('/crm')}
                            className="group shrink-0 text-xs font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Lesson</span>
                            <ArrowUpRight
                              size={14}
                              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </button>
                        </div>
                      </div>
                    )}

                    {activeTab === 2 && (
                      <div className="space-y-4">
                        <div className="rounded-xl bg-zinc-100/80 dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-800 overflow-hidden">
                          <div className="px-4 py-2.5 bg-white dark:bg-[#181B21] border-b border-zinc-300 dark:border-zinc-800 flex items-center justify-between text-xs">
                            <span className="text-zinc-600 dark:text-zinc-400">
                              Subject:{' '}
                              <strong className="font-medium text-zinc-950 dark:text-blue-300">
                                Q4 Client Proposal — Review Requested by Thu 3 PM
                              </strong>
                            </span>
                          </div>
                          <div className="p-4 space-y-2.5 text-xs text-zinc-800 dark:text-zinc-300 leading-relaxed">
                            <p className="text-zinc-950 dark:text-zinc-200 font-medium">
                              Hi Jordan,
                            </p>
                            <p>
                              Attached is the updated client proposal incorporating yesterday’s feedback. Could you review Section 2 and confirm the timeline by Thursday at 3:00 PM?
                            </p>
                            <p className="text-zinc-600 dark:text-zinc-400 pt-1">
                              Best regards,
                              <br />
                              Samira Chen · Project Coordinator
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl bg-zinc-100/80 dark:bg-[#1E2229]/70 border border-zinc-300 dark:border-zinc-800 p-3.5 flex items-center justify-between gap-4">
                          <p className="text-xs text-zinc-700 dark:text-zinc-300">
                            Best practice: Lead with a specific subject line and a single clear deadline.
                          </p>
                          <button
                            type="button"
                            onClick={() => navigate('/emails')}
                            className="group shrink-0 text-xs font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Lesson</span>
                            <ArrowUpRight
                              size={14}
                              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TOPICS SECTION */}
      <section id="workplace-modules" className="py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
              Curriculum Modules
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em]">
              Communication in the Workplace
            </h2>
          </div>

          <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-400 max-w-md leading-relaxed">
            Each topic covers a different part of professional digital
            communication and provides practical guidance that can be applied
            in everyday workplace situations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {topics.map((topic) => {
            const Icon = topic.icon;
            const { theme } = topic;

            return (
              <article
                key={topic.route}
                onClick={() => navigate(topic.route)}
                className={`group flex flex-col rounded-2xl border shadow-[0_3px_12px_rgba(9,9,11,0.06)] hover:shadow-[0_12px_28px_rgba(9,9,11,0.1)] dark:shadow-none hover:-translate-y-1 p-7 transition-all duration-200 ease-out cursor-pointer ${theme.card}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`text-3xl font-normal tracking-tight text-zinc-400 dark:text-zinc-700 transition-colors duration-200 ${theme.number}`}
                  >
                    {topic.number}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-200 ease-out group-hover:scale-105 ${theme.iconBox}`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </div>
                </div>

                <p className={`text-xs font-medium mb-2 ${theme.tag}`}>
                  {topic.tag}
                </p>

                <h3 className="text-xl font-medium text-zinc-950 dark:text-white mb-3">
                  {topic.title}
                </h3>

                <p className="text-sm text-zinc-700 dark:text-zinc-400 leading-relaxed mb-6">
                  {topic.description}
                </p>

                <div className={`pt-5 border-t mb-8 ${theme.divider}`}>
                  <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-3">
                    What you'll learn
                  </p>

                  <ul className="space-y-2.5">
                    {topic.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-zinc-800 dark:text-zinc-300"
                      >
                        <Check
                          size={15}
                          className={`shrink-0 mt-0.5 ${theme.check}`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(topic.route);
                  }}
                  className={`mt-auto w-full px-4 py-3 rounded-lg border active:scale-[0.98] font-medium transition-all duration-200 ease-out inline-flex items-center justify-between text-sm cursor-pointer focus:outline-none focus-visible:ring-2 ${theme.button}`}
                >
                  <span>{topic.button}</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* EDITORIAL STATEMENT BANNER */}
      <section className="rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_3px_12px_rgba(9,9,11,0.06)] dark:shadow-none p-8 sm:p-12 transition-colors duration-200">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 dark:text-blue-400 mb-3">
              <span
                className="w-1.5 h-1.5 rounded-full bg-blue-700 dark:bg-blue-400"
                aria-hidden="true"
              />
              <span>Core Principle</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-tight leading-snug">
              Why Does Professional Communication Matter?
            </h2>
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-zinc-300 dark:lg:border-zinc-800 lg:pl-8">
            <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
          Being clear and respectful helps people work together, avoid misunderstandings, and build trust. That applies whether you’re in a virtual meeting, replying to a customer, or sending a quick email to your team. For example, ending a meeting by confirming who’s doing what and when It’s due helps everyone leave with the same understanding.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}