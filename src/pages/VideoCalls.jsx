
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Video,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  Users,
  Camera,
  Mic,
  MessageSquare,
  Monitor,
  ClipboardList,
  CheckCircle2,
  AlertCircle,
  Search,
  FileText,
  Handshake,
  Bell,
  ScreenShare,
  UserCheck
} from 'lucide-react';

export default function VideoCalls() {
  const navigate = useNavigate();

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

  return (
    <div className="max-w-5xl mx-auto py-8 animate-in fade-in duration-500">

      {/* Page Header */}
      <section className="mb-12">

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-mono uppercase tracking-wider mb-6">
          <Video size={14} />
          Remote Collaboration & Communication
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-5">
          Professional{' '}
          <span className="text-blue-600 dark:text-blue-400 font-light">
            Video Calls
          </span>
        </h1>

        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Video conferencing has become an important part of modern
          workplaces. Employees use virtual meetings to communicate
          with colleagues, managers, customers, and business partners
          without needing to be physically present.
        </p>

      </section>

      {/* Introduction */}
      <section className="mb-14">

        <div className="p-7 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">

          <div className="flex items-center gap-3 mb-4">
            <Handshake size={25} className="text-blue-600 dark:text-blue-400" />

            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Why Are Video Calls Important?
            </h2>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
            Video conferencing allows people to communicate in
            real time using their cameras and microphones. Unlike
            traditional text-based communication, video calls allow
            participants to observe facial expressions and body
            language.
          </p>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Tools such as Microsoft Teams, Zoom, and Google Meet
            also provide features like screen sharing, document
            collaboration, and meeting recordings. These features
            make it easier for remote teams to work together.
          </p>

          <a
            href="https://www.microsoft.com/en-us/microsoft-365/business-insights-ideas/resources/how-video-conferencing-helps-build-better-relationships"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Learn more from Microsoft
            <ArrowRight size={15} />
          </a>

        </div>

      </section>

      {/* Meeting Scheduling */}
      <section className="mb-16">

        <div className="mb-8">

          <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
            Before the meeting
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            How to Schedule an Effective Meeting
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
            A successful meeting starts before anyone joins the call.
            Proper planning ensures participants know why the meeting
            is happening and what they need to prepare.
          </p>

        </div>

        <div className="space-y-4">

          {meetingSteps.map((step) => (
            <div
              key={step.number}
              className="flex gap-4 p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-800 transition-colors"
            >

              <div className="w-10 h-10 shrink-0 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm">
                {step.number}
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                  {step.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* Agenda Management */}
      <section className="mb-16">

        <div className="mb-7">

          <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
            Meeting organization
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Why Is a Meeting Agenda Important?
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            An agenda provides a clear structure for a meeting.
            Without one, discussions can become disorganized,
            important topics may be missed, and participants
            may waste valuable time.
          </p>

        </div>

        {/* Example Agenda */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">

          <div className="bg-slate-100 dark:bg-slate-800 px-6 py-5 flex items-center gap-3 border-b border-slate-200 dark:border-slate-700">

            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
              <ClipboardList size={21} className="text-blue-600 dark:text-blue-400" />
            </div>

            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">
                Example: IT Team Meeting
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Sample meeting agenda
              </p>
            </div>

          </div>

          <div className="p-6 bg-white dark:bg-slate-900">

            <div className="flex flex-wrap gap-4 mb-6 text-xs text-slate-500 dark:text-slate-400">

              <span className="flex items-center gap-2">
                <CalendarDays size={14} />
                Weekly Team Meeting
              </span>

              <span className="flex items-center gap-2">
                <Clock size={14} />
                30 Minutes
              </span>

              <span className="flex items-center gap-2">
                <Users size={14} />
                IT Department
              </span>

            </div>

            <div className="space-y-4">

              {[
                ['00–05 min', 'Team Updates', 'Discuss current tasks and progress.'],
                ['05–15 min', 'Technical Issues', 'Review ongoing IT problems and support requests.'],
                ['15–25 min', 'Project Discussion', 'Discuss upcoming work and important deadlines.'],
                ['25–30 min', 'Action Items', 'Assign responsibilities and summarize decisions.']
              ].map(([time, title, description]) => (
                <div
                  key={title}
                  className="flex gap-4 items-start"
                >

                  <span className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-3 py-2 rounded-lg whitespace-nowrap">
                    {time}
                  </span>

                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white text-sm">
                      {title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {description}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* Meeting Etiquette */}
      <section className="mb-16">

        <div className="mb-8">

          <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
            During the meeting
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Professional Video Call Etiquette
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Professional etiquette helps create a respectful
            environment where everyone can participate effectively.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 gap-5">

          {etiquette.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="p-6 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-800 transition-colors"
              >

                <div className="w-11 h-11 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                  <Icon size={23} />
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>

              </article>
            );
          })}

        </div>

      </section>

      {/* Non-verbal Communication */}
      <section className="mb-16">

        <div className="p-7 sm:p-9 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">

          <div className="flex items-center gap-3 mb-5">

            <div className="w-11 h-11 rounded-xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
              <Users size={23} className="text-blue-600 dark:text-blue-400" />
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              The Importance of Non-Verbal Communication
            </h2>

          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            Communication is not limited to the words we speak.
            Facial expressions, eye contact, posture, and body
            language can influence how people understand a message.
            Video conferencing makes some of these non-verbal cues
            visible even when participants are working remotely.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">

            <div className="p-5 rounded-xl bg-white dark:bg-slate-900">
              <Camera size={23} className="text-blue-600 dark:text-blue-400 mb-3" />

              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-2">
                Facial Expressions
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Help communicate reactions and emotions during discussions.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-slate-900">
              <Users size={23} className="text-blue-600 dark:text-blue-400 mb-3" />

              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-2">
                Eye Contact
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Can help participants appear attentive and engaged.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-slate-900">
              <Handshake size={23} className="text-blue-600 dark:text-blue-400 mb-3" />

              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-2">
                Body Language
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Can communicate interest, attention, and professionalism.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Screen Sharing */}
      <section className="mb-16">

        <div className="mb-7">

          <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
            Collaboration tools
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Making Use of Meeting Features
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Modern conferencing platforms provide tools that make
            remote collaboration easier and more productive.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 gap-5">

          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">

            <ScreenShare size={25} className="text-blue-600 dark:text-blue-400 mb-4" />

            <h3 className="font-bold text-slate-900 dark:text-white mb-2">
              Screen Sharing
            </h3>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Allows participants to present documents, demonstrate
              applications, and explain technical problems visually.
            </p>

          </div>

          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">

            <FileText size={25} className="text-blue-600 dark:text-blue-400 mb-4" />

            <h3 className="font-bold text-slate-900 dark:text-white mb-2">
              Shared Documents
            </h3>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Allow team members to review and work on documents
              together during discussions.
            </p>

          </div>

        </div>

      </section>

      {/* After Meeting */}
      <section className="mb-16">

        <div className="mb-8">

          <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
            After the meeting
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            What Should You Do After a Meeting?
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            A meeting should not end when everyone leaves the call.
            Following up ensures that decisions are remembered and
            assigned tasks are completed.
          </p>

        </div>

        <div className="space-y-4">

          {followUpSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="flex gap-4 p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >

                <div className="w-10 h-10 shrink-0 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <Icon size={21} className="text-blue-600 dark:text-blue-400" />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>

              </div>
            );
          })}

        </div>

      </section>

      {/* Research Insight */}
      <section className="mb-16 p-7 sm:p-9 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">

        <div className="flex items-center gap-3 mb-4">

          <Search size={23} className="text-blue-600 dark:text-blue-400" />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            What Does Our Research Tell Us?
          </h2>

        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          Our research from Microsoft explains how video conferencing
          helps build professional relationships. Seeing facial
          expressions and body language can make virtual communication
          more personal and help participants connect with one another.
        </p>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          Research summarized by UC Berkeley also highlights how remote
          work can change workplace communication. The study of Microsoft
          employees found that remote work shifted communication patterns
          towards more asynchronous messaging and reduced cross-team
          interaction.
        </p>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          These findings show why intentional communication is important.
          Scheduling regular meetings, sharing information, and creating
          opportunities for collaboration can help remote teams stay
          connected.
        </p>

      </section>

      {/* References */}
      <section className="mb-12">

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-5">
          References
        </h2>

        <div className="space-y-4">

          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Microsoft 365 Team. (2020, January 15).{' '}
              <span className="font-semibold">
                How Video Conferencing Helps Build Better Relationships.
              </span>{' '}
              Microsoft Business Insights and Ideas.
            </p>

            <a
              href="https://www.microsoft.com/en-us/microsoft-365/business-insights-ideas/resources/how-video-conferencing-helps-build-better-relationships"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline break-all mt-2 inline-block"
            >
              Microsoft Research
            </a>

          </div>

          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Counts, L. (2021, September 21).{' '}
              <span className="font-semibold">
                How Remote Work Affects Our Communication and Collaboration.
              </span>{' '}
              Greater Good Magazine, University of California, Berkeley.
            </p>

            <a
              href="https://greatergood.berkeley.edu/article/item/how_remote_work_affects_our_communication_and_collaboration"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline break-all mt-2 inline-block"
            >
              UC Berkeley Research
            </a>

          </div>

          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Gavin, M. (2026, July 31).{' '}
              <span className="font-semibold">
                12 Tips for Managing Remote Teams.
              </span>{' '}
              Harvard Business School Online.
            </p>

            <a
              href="https://online.hbs.edu/blog/post/managing-remote-employees"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline break-all mt-2 inline-block"
            >
              Harvard Business School Online
            </a>

          </div>

        </div>

      </section>

      {/* Navigation */}
      <div className="flex justify-between items-center border-t border-slate-200 dark:border-slate-800 pt-7">

        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <ArrowLeft size={17} />
          Home
        </button>

        <button
          onClick={() => navigate('/crm')}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm transition-colors"
        >
          Next: CRM
          <ArrowRight size={16} />
        </button>

      </div>

    </div>
  );
}
