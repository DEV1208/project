
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  ArrowLeft,
  ArrowRight,
  MessageSquare,
  Database,
  Headphones,
  Bell,
  Clock,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Search,
  FileText,
  Activity,
  UserCheck
} from 'lucide-react';

export default function CRM() {
  const navigate = useNavigate();

  const crmBenefits = [
    {
      icon: Database,
      title: 'Centralized Customer Information',
      description:
        'CRM systems store customer details, interaction history, support requests, and other important information in one place.'
    },
    {
      icon: MessageSquare,
      title: 'Better Communication',
      description:
        'Employees can review previous conversations and understand customer needs before responding to requests.'
    },
    {
      icon: Activity,
      title: 'Improved Business Performance',
      description:
        'Organizations can use customer information to identify problems, improve workflows, and make better decisions.'
    },
    {
      icon: UserCheck,
      title: 'Customer Retention',
      description:
        'Maintaining consistent communication and resolving problems helps organizations build long-term customer relationships.'
    }
  ];

  const communicationSteps = [
    {
      number: '01',
      title: 'Listen to the Customer',
      description:
        'Understand the customer’s problem before suggesting a solution. Allow them to explain the situation.'
    },
    {
      number: '02',
      title: 'Review Customer Information',
      description:
        'Check previous support requests and interaction history to understand whether the issue has occurred before.'
    },
    {
      number: '03',
      title: 'Provide a Clear Response',
      description:
        'Explain the issue and possible solutions using simple language. Avoid unnecessary technical terminology.'
    },
    {
      number: '04',
      title: 'Document the Interaction',
      description:
        'Record the conversation, actions taken, and any relevant information in the CRM system.'
    },
    {
      number: '05',
      title: 'Follow Up',
      description:
        'Make sure the customer receives an update and understands what happens next.'
    }
  ];

  const notificationExamples = [
    {
      status: 'Initial Notification',
      color: 'blue',
      title: 'Service Interruption',
      message:
        'We are currently experiencing an issue affecting access to our online services. Our technical team is investigating the problem. We apologize for the inconvenience and will provide updates as more information becomes available.'
    },
    {
      status: 'Progress Update',
      color: 'amber',
      title: 'Investigation in Progress',
      message:
        'Our technical team has identified the cause of the service interruption and is working towards a resolution. Some users may continue to experience difficulties. Thank you for your patience.'
    },
    {
      status: 'Resolution Notice',
      color: 'green',
      title: 'Service Restored',
      message:
        'The service interruption has been resolved, and our systems are operating normally again. We apologize for the inconvenience and appreciate your patience while our team worked to restore service.'
    }
  ];

  const theme = {
    blue: {
      badge: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      border: 'border-blue-200 dark:border-blue-900',
      dot: 'bg-blue-500'
    },
    amber: {
      badge: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
      border: 'border-amber-200 dark:border-amber-900',
      dot: 'bg-amber-500'
    },
    green: {
      badge: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
      border: 'border-green-200 dark:border-green-900',
      dot: 'bg-green-500'
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 animate-in fade-in duration-500">

      {/* Page Header */}
      <section className="mb-12">

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 text-xs font-mono uppercase tracking-wider mb-6">
          <Users size={14} />
          Customer Experience & IT Service Management
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-5">
          Customer Relationship{' '}
          <span className="text-teal-600 dark:text-teal-400 font-light">
            Management
          </span>
        </h1>

        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Building strong customer relationships is an important part
          of every business. Organizations need effective ways to
          manage customer information, respond to requests, and
          communicate service updates.
        </p>

      </section>

      {/* Introduction */}
      <section className="mb-14">

        <div className="p-7 rounded-xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900">

          <div className="flex items-center gap-3 mb-4">
            <Database size={25} className="text-teal-600 dark:text-teal-400" />

            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              What Is Customer Relationship Management?
            </h2>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
            Customer Relationship Management (CRM) refers to a set of
            integrated technologies used to document, track, and manage
            an organization's relationships and interactions with
            existing and potential customers.
          </p>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            CRM systems help businesses organize customer information,
            monitor interactions, manage support requests, and improve
            the overall customer experience. They also help employees
            access relevant information when communicating with customers.
          </p>

          <a
            href="https://www.ibm.com/think/topics/crm"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline"
          >
            Learn more from IBM
            <ArrowRight size={15} />
          </a>

        </div>

      </section>

      {/* CRM Benefits */}
      <section className="mb-16">

        <div className="mb-8">

          <p className="text-xs font-mono uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-2">
            Understanding CRM
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Why Do Businesses Use CRM?
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
            CRM systems provide several advantages that help businesses
            manage their customer relationships and improve everyday
            operations.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 gap-5">

          {crmBenefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="p-6 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-800 transition-colors"
              >

                <div className="w-11 h-11 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-4">
                  <Icon size={23} />
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                  {benefit.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {benefit.description}
                </p>

              </article>
            );
          })}

        </div>

      </section>

      {/* CRM in IT Support */}
      <section className="mb-16">

        <div className="mb-8">

          <p className="text-xs font-mono uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-2">
            Practical application
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            CRM in IT Service Management
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            CRM principles are useful in IT support because technicians
            regularly communicate with employees and customers to
            resolve technical problems.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Customer Side */}
          <div className="p-6 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">

            <div className="flex items-center gap-3 mb-5">

              <div className="w-10 h-10 rounded-lg bg-teal-100 dark:bg-teal-950 flex items-center justify-center">
                <Headphones size={21} className="text-teal-600 dark:text-teal-400" />
              </div>

              <h3 className="font-bold text-slate-900 dark:text-white">
                Customer Support
              </h3>

            </div>

            <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-300">

              <li className="flex gap-3">
                <CheckCircle2 size={17} className="text-teal-600 shrink-0 mt-0.5" />
                Receiving and understanding customer requests.
              </li>

              <li className="flex gap-3">
                <CheckCircle2 size={17} className="text-teal-600 shrink-0 mt-0.5" />
                Recording customer details and reported problems.
              </li>

              <li className="flex gap-3">
                <CheckCircle2 size={17} className="text-teal-600 shrink-0 mt-0.5" />
                Providing solutions and explaining next steps.
              </li>

              <li className="flex gap-3">
                <CheckCircle2 size={17} className="text-teal-600 shrink-0 mt-0.5" />
                Following up to confirm the issue is resolved.
              </li>

            </ul>

          </div>

          {/* IT Team Side */}
          <div className="p-6 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">

            <div className="flex items-center gap-3 mb-5">

              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                <Activity size={21} className="text-blue-600 dark:text-blue-400" />
              </div>

              <h3 className="font-bold text-slate-900 dark:text-white">
                IT Support Team
              </h3>

            </div>

            <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-300">

              <li className="flex gap-3">
                <CheckCircle2 size={17} className="text-teal-600 shrink-0 mt-0.5" />
                Reviewing reported technical problems.
              </li>

              <li className="flex gap-3">
                <CheckCircle2 size={17} className="text-teal-600 shrink-0 mt-0.5" />
                Checking previous support interactions.
              </li>

              <li className="flex gap-3">
                <CheckCircle2 size={17} className="text-teal-600 shrink-0 mt-0.5" />
                Tracking progress and communicating updates.
              </li>

              <li className="flex gap-3">
                <CheckCircle2 size={17} className="text-teal-600 shrink-0 mt-0.5" />
                Documenting resolutions for future reference.
              </li>

            </ul>

          </div>

        </div>

      </section>

      {/* Communication Process */}
      <section className="mb-16">

        <div className="mb-8">

          <p className="text-xs font-mono uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-2">
            Communication strategy
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            How to Handle Customer Interactions
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            A structured communication process helps employees
            understand customer needs and provide consistent support.
          </p>

        </div>

        <div className="space-y-4">

          {communicationSteps.map((step) => (
            <div
              key={step.number}
              className="flex gap-4 p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >

              <div className="w-10 h-10 shrink-0 rounded-lg bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400 flex items-center justify-center font-bold text-sm">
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

      {/* Incident Notifications */}
      <section className="mb-16">

        <div className="mb-8">

          <p className="text-xs font-mono uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-2">
            Real-world IT scenario
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Communicating During a Service Incident
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            When a business experiences a service interruption,
            customers need clear and timely information. A good
            notification explains what is happening, what the team
            is doing, and when customers can expect another update.
          </p>

        </div>

        <div className="space-y-5">

          {notificationExamples.map((example) => (
            <article
              key={example.status}
              className={`rounded-xl border ${theme[example.color].border} bg-white dark:bg-slate-900 overflow-hidden`}
            >

              <div className="p-5 sm:p-6">

                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">

                  <div className="flex items-center gap-3">

                    <span className={`w-3 h-3 rounded-full ${theme[example.color].dot}`}></span>

                    <h3 className="font-bold text-slate-900 dark:text-white">
                      {example.title}
                    </h3>

                  </div>

                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${theme[example.color].badge}`}>
                    {example.status}
                  </span>

                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {example.message}
                </p>

              </div>

            </article>
          ))}

        </div>

      </section>

      {/* Good and Bad Communication */}
      <section className="mb-16">

        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-7">
          Customer Communication: Do's and Don'ts
        </h2>

        <div className="grid sm:grid-cols-2 gap-5">

          <div className="p-6 rounded-xl bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">

            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 size={21} className="text-green-600 dark:text-green-400" />

              <h3 className="font-bold text-green-800 dark:text-green-300">
                Good Practices
              </h3>
            </div>

            <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <li>• Listen carefully to customer concerns.</li>
              <li>• Use simple and understandable language.</li>
              <li>• Provide accurate and timely updates.</li>
              <li>• Be respectful and patient.</li>
              <li>• Keep records of important interactions.</li>
            </ul>

          </div>

          <div className="p-6 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900">

            <div className="flex items-center gap-2 mb-4">
              <AlertCircle size={21} className="text-red-600 dark:text-red-400" />

              <h3 className="font-bold text-red-800 dark:text-red-300">
                Avoid These
              </h3>
            </div>

            <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <li>• Ignoring customer complaints.</li>
              <li>• Making promises you cannot guarantee.</li>
              <li>• Using confusing technical terminology.</li>
              <li>• Sharing unverified information.</li>
              <li>• Leaving customers without updates.</li>
            </ul>

          </div>

        </div>

      </section>

      {/* Research Insight */}
      <section className="mb-16 p-7 sm:p-9 rounded-2xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900">

        <div className="flex items-center gap-3 mb-4">

          <Search size={23} className="text-teal-600 dark:text-teal-400" />

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            What Does Our Research Tell Us?
          </h2>

        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          Our research from IBM explains that CRM is more than simply
          storing customer contact information. It is a way to document,
          track, and manage relationships with existing and potential
          customers.
        </p>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          One important takeaway is that having customer interactions,
          support history, and relevant information organized together
          helps employees understand customer needs and improve business
          workflows. This can contribute to better customer experiences
          and long-term business growth.
        </p>

        <a
          href="https://www.ibm.com/think/topics/crm"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline"
        >
          Read the IBM Research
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
            Kavlakoglu, E., Finn, T., & Downie, A. (n.d.).{' '}
            <span className="font-semibold">
              What is Customer Relationship Management (CRM)?
            </span>{' '}
            IBM.
          </p>

          <a
            href="https://www.ibm.com/think/topics/crm"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-teal-600 dark:text-teal-400 hover:underline break-all mt-2 inline-block"
          >
            https://www.ibm.com/think/topics/crm
          </a>

        </div>

      </section>

      {/* Navigation */}
      <div className="flex justify-between items-center border-t border-slate-200 dark:border-slate-800 pt-7">

        <button
          onClick={() => navigate('/video-calls')}
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
        >
          <ArrowLeft size={17} />
          Previous: Video Calls
        </button>

        <button
          onClick={() => navigate('/emails')}
          className="flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg text-sm transition-colors"
        >
          Next: Emails
          <ArrowRight size={16} />
        </button>

      </div>

    </div>
  );
}
