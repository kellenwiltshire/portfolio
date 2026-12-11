import Link from "next/link";

const activity = [
  {
    id: 5,
    type: "job",

    job: { name: "Hootsuite", title: "Software Developer" },
    imageUrl: "/hootsuite_logo.jpg",
    comment: [
      "Re-platformed Google social signup onto Google Identity Services with server-side token verification, passwordless account creation, backend-issued sessions, duplicate-account handling, and conversion tracking.",
      "Built and launched a settings micro-frontend covering billing, teams and organizations, profile, security, and notifications, then migrated the surfaces off a legacy monolith behind feature flags with no downtime.",
      "Designed a shared organization picker package with a Redux singleton store, React hooks, and design-system components, then migrated four applications to it and retired two legacy packages.",
      "Delivered a plan-limit paywall across eight repositories, including backend limit responses, upgrade-and-resume flows, conversion tracking, and Playwright coverage.",
      "Modernized signup and account setup by converting legacy JavaScript to TypeScript, moving to feature-oriented modules, and rebuilding the flow as an entitlement-aware single-page application.",
      "Established React Query as the team's standard for API data fetching and rolled out structured request logging in the shared HTTP client.",
      "Delivered billing and personalization features behind experiments, including additional seat purchasing, trial conversion options, entitlement provisioning, an AI writing assistant, and e-commerce homepage layouts.",
      "Improved security and compliance by rolling out report-only Content Security Policy, fixing an XSS vector, removing third-party trackers from sign-in and billing pages, and shipping Quebec French-language support.",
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
    <div className="w-full flex flex-row flex-wrap justify-center bg-white dark:bg-black text-black dark:text-white px-4 md:px-0">
      <div className="w-full flex justify-center mb-6">
        <h2 className="font-semibold text-3xl ">My Experience</h2>
      </div>
      <ul role="list" className="-mb-8">
        {activity.map((activityItem, activityItemIdx) => (
          <li key={activityItem.id}>
            <div className="relative pb-8">
              {activityItemIdx !== activity.length - 1 ? (
                <span
                  className="absolute top-5 left-5 -ml-px h-full w-0.5 bg-gray-200"
                  aria-hidden="true"
                />
              ) : null}
              <div className="relative flex max-w-7xl items-start space-x-3">
                <>
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-400 ring-8 ring-white dark:ring-black"
                      src={activityItem.imageUrl}
                      alt=""
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div>
                      <div>
                        <p className="font-medium text-base">
                          {activityItem.job.name}
                        </p>
                        <p className="font-small text-small">
                          {activityItem.job.title}
                        </p>
                      </div>
                      <p className="mt-0.5 text-sm text-gray-500">
                        {activityItem.date}
                      </p>
                    </div>
                    <div className="mt-2 text-sm">
                      <ul className="list-disc">
                        {activityItem.comment.map((com, i) => {
                          return <li key={i}>{com}</li>;
                        })}
                      </ul>
                    </div>
                  </div>
                </>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="w-full flex flex-row items-center gap-2 justify-center mt-4">
        <Link
          className="inline-block rounded-lg px-4 py-1.5 text-base font-semibold leading-7 ring-1 ring-gray-900 dark:ring-gray-400 hover:ring-gray-900 dark:hover:ring-gray-200"
          href="/2027 Kellen Wiltshire.pdf"
        >
          Download Resume
        </Link>
        <Link
          className="inline-block rounded-lg px-4 py-1.5 text-base font-semibold leading-7 ring-1 ring-gray-900 dark:ring-gray-400 hover:ring-gray-900 dark:hover:ring-gray-200"
          href="https://linkedin.com/in/kellenwiltshire"
        >
          LinkedIn
        </Link>
      </div>
    </div>
  );
};

export default Resume;
