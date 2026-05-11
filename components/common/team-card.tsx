import { Team } from "@/types";
import { formatSocials, getAssetUrl } from "@/utils/functions";
import { Box, Flex, Heading, Stack, Text } from "@chakra-ui/react";
import React from "react";
import ViewBio from "./view-bio";

interface Props {
  team: Team;
}

const TeamCard = ({ team }: Props) => {
  return (
    <Box
      h="25rem"
      borderRadius="md"
      boxShadow="md"
      bgImage={`url(${getAssetUrl(team.thumbnail)})`}
      overflow="hidden"
      bgSize="contain"
      bgPos="center"
      pos="relative"
      _after={{
        content: '""',
        pos: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        bgGradient: "to-t",
        gradientFrom: "blackAlpha.800",
        gradientVia: "blackAlpha.200",
        gradientTo: "transparent",
        zIndex: 1,
      }}
    >
      <Stack
        zIndex="2"
        pos="absolute"
        bottom={5}
        right="50%"
        transform="translateX(50%)"
        align="center"
      >
        <Heading color="white">{team.name}</Heading>
        <Flex color="white" gap={2}>
          {formatSocials({
            fb_link: team.fb_link,
            x_link: team.x_link,
            ig_link: team.ig_link,
          }).map((social, i) => (
            <a
              key={i}
              aria-label={social.name}
              href={social.link}
              target="_blank"
            >
              <Stack
                bg="primary"
                p=".5rem"
                borderRadius="md"
                _hover={{
                  bg: "secondary",
                  cursor: "pointer",
                }}
              >
                <Box asChild boxSize={4}>
                  <social.icon />
                </Box>
              </Stack>
            </a>
          ))}
        </Flex>
        <Text color="white">{team.position}</Text>
        <ViewBio name={team.name} bio={team.bio} />
      </Stack>
    </Box>
  );
};

export default TeamCard;
