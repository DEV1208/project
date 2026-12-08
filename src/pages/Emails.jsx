import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Send,
  Search,
  MessageSquare,
  Paperclip,
  Check,
  Sparkles,
  Eye,
  RotateCcw
} from 'lucide-react';

export default function Emails() {
  const navigate = useNavigate();
  const [highlightedPart, setHighlightedPart] = useState(null);
  const [showSloppyDraft, setShowSloppyDraft] = useState(false);

  // macOS Window Controls State ('normal' | 'minimized' | 'expanded' | 'closed')
  const [emailWindowState, setEmailWindowState] = useState('normal');

  // Easter Egg: Interactive "Forgot Attachment" Pre-Send Interceptor
  const [sendAttempted, setSendAttempted] = useState(false);
  const [fileAttached, setFileAttached] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    let buffer = '';
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      buffer = (buffer + e.key.toLowerCase()).slice(-4);
      if (buffer === 'send') {
        handleSimulatedSend();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleSimulatedSend = () => {
    if (emailSent) {
      setEmailSent(false);
      setSendAttempted(false);
      setFileAttached(false);
      return;
    }
    if (!fileAttached) {
      setSendAttempted(true);
    } else {
      setSendAttempted(false);
      setEmailSent(true);
    }
  };

  const emailStructure = [
    {
      number: '01',
      partKey: 'subject',
      title: 'Meaningful Subject Line',
      description:
        'Use a short and descriptive subject that tells the recipient what the email is about.',
      example: 'Printer Maintenance Request – Office 204'
    },
    {
      number: '02',
      partKey: 'greeting',
      title: 'Professional Greeting',
      description:
        'Start with a respectful greeting. Use the recipient’s name when you know it.',
      example: 'Hello John,'
    },
    {
      number: '03',
      partKey: 'intro',
      title: 'Introduction',
      description:
        'Begin with a short and polite opening before explaining the purpose of your message.',
      example: 'I hope you are doing well. I am contacting you regarding...'
    },
    {
      number: '04',
      partKey: 'body',
      title: 'Main Message',
      description:
        'Explain your request or information clearly. Keep paragraphs short and avoid unnecessary details.',
      example: 'The printer in Office 204 is currently not responding to print requests.'
    },
    {
      number: '05',
      partKey: 'closing',
      title: 'Closing and Next Steps',
      description:
        'End politely and make it clear if you need the recipient to take any action.',
      example: 'Please let me know when this issue can be investigated.'
    },
    {
      number: '06',
      partKey: 'signature',
      title: 'Professional Signature',
      description:
        'Include your name and relevant contact or professional information.',
      example: 'Best regards,\nYour Name\nIT Support'
    }
  ];

  const tips = [
    {
      number: '01',
      title: 'Keep It Concise',
      description:
        'Avoid long paragraphs and unnecessary information. Communicate your message without overwhelming the reader.'
    },
    {
      number: '02',
      title: 'Be Respectful',
      description:
        'Use polite language, even when responding to complaints or discussing problems.'
    },
    {
      number: '03',
      title: 'Know Your Audience',
      description:
        'Consider who will receive your email. A message to management may require a different level of detail than a message to a colleague.'
    },
    {
      number: '04',
      title: 'Proofread Before Sending',
      description:
        'Check spelling, grammar, names, attachments and the recipient address before sending.'
    },
    {
      number: '05',
      title: 'Avoid Multiple Emails',
      description:
        'Organize your thoughts before writing. Try to communicate all related information in one clear message.'
    }
  ];

  const getPartHighlightClass = (key) =>
    highlightedPart === key
      ? 'bg-blue-50 dark:bg-blue-500/15 ring-1 ring-blue-600/50 dark:ring-blue-400/50 rounded-lg px-2.5 py-1.5 -mx-2.5 transition-all duration-200'
      : 'transition-all duration-200';

  const isWindowExpanded = emailWindowState === 'expanded';

  return (
    <div className="w-full text-left">
      <style>{`
        @keyframes emailReveal {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-email-in {
          animation: emailReveal 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* PAGE HEADER */}
      <section className="pt-8 pb-12 border-b border-zinc-300 dark:border-zinc-800 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-blue-500/10 border border-zinc-300 dark:border-blue-400/25 text-blue-700 dark:text-blue-300 text-xs font-medium shadow-2xs dark:shadow-none mb-6">
          <Mail size={14} aria-hidden="true" />
          <span>Module 03 · Professional Communication</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-zinc-950 dark:text-white tracking-[-0.03em] leading-[1.08] mb-6">
          Writing{' '}
          <span className="text-blue-700 dark:text-blue-400 font-normal">
            Professional Emails
          </span>
        </h1>

        <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-4xl">
          Emails remain an important part of workplace communication.
          Whether contacting management, communicating with colleagues,
          or assisting customers, writing clear and professional emails
          helps prevent misunderstandings and saves time.
        </p>
      </section>

      {/* INTRODUCTION */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_3px_12px_rgba(9,9,11,0.06)] dark:shadow-none p-6 sm:p-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 dark:text-blue-400 mb-3">
                <MessageSquare size={16} aria-hidden="true" />
                <span>Core Overview</span>
              </div>
              <h2 className="text-2xl font-medium text-zinc-950 dark:text-white tracking-tight">
                Why Are Professional Emails Important?
              </h2>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-zinc-300 dark:lg:border-zinc-800 lg:pl-8 space-y-4">
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Professional emails provide a written record of workplace
                communication. They allow employees to share information,
                request assistance, communicate updates and contact people
                across different departments or organizations.
              </p>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                A poorly written email can create confusion or give the
                wrong impression. A well-structured email makes the purpose
                clear and helps the recipient understand what is expected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EMAIL STRUCTURE */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
            Step-by-step guide
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-3">
            Structure of a Professional Email
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
            A professional email should follow a logical structure.
            Each part has a purpose in helping the recipient understand
            your message.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {emailStructure.map((item) => {
            const isSelected = highlightedPart === item.partKey;

            return (
              <article
                key={item.number}
                onMouseEnter={() => setHighlightedPart(item.partKey)}
                onMouseLeave={() => setHighlightedPart(null)}
                onClick={() =>
                  setHighlightedPart((prev) =>
                    prev === item.partKey ? null : item.partKey
                  )
                }
                className={`group flex flex-col p-6 rounded-2xl bg-white dark:bg-[#16191E] border transition-all duration-200 ease-out cursor-pointer hover:-translate-y-1 ${
                  isSelected
                    ? 'border-blue-600 dark:border-blue-400 shadow-[0_8px_24px_rgba(29,78,216,0.08)] dark:shadow-none'
                    : 'border-zinc-300 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-500/60 shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-normal tracking-tight text-blue-700 dark:text-blue-400 transition-transform duration-200 group-hover:translate-x-0.5">
                    {item.number}
                  </span>
                  <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Part {item.number}
                  </span>
                </div>

                <h3 className="text-base font-medium text-zinc-950 dark:text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                  {item.description}
                </p>

                <div className="mt-auto p-3.5 rounded-xl bg-zinc-100/80 dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-800">
                  <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                    Example
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 whitespace-pre-line leading-relaxed">
                    {item.example}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PRACTICAL EXAMPLE + WORKING MACOS WINDOW BUTTONS + PRE-SEND EASTER EGG */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
              Workplace scenario
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-3">
              Example: Contacting IT Support
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
              Imagine an employee needs to report a printer problem.
              Here is an example of how to communicate the issue
              professionally.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowSloppyDraft((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#16191E] hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer"
          >
            <Eye size={14} className="text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <span>
              {showSloppyDraft ? 'View Professional Version' : 'Compare With Unclear Draft'}
            </span>
          </button>
        </div>

        {/* Email Client Window */}
        {emailWindowState === 'closed' ? (
          <div className="animate-email-in rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 p-6 flex items-center justify-between gap-4 shadow-2xs">
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                Message window closed
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Reopen to view the sample IT Support email and test sending it.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEmailWindowState('normal')}
              className="px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-xs font-medium text-zinc-900 dark:text-zinc-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Reopen Message</span>
            </button>
          </div>
        ) : (
          <div
            className={`rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_8px_28px_rgba(9,9,11,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] overflow-hidden transition-all duration-300 ease-out ${
              isWindowExpanded ? 'ring-2 ring-blue-600/30 dark:ring-blue-400/30' : 'max-w-5xl'
            }`}
          >
            {/* Email Window Header with Functional macOS Controls */}
            <div className="bg-zinc-100 dark:bg-[#111317] px-5 py-3.5 flex items-center justify-between gap-3 border-b border-zinc-300 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2" role="group" aria-label="Window controls">
                  <button
                    type="button"
                    onClick={() => setEmailWindowState('closed')}
                    title="Close window"
                    aria-label="Close message window"
                    className="group relative w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-600 flex items-center justify-center transition-transform duration-150 active:scale-90 cursor-pointer"
                  >
                    <span className="opacity-0 group-hover:opacity-100 text-[8px] leading-none font-bold text-rose-950">
                      ×
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEmailWindowState(
                        emailWindowState === 'minimized' ? 'normal' : 'minimized'
                      )
                    }
                    title={emailWindowState === 'minimized' ? 'Restore window' : 'Minimize window'}
                    aria-label={
                      emailWindowState === 'minimized'
                        ? 'Restore message window'
                        : 'Minimize message window'
                    }
                    className="group relative w-3 h-3 rounded-full bg-amber-400 hover:bg-amber-500 flex items-center justify-center transition-transform duration-150 active:scale-90 cursor-pointer"
                  >
                    <span className="opacity-0 group-hover:opacity-100 text-[8px] leading-none font-bold text-amber-950">
                      −
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEmailWindowState(
                        emailWindowState === 'expanded' ? 'normal' : 'expanded'
                      )
                    }
                    title={emailWindowState === 'expanded' ? 'Restore size' : 'Expand window'}
                    aria-label={
                      emailWindowState === 'expanded'
                        ? 'Restore default message size'
                        : 'Expand message window'
                    }
                    className="group relative w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center transition-transform duration-150 active:scale-90 cursor-pointer"
                  >
                    <span className="opacity-0 group-hover:opacity-100 text-[8px] leading-none font-bold text-emerald-950">
                      +
                    </span>
                  </button>
                </div>

                <span className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {showSloppyDraft ? 'Draft (Needs Improvement)' : 'New Message'}
                </span>
              </div>

              <span className="text-xs text-zinc-500 dark:text-zinc-400 hidden sm:inline">
                {showSloppyDraft
                  ? 'Missing subject, context & greeting'
                  : 'Hover any structure card above to highlight parts'}
              </span>
            </div>

            {/* Collapsible Email Window Body */}
            <div
              className={`transition-all duration-300 ease-out overflow-hidden ${
                emailWindowState === 'minimized'
                  ? 'max-h-0 opacity-0'
                  : 'max-h-[900px] opacity-100'
              }`}
            >
              {/* Email Content */}
              {showSloppyDraft ? (
                <div key="sloppy" className="p-6 sm:p-8 animate-email-in">
                  <div className="space-y-4 text-sm">
                    <div className="flex gap-3">
                      <span className="text-zinc-500 w-16 shrink-0">To:</span>
                      <span className="text-zinc-800 dark:text-zinc-200">IT Support Team</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-zinc-500 w-16 shrink-0">Subject:</span>
                      <span className="italic text-rose-700 dark:text-rose-400">
                        (No subject)
                      </span>
                    </div>
                    <div className="border-t border-zinc-300 dark:border-zinc-800 pt-6 mt-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      <p>
                        hey the printer isnt working again pls fix asap i need to print my stuff thanks
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div key="polished" className="p-6 sm:p-8 animate-email-in">
                  <div className="space-y-4 text-sm">
                    <div className="flex gap-3">
                      <span className="text-zinc-500 dark:text-zinc-400 w-16 shrink-0">
                        To:
                      </span>
                      <span className="text-zinc-900 dark:text-zinc-200">
                        IT Support Team
                      </span>
                    </div>

                    <div className={`flex gap-3 ${getPartHighlightClass('subject')}`}>
                      <span className="text-zinc-500 dark:text-zinc-400 w-16 shrink-0">
                        Subject:
                      </span>
                      <span className="font-medium text-zinc-950 dark:text-white">
                        Printer Maintenance Request – Office 204
                      </span>
                    </div>

                    <div className="border-t border-zinc-300 dark:border-zinc-800 pt-6 mt-4">
                      <div className="space-y-4 text-zinc-800 dark:text-zinc-300 leading-relaxed">
                        <p className={getPartHighlightClass('greeting')}>
                          Hello IT Support Team,
                        </p>

                        <p className={getPartHighlightClass('intro')}>
                          I hope you are doing well. I am contacting you
                          regarding an issue with the printer located in
                          Office 204.
                        </p>

                        <p className={getPartHighlightClass('body')}>
                          The printer is currently not responding to print
                          requests. I have already checked the connection,
                          but the issue is still occurring.
                        </p>

                        <p className={getPartHighlightClass('closing')}>
                          Could someone please investigate this issue when
                          available? Please let me know if you require any
                          additional information.
                        </p>

                        <p>Thank you for your assistance.</p>

                        <p className={getPartHighlightClass('signature')}>
                          Best regards,
                          <br />
                          Employee Name
                          <br />
                          Office 204
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Contextual Easter Egg Banner: Pre-Send Attachment Guard */}
              {sendAttempted && !emailSent && (
                <div className="animate-email-in mx-6 mb-5 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-500/30 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-amber-600 text-white dark:bg-amber-500 dark:text-zinc-950 shrink-0 mt-0.5">
                      <Sparkles size={15} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-amber-950 dark:text-amber-200">
                        Proofread Check Caught a Classic Mistake!
                      </p>
                      <p className="text-xs text-amber-900/90 dark:text-amber-300/90 mt-0.5">
                        Sending a printer error report without an error screenshot or diagnostic log often triggers a follow-up email. Attach the screenshot first?
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFileAttached(true);
                        setSendAttempted(false);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-zinc-950 text-xs font-medium transition-colors cursor-pointer"
                    >
                      <Paperclip size={13} />
                      <span>Attach Screenshot</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSendAttempted(false);
                        setEmailSent(true);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#16191E] text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      Send Anyway
                    </button>
                  </div>
                </div>
              )}

              {/* Email Action Footer */}
              <div className="bg-zinc-100/80 dark:bg-[#111317] px-6 py-4 border-t border-zinc-300 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-600 dark:text-zinc-400">
                    Example of clear and professional workplace communication
                  </span>
                  {fileAttached && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                      <Paperclip size={12} className="text-blue-700 dark:text-blue-400" />
                      <span>printer-error-204.png</span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleSimulatedSend}
                  className={`group inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                    emailSent
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30'
                      : 'bg-blue-700 hover:bg-blue-800 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-zinc-950 border-blue-800 dark:border-blue-400'
                  }`}
                >
                  {emailSent ? (
                    <>
                      <Check size={14} />
                      <span>Sent Cleanly · Click to Reset</span>
                      <RotateCcw size={12} className="ml-0.5 opacity-75" />
                    </>
                  ) : (
                    <>
                      <Send
                        size={13}
                        className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                      <span>Send Test Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* COMMON MISTAKES */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
            Quality Checklist
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em]">
            Common Email Mistakes to Avoid
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none">
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-zinc-200 dark:border-zinc-800">
              <AlertCircle
                size={19}
                className="text-rose-700 dark:text-rose-400"
                aria-hidden="true"
              />
              <h3 className="text-lg font-medium text-zinc-950 dark:text-white">
                Avoid These
              </h3>
            </div>

            <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2.5">
                <span className="text-rose-700 dark:text-rose-400 font-medium">•</span>
                <span>Sending emails without a subject.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-700 dark:text-rose-400 font-medium">•</span>
                <span>Using informal or disrespectful language.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-700 dark:text-rose-400 font-medium">•</span>
                <span>Writing extremely long paragraphs.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-700 dark:text-rose-400 font-medium">•</span>
                <span>Forgetting attachments or important details.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-700 dark:text-rose-400 font-medium">•</span>
                <span>Sending messages without proofreading.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none">
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-zinc-200 dark:border-zinc-800">
              <CheckCircle2
                size={19}
                className="text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
              <h3 className="text-lg font-medium text-zinc-950 dark:text-white">
                Do These Instead
              </h3>
            </div>

            <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">•</span>
                <span>Write descriptive subject lines.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">•</span>
                <span>Use polite and professional language.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">•</span>
                <span>Organize information into short paragraphs.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">•</span>
                <span>Check all details before sending.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">•</span>
                <span>Proofread the entire email.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* EMAIL BEST PRACTICES */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
            Writing Habits
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em]">
            Best Practices for Effective Emails
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
          {tips.map((tip) => (
            <div
              key={tip.title}
              className="group flex flex-col p-6 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-500/60 shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none hover:-translate-y-1 transition-all duration-200 ease-out"
            >
              <span className="text-2xl font-normal tracking-tight text-blue-700 dark:text-blue-400 mb-4 transition-transform duration-200 group-hover:translate-x-0.5">
                {tip.number}
              </span>

              <h3 className="text-base font-medium text-zinc-950 dark:text-white mb-2">
                {tip.title}
              </h3>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* RESEARCH INSIGHT */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_3px_12px_rgba(9,9,11,0.06)] dark:shadow-none">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 dark:text-blue-400 mb-3">
                <Search size={15} aria-hidden="true" />
                <span>Evidence &amp; Findings</span>
              </div>
              <h2 className="text-2xl font-medium text-zinc-950 dark:text-white tracking-tight">
                What Does Our Research Tell Us?
              </h2>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-zinc-300 dark:lg:border-zinc-800 lg:pl-8 space-y-4">
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Our research from LinkedIn News highlights several important
                principles of professional email writing. These include using
                meaningful subject lines, professional greetings, concise
                messages, respectful language, appropriate closings and
                proofreading before sending.
              </p>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                One important takeaway is that small details can influence
                how a reader understands and perceives a message. Taking a
                moment to organize and review an email can help prevent
                misunderstandings and improve workplace communication.
              </p>

              <div className="pt-2">
                <a
                  href="https://www.linkedin.com/pulse/how-write-professional-email-get-ahead-by-linkedin-news"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                >
                  <span>Read the LinkedIn Research</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REFERENCES */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-medium text-zinc-950 dark:text-white tracking-tight mb-6">
          References
        </h2>

        <div className="p-6 rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#16191E] max-w-3xl">
          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
            Get Ahead. (2022, July 11).{' '}
            <span className="font-medium text-zinc-950 dark:text-white">
              How to Write a Professional Email.
            </span>{' '}
            LinkedIn News.
          </p>

          <a
            href="https://www.linkedin.com/pulse/how-write-professional-email-get-ahead-by-linkedin-news"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 break-all"
          >
            <span>
              https://www.linkedin.com/pulse/how-write-professional-email-get-ahead-by-linkedin-news
            </span>
            <ArrowUpRight
              size={14}
              className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </section>

      {/* BOTTOM PAGE NAVIGATION */}
      <div className="flex justify-between items-center border-t border-zinc-300 dark:border-zinc-800 pt-8">
        <button
          type="button"
          onClick={() => navigate('/crm')}
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#16191E] hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-[0.98] text-sm font-medium text-zinc-800 dark:text-zinc-200 transition-all duration-150 ease-out cursor-pointer"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-150 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Previous: CRM</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="group inline-flex items-center gap-2 px-5 py-2.5 bg-blue-700 hover:bg-blue-800 dark:bg-blue-500 dark:hover:bg-blue-400 active:scale-[0.98] text-white dark:text-zinc-950 font-medium rounded-lg border border-blue-800 dark:border-blue-400 shadow-sm text-sm transition-all duration-150 ease-out cursor-pointer"
        >
          <span>Home</span>
          <ArrowRight
            size={16}
            className="transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}