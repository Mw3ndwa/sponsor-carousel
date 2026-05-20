"use client";
import { Heading } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  target: number;
}

const StatCounter = ({ target }: StatCounterProps) => {
  const [count, setCount] = useState(0);
const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const increment = target / (duration / 16);

          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);

          return () => clearInterval(timer);
        } else {
          setCount(0);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  const formatCount = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + "k";
    }
    return num.toString();
  };

  return (
    <Heading as="h3" fontSize="6xl" ref={ref}>
      {formatCount(count)}+
    </Heading>
  );
};

export default StatCounter;