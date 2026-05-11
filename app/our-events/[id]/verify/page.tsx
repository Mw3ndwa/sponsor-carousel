import { VerifyPayment } from "@/actions/verify";
import { Button } from "@/components/ui/button";
import { getEventById } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { Box, Heading, Stack, Text } from "@chakra-ui/react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoTicket } from "react-icons/io5";

interface Props {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const VerifyTicketTrx = async ({ params, searchParams }: Props) => {
  const id = (await params).id;
  const ref = (await searchParams).reference;

  if (!parseInt(id) || !ref || !(typeof ref === "string")) return notFound();

  const isValid = await VerifyPayment(ref);

  if (!isValid) return notFound();

  const event = await getEventById(parseInt(id));
  if (!event) return notFound();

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
          <a href={event.follow_up_link} target="_blank" rel="noreferrer">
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
              Click to finish Registration
            </Button>
          </a>
          <Text fontSize="sm" color="white">
            You can also click the link below to finish your registration if the
            button doesn&apos;t work
          </Text>

          <Text color="secondary" fontSize="sm" textDecor="underline">
            {event.follow_up_link}
          </Text>
        </Stack>
      </Stack>
    </Box>
  );
};

export default VerifyTicketTrx;
