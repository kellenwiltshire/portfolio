import Link from "next/link";

const activity = [
  {
    id: 5,
    type: "job",

    job: { name: "Hootsuite", title: "Software Developer" },
    imageUrl: "/hootsuite_logo.jpg",
    comment: [
      "Re-platformed Google social signup across frontend and backend with server-side token verification, passwordless account creation, backend-issued sessions, and duplicate-account handling, shipped behind a feature flag with a staged rollout.",
      "Built and launched a settings micro-frontend in about a month, then migrated billing, teams and organizations, profile, security, and notifications off a legacy monolith with no user-facing downtime.",
      "Designed a shared organization picker package and migrated four applications to it within three weeks, retiring two legacy packages.",
      "Delivered an end-to-end plan-limit paywall across eight repositories, including backend limit responses, upgrade-and-resume flows, conversion tracking, and Playwright coverage.",
      "Hardened customer-facing surfaces with report-only Content Security Policy, an XSS fix, removal of third-party trackers from sign-in and billing, and remediation of credential exposure and internal tool access.",
      "Modernized signup and account setup across five applications, established React Query and shared request logging, and delivered billing, AI-assisted writing, French-language support, and accessibility improvements.",
      "Rolled out an AI code review agent, Renovate policies, CODEOWNERS, and required status checks across six repositories. Interviewed, onboarded, and mentored developers, and owned production issues and escalations.",
    ],
    date: "January 2025 - Present",
  },
  {
    id: 4,
    type: "job",

    job: { name: "Superna", title: "Software Developer II" },
    imageUrl: "/SupernaLogo.jpg",
    comment: [
      "Develop high-performance, scalable front-end components with ReactJS and TailwindCSS, ensuring seamless integration with design specifications.",
      "Conduct code reviews, write comprehensive unit tests, and promote best coding practices.",
      "Identify and mitigate potential software risks, bugs, and security issues during development.",
      "Write and maintain technical documentation to support internal teams.",
      "Manage cloud infrastructure by creating Ansible playbooks and Terraform modules for AWS deployments, ensuring efficiency and scalability.",
      "Orchestrate Docker containers in a Kubernetes environment using custom Helm charts for reliable multi-environment deployments.",
      "Mentor developers and onboard new team members in development practices.",
      "Maintain Java-based backend services, improving performance and scalability.",
    ],
    date: "January 2024 - January 2025",
  },
  {
    id: 3,
    type: "job",

    job: { name: "Superna", title: "Software Developer I" },
    imageUrl: "/SupernaLogo.jpg",
    comment: [
      "Collaborated with UX/UI designers and QA teams to ensure the seamless implementation of new designs and features.",
      "Integrated Redux Toolkit to enhance state management across applications.",
      "Implemented Jest and Playwright for testing, improving test coverage and ensuring reliability.",
      "Utilized StorybookJS to streamline UI component development and documentation.",
    ],
    date: "August 2022 - January 2024",
  },
];

const Resume = () => {
  return (
    <section
      id="experience"
      className="bg-lightowl-background py-16 text-lightowl-foreground dark:bg-nightowl-background dark:text-nightowl-foreground sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-12 px-4 sm:px-6 lg:gap-y-20 lg:px-8 xl:grid-cols-5">
        <div className="max-w-2xl xl:col-span-2">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            My Experience
          </h2>
          <span
            className="mt-4 block h-1 w-10 rounded-full bg-lightowl-accent dark:bg-nightowl-blue"
            aria-hidden="true"
          />
          <p className="mt-6 text-lg leading-8">
            Experience across product engineering, frontend platforms, and cloud
            infrastructure.
          </p>
        </div>
        <div className="space-y-5 xl:col-span-3">
          <ul role="list" className="space-y-5">
            {activity.map((activityItem) => (
              <li key={activityItem.id}>
                <article className="rounded-2xl border border-lightowl-border bg-lightowl-surface p-5 transition-colors hover:border-lightowl-accent dark:border-nightowl-selection/30 dark:bg-nightowl-selection/10 dark:hover:border-nightowl-blue/60 sm:p-6">
                  <div className="flex items-start gap-4 sm:gap-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="h-12 w-12 shrink-0 rounded-full bg-lightowl-border object-cover dark:bg-nightowl-selection/30"
                      src={activityItem.imageUrl}
                      alt=""
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <div>
                          <h3 className="text-lg font-semibold leading-7 tracking-tight">
                            {activityItem.job.name}
                          </h3>
                          <p className="text-sm leading-6">
                            {activityItem.job.title}
                          </p>
                        </div>
                        <p className="text-sm text-lightowl-foreground/65 dark:text-nightowl-foreground/65">
                          {activityItem.date}
                        </p>
                      </div>
                    </div>
                  </div>
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-6 sm:pl-[4.25rem]">
                    {activityItem.comment.map((com, i) => (
                      <li key={i}>{com}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ul>
          <div className="w-full flex flex-wrap items-center gap-2 justify-center">
            <Link
              className="inline-block rounded-lg px-4 py-1.5 text-base font-semibold leading-7 ring-1 ring-lightowl-border hover:ring-lightowl-accent hover:text-lightowl-accent dark:ring-nightowl-selection dark:hover:ring-nightowl-blue dark:hover:text-nightowl-blue"
              href="/2027 Kellen Wiltshire.pdf"
            >
              Download Resume
            </Link>
            <Link
              className="inline-block rounded-lg px-4 py-1.5 text-base font-semibold leading-7 ring-1 ring-lightowl-border hover:ring-lightowl-accent hover:text-lightowl-accent dark:ring-nightowl-selection dark:hover:ring-nightowl-blue dark:hover:text-nightowl-blue"
              href="https://linkedin.com/in/kellenwiltshire"
            >
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
