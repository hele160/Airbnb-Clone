import { useEffect, useState } from "react";
import {throttle} from "underscore"

const defaultPosition = {
  scrollX: 0,
  scrollY: 0,
};

export default function useScrollPosition() {
  const [position, setPosition] = useState(defaultPosition);

  useEffect(() => {
    const handleScroll = throttle(function() {
        setPosition({
        scrollX: window.scrollX,
        scrollY: window.scrollY,
      });
    },100)

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return position;
}
