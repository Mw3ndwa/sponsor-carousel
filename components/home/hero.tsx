"use client";
import { Box, Flex, Heading, Stack } from "@chakra-ui/react";

//import swiper React Components
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
//import 'swiper/css';
import { Hero } from "@/types";
import { getAssetUrl } from "@/utils/functions";
import Link from "next/link";
import { MdOutlineStart } from "react-icons/md";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import { Button } from "../ui/button";

interface Props {
  data: Hero[];
}

const HeroSection = ({ data }: Props) => {
  return (
    <Box asChild height={{ base: "75vh", md: "85vh" }} className="hero">
      <Swiper
        spaceBetween={0}
        modules={[Navigation, Autoplay]}
        slidesPerView={1}
        navigation
        autoplay={{ delay: 5000 }}
      >
        {data.map((item, i) => (
          <SwiperSlide key={i}>
            <Flex
              bgImage={`url(${getAssetUrl(item.background_image)})`}
              bgSize="cover"
              objectFit="cover"
              height="100%"
              align="center"
              justify="center"
              bgPos="50% 10%"
              _after={{
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                bg: "black",
                opacity: 0.4,
                zIndex: 1,
              }}
            >
              <Stack
                gap={6}
                textAlign="center"
                maxW={{ base: "80%", md: "3xl" }}
                zIndex={2}
                color="white"
                align={"center"}
              >
                <Heading
                  fontSize={{ base: "2rem", md: "4rem" }}
                  lineHeight={{ base: "2.5rem", md: "4rem" }}
                >
                  {item.title}
                </Heading>
                <Link href="/our-events">
                  <Button
                    w="fit-content"
                    bg="secondary"
                    color="white"
                    _hover={{ bg: "secondary.300" }}
                  >
                    Next Event! <MdOutlineStart />
                  </Button>
                </Link>
              </Stack>
            </Flex>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default HeroSection;
