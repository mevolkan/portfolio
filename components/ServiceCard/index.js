import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import Button from "../Button";

const ServiceCard = ({ name, description, ctaText, onCta, showCta }) => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className={`w-full p-2 mob:p-4 rounded-lg transition-all ease-out duration-300 flex flex-col ${
        mounted && theme === "dark" ? "hover:bg-slate-800" : "hover:bg-slate-50 hover:text-black"
      } hover:scale-105 link`}
    >
      <h1 className="text-3xl">{name ? name : "Heading"}</h1>
      <p className="mt-5 text-xl opacity-40">
        {description
          ? description
          : "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."}
      </p>
      {showCta && ctaText && (
        <div className="mt-5">
          <Button type="primary" onClick={onCta}>
            {ctaText}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ServiceCard;