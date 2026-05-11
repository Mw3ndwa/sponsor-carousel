import { getContact } from "@/content/queries";
import { marginX, usefulLinks } from "@/utils/constants";
import { formatContact, formatSocials } from "@/utils/functions";
import { Box, Flex, Grid, GridItem, Heading, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { Socials } from "../common";

const MainFooter = async () => {
  const data = await getContact();

  if (!data) return null;
  const contactsData = formatContact({
    mail: data.mail,
    call: data.call,
    location_label: data.location_label,
    maps_share: data.maps_share,
    maps_embend: data.maps_embend,
  });

  const formatedSocials = formatSocials({
    fb_link: data.fb_link,
    x_link: data.x_link,
    ig_link: data.ig_link,
    tiktok_link: data.tiktok_link,
    yt_link: data.yt_link,
    in_link: data.in_link,
  });
  return (
    <Box py="4rem" bg="blackAlpha.800">
      <Grid
        mx={marginX}
        color="white"
        gridTemplateColumns={{ base: "1fr", md: "repeat(4,1fr)" }}
        gap={8}
      >
        <GridItem colSpan={{ base: 1, md: 2 }}>
          <Image src="/logo-white.png" alt="logo" width={200} height={200} />
          <Text>
            At CoachBen Africa Foundation, we inspire and mentor teenagers
            through engaging activities, helping them discover their purpose and
            develop leadership skills. Together, we&apos;re shaping a generation
            ready to drive positive change across Africa.
          </Text>
        </GridItem>
        <GridItem spaceY={2}>
          <Heading color="secondary">Connect With Us</Heading>
          {contactsData.map((contact, i) => (
            <Flex
              key={i}
              asChild
              align="center"
              gap={2}
              _hover={{
                textDecor: "underline",
                color: "secondary.500",
              }}
            >
              <Link href={contact.link || ""}>
                <contact.icon />
                <Text>{contact.label}</Text>{" "}
              </Link>
            </Flex>
          ))}
          <Flex gap={2}>
            <Socials boxSize={5} p=".5rem" socials={formatedSocials} />
          </Flex>
        </GridItem>
        <GridItem spaceY={2}>
          <Heading color="secondary">Useful Links</Heading>
          {usefulLinks.map((link, i) => (
            <Box
              asChild
              key={i}
              _hover={{
                textDecor: "underline",
                color: "secondary.500",
              }}
            >
              <Link href={link.href}>
                <Text>{link.label}</Text>
              </Link>
            </Box>
          ))}
        </GridItem>
      </Grid>
    </Box>
  );
};

export default MainFooter;
