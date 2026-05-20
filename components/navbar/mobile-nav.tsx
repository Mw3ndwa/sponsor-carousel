"use client";
import {
  DrawerBackdrop,
  DrawerBody,
  DrawerCloseTrigger,
  DrawerContent,
  DrawerRoot,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { RxHamburgerMenu } from "react-icons/rx";

import { navItems, NavItem } from "@/utils/constants";
import { Box, IconButton, Stack, StackSeparator, Text } from "@chakra-ui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { GoSponsorTiers } from "react-icons/go";
import { Button } from "../ui/button";

const MobileNav = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const navigate = (link: string) => {
  router.push(link);
  setOpen(false);
};

const toggleExpand = (label: string) => {
  setExpandedItem((prev) => (prev === label ? null : label));
};
  return (
    <Box>
      <DrawerRoot open={open} onOpenChange={(e) => setOpen(e.open)}>
        <DrawerBackdrop />
        <DrawerTrigger asChild>
          <IconButton
            as={RxHamburgerMenu}
            zIndex={2}
            w="30px"
            h="30px"
            color="black"
            bg="none"
            _hover={{ background: "none" }}
            aria-label="menu"
          />
        </DrawerTrigger>
        <DrawerContent>
          <DrawerBody>
            <Stack
              direction="column"
              align="flex-start"
              fontWeight="300"
              lineHeight="44px"
              fontSize="20px"
              color="brand.white"
              separator={<StackSeparator bg="primary" h="1px" />}
            >
            {navItems.map((item: NavItem) =>
  item.children ? (
    <Box key={item.label} w="full">
      <Box
        display="flex"
        alignItems="center"
        gap={2}
        cursor="pointer"
        onClick={() => toggleExpand(item.label)}
      >
        <Text
          color="brand.white"
          fontWeight="600"
          fontSize="xl"
          _hover={{ color: "brand.dark" }}
        >
          {item.label}
        </Text>
        <Text fontSize="xs" color="brand.white">
          {expandedItem === item.label ? "▴" : "▾"}
        </Text>
      </Box>
      {expandedItem === item.label && (
        <Stack
          direction="column"
          align="flex-start"
          pl={4}
          mt={1}
          gap={0}
        >
          {item.children.map((child) => (
            <Text
              key={child.label}
              onClick={() => navigate(child.href)}
              color="brand.white"
              fontWeight="500"
              fontSize="lg"
              lineHeight="40px"
              _hover={{ color: "brand.dark", cursor: "pointer" }}
            >
              {child.label}
            </Text>
          ))}
        </Stack>
      )}
    </Box>
  ) : (
    <Text
      key={item.label}
      onClick={() => navigate(item.href)}
      color="brand.white"
      fontWeight="600"
      fontSize="xl"
      _hover={{ color: "brand.dark", cursor: "pointer" }}
    >
      {item.label}
    </Text>
  )
)}
             
              <Link href="/sponsor">
                <Button  colorPalette="primary">
                  Sponsor <GoSponsorTiers />
                </Button>
              </Link>
            </Stack>
          </DrawerBody>

          <DrawerCloseTrigger />
        </DrawerContent>
      </DrawerRoot>
    </Box>
  );
};

export default MobileNav;
