import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Video,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Users,
  Camera,
  Mic,
  MicOff,
  MessageSquare,
  Monitor,
  ClipboardList,
  Check,
  Search,
  FileText,
  Handshake,
  Bell,
  ScreenShare,
  UserCheck,
  Hand,
  ThumbsUp,
  PartyPopper,
  X
} from 'lucide-react';

export default function VideoCalls() {
  const navigate = useNavigate();
  const [activeAgendaIndex, setActiveAgendaIndex] = useState(0);
  const [checkedEtiquette, setCheckedEtiquette] = useState({});

  // Easter Egg: Floating Live Meeting Control Bar & Floating Emoji/Icon Reactions
  const [callBarOpen, setCallBarOpen] = useState(false);
  const [micMuted, setMicMuted] = useState(true);
  const [handRaised, setHandRaised] = useState(false);
  const [reactions, setReactions] = useState([]);

  useEffect(() => {
    let buffer = '';
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      buffer = (buffer + e.key.toLowerCase()).slice(-4);
      if (buffer === 'call') {
        setCallBarOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerReaction = (label, type) => {
    const id = Date.now() + Math.random();
    setReactions((prev) => [...prev, { id, label, type }]);
    setTimeout(() => {
      setReactions((prev) => prev.filter((item) => item.id !== id));
    }, 1600);
  };

  const toggleEtiquette = (title) => {
    setCheckedEtiquette((prev) => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const meetingSteps = [
    {
      number: '01',
      title: 'Choose a Suitable Time',
      description:
        'Check participants availability and consider different time zones when scheduling meetings with remote teams.'
    },
    {
      number: '02',
      title: 'Send a Meeting Invitation',
      description:
        'Include the meeting date, time, duration, platform, and joining link so everyone has the information they need.'
    },
    {
      number: '03',
      title: 'Create an Agenda',
      description:
        'List the topics that need to be discussed. Assign time for each topic and identify the main objectives.'
    },
    {
      number: '04',
      title: 'Prepare Participants',
      description:
        'Share relevant documents and information before the meeting so participants can prepare their contributions.'
    },
    {
      number: '05',
      title: 'Send Reminders',
      description:
        'Send a reminder before the meeting to reduce missed appointments and ensure everyone is ready.'
    }
  ];

  const agendaItems = [
    {
      time: '00–05 min',
      duration: '5 min',
      title: 'Team Updates',
      description: 'Discuss current tasks and progress.',
      lead: 'All Team Members'
    },
    {
      time: '05–15 min',
      duration: '10 min',
      title: 'Technical Issues',
      description: 'Review ongoing IT problems and support requests.',
      lead: 'Support Lead'
    },
    {
      time: '15–25 min',
      duration: '10 min',
      title: 'Project Discussion',
      description: 'Discuss upcoming work and important deadlines.',
      lead: 'Project Manager'
    },
    {
      time: '25–30 min',
      duration: '5 min',
      title: 'Action Items',
      description: 'Assign responsibilities and summarize decisions.',
      lead: 'Meeting Host'
    }
  ];

  const etiquette = [
    {
      icon: Camera,
      title: 'Use Your Camera When Appropriate',
      description:
        'Having your camera on can help participants recognize facial expressions and other non-verbal communication cues. Follow workplace policies and consider accessibility or privacy needs.'
    },
    {
      icon: Mic,
      title: 'Keep Your Microphone Muted',
      description:
        'Mute your microphone when you are not speaking to reduce background noise and interruptions.'
    },
    {
      icon: Clock,
      title: 'Be Punctual',
      description:
        'Join the meeting on time. Arriving late can interrupt discussions and delay the agenda.'
    },
    {
      icon: MessageSquare,
      title: 'Listen and Take Turns',
      description:
        'Avoid interrupting other participants. Allow people to finish speaking before responding.'
    },
    {
      icon: Monitor,
      title: 'Maintain a Professional Environment',
      description:
        'Choose a suitable location, check your background, and make sure your equipment is working properly.'
    },
    {
      icon: Users,
      title: 'Stay Engaged',
      description:
        'Pay attention to the discussion, contribute when necessary, and avoid unrelated activities during the meeting.'
    }
  ];

  const followUpSteps = [
    {
      icon: ClipboardList,
      title: 'Document Meeting Notes',
      description:
        'Record important discussion points, decisions, and information that participants may need later.'
    },
    {
      icon: UserCheck,
      title: 'Assign Action Items',
      description:
        'Identify the tasks that need to be completed and assign responsibilities to the appropriate people.'
    },
    {
      icon: Bell,
      title: 'Share a Meeting Summary',
      description:
        'Send a summary to participants so everyone understands what was discussed and what happens next.'
    },
    {
      icon: CalendarDays,
      title: 'Schedule the Next Meeting',
      description:
        'If additional discussions are required, agree on a suitable time and send another invitation.'
    }
  ];

  const reviewedCount = Object.values(checkedEtiquette).filter(Boolean).length;

  return (
    <div className="w-full text-left">
      <style>{`
        @keyframes panelSlideUp {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes floatReaction {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.9);
          }
          20% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-72px) scale(1.05);
          }
        }
        .animate-panel-in {
          animation: panelSlideUp 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-reaction-float {
          animation: floatReaction 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* PAGE HEADER */}
      <section className="pt-8 pb-12 border-b border-zinc-300 dark:border-zinc-800 mb-16">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-blue-500/10 border border-zinc-300 dark:border-blue-400/25 text-blue-700 dark:text-blue-300 text-xs font-medium shadow-2xs dark:shadow-none">
            <Video size={14} aria-hidden="true" />
            <span>Module 01 · Remote Collaboration &amp; Communication</span>
          </div>

          <button
            type="button"
            onClick={() => setCallBarOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 hover:bg-blue-100 dark:bg-blue-500/15 dark:hover:bg-blue-500/25 border border-blue-300 dark:border-blue-400/30 text-blue-700 dark:text-blue-300 text-xs font-medium transition-colors cursor-pointer"
          >
            <Mic size={13} aria-hidden="true" />
            <span>{callBarOpen ? 'Hide Live Call Dock' : 'Try Live Call Dock'}</span>
          </button>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-zinc-950 dark:text-white tracking-[-0.03em] leading-[1.08] mb-6">
          Professional{' '}
          <span className="text-blue-700 dark:text-blue-400 font-normal">
            Video Calls
          </span>
        </h1>

        <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-4xl">
          Video conferencing has become an important part of modern
          workplaces. Employees use virtual meetings to communicate
          with colleagues, managers, customers, and business partners
          without needing to be physically present.
        </p>
      </section>

      {/* INTRODUCTION */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_3px_12px_rgba(9,9,11,0.06)] dark:shadow-none p-6 sm:p-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 dark:text-blue-400 mb-3">
                <Handshake size={16} aria-hidden="true" />
                <span>Core Overview</span>
              </div>
              <h2 className="text-2xl font-medium text-zinc-950 dark:text-white tracking-tight">
                Why Are Video Calls Important?
              </h2>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-zinc-300 dark:lg:border-zinc-800 lg:pl-8 space-y-4">
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Video conferencing allows people to communicate in
                real time using their cameras and microphones. Unlike
                traditional text-based communication, video calls allow
                participants to observe facial expressions and body
                language.
              </p>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Tools such as Microsoft Teams, Zoom, and Google Meet
                also provide features like screen sharing, document
                collaboration, and meeting recordings. These features
                make it easier for remote teams to work together.
              </p>

              <div className="pt-2">
                <a
                  href="https://www.microsoft.com/en-us/microsoft-365/business-insights-ideas/resources/how-video-conferencing-helps-build-better-relationships"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                >
                  <span>Learn more from Microsoft</span>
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

      {/* MEETING SCHEDULING */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
            Before the meeting
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-3">
            How to Schedule an Effective Meeting
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
            A successful meeting starts before anyone joins the call.
            Proper planning ensures participants know why the meeting
            is happening and what they need to prepare.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
          {meetingSteps.map((step) => (
            <div
              key={step.number}
              className="group flex flex-col p-6 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-500/60 shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none hover:-translate-y-1 transition-all duration-200 ease-out"
            >
              <span className="text-2xl font-normal tracking-tight text-blue-700 dark:text-blue-400 mb-4 transition-transform duration-200 group-hover:translate-x-0.5">
                {step.number}
              </span>

              <h3 className="text-base font-medium text-zinc-950 dark:text-white mb-2">
                {step.title}
              </h3>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AGENDA MANAGEMENT */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
            Meeting organization
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-3">
            Why Is a Meeting Agenda Important?
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
            An agenda provides a clear structure for a meeting.
            Without one, discussions can become disorganized,
            important topics may be missed, and participants
            may waste valuable time.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_6px_24px_rgba(9,9,11,0.07)] dark:shadow-none overflow-hidden">
          <div className="bg-zinc-100 dark:bg-[#111317] px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-300 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-500/15 border border-blue-300 dark:border-blue-400/30 flex items-center justify-center text-blue-700 dark:text-blue-400">
                <ClipboardList size={18} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-medium text-zinc-950 dark:text-white text-base">
                  Example: IT Team Meeting
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Sample meeting agenda · Click a time block to inspect
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-600 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={14} className="text-blue-700 dark:text-blue-400" aria-hidden="true" />
                Weekly Team Meeting
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-blue-700 dark:text-blue-400" aria-hidden="true" />
                30 Minutes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users size={14} className="text-blue-700 dark:text-blue-400" aria-hidden="true" />
                IT Department
              </span>
            </div>
          </div>

          <div className="p-6 grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3">
              {agendaItems.map((item, index) => {
                const isSelected = activeAgendaIndex === index;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveAgendaIndex(index)}
                    className={`w-full text-left flex items-start gap-4 p-4 rounded-xl border transition-all duration-150 ease-out cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50/70 dark:bg-blue-500/10 border-blue-600 dark:border-blue-400/60 translate-x-1'
                        : 'bg-zinc-50 dark:bg-[#1E2229] border-zinc-300 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700'
                    }`}
                  >
                    <span
                      className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border whitespace-nowrap transition-colors ${
                        isSelected
                          ? 'bg-blue-700 text-white border-blue-800 dark:bg-blue-500 dark:text-zinc-950 dark:border-blue-400'
                          : 'bg-white dark:bg-[#16191E] text-blue-700 dark:text-blue-400 border-zinc-300 dark:border-zinc-700'
                      }`}
                    >
                      {item.time}
                    </span>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-zinc-950 dark:text-white text-sm">
                        {item.title}
                      </h4>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              key={activeAgendaIndex}
              className="lg:col-span-5 animate-panel-in rounded-xl bg-zinc-100/80 dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-800 p-6 space-y-4"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-blue-700 dark:text-blue-400">
                  Block 0{activeAgendaIndex + 1} of 0{agendaItems.length}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-medium">
                  {agendaItems[activeAgendaIndex].duration} allocated
                </span>
              </div>

              <div>
                <p className="text-lg font-medium text-zinc-950 dark:text-white">
                  {agendaItems[activeAgendaIndex].title}
                </p>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 mt-2 leading-relaxed">
                  {agendaItems[activeAgendaIndex].description}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-300 dark:border-zinc-700 flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                <span>Time Slot: {agendaItems[activeAgendaIndex].time}</span>
                <span>Facilitator: {agendaItems[activeAgendaIndex].lead}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MEETING ETIQUETTE */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
            During the meeting
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-3">
            Professional Video Call Etiquette
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Professional etiquette helps create a respectful environment where everyone can participate effectively.
            </p>
            <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 text-blue-700 dark:text-blue-400">
              {reviewedCount} of {etiquette.length} habits reviewed
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {etiquette.map((item) => {
            const Icon = item.icon;
            const isChecked = !!checkedEtiquette[item.title];

            return (
              <article
                key={item.title}
                onClick={() => toggleEtiquette(item.title)}
                className={`group p-6 rounded-2xl bg-white dark:bg-[#16191E] border transition-all duration-200 ease-out cursor-pointer hover:-translate-y-1 ${
                  isChecked
                    ? 'border-blue-600 dark:border-blue-400/70 shadow-[0_6px_20px_rgba(29,78,216,0.08)] dark:shadow-none'
                    : 'border-zinc-300 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500/50 shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon
                    size={20}
                    className="text-blue-700 dark:text-blue-400 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />

                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all duration-150 ${
                      isChecked
                        ? 'bg-blue-700 border-blue-700 text-white dark:bg-blue-500 dark:border-blue-500 dark:text-zinc-950 scale-105'
                        : 'border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#1E2229]'
                    }`}
                  >
                    {isChecked && <Check size={12} strokeWidth={2.5} aria-hidden="true" />}
                  </span>
                </div>

                <h3 className="text-base font-medium text-zinc-950 dark:text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* NON-VERBAL COMMUNICATION */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_3px_12px_rgba(9,9,11,0.06)] dark:shadow-none">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
              <Users size={15} aria-hidden="true" />
              <span>Visual Cues</span>
            </div>

            <h2 className="text-2xl font-medium text-zinc-950 dark:text-white tracking-tight mb-3">
              The Importance of Non-Verbal Communication
            </h2>

            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              Communication is not limited to the words we speak.
              Facial expressions, eye contact, posture, and body
              language can influence how people understand a message.
              Video conferencing makes some of these non-verbal cues
              visible even when participants are working remotely.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-zinc-100/80 dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-800 transition-transform duration-200 hover:-translate-y-0.5">
              <Camera size={18} className="text-blue-700 dark:text-blue-400 mb-3" aria-hidden="true" />
              <h3 className="font-medium text-zinc-950 dark:text-white text-sm mb-1.5">
                Facial Expressions
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Help communicate reactions and emotions during discussions.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-100/80 dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-800 transition-transform duration-200 hover:-translate-y-0.5">
              <Users size={18} className="text-blue-700 dark:text-blue-400 mb-3" aria-hidden="true" />
              <h3 className="font-medium text-zinc-950 dark:text-white text-sm mb-1.5">
                Eye Contact
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Can help participants appear attentive and engaged.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-100/80 dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-800 transition-transform duration-200 hover:-translate-y-0.5">
              <Handshake size={18} className="text-blue-700 dark:text-blue-400 mb-3" aria-hidden="true" />
              <h3 className="font-medium text-zinc-950 dark:text-white text-sm mb-1.5">
                Body Language
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Can communicate interest, attention, and professionalism.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN SHARING & COLLABORATION TOOLS */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
            Collaboration tools
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-2">
            Making Use of Meeting Features
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
            Modern conferencing platforms provide tools that make
            remote collaboration easier and more productive.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#16191E] shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none hover:-translate-y-0.5 transition-transform duration-200">
            <ScreenShare size={20} className="text-blue-700 dark:text-blue-400 mb-4" aria-hidden="true" />
            <h3 className="text-lg font-medium text-zinc-950 dark:text-white mb-2">
              Screen Sharing
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Allows participants to present documents, demonstrate
              applications, and explain technical problems visually.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#16191E] shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none hover:-translate-y-0.5 transition-transform duration-200">
            <FileText size={20} className="text-blue-700 dark:text-blue-400 mb-4" aria-hidden="true" />
            <h3 className="text-lg font-medium text-zinc-950 dark:text-white mb-2">
              Shared Documents
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Allow team members to review and work on documents
              together during discussions.
            </p>
          </div>
        </div>
      </section>

      {/* AFTER MEETING */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
            After the meeting
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-2">
            What Should You Do After a Meeting?
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
            A meeting should not end when everyone leaves the call.
            Following up ensures that decisions are remembered and
            assigned tasks are completed.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {followUpSteps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="p-6 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none hover:-translate-y-0.5 transition-transform duration-200"
              >
                <Icon size={20} className="text-blue-700 dark:text-blue-400 mb-4" aria-hidden="true" />
                <h3 className="text-base font-medium text-zinc-950 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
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
                Our research from Microsoft explains how video conferencing
                helps build professional relationships. Seeing facial
                expressions and body language can make virtual communication
                more personal and help participants connect with one another.
              </p>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Research summarized by UC Berkeley also highlights how remote
                work can change workplace communication. The study of Microsoft
                employees found that remote work shifted communication patterns
                towards more asynchronous messaging and reduced cross-team
                interaction.
              </p>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                These findings show why intentional communication is important.
                Scheduling regular meetings, sharing information, and creating
                opportunities for collaboration can help remote teams stay
                connected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REFERENCES */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-medium text-zinc-950 dark:text-white tracking-tight mb-6">
          References
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex flex-col justify-between p-6 rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#16191E]">
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
              Microsoft 365 Team. (2020, January 15).{' '}
              <span className="font-medium text-zinc-950 dark:text-white">
                How Video Conferencing Helps Build Better Relationships.
              </span>{' '}
              Microsoft Business Insights and Ideas.
            </p>

            <a
              href="https://www.microsoft.com/en-us/microsoft-365/business-insights-ideas/resources/how-video-conferencing-helps-build-better-relationships"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <span>Microsoft Research</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="flex flex-col justify-between p-6 rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#16191E]">
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
              Counts, L. (2021, September 21).{' '}
              <span className="font-medium text-zinc-950 dark:text-white">
                How Remote Work Affects Our Communication and Collaboration.
              </span>{' '}
              Greater Good Magazine, University of California, Berkeley.
            </p>

            <a
              href="https://greatergood.berkeley.edu/article/item/how_remote_work_affects_our_communication_and_collaboration"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <span>UC Berkeley Research</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="flex flex-col justify-between p-6 rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#16191E]">
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
              Gavin, M. (2026, July 31).{' '}
              <span className="font-medium text-zinc-950 dark:text-white">
                12 Tips for Managing Remote Teams.
              </span>{' '}
              Harvard Business School Online.
            </p>

            <a
              href="https://online.hbs.edu/blog/post/managing-remote-employees"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <span>Harvard Business School Online</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      {/* BOTTOM PAGE NAVIGATION */}
      <div className="flex justify-between items-center border-t border-zinc-300 dark:border-zinc-800 pt-8">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#16191E] hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-[0.98] text-sm font-medium text-zinc-800 dark:text-zinc-200 transition-all duration-150 ease-out cursor-pointer"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-150 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/crm')}
          className="group inline-flex items-center gap-2 px-5 py-2.5 bg-blue-700 hover:bg-blue-800 dark:bg-blue-500 dark:hover:bg-blue-400 active:scale-[0.98] text-white dark:text-zinc-950 font-medium rounded-lg border border-blue-800 dark:border-blue-400 shadow-sm text-sm transition-all duration-150 ease-out cursor-pointer"
        >
          <span>Next: CRM</span>
          <ArrowRight
            size={16}
            className="transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* EASTER EGG: Floating Live Call Control Bar */}
      {callBarOpen && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 animate-panel-in">
          {/* Floating Reactions Stack */}
          <div className="pointer-events-none absolute -top-12 left-0 right-0 flex justify-center">
            {reactions.map((r) => (
              <span
                key={r.id}
                className="animate-reaction-float absolute px-3 py-1 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-medium shadow-md"
              >
                {r.label}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-zinc-950/95 dark:bg-[#16191E]/95 text-white border border-zinc-700 shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                const nextMuted = !micMuted;
                setMicMuted(nextMuted);
                triggerReaction(nextMuted ? 'Muted' : 'Mic Live — Speak clearly!');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                micMuted
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              }`}
            >
              {micMuted ? <MicOff size={14} /> : <Mic size={14} />}
              <span>{micMuted ? 'Muted' : 'Unmuted'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const nextHand = !handRaised;
                setHandRaised(nextHand);
                if (nextHand) triggerReaction('Hand Raised');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                handRaised
                  ? 'bg-amber-400 text-zinc-950 border-amber-300'
                  : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700'
              }`}
            >
              <Hand size={14} />
              <span>{handRaised ? 'Lower Hand' : 'Raise Hand'}</span>
            </button>

            <button
              type="button"
              onClick={() => triggerReaction('Great point!')}
              title="Send Thumbs Up"
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-blue-300 border border-zinc-700 transition-colors cursor-pointer"
            >
              <ThumbsUp size={14} />
            </button>

            <button
              type="button"
              onClick={() => triggerReaction('Applause!')}
              title="Send Applause"
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-emerald-300 border border-zinc-700 transition-colors cursor-pointer"
            >
              <PartyPopper size={14} />
            </button>

            <button
              type="button"
              onClick={() => setCallBarOpen(false)}
              aria-label="Close live call dock"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white transition-colors cursor-pointer ml-1"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}