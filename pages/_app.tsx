import { AppProps } from "next/app";
import Head from "next/head";
import { useRouter } from "next/router";
import "../styles/globals.css";
import { useState } from "react";

function MyApp({ Component, pageProps }: AppProps) {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const router = useRouter();

  const themeClassName = isDarkMode
    ? "dark bg-nightowl-background text-nightowl-foreground"
    : "bg-lightowl-background text-lightowl-foreground";

  return (
    <div className={`min-h-screen font-ubuntu ${themeClassName}`}>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
      </Head>
      <Component
        {...pageProps}
        key={router.route}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />
    </div>
  );
}

export default MyApp;
