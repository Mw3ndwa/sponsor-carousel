import { marginX } from "@/utils/constants";
import { Box, Flex, Text } from "@chakra-ui/react";

const BottomFooter = () => {
  return (
    <Box py="1rem" bg="blackAlpha.900">
      <Flex mx={marginX} align="center" justify="center">
        <Text color="white">
          &copy; {new Date().getFullYear()} Coach Ben. All rights reserved.
        </Text>
      </Flex>
    </Box>
  );
};

export default BottomFooter;
