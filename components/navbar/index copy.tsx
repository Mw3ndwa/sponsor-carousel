import { marginX } from "@/utils/constants";
import { Box, Flex, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Button } from "../ui/button";

const Navbar = () => {
  return (
    <Box bg="secondary" mx={marginX} px="2rem" borderRadius="0px 12px 0px 12px">
      <Flex h="4rem" align="center" justify="space-between">
        <Flex gap={2}>
          {navItems.map((item, i) => (
            <Text fontSize="xl" fontWeight={500} key={i} color="white">
              {item.label}
            </Text>
          ))}
        </Flex>
        <Box
          asChild
          objectFit="contain"
          bg="black"
          border="3px solid var(--chakra-colors-secondary)"
          borderRadius="full"
        >
          <Image
            src="/logo.png"
            alt="Coach Ben Logo"
            width={120}
            height={120}
          />
        </Box>
        <Flex gap={2} align="center">
          {socialIcons.map((item, i) => (
            <Stack
              h="fit-content"
              key={i}
              p={2}
              borderRadius="full"
              bg="white"
              color="primary"
            >
              <Box asChild boxSize={5}>
                {item.icon}
              </Box>
            </Stack>
          ))}
          <Button ml="4" colorPalette="white">
            Contact Us
          </Button>
        </Flex>
      </Flex>
    </Box>
  );
};

export default Navbar;

const navItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/",
  },
  {
    label: "Events",
    href: "/",
  },
  {
    label: "News",
    href: "/",
  },
];

const socialIcons = [
  {
    label: "Coach Ben Facebook",
    href: "",
    icon: <FaFacebookF />,
  },
  {
    label: "Coach Ben Twitter",
    href: "",
    icon: <FaXTwitter />,
  },
  {
    label: "Coach Ben Instagram",
    href: "",
    icon: <FaInstagram />,
  },
  {
    label: "Coach Ben Youtube",
    href: "",
    icon: <FaYoutube />,
  },
];
