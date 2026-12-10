import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageSquare,
  Database,
  Headphones,
  CheckCircle2,
  AlertCircle,
  Search,
  Activity,
  UserCheck,
  Sparkles,
  X,
  RotateCcw
} from 'lucide-react';

export default function CRM() {
  const navigate = useNavigate();
  const [activeIncidentIndex, setActiveIncidentIndex] = useState(0);

  // Easter Egg: Interactive Support De-escalation Simulator
  const [simOpen, setSimOpen] = useState(false);
  const [simStage, setSimStage] = useState(0); // 0 = angry, 1 = acknowledged, 2 = explained, 3 = resolved

  const simStages = [
    {
      stress: 95,
      mood: 'Frustrated Customer',
      barColor: 'bg-rose-600 dark:bg-rose-500',
      customerText: '“My account locked right before my client presentation! Nobody is answering!”',
      actionLabel: 'Step 1: Acknowledge & Empathize'
    },
    {
      stress: 55,
      mood: 'Listening & Calming Down',
      barColor: 'bg-amber-500',
      customerText: '“Okay, thank you for checking right away. How long will it take to unlock?”',
      actionLabel: 'Step 2: Give Clear Plain-Language Fix'
    },
    {
      stress: 25,
      mood: 'Reassured',
      barColor: 'bg-amber-600 dark:bg-amber-400',
      customerText: '“That makes total sense. Let me know once the reset goes through.”',
      actionLabel: 'Step 3: Confirm Resolution & Log in CRM'
    },
    {
      stress: 8,
      mood: 'Resolved & Satisfied',
      barColor: 'bg-emerald-600 dark:bg-emerald-400',
      customerText: '“I’m back in! Thank you for the fast, clear help.”',
      actionLabel: null
    }
  ];

  useEffect(() => {
    let buffer = '';
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      buffer = (buffer + e.key.toLowerCase()).slice(-6);
      if (buffer === 'ticket') {
        setSimOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const crmBenefits = [
    {
      icon: Database,
      title: 'Customer Information in One Place',
      description:
        'Employees can find customer details, past conversations, and support requests in the same place, so they know what’s already been done.'
    },
    {
      icon: MessageSquare,
      title: 'Better Communication',
      description:
        'Before replying or following up, employees can see what the customer already shared. This saves the customer from having to explain the same thing again.'
    },
    {
      icon: Activity,
      title: 'Smoother Day-to-Day Operations',
      description:
        'Businesses can use customer information to spot recurring issues and see where their process is slowing things down. That helps them decide what to improve first.'
    },
    {
      icon: UserCheck,
      title: 'Keeping Customers Coming Back',
      description:
        'Following up and making sure issues get resolved helps build trust. Over time, that gives customers a reason to keep  doing business with you. '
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
      step: 'Stage 01',
      status: 'Initial Notification',
      color: 'blue',
      title: 'Service Interruption',
      message:
        'We are currently experiencing an issue affecting access to our online services. Our technical team is investigating the problem. We apologize for the inconvenience and will provide updates as more information becomes available.'
    },
    {
      step: 'Stage 02',
      status: 'Progress Update',
      color: 'amber',
      title: 'Investigation in Progress',
      message:
        'Our technical team has identified the cause of the service interruption and is working towards a resolution. Some users may continue to experience difficulties. Thank you for your patience.'
    },
    {
      step: 'Stage 03',
      status: 'Resolution Notice',
      color: 'green',
      title: 'Service Restored',
      message:
        'The service interruption has been resolved, and our systems are operating normally again. We apologize for the inconvenience and appreciate your patience while our team worked to restore service.'
    }
  ];

  const statusTheme = {
    blue: {
      badge:
        'bg-blue-50 text-blue-800 border-blue-300 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-400/25',
      activeCard: 'border-blue-600 dark:border-blue-400/70',
      dot: 'bg-blue-600 dark:bg-blue-400'
    },
    amber: {
      badge:
        'bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-400/25',
      activeCard: 'border-amber-600 dark:border-amber-400/70',
      dot: 'bg-amber-600 dark:bg-amber-400'
    },
    green: {
      badge:
        'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-400/25',
      activeCard: 'border-emerald-600 dark:border-emerald-400/70',
      dot: 'bg-emerald-600 dark:bg-emerald-400'
    }
  };

  const currentSim = simStages[simStage];

  return (
    <div className="w-full text-left">
      <style>{`
        @keyframes crmFadeSlide {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-crm-in {
          animation: crmFadeSlide 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* PAGE HEADER */}
      <section className="pt-8 pb-12 border-b border-zinc-300 dark:border-zinc-800 mb-16">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-amber-500/10 border border-zinc-300 dark:border-amber-400/25 text-amber-700 dark:text-amber-300 text-xs font-medium shadow-2xs dark:shadow-none">
            <Users size={14} aria-hidden="true" />
            <span>Module 02 · Customer Experience &amp; IT Service Management</span>
          </div>

          <button
            type="button"
            onClick={() => setSimOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50/80 hover:bg-amber-100/80 dark:bg-amber-500/15 dark:hover:bg-amber-500/25 border border-amber-200/80 dark:border-amber-400/30 text-amber-700 dark:text-amber-300 text-xs font-medium transition-colors cursor-pointer"
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>{simOpen ? 'Hide Ticket Mini-Game' : 'Try Ticket De-escalation'}</span>
          </button>
        </div>

        {/* Interactive Easter Egg: Customer Ticket Calm-Down Mini-Simulator */}
        {simOpen && (
          <div className="animate-crm-in max-w-2xl mb-8 rounded-2xl bg-white dark:bg-[#16191E] border border-amber-500/60 dark:border-amber-400/40 shadow-[0_8px_24px_rgba(217,119,6,0.1)] dark:shadow-none p-5">
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2 text-xs font-medium text-amber-700 dark:text-amber-400">
                <Headphones size={14} aria-hidden="true" />
                <span>Live Support Mini-Game · Calm the Customer Ticket</span>
              </div>
              <button
                type="button"
                onClick={() => setSimOpen(false)}
                aria-label="Close ticket simulator"
                className="p-1 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Stress Meter */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-zinc-800 dark:text-zinc-200">
                  Customer Mood: {currentSim.mood}
                </span>
                <span className="text-zinc-500 dark:text-zinc-400">
                  Stress Level: {currentSim.stress}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ease-out ${currentSim.barColor}`}
                  style={{ width: `${currentSim.stress}%` }}
                />
              </div>
            </div>

            <div
              key={simStage}
              className="animate-crm-in p-3.5 rounded-xl bg-zinc-100/90 dark:bg-[#1E2229] border border-zinc-300 dark:border-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 mb-4"
            >
              {currentSim.customerText}
            </div>

            <div className="flex items-center justify-between gap-3">
              {currentSim.actionLabel ? (
                <button
                  type="button"
                  onClick={() => setSimStage((prev) => prev + 1)}
                  className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-zinc-950 text-xs font-medium transition-colors cursor-pointer"
                >
                  {currentSim.actionLabel}
                </button>
              ) : (
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Ticket resolved and documented in CRM!
                </span>
              )}

              {simStage > 0 && (
                <button
                  type="button"
                  onClick={() => setSimStage(0)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                >
                  <RotateCcw size={12} />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        )}

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-zinc-950 dark:text-white tracking-[-0.03em] leading-[1.08] mb-6">
          Customer Relationship{' '}
          <span className="text-amber-600 dark:text-amber-400 font-normal">
            Management
          </span>
        </h1>

        <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-4xl">
          A Customer Relationship Management (CRM) system gives businesses one place to keep track of their customers and the people who might become customers. It helps employees document conversations, manage support requests, and follow up with customers over time.
          <br/>What makes a CRM useful is that employees can see what’s already happened with a customer before reaching out or responding to a request. It also gives the business a better idea of where it can improve its service and what it can do to keep customers coming back.

        </p>
      </section>

      {/* INTRODUCTION */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_3px_12px_rgba(9,9,11,0.06)] dark:shadow-none p-6 sm:p-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-700 dark:text-amber-400 mb-3">
                <Database size={16} aria-hidden="true" />
                <span>Core Overview</span>
              </div>
              <h2 className="text-2xl font-medium text-zinc-950 dark:text-white tracking-tight">
                What Is Customer Relationship Management?
              </h2>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-zinc-300 dark:lg:border-zinc-800 lg:pl-8 space-y-4">
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Customer Relationship Management (CRM) refers to a set of
                integrated technologies used to document, track, and manage
                an organization's relationships and interactions with
                existing and potential customers.
              </p>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                CRM systems help businesses organize customer information,
                monitor interactions, manage support requests, and improve
                the overall customer experience. They also help employees
                access relevant information when communicating with customers.
              </p>

              <div className="pt-2">
                <a
                  href="https://www.ibm.com/think/topics/crm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-amber-700 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300 transition-colors"
                >
                  <span>Learn more from IBM</span>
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

      {/* CRM BENEFITS */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
            Understanding CRM
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-3">
            Why Do Businesses Use CRM?
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
           A CRM helps businesses stay on top of their customer relationships and makes it easier for employees to handle day-to-day tasks. It gives them one place to track conversations, follow up with potential customers and see which support requests still need attention. For example, if a different employee takes over a request, they can see what’s already been discussed and pick up where the last person left off. That makes it easier to give customers consistent service, even when several people are involved.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {crmBenefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="group p-6 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 hover:border-amber-500/70 dark:hover:border-amber-400/45 shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none hover:-translate-y-1 transition-all duration-200 ease-out"
              >
                <Icon
                  size={20}
                  className="text-amber-600 dark:text-amber-400 mb-4 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />

                <h3 className="text-base font-medium text-zinc-950 dark:text-white mb-2">
                  {benefit.title}
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* CRM IN IT SUPPORT */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
            Practical application
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-3">
            CRM in IT Service Management
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
           CRM applies to It support because technicians work with employees and customers every day to solve technical issues. For example, if someone keeps having trouble signing in, checking their previous tickets can show what’s already been tried. Keeping the person updated along the way also helps the know what to expect.
          </p>
        </div>

        
      </section>

      {/* COMMUNICATION PROCESS */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
            Communication strategy
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-3">
            How to Handle Customer Interactions
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
            Start by listening to the customer and asking a few questions to make sure you understand the issue.  Then explain what you’ll do net and when they can expect an update. Following the same basic steps helps the team provide customers consistent support, even if someone else takes over the ticket.
          </p>
        </div>

        
      </section>

      {/* INCIDENT NOTIFICATIONS */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
            Real-world IT scenario
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em] mb-3">
            Communicating During a Service Incident
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
           When a service goes down, let customers know what’s affected, what the IT team is doing about it, and when they’ll hear back. For example, if customers can’t sign in, tell them the team is looking into it and give them a time for the next update. Send that update on time, even if the issue is still being worked on.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-6">
          {notificationExamples.map((ex, idx) => (
            <button
              key={ex.status}
              type="button"
              onClick={() => setActiveIncidentIndex(idx)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-all duration-150 ease-out cursor-pointer ${
                activeIncidentIndex === idx
                  ? 'bg-amber-600 text-white border-amber-700 dark:bg-amber-400 dark:text-zinc-950 dark:border-amber-300'
                  : 'bg-white dark:bg-[#16191E] text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700'
              }`}
            >
              {ex.step}: {ex.status}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {notificationExamples.map((example, idx) => {
            const isHighlighted = activeIncidentIndex === idx;
            const style = statusTheme[example.color];

            return (
              <article
                key={example.status}
                onClick={() => setActiveIncidentIndex(idx)}
                className={`rounded-2xl border bg-white dark:bg-[#16191E] p-6 transition-all duration-200 ease-out cursor-pointer ${
                  isHighlighted
                    ? `${style.activeCard} shadow-[0_8px_24px_rgba(9,9,11,0.08)] dark:shadow-none -translate-y-1`
                    : 'border-zinc-300 dark:border-zinc-800 opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${style.dot}`}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {example.step}
                    </span>
                  </div>

                  <span
                    className={`text-xs font-medium px-2.5 py-0.5 rounded-md border ${style.badge}`}
                  >
                    {example.status}
                  </span>
                </div>

                <h3 className="text-lg font-medium text-zinc-950 dark:text-white mb-3">
                  {example.title}
                </h3>

                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {example.message}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* DO'S AND DON'TS */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
            Best Practices
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-[-0.02em]">
            Customer Communication: Do's and Don'ts
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_2px_8px_rgba(9,9,11,0.04)] dark:shadow-none">
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-zinc-200 dark:border-zinc-800">
              <CheckCircle2
                size={19}
                className="text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
              <h3 className="text-lg font-medium text-zinc-950 dark:text-white">
                Good Practices
              </h3>
            </div>

            <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">•</span>
                <span>Listen carefully to customer concerns.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">•</span>
                <span>Use simple and understandable language.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">•</span>
                <span>Provide accurate and timely updates.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">•</span>
                <span>Be respectful and patient.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">•</span>
                <span>Keep records of important interactions.</span>
              </li>
            </ul>
          </div>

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
                <span>Ignoring customer complaints.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-700 dark:text-rose-400 font-medium">•</span>
                <span>Making promises you cannot guarantee.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-700 dark:text-rose-400 font-medium">•</span>
                <span>Using confusing technical terminology.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-700 dark:text-rose-400 font-medium">•</span>
                <span>Sharing unverified information.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-700 dark:text-rose-400 font-medium">•</span>
                <span>Leaving customers without updates.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* RESEARCH INSIGHT */}
      <section className="pb-16 mb-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#16191E] border border-zinc-300 dark:border-zinc-800 shadow-[0_3px_12px_rgba(9,9,11,0.06)] dark:shadow-none">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-700 dark:text-amber-400 mb-3">
                <Search size={15} aria-hidden="true" />
                <span>Evidence &amp; Findings</span>
              </div>
              <h2 className="text-2xl font-medium text-zinc-950 dark:text-white tracking-tight">
                What Does Our Research Tell Us?
              </h2>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-zinc-300 dark:lg:border-zinc-800 lg:pl-8 space-y-4">
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                IBM explains that CRM helps businesses keep track of their relationships with current and potential customers. It brings contact details, past conversations, and support history together so employees can see what’s already happened and what the customer needs next.
              </p>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
               For example, if a customer calls back about an ongoing issue, the next employee can pick up where the last person left off. The customer doesn’t have to explain everything again, and the team can spend more time resolving the issue. Over time, that kind of consistency can help build stronger customer relationships and support business growth.
              </p>

              <div className="pt-2">
                <a
                  href="https://www.ibm.com/think/topics/crm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-amber-700 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300 transition-colors"
                >
                  <span>Read the IBM Research</span>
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
            Kavlakoglu, E., Finn, T., &amp; Downie, A. (n.d.).{' '}
            <span className="font-medium text-zinc-950 dark:text-white">
              What is Customer Relationship Management (CRM)?
            </span>{' '}
            IBM.
          </p>

          <a
            href="https://www.ibm.com/think/topics/crm"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-sm font-medium text-amber-700 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300 break-all"
          >
            <span>https://www.ibm.com/think/topics/crm</span>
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
          onClick={() => navigate('/video-calls')}
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#16191E] hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-[0.98] text-sm font-medium text-zinc-800 dark:text-zinc-200 transition-all duration-150 ease-out cursor-pointer"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-150 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Previous: Video Calls</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/emails')}
          className="group inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 active:scale-[0.98] text-white dark:text-zinc-950 font-medium rounded-lg border border-emerald-800 dark:border-emerald-300 shadow-sm text-sm transition-all duration-150 ease-out cursor-pointer"
        >
          <span>Next: Emails</span>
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