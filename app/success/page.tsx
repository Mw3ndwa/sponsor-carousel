import { Button } from "@/components/ui/button";
import { marginX } from "@/utils/constants";
import { Box, Heading, Stack } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import { IoTicket } from "react-icons/io5";

const Success = () => {
  return (
    <Box
      pos="relative"
      h={{ base: "45vh", sm: "65vh" }}
      bgSize="cover"
      bgRepeat="no-repeat"
      bgImage="url(/hero/1.jpg)"
      bgPos="50% 50%"
      _before={{
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: `rgba(0,0,0,.7)`,
        zIndex: 999,
      }}
    >
      <Stack
        py="3rem"
        align="center"
        h="100%"
        justify="center"
        marginX={marginX}
      >
        <Stack align="center" zIndex={999} gap={3}>
          <Box boxSize={14} color="primary" asChild>
            <IoTicket />
          </Box>

          <Heading
            fontSize="xl"
            fontWeight="semibold"
            textAlign="center"
            color="white"
          >
            Ticket (s) Purchase Success. <br /> Incase you don&apos;t get a
            receipt
            <Box asChild ml="2" color="secondary" textDecor="underline">
              <Link href="/contact">contact us.</Link>
            </Box>
          </Heading>
          <Link href="/sponsor">
            <Button
              bg="primary"
              borderRadius="none"
              color="white"
              transition="all 0.3s ease-in-out"
              _hover={{
                bg: "brand.black",
              }}
              fontSize="xl"
              w={{ base: "100%", sm: "fit-content" }}
            >
              Sponsor a Teen
            </Button>
          </Link>
        </Stack>
      </Stack>
    </Box>
  );
};

export default Success;
