import Image from "next/image";

type Project = {
  name: string;
  role: string;
  imageUrl: string;
  imageClassName?: string;
  bio: string;
  note?: string;
  websiteUrl?: string;
  githubUrl?: string;
};

const projects: Project[] = [
  {
    name: "Rate The Landlord",
    role: "Co-Founder / Lead Developer",
    imageUrl: "/rtl.webp",
    bio: "I co-founded and lead development of a platform where renters share their experiences with landlords. The full-stack Next.js app handles review submission, search, and moderation, with Auth0 for authentication and PostgreSQL for application data.",
    websiteUrl: "https://ratethelandlord.org/",
    githubUrl: "https://github.com/RateTheLandlord",
  },
  {
    name: "SiSH Form Mailer",
    role: "Creator",
    imageUrl: "/sish-form-mailer.webp",
    bio: "I built a self-hosted form backend in Go with a web UI for creating forms and reviewing submissions. It saves each submission to PostgreSQL before sending email asynchronously, so submissions stay available even if email delivery fails.",
    note: "I host SiSH on my own server.",
    githubUrl: "https://github.com/kellenwiltshire/sish-form-mailer",
  },
  {
    name: "Homelab Infrastructure",
    role: "Personal Project",
    imageUrl: "/unraid-logo.svg",
    imageClassName: "mx-auto w-full max-w-[13rem] rounded-2xl bg-gray-900 p-8 object-contain sm:mx-0 sm:w-52",
    bio: "I maintain an Unraid homelab for running and testing self-hosted services. The repository documents how I organize services into deployable stacks and keep development and production data in separate PostgreSQL databases.",
    githubUrl: "https://github.com/kellenwiltshire/homelab",
  },
  {
    name: "Women On Par",
    role: "Developer",
    imageUrl: "/wop.webp",
    bio: "Women On Par is a website for a golf league that allows users to enter their scores and admins to track attendance, generate tee times, and post news.",
  },
];

export default function MyProjects() {
  return (
    <section id="projects" className="bg-lightowl-background dark:bg-nightowl-background text-lightowl-foreground dark:text-nightowl-foreground py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-12 px-4 sm:px-6 lg:gap-y-20 lg:px-8 xl:grid-cols-5">
        <div className="max-w-2xl xl:col-span-2">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Projects
          </h2>
          <span
            className="mt-4 block h-1 w-10 rounded-full bg-lightowl-accent dark:bg-nightowl-blue"
            aria-hidden="true"
          />
          <p className="mt-6 text-lg leading-8">
            A small sample of some of my personal projects
          </p>
        </div>
        <ul
          role="list"
          className="space-y-5 xl:col-span-3"
        >
          {projects.map((project) => (
            <li
              key={project.name}
              className="group flex flex-col gap-8 rounded-2xl border border-lightowl-border bg-lightowl-surface p-5 transition-colors hover:border-lightowl-accent dark:border-nightowl-selection/30 dark:bg-nightowl-selection/10 dark:hover:border-nightowl-blue/60 sm:grid sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-10 sm:p-6"
            >
              <Image
                className={project.imageClassName ?? "mx-auto w-full max-w-[13rem] rounded-2xl object-cover sm:mx-0 sm:w-52"}
                src={project.imageUrl}
                alt=""
                width={208}
                height={208}
              />
              <div className="max-w-xl sm:col-start-2">
                <h3 className="text-lg font-semibold leading-8 tracking-tight">
                  {project.name}
                </h3>
                <p className="text-base leading-7">{project.role}</p>
                <p className="mt-4 text-base leading-7">{project.bio}</p>
                {project.note !== undefined && (
                  <p className="mt-3 text-base leading-7">{project.note}</p>
                )}
                {(project.websiteUrl !== undefined ||
                  project.githubUrl !== undefined) && (
                  <ul
                    role="list"
                    className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-6"
                  >
                    {project.websiteUrl !== undefined && (
                      <li>
                        <a
                          href={project.websiteUrl}
                          className="text-sm font-medium text-lightowl-purple hover:text-lightowl-accent dark:text-nightowl-blue dark:hover:text-nightowl-cyan"
                        >
                          Website
                        </a>
                      </li>
                    )}
                    {project.githubUrl !== undefined && (
                      <li>
                        <a
                          href={project.githubUrl}
                          className="text-sm font-medium text-lightowl-purple hover:text-lightowl-accent dark:text-nightowl-blue dark:hover:text-nightowl-cyan"
                        >
                          GitHub
                        </a>
                      </li>
                    )}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
