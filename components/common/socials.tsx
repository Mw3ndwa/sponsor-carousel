import { SocialType } from "@/types";
import { Box, BoxProps, Stack, StackProps } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";

interface Props {
  bg?: StackProps["bg"];
  color?: StackProps["color"];
  boxSize?: BoxProps["boxSize"];
  p?: StackProps["p"];
  socials: SocialType[];
}

const Socials = ({
  socials,
  bg = "primary",
  color = "white",
  boxSize = 4,
  p = ".3rem",
}: Props) => {
  return (
    <>
      {socials.map((item, i) => (
        <Link href={item.link} key={i} target="_blank">
          <Stack
            p={p}
            borderRadius="full"
            color={color}
            bg={bg}
            _hover={{
              bg: "secondary",
              color: "white",
            }}
          >
            <Box asChild cursor="pointer" boxSize={boxSize}>
              <item.icon />
            </Box>
          </Stack>
        </Link>
      ))}
    </>
  );
};

export default Socials;
