
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  FileText,
  User,
  Send,
  Search,
  MessageSquare
} from 'lucide-react';

export default function Emails() {
  const navigate = useNavigate();

  const emailStructure = [
    {
      number: '01',
      title: 'Meaningful Subject Line',
      description:
        'Use a short and descriptive subject that tells the recipient what the email is about.',
      example: 'Printer Maintenance Request – Office 204'
    },
    {
      number: '02',
      title: 'Professional Greeting',
      description:
        'Start with a respectful greeting. Use the recipient’s name when you know it.',
      example: 'Hello John,'
    },
    {
      number: '03',
      title: 'Introduction',
      description:
        'Begin with a short and polite opening before explaining the purpose of your message.',
      example: 'I hope you are doing well. I am contacting you regarding...'
    },
    {
      number: '04',
      title: 'Main Message',
      description:
        'Explain your request or information clearly. Keep paragraphs short and avoid unnecessary details.',
      example: 'The printer in Office 204 is currently not responding to print requests.'
    },
    {
      number: '05',
      title: 'Closing and Next Steps',
      description:
        'End politely and make it clear if you need the recipient to take any action.',
      example: 'Please let me know when this issue can be investigated.'
    },
    {
      number: '06',
      title: 'Professional Signature',
      description:
        'Include your name and relevant contact or professional information.',
      example: 'Best regards,\\nYour Name\\nIT Support'
    }
  ];

  const tips = [
    {
      title: 'Keep It Concise',
      description:
        'Avoid long paragraphs and unnecessary information. Communicate your message without overwhelming the reader.'
    },
    {
      title: 'Be Respectful',
      description:
        'Use polite language, even when responding to complaints or discussing problems.'
    },
    {
      title: 'Know Your Audience',
      description:
        'Consider who will receive your email. A message to management may require a different level of detail than a message to a colleague.'
    },
    {
      title: 'Proofread Before Sending',
      description:
        'Check spelling, grammar, names, attachments and the recipient address before sending.'
    },
    {
      title: 'Avoid Multiple Emails',
      description:
        'Organize your thoughts before writing. Try to communicate all related information in one clear message.'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto py-8 animate-in fade-in duration-500">

      {/* Page Header */}
      <section className="mb-12">

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-mono uppercase tracking-wider mb-6">
          <Mail size={14} />
          Professional Communication
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-5">
          Writing <span className="text-indigo-600 dark:text-indigo-400 font-light">Professional Emails</span>
        </h1>

        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Emails remain an important part of workplace communication.
          Whether contacting management, communicating with colleagues,
          or assisting customers, writing clear and professional emails
          helps prevent misunderstandings and saves time.
        </p>

      </section>

      {/* Introduction */}
      <section className="mb-14">

        <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-xl p-7">

          <div className="flex items-center gap-3 mb-4">
            <MessageSquare className="text-indigo-600 dark:text-indigo-400" size={25} />

            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Why Are Professional Emails Important?
            </h2>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Professional emails provide a written record of workplace
            communication. They allow employees to share information,
            request assistance, communicate updates and contact people
            across different departments or organizations.
          </p>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mt-3">
            A poorly written email can create confusion or give the
            wrong impression. A well-structured email makes the purpose
            clear and helps the recipient understand what is expected.
          </p>

        </div>

      </section>

      {/* Email Structure */}
      <section className="mb-16">

        <div className="mb-8">
          <p className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
            Step-by-step guide
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Structure of a Professional Email
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            A professional email should follow a logical structure.
            Each part has a purpose in helping the recipient understand
            your message.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">

          {emailStructure.map((item) => (
            <article
              key={item.number}
              className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-indigo-300 dark:hover:border-indigo-800 transition-colors"
            >

              <div className="flex items-center gap-3 mb-4">

                <span className="text-sm font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-3 py-2 rounded-lg">
                  {item.number}
                </span>

                <h3 className="font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>

              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {item.description}
              </p>

              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 border-l-2 border-indigo-500">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  Example
                </p>

                <p className="text-sm text-slate-700 dark:text-slate-200 whitespace-pre-line">
                  {item.example}
                </p>
              </div>

            </article>
          ))}

        </div>

      </section>

      {/* Practical Example */}
      <section className="mb-16">

        <div className="mb-7">
          <p className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
            Workplace scenario
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Example: Contacting IT Support
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Imagine an employee needs to report a printer problem.
            Here is an example of how to communicate the issue
            professionally.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">

          {/* Email Window Header */}
          <div className="bg-slate-100 dark:bg-slate-800 px-6 py-4 flex items-center gap-3 border-b border-slate-200 dark:border-slate-700">

            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
              <span className="w-3 h-3 rounded-full bg-green-400"></span>
            </div>

            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              New Message
            </span>

          </div>

          {/* Email Content */}
          <div className="p-6 sm:p-8 bg-white dark:bg-slate-900">

            <div className="space-y-4 text-sm">

              <div className="flex gap-3">
                <span className="text-slate-400 w-16 shrink-0">To:</span>
                <span className="text-slate-800 dark:text-slate-200">
                  IT Support Team
                </span>
              </div>

              <div className="flex gap-3">
                <span className="text-slate-400 w-16 shrink-0">Subject:</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  Printer Maintenance Request – Office 204
                </span>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-700 pt-6 mt-5">

                <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed">

                  <p>Hello IT Support Team,</p>

                  <p>
                    I hope you are doing well. I am contacting you
                    regarding an issue with the printer located in
                    Office 204.
                  </p>

                  <p>
                    The printer is currently not responding to print
                    requests. I have already checked the connection,
                    but the issue is still occurring.
                  </p>

                  <p>
                    Could someone please investigate this issue when
                    available? Please let me know if you require any
                    additional information.
                  </p>

                  <p>Thank you for your assistance.</p>

                  <p>
                    Best regards,<br />
                    Employee Name<br />
                    Office 204
                  </p>

                </div>

              </div>

            </div>

          </div>

          <div className="bg-slate-50 dark:bg-slate-800/60 px-6 py-4 border-t border-slate-200 dark:border-slate-700 flex items-center gap-2">
            <Send size={15} className="text-indigo-500" />
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Example of clear and professional workplace communication
            </span>
          </div>

        </div>

      </section>

      {/* Common Mistakes */}
      <section className="mb-16">

        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-7">
          Common Email Mistakes to Avoid
        </h2>

        <div className="grid sm:grid-cols-2 gap-5">

          <div className="p-6 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900">

            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="text-red-600 dark:text-red-400" size={21} />

              <h3 className="font-bold text-red-800 dark:text-red-300">
                Avoid These
              </h3>
            </div>

            <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <li>• Sending emails without a subject.</li>
              <li>• Using informal or disrespectful language.</li>
              <li>• Writing extremely long paragraphs.</li>
              <li>• Forgetting attachments or important details.</li>
              <li>• Sending messages without proofreading.</li>
            </ul>

          </div>

          <div className="p-6 rounded-xl bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">

            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="text-green-600 dark:text-green-400" size={21} />

              <h3 className="font-bold text-green-800 dark:text-green-300">
                Do These Instead
              </h3>
            </div>

            <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <li>• Write descriptive subject lines.</li>
              <li>• Use polite and professional language.</li>
              <li>• Organize information into short paragraphs.</li>
              <li>• Check all details before sending.</li>
              <li>• Proofread the entire email.</li>
            </ul>

          </div>

        </div>

      </section>

      {/* Email Best Practices */}
      <section className="mb-16">

        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-7">
          Best Practices for Effective Emails
        </h2>

        <div className="space-y-4">

          {tips.map((tip, index) => (
            <div
              key={tip.title}
              className="flex gap-4 p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >

              <div className="w-9 h-9 shrink-0 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm">
                {index + 1}
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                  {tip.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {tip.description}
                </p>
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* Research Insight */}
      <section className="mb-16 p-7 sm:p-9 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900">

        <div className="flex items-center gap-3 mb-4">
          <Search className="text-indigo-600 dark:text-indigo-400" size={23} />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            What Does Our Research Tell Us?
          </h2>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          Our research from LinkedIn News highlights several important
          principles of professional email writing. These include using
          meaningful subject lines, professional greetings, concise
          messages, respectful language, appropriate closings and
          proofreading before sending.
        </p>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          One important takeaway is that small details can influence
          how a reader understands and perceives a message. Taking a
          moment to organize and review an email can help prevent
          misunderstandings and improve workplace communication.
        </p>

        <a
          href="https://www.linkedin.com/pulse/how-write-professional-email-get-ahead-by-linkedin-news"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          Read the LinkedIn Research
          <ArrowRight size={15} />
        </a>

      </section>

      {/* References */}
      <section className="mb-12">

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-5">
          References
        </h2>

        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Get Ahead. (2022, July 11).{' '}
            <span className="font-semibold">
              How to Write a Professional Email.
            </span>{' '}
            LinkedIn News.
          </p>

          <a
            href="https://www.linkedin.com/pulse/how-write-professional-email-get-ahead-by-linkedin-news"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline break-all mt-2 inline-block"
          >
            https://www.linkedin.com/pulse/how-write-professional-email-get-ahead-by-linkedin-news
          </a>

        </div>

      </section>

      {/* Navigation */}
      <div className="flex justify-between items-center border-t border-slate-200 dark:border-slate-800 pt-7">

        <button
          onClick={() => navigate('/crm')}
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft size={17} />
          Previous: CRM
        </button>

        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm transition-colors"
        >
          Home
          <ArrowRight size={16} />
        </button>

      </div>

    </div>
  );
}
