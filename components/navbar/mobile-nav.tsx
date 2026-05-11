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

import { navItems } from "@/utils/constants";
import { Box, IconButton, Stack, StackSeparator, Text } from "@chakra-ui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { GoSponsorTiers } from "react-icons/go";
import { Button } from "../ui/button";

const MobileNav = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const navigate = (link: string) => {
    router.push(link);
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
              {navItems.map((nav) => (
                <Text
                  key={nav.label}
                  onClick={() => navigate(nav.href)}
                  color="brand.white"
                  fontWeight="600"
                  fontSize="xl"
                  _hover={{
                    color: "brand.dark",
                    cursor: "pointer",
                  }}
                >
                  {nav.label}
                </Text>
              ))}
              <Link href="/sponsor">
                <Button hideBelow="md" colorPalette="primary">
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
