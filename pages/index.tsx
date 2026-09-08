import Footer from "components/footer";
import Hero from "components/hero/hero";
import Summary from "components/hero/summary";
import MyProjects from "components/projects/MyProjects";
import Resume from "components/resume/resume";
import { Dispatch, SetStateAction } from "react";

const Home = ({
  isDarkMode,
  setIsDarkMode,
}: {
  isDarkMode: boolean;
  setIsDarkMode: Dispatch<SetStateAction<boolean>>;
}) => {
  return (
    <div>
      <Hero isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Summary />
      <Resume />
      <MyProjects />
      <Footer />
    </div>
  );
};
export default Home;
