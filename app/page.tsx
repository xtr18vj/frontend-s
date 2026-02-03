import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function Home() {
  const journeySteps = [
    {
      number: 1,
      title: "Create Organization",
      description: "Set up your company profile and details",
      href: "/organization/create",
      icon: "🏢",
    },
    {
      number: 2,
      title: "Invite Team Members",
      description: "Send invitations to your colleagues",
      href: "/team/invite",
      icon: "✉️",
    },
    {
      number: 3,
      title: "Assign Roles",
      description: "Define permissions and access levels",
      href: "/team/roles",
      icon: "🛡️",
    },
    {
      number: 4,
      title: "View Team List",
      description: "Manage and monitor team members",
      href: "/team",
      icon: "👥",
    },
  ];

  const whyMatters = [
    {
      emoji: "🎯",
      title: "First-Time User Experience",
      description: "Organization setup is the critical first impression",
    },
    {
      emoji: "⚠️",
      title: "User Drop-off Risk",
      description: "Confusion here = users leave permanently",
    },
    {
      emoji: "✨",
      title: "Reduced Friction",
      description: "Clear flow ensures smooth onboarding",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <div className="bg-deep-navy text-white p-6 rounded-md border-4 border-shadow-blue shadow-neubrutalist-lg">
          <h1 className="text-4xl font-black">Organization & Team Management</h1>
          <p className="text-sky-blue font-semibold mt-2 text-lg">
            User Journey - Project Management System
          </p>
        </div>
      </header>

      {/* Why This Matters */}
      <section className="mb-10">
        <Card className="p-6">
          <h2 className="text-xl font-black text-deep-navy dark:text-light-text mb-4 flex items-center gap-2">
            <span className="bg-deep-navy text-white px-3 py-1 rounded-md text-sm">
              WHY
            </span>
            This Matters
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {whyMatters.map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-dark-bg border-4 border-deep-navy rounded-md p-4 shadow-neubrutalist hover:shadow-neubrutalist-hover hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
              >
                <div className="text-3xl mb-2">{item.emoji}</div>
                <p className="font-bold text-deep-navy dark:text-light-text">
                  {item.title}
                </p>
                <p className="text-sm text-royal-blue dark:text-sky-blue mt-1">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* User Journey Flow */}
      <section className="mb-10">
        <h2 className="text-2xl font-black text-deep-navy dark:text-light-text mb-6 flex items-center gap-3">
          <span className="bg-deep-navy text-white w-10 h-10 rounded-md flex items-center justify-center">
            📍
          </span>
          User Journey Flow
        </h2>

        <Card className="p-8">
          <div className="flex flex-col items-center space-y-4">
            {/* Start */}
            <div className="bg-deep-navy text-white px-8 py-4 rounded-md border-4 border-shadow-blue font-black text-lg shadow-neubrutalist">
              🚀 User Signs Up / Logs In
            </div>
            <div className="flow-arrow"></div>

            {/* Journey Steps */}
            {journeySteps.map((step, idx) => (
              <div key={step.number}>
                <Link href={step.href}>
                  <div className="bg-white dark:bg-dark-bg border-4 border-deep-navy rounded-md p-6 w-full max-w-md shadow-neubrutalist hover:shadow-neubrutalist-hover hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all cursor-pointer">
                    <div className="flex items-center gap-4">
                      <span className="bg-sky-blue text-deep-navy w-12 h-12 rounded-md flex items-center justify-center font-black text-xl border-2 border-deep-navy">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-black text-deep-navy dark:text-light-text text-lg">
                          {step.title}
                        </h3>
                        <p className="text-royal-blue dark:text-sky-blue text-sm">
                          {step.description}
                        </p>
                      </div>
                      <span className="text-2xl ml-auto">{step.icon}</span>
                    </div>
                  </div>
                </Link>
                {idx < journeySteps.length - 1 && <div className="flow-arrow mt-4"></div>}
              </div>
            ))}

            <div className="flow-arrow"></div>

            {/* End */}
            <div className="bg-green-600 text-white px-8 py-4 rounded-md border-4 border-green-400 font-black text-lg shadow-neubrutalist">
              ✅ Ready to Start Projects!
            </div>
          </div>
        </Card>
      </section>

      {/* Quick Actions */}
      <section className="mb-10">
        <h2 className="text-2xl font-black text-deep-navy dark:text-light-text mb-6 flex items-center gap-3">
          <span className="bg-deep-navy text-white w-10 h-10 rounded-md flex items-center justify-center">
            ⚡
          </span>
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {journeySteps.map((step) => (
            <Link key={step.number} href={step.href}>
              <Card className="p-6 h-full hover:shadow-neubrutalist-hover hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all cursor-pointer">
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="font-black text-deep-navy dark:text-light-text mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-royal-blue dark:text-sky-blue">
                  {step.description}
                </p>
                <Button variant="primary" className="mt-4 w-full">
                  Get Started →
                </Button>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Audit Trail */}
      <section>
        <h2 className="text-2xl font-black text-deep-navy dark:text-light-text mb-6 flex items-center gap-3">
          <span className="bg-deep-navy text-white w-10 h-10 rounded-md flex items-center justify-center">
            📋
          </span>
          Recent Activity
        </h2>

        <Card className="p-6">
          <div className="space-y-3">
            {[
              { color: "bg-green-500", message: 'Organization "Acme Corp" created', time: "Today at 10:30 AM" },
              { color: "bg-sky-blue", message: "3 team members invited", time: "Today at 10:35 AM" },
              { color: "bg-orange-500", message: "Sarah promoted to Manager", time: "Today at 11:00 AM" },
              { color: "bg-green-500", message: "Tom Wilson joined the team", time: "Today at 11:15 AM" },
            ].map((log, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-dark-bg border-2 border-deep-navy rounded-md p-4 flex items-center gap-4"
              >
                <div className={`${log.color} w-3 h-3 rounded-full flex-shrink-0`}></div>
                <div className="flex-1">
                  <p className="font-black text-royal-blue dark:text-light-text">{log.message}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
