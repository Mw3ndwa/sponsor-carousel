"use client";
import { Box, Heading, Text, Link } from "@chakra-ui/react";
import { getAssetUrl } from "@/utils/functions";
import { Sponsor } from "@/types";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const SponsorsCarousel = () => {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);
  const positionRef = useRef<number>(0);

  useEffect(() => {
    fetch(
      "https://cms.coachbenafrica.org/items/sponsors?fields=id,sponsorname,sponsorlogo,sponsorurl&filter[status][_eq]=published"
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setSponsors(data.data);
      })
      .catch((err) => console.error("Failed to fetch sponsors", err));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || sponsors.length === 0) return;

    const speed = 1;

    const animate = () => {
      positionRef.current -= speed;
      const halfWidth = track.scrollWidth / 2;
      if (Math.abs(positionRef.current) >= halfWidth) {
        positionRef.current = 0;
      }
      track.style.transform = `translateX(${positionRef.current}px)`;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [sponsors]);

  if (!sponsors.length) return null;

  const itemWidth = 200 + 64;
  const screenFills = typeof window !== "undefined"
    ? Math.ceil(window.innerWidth / (itemWidth * sponsors.length)) + 1
    : 4;
  const repeated = Array.from(
    { length: screenFills * 2 * sponsors.length },
    (_, i) => sponsors[i % sponsors.length]
  );

  return (
    <Box
      py="3rem"
      bg="white"
      borderTop="1px solid"
      borderColor="gray.100"
      overflow="hidden"
    >
      <Heading textAlign="center" fontSize="2xl" mb={2} color="gray.800">
        Our Sponsors
      </Heading>
      <Text textAlign="center" color="gray.500" fontSize="sm" mb={8}>
        Organizations that make our work possible
      </Text>

      <Box position="relative">
        <Box
          position="absolute"
          left={0}
          top={0}
          bottom={0}
          w="80px"
          bgGradient="linear(to-r, white, transparent)"
          zIndex={2}
          pointerEvents="none"
        />
        <Box
          position="absolute"
          right={0}
          top={0}
          bottom={0}
          w="80px"
          bgGradient="linear(to-l, white, transparent)"
          zIndex={2}
          pointerEvents="none"
        />

        <Box overflow="hidden">
          <div
            ref={trackRef}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4rem",
              width: "max-content",
            }}
          >
            {repeated.map((sponsor, i) => (
              <Link
                key={i}
                href={sponsor.sponsorurl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexShrink={0}
                w="200px"
                h="100px"
                transition="all 0.3s ease"
                _hover={{ opacity: 0.8 }}
              >
                <Image
                  src={getAssetUrl(sponsor.sponsorlogo)}
                  alt={sponsor.sponsorname}
                  width={200}
                  height={100}
                  style={{
                    objectFit: "contain",
                    width: "auto",
                    height: "auto",
                    maxWidth: "200px",
                    maxHeight: "100px",
                  }}
                />
              </Link>
            ))}
          </div>
        </Box>
      </Box>
    </Box>
  );
};

export default SponsorsCarousel;