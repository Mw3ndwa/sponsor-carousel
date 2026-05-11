import { Button } from "@/components/ui/button";
import { marginX, navItems } from "@/utils/constants";
import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import MobileNav from "./mobile-nav";
import { GoSponsorTiers } from "react-icons/go";

const MainNav = () => {
  return (
    <Box bg="brand.bg" borderBottom="1px solid var(--chakra-colors-gray-300)">
      <Flex mx={marginX} py="1rem" align="center" justify="space-between">
        <Link href="/">
          <Image priority src="/logo.png" alt="logo" width={150} height={100} />
        </Link>

        <Flex gap={4} hideBelow="md">
          {navItems.map((item, i) => (
            <Link key={i} href={item.href}>
              <Text
                fontSize="lg"
                color="black"
                fontWeight="500"
                _hover={{
                  color: "secondary",
                }}
              >
                {item.label}
              </Text>
            </Link>
          ))}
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
