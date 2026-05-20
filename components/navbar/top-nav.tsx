import { marginX } from "@/utils/constants";
import { Box, Flex, Text } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import { Socials } from "../common";
import { getContact } from "@/content/queries";
import { IoMail } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";
import { MdLocationPin } from "react-icons/md";
import { formatSocials } from "@/utils/functions";

const TopNav = async () => {
  const data = await getContact();

  if (!data) return null;
  const contactsData = [
    {
      label: data.mail,
      title: "Email Address",
      icon: IoMail,
      link: `mailto:${data.mail}`,
    },
    {
  label: data.call,
  title: "Phone",
  link: `tel:${data.call}`,
  icon: FaPhone,
},
{
  label: data.mobile,
  title: "Mobile",
  link: `tel:${data.mobile}`,
  icon: FaPhone,
},
    {
      label: data.location_label,
      icon: MdLocationPin,
      title: "Address",
      link: data.maps_share,
      embend: data.maps_embend,
    },
  ];
  const formatedSocials = formatSocials({
    fb_link: data.fb_link,
    x_link: data.x_link,
    ig_link: data.ig_link,
    tiktok_link: data.tiktok_link,
    yt_link: data.yt_link,
    in_link: data.in_link,
  });
  return (
    <Box bg="primary.700" py=".8rem">
      <Flex
        marginX={marginX}
        justify={{ base: "center", sm: "space-between" }}
        flexDir={{ base: "column", md: "row" }}
        align="center"
        color="brand.white"
        gap={{ base: 2, sm: 1 }}
      >
        <Flex
          gap={{ base: 1, sm: 3 }}
          flexDir={{ base: "column", sm: "row" }}
          align={{ base: "center", sm: "start" }}
        >
          {contactsData.map((item, i) => (
            <Link href={item.link ?? ""} key={i}>
              <Flex
                key={i}
                align="center"
                gap={1}
                color="white"
                _hover={{
                  textDecor: "underline",
                }}
              >
                <Box asChild>{<item.icon />}</Box>

                <Text fontSize="md">{item.label}</Text>
              </Flex>
            </Link>
          ))}
        </Flex>
        <Flex align="center" gap={2}>
          <Socials bg="white" color="black" socials={formatedSocials} />
        </Flex>
      </Flex>
    </Box>
  );
};

export default TopNav;
