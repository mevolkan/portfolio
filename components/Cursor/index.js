import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

const Cursor = () => {
  const { resolvedTheme } = useTheme();
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    const moveCursor = (event) => {
      cursor.style.setProperty("--cursor-x", `${event.clientX}px`);
      cursor.style.setProperty("--cursor-y", `${event.clientY}px`);
      cursor.classList.add("custom-cursor--visible");
    };

    const handlePointerOver = (event) => {
      if (event.target instanceof Element && event.target.closest(".link")) {
        cursor.classList.add("custom-cursor--active");
      }
    };

    const handlePointerOut = (event) => {
      if (
        !(event.relatedTarget instanceof Element) ||
        !event.relatedTarget.closest(".link")
      ) {
        cursor.classList.remove("custom-cursor--active");
      }
    };

    document.addEventListener("pointermove", moveCursor);
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);

    return () => {
      document.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      style={{ backgroundColor: resolvedTheme === "dark" ? "#fff" : "#000" }}
    />
  );
};

export default Cursor;
