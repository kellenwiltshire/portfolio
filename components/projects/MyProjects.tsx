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
    imageClassName: "w-52 rounded-2xl bg-gray-900 p-8 object-contain",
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
    <section id="projects" className="bg-white dark:bg-nightowl-background text-black dark:text-nightowl-foreground py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-20 px-6 lg:px-8 xl:grid-cols-5">
        <div className="max-w-2xl xl:col-span-2">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Projects
          </h2>
          <p className="mt-6 text-lg leading-8">
            A small sample of some of my personal projects
          </p>
        </div>
        <ul
          role="list"
          className="-mt-12 space-y-12 divide-y divide-gray-200 dark:divide-nightowl-selection/40 xl:col-span-3"
        >
          {projects.map((project) => (
            <li
              key={project.name}
              className="flex flex-col gap-10 pt-12 sm:grid sm:grid-cols-[13rem_minmax(0,1fr)]"
            >
              <Image
                className={project.imageClassName ?? "w-52 rounded-2xl object-cover"}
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
                <p className="mt-6 text-base leading-7">{project.bio}</p>
                {project.note !== undefined && (
                  <p className="mt-3 text-base leading-7">{project.note}</p>
                )}
                {(project.websiteUrl !== undefined ||
                  project.githubUrl !== undefined) && (
                  <ul
                    role="list"
                    className="mt-6 flex flex-wrap items-center gap-6"
                  >
                    {project.websiteUrl !== undefined && (
                      <li>
                        <a
                          href={project.websiteUrl}
                          className="text-sm font-medium text-gray-600 hover:text-black dark:text-nightowl-blue dark:hover:text-nightowl-cyan"
                        >
                          Website
                        </a>
                      </li>
                    )}
                    {project.githubUrl !== undefined && (
                      <li>
                        <a
                          href={project.githubUrl}
                          className="text-sm font-medium text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white"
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
