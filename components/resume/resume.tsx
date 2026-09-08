import Link from "next/link";

const activity = [
  {
    id: 5,
    type: "job",

    job: { name: "Hootsuite", title: "Software Developer" },
    imageUrl: "/hootsuite_logo.jpg",
    comment: [
      "Re-platformed Google social signup onto Google Identity Services across frontend and backend: server-side token verification passwordless account creation, backend-issued sessions replacing client-submitted passwords, and duplicate-account handling for existing emails, shipped behind a feature flag with staged rollout.",
      "Launched a new settings micro-frontend from scratch and migrated multiple micro-frontends off a legacy monolith incrementally behind feature flags, with no user-facing downtime.",
      "Established the team’s standard for API data fetching after running comparative spikes on state initialization and error handling; implemented structured request logging in the shared HTTP client and rolled it out across consuming applications",
      "Delivered revenue-facing billing flows including additional seat purchasing with post-checkout routing, seat and pricing calculation at payment time, trial-versus-immediate conversion options, and entitlement provisioning for paid add-ons.",
      "Modernized a legacy signup codebase by restructuring it into feature-oriented modules, converting JavaScript to TypeScript, and adding shared linting, unused-code detection, and dependency validation to pre-commit and CI.",
      "Partnered with security, product, design, and QA to roll out authentication, billing, and navigation changes; owned production issues and SLA-bound escalations for systems shipped.",
      "Interviewed candidates, onboarded junior developers, and mentored engineers through pairing and code review; created reusable tooling and conventions that made team practices more consistent.",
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
          href="/Kellen Wiltshire Resume 2026.pdf"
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
