"use client";

import { Button } from "@/components/ui/button";
import { marginX, navItems, NavItem } from "@/utils/constants";
import { Box, Flex, Text } from "@chakra-ui/react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import MobileNav from "./mobile-nav";
import { GoSponsorTiers } from "react-icons/go";


const MainNav = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  return (
    <Box bg="brand.bg" borderBottom="1px solid var(--chakra-colors-gray-300)">
      <Flex mx={marginX} py="1rem" align="center" justify="space-between">
        <Link href="/">
          <Image priority src="/logo.png" alt="logo" width={150} height={100} />
        </Link>

        <Flex gap={4} hideBelow="md">
          {navItems.map((item: NavItem, i: number) =>
            item.children ? (
              // --- Dropdown item ---
             <Box
  key={i}
  position="relative"
  onMouseEnter={() => setOpenDropdown(item.label)}
  onMouseLeave={() => setOpenDropdown(null)}
>
  {/* Trigger */}
  <Flex
    align="center"
    gap="4px"
    cursor="pointer"
    fontSize="lg"
    fontWeight="500"
    color="black"
    _hover={{ color: "secondary" }}
  >
    <Text>{item.label}</Text>
    <Text fontSize="xs" lineHeight={1}>▾</Text>
  </Flex>
  {/* Dropdown panel */}
  {openDropdown === item.label && (
    <Box
      position="absolute"
      top="100%"
      left={0}
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="md"
      boxShadow="lg"
      zIndex={999}
      minW="180px"
      py={2}
    >
      {item.children.map((child, j) => (
        <Link key={j} href={child.href}>
          <Text
            px={4}
            py={2}
            fontSize="md"
            color="black"
            fontWeight="500"
            whiteSpace="nowrap"
            _hover={{ bg: "gray.100", color: "secondary" }}
          >
            {child.label}
          </Text>
        </Link>
      ))}
    </Box>
  )}
</Box>
            ) : (
              // --- Regular link ---
              <Link key={i} href={item.href}>
                <Text
                  fontSize="lg"
                  color="black"
                  fontWeight="500"
                  _hover={{ color: "secondary" }}
                >
                  {item.label}
                </Text>
              </Link>
            )
          )}
        </Flex>

        <Link href="/sponsor">
          <Button hideBelow="md" colorPalette="primary">
            Sponsor <GoSponsorTiers />
          </Button>
        </Link>
        <Box hideFrom="md">
          <MobileNav />
        </Box>
      </Flex>
    </Box>
  );
};

export default MainNav;