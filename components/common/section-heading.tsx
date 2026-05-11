import { Heading, HeadingProps } from "@chakra-ui/react";

interface Props extends HeadingProps {
  heading: string;
}

const SectionHeading = ({ heading, ...props }: Props) => {
  return (
    <Heading fontSize="3xl" {...props} textAlign="center">
      {heading}
    </Heading>
  );
};

export default SectionHeading;
