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
  Sparkles,
  X
} from 'lucide-react';

export default function VideoCalls() {
  const navigate = useNavigate();
  const [activeAgendaIndex, setActiveAgendaIndex] = useState(0);
  const [checkedEtiquette, setCheckedEtiquette] = useState({});

  // Easter Egg State (Click the Mic icon 5 times OR type "mute")
  const [micClicks, setMicClicks] = useState(0);
  const [easterEggUnlocked, setEasterEggUnlocked] = useState(false);
  const [isUnmutedSim, setIsUnmutedSim] = useState(false);

  useEffect(() => {
    let buffer = '';
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      buffer = (buffer + e.key.toLowerCase()).slice(-4);
      if (buffer === 'mute') {
        setEasterEggUnlocked(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMicEasterEgg = (e) => {
    e.stopPropagation();
    const next = micClicks + 1;
    setMicClicks(next);
    if (next >= 5) {
      setEasterEggUnlocked(true);
      setMicClicks(0);
    }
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
        title: 'Consider time slots that are appropriate for the intended audience.',
        },
      {
        number: '02',
        title: 'Send invitations with the necessary and expected information (date, time, duration, subject, estimated time, tool and possibly a summary of what the meeting will cover)',
      
      },
      {
        number: '03',
        title: 'Add where necessary and applicable, an agenda, stating what the meeting will be about, with time stamps to stay on track as much as possible',
        
      },
      {
        number: '04',
        title: 'Provide the necessary materials required for the meeting, if necessary, such as files, links etc.',
        
      },
      {
        number: '05',
        title: 'Program reminders before the meeting to avoid interruptions and as a good practice to keep everyone on time and to prevent missed meetings',
        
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
        .animate-panel-in {
          animation: panelSlideUp 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* PAGE HEADER */}
      <section className="pt-8 pb-12 border-b border-zinc-300 dark:border-zinc-800 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-rose-500/10 border border-zinc-300 dark:border-rose-400/25 text-rose-600 dark:text-rose-300 text-xs font-medium shadow-2xs dark:shadow-none mb-6">
          <Video size={14} aria-hidden="true" />
          <span>Module 01 · Remote Collaboration &amp; Communication</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-zinc-950 dark:text-white tracking-[-0.03em] leading-[1.08] mb-6">
          Professional{' '}
          <span className="text-rose-600 dark:text-rose-400 font-normal">
            Video Calls
          </span>
        </h1>

        <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-4xl">
         Given the ever-growing digital world and circumstances revolving around inabilities to always meet in person, video conferencing has become a common practice. Whether it’s during important events or moments where you expected to be in person. This has emphasized the importance of utilizing appropriate communication strategies not only in person, but online as well. 
        </p>
      </section>

      {/* INTRODUCTION */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_3px_12px_rgba(9,9,11,0.06)] dark:shadow-none p-6 sm:p-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-rose-600 dark:text-rose-400 mb-3">
                <Handshake size={16} aria-hidden="true" />
                <span>Core Overview</span>
              </div>
              <h2 className="text-2xl font-medium text-zinc-950 dark:text-white tracking-tight">
                Why Are Video Calls Important?
              </h2>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-zinc-300 dark:lg:border-zinc-800 lg:pl-8 space-y-4">
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Video conferencing has expanded beyond simple short briefings. They are now common practice for various scenarios with differing importance. This requires the ability to observe people in the meeting through facial expressions and body language. 

              </p>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
               There are many video conferencing tools available today, such as Microsoft Teams, Zoom and Google Meets among others.

              </p>

              <div className="pt-2">
                <a
                  href="https://www.microsoft.com/en-us/microsoft-365/business-insights-ideas/resources/how-video-conferencing-helps-build-better-relationships"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 transition-colors"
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
          <p className="text-xs font-medium text-rose-600 dark:text-rose-400 mb-2">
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
              className="group flex flex-col p-6 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 hover:border-rose-500/70 dark:hover:border-rose-400/45 shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none hover:-translate-y-1 transition-all duration-200 ease-out"
            >
              <span className="text-2xl font-normal tracking-tight text-rose-600 dark:text-rose-400 mb-4 transition-transform duration-200 group-hover:translate-x-0.5">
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
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_3px_12px_rgba(9,9,11,0.06)] dark:shadow-none">
        
        <div className="mb-8">
          <p className="text-xs font-medium text-rose-600 dark:text-rose-400 mb-2">
            Meeting organization
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-3">
            Why Is a Meeting Agenda Important?
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
           An agenda, much like a lesson plan, helps keep the meeting on topic and guides the conversation without accidentally leaving out information or going over the allocated time.
          </p>
        </div>
        </div>
        
      </section>

      {/* MEETING ETIQUETTE */}
      
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_3px_12px_rgba(9,9,11,0.06)] dark:shadow-none">
         
        <div className="mb-8">
          <p className="text-xs font-medium text-rose-600 dark:text-rose-400 mb-2">
            During the meeting
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-3">
            Professional Video Call Etiquette
          </h2>
          <div className="flex flex-wrap items-center gap-4">
             <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
             Just as you would expect to present yourself in person, appropriate etiquette should be applied to a video conference, to create a professional/respectful and welcoming environment as well as to leave a good impression
            </p>
            
          </div>
        </div>
        </div>
        
     

        
      </section>

      {/* NON-VERBAL COMMUNICATION */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_3px_12px_rgba(9,9,11,0.06)] dark:shadow-none">
          <div className="max-w-3xl mb-8">
            

            <h2 className="text-2xl font-medium text-zinc-950 dark:text-white tracking-tight mb-3">
              The Importance of Non-Verbal Communication
            </h2>

            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              Our body language and facial expressions say a lot when speaking to someone in person. As video conferencing has become much more common, it goes without saying that this can have an equal impact when being observed during a video call. By practicing the same non-verbal communication during a video conference, as you would in person, ensures that you don’t get the wrong message across.
            </p>
          </div>

          
        </div>
      </section>

      

      {/* AFTER MEETING */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-rose-600 dark:text-rose-400 mb-2">
            After the meeting
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-2">
            What Should You Do After a Meeting?
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
           Once a meeting has ended, it is good practice to follow up with the attendees on the results, decisions or topics discussed. Much like an email follow-up after a customer service call, you should confirm or affirm what was covered where applicable, while applying the appropriate communication strategies.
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
                <Icon size={20} className="text-rose-600 dark:text-rose-400 mb-4" aria-hidden="true" />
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
              <div className="inline-flex items-center gap-2 text-xs font-medium text-rose-600 dark:text-rose-400 mb-3">
                <Search size={15} aria-hidden="true" />
                <span>Evidence &amp; Findings</span>
              </div>
              <h2 className="text-2xl font-medium text-zinc-950 dark:text-white tracking-tight">
                What Does Our Research Tell Us?
              </h2>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-zinc-300 dark:lg:border-zinc-800 lg:pl-8 space-y-4">
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              Microsoft’s research explains how video calls can help people build working relationships. When you can see someone’s facial expressions and body language, the conversation feels more personal, and it’s easier to connect with them.
              </p>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
               UC Berkeley also summarized a study of Microsoft employees that looked at how remote work changed the way people communicate. The study found that employees relied more on messages they could respond to later and interacted less with people outside their own teams.
              </p>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
               This is why remote teams need to make an effort to stay connected. Regular check-ins, sharing updates, and giving people from different teams chances to work together can all help.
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
              className="group inline-flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300"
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
              className="group inline-flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300"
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
              className="group inline-flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300"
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
          className="group inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 dark:bg-amber-400 dark:hover:bg-amber-300 active:scale-[0.98] text-white dark:text-zinc-950 font-medium rounded-lg border border-amber-700 dark:border-amber-300 shadow-sm text-sm transition-all duration-150 ease-out cursor-pointer"
        >
          <span>Next: CRM</span>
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