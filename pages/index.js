import { useRef } from "react";
import Header from "../components/Header";
import ServiceCard from "../components/ServiceCard";
import Socials from "../components/Socials";
import ProjectCard from "../components/ProjectCard";
import WorkCarousel from "../components/WorkCarousel";
import { useIsomorphicLayoutEffect } from "../utils";
import { stagger } from "../animations";
import Footer from "../components/Footer";
import Button from "../components/Button";
import Link from "next/link";
import Cursor from "../components/Cursor";
import Seo from "../components/Seo";
import { getAllWorks } from "../utils/projects";

// Local Data
import data from "../data/portfolio.json";

export default function Home() {
  // Ref
  const workRef = useRef();
  const aboutRef = useRef();
  const textOne = useRef();
  const textTwo = useRef();
  const textThree = useRef();
  const textFour = useRef();

  // Handling Scroll
  const handleWorkScroll = () => {
    window.scrollTo({
      top: workRef.current.offsetTop,
      left: 0,
      behavior: "smooth",
    });
  };

  const handleAboutScroll = () => {
    window.scrollTo({
      top: aboutRef.current.offsetTop,
      left: 0,
      behavior: "smooth",
    });
  };

  useIsomorphicLayoutEffect(() => {
    stagger(
      [textOne.current, textTwo.current, textThree.current, textFour.current],
      { y: 40, x: -10, transform: "scale(0.95) skew(10deg)" },
      { y: 0, x: 0, transform: "scale(1)" }
    );
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Samuel Nzaro",
    jobTitle: "Software Engineer",
    description: data.aboutpara,
    url: (data.siteUrl || "").replace(/\/$/, ""),
    sameAs: data.socials
      .filter((social) => /^https?:\/\//.test(social.link))
      .map((social) => social.link),
  };

  return (
    <div className={`relative ${data.showCursor && "cursor-none"}`}>
      {data.showCursor && <Cursor />}
      <Seo
        title={`${data.name} — Software Engineer`}
        description={data.aboutpara}
        path="/"
        image="/images/artcaffe.png"
        jsonLd={jsonLd}
      />

      <div className="gradient-circle"></div>
      <div className="gradient-circle-bottom"></div>

      <div className="container mx-auto mb-10">
        <Header
          handleWorkScroll={handleWorkScroll}
          handleAboutScroll={handleAboutScroll}
        />
        <div className="mt-10 laptop:mt-20">
          <div className="mt-5">
            <h1
              ref={textOne}
              className="w-4/5 p-1 text-3xl leading-tight tablet:text-6xl laptop:text-6xl laptopl:text-8xl tablet:p-2 text-bold mob:w-full laptop:w-4/5"
            >
              {data.headerTaglineOne}
            </h1>
            <h1
              ref={textTwo}
              className="w-full p-1 text-3xl leading-tight tablet:text-6xl laptop:text-6xl laptopl:text-8xl tablet:p-2 text-bold laptop:w-4/5"
            >
              {data.headerTaglineTwo}
            </h1>
            <h1
              ref={textThree}
              className="w-full p-1 text-3xl leading-tight tablet:text-6xl laptop:text-6xl laptopl:text-8xl tablet:p-2 text-bold laptop:w-4/5"
            >
              {data.headerTaglineThree}
            </h1>
            <h1
              ref={textFour}
              className="w-full p-1 text-3xl leading-tight tablet:text-6xl laptop:text-6xl laptopl:text-8xl tablet:p-2 text-bold laptop:w-4/5"
            >
              {data.headerTaglineFour}
            </h1>
          </div>

          <Socials className="mt-2 laptop:mt-5" />
        </div>
        <div className="p-2 mt-10 laptop:mt-30 laptop:p-0" ref={workRef}>
          <div className="flex items-center justify-between">
            <h1 className="text-2xl text-bold">Work.</h1>
            <Link href="/works" className="text-sm opacity-50 link">
              View all →
            </Link>
          </div>

          <div className="mt-5 laptop:mt-10">
            <WorkCarousel works={getAllWorks()} />
          </div>
        </div>

          <div className="p-2 mt-10 laptop:mt-30 laptop:p-0" ref={workRef}>
          <h2 className="text-2xl text-bold">Projects.</h2>

          <div className="grid grid-cols-1 gap-4 mt-5 laptop:mt-10 tablet:grid-cols-3">
            {data.projects.map((project) => (
              <ProjectCard
                key={project.id}
                img={project.imageSrc}
                name={project.title}
                description={project.description}
                status={project.status}
                href={`/projects/${project.slug}`}
              />
            ))}
          </div>
        </div>

        <div className="p-2 mt-10 laptop:mt-30 laptop:p-0">
          <h1 className="text-2xl tablet:m-10 text-bold">Services.</h1>
          <div className="grid grid-cols-1 gap-6 mt-5 tablet:m-10 tablet:grid-cols-2 laptop:grid-cols-3">
            {data.services.map((service, index) => (
              <ServiceCard
                key={service.id || index}
                name={service.title}
                description={service.description}
                showCta={true}
                ctaText="Get in touch"
                onCta={() => {
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                  window.dispatchEvent(new CustomEvent("open-contact-form"));
                }}
              />
            ))}
          </div>
        </div>
        {/* This button should not go into production */}
        {process.env.NODE_ENV === "development" && (
          <div className="fixed bottom-5 right-5">
            <Link
              href="/edit"
              className="m-1 rounded-lg bg-black p-1 text-sm text-white transition-all duration-300 ease-out hover:scale-105 hover:text-black laptop:m-2 laptop:p-2 tablet:text-base dark:bg-white dark:text-black"
            >
              Edit Data
            </Link>
          </div>
        )}
        <div className="p-2 mt-10 laptop:mt-40 laptop:p-0" ref={aboutRef}>
          <h1 className="text-2xl tablet:m-10 text-bold">About.</h1>
          <p className="w-full mt-2 text-xl tablet:m-10 laptop:text-3xl laptop:w-3/5">
            {data.aboutpara}
          </p>
        </div>
        <Footer />
      </div>
    </div>
  );
}
