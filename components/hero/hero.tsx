import Toggle from "components/toggle/dark-mode-toggle";
import { Dispatch, SetStateAction } from "react";

const Hero = ({
  isDarkMode,
  setIsDarkMode,
}: {
  isDarkMode: boolean;
  setIsDarkMode: Dispatch<SetStateAction<boolean>>;
}) => {
  return (
    <>
      <div className="mx-auto flex w-full max-w-7xl justify-end px-4 pt-4 sm:px-6 lg:px-8">
        <Toggle isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      </div>
      <div className="mx-auto max-w-3xl px-4 pt-16 pb-20 text-center sm:px-6 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28">
        <div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-center sm:text-6xl text-lightowl-foreground dark:text-nightowl-foreground">
              Kellen Wiltshire
            </h1>
            <p className="mt-6 text-lg leading-8 text-lightowl-foreground/75 dark:text-nightowl-foreground/75 text-center">
              Software Developer at Hootsuite
            </p>
            <div className="mt-8 flex gap-x-4 justify-center">
              <a
                href="mailto:contact@kellenwiltshire.com"
                className="inline-block rounded-lg bg-lightowl-accent px-4 py-1.5 text-base font-semibold leading-7 text-lightowl-surface shadow-sm ring-1 ring-lightowl-accent hover:bg-[#238b83] hover:ring-[#238b83] dark:bg-nightowl-blue dark:text-nightowl-background dark:ring-nightowl-blue dark:hover:bg-nightowl-cyan dark:hover:ring-nightowl-cyan"
              >
                Contact Me
              </a>
            </div>
            <nav aria-label="Main" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium">
              <a className="text-lightowl-foreground/75 hover:text-lightowl-accent dark:text-nightowl-blue dark:hover:text-nightowl-cyan" href="#experience">
                Experience
              </a>
              <a className="text-lightowl-foreground/75 hover:text-lightowl-accent dark:text-nightowl-blue dark:hover:text-nightowl-cyan" href="#projects">
                Projects
              </a>
              <a className="text-lightowl-foreground/75 hover:text-lightowl-accent dark:text-nightowl-blue dark:hover:text-nightowl-cyan" href="mailto:contact@kellenwiltshire.com">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
