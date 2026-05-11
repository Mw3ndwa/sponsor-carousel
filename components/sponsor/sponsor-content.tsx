"use client";
import { marginX } from "@/utils/constants";
import { Box, Heading, Input, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import { Button } from "../ui/button";
import { Field } from "../ui/field";
import { NativeSelectField, NativeSelectRoot } from "../ui/native-select";
import { zodResolver } from "@hookform/resolvers/zod";
import { sponsorFormdata, sponsorSchema } from "@/schema";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { Event } from "@/types";
import { sponsorTicketAction } from "@/actions/sponsor";
import { toast } from "react-toastify";

interface Props {
  upcomingEvents: Event[];
}

const SponsorContent = ({ upcomingEvents }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<sponsorFormdata>({
    resolver: zodResolver(sponsorSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      numberOfParticipants: 1,
      eventId: upcomingEvents[0].id,
    },
  });
  const [loading, setIsLoading] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const numberOfParticipants = watch("numberOfParticipants");
  const eventId = watch("eventId");

  useEffect(() => {
    if (eventId) {
      const event = upcomingEvents.find((e) => e.id === eventId);
      if (event) setSelectedEvent(event);
    }
  }, [eventId]);

  const onSubmit = async (data: sponsorFormdata) => {
    setIsLoading(true);

    const res = await sponsorTicketAction(data);
    setIsLoading(false);

    if (res.status === "success" && res.body.authorizationUrl) {
      toast.success(res.body.message);
      reset();
      window.location.href = res.body.authorizationUrl;
      return;
    } else {
      toast.error(res.body.message);
    }
  };

  const getTotalAmount = () => {
    if (!selectedEvent || !numberOfParticipants) return 0;

    return (
      selectedEvent.currency +
      " " +
      (selectedEvent.price * numberOfParticipants).toLocaleString()
    );
  };
  return (
    <Box>
      <Stack mt="2rem" mb="4rem" mx={marginX} spaceY={4}>
        <Heading textAlign="center" fontSize="2xl">
          Sponsor a Teen to attend an Event
        </Heading>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={8} alignItems="center">
          <Box asChild w="100%" h="100%">
            <Image
              src="/sponsor-left-image.svg"
              alt="Sponsor a Teen To an Event"
              width={500}
              height={500}
            />
          </Box>
          <Stack
            gap={4}
            bg="white"
            p="1.5rem 1rem"
            borderRadius="md"
            boxShadow="md"
            maxW="2xl"
            as="form"
            onSubmit={handleSubmit(onSubmit)}
          >
            <Field
              label="Your Full Name"
              required
              invalid={!!errors.fullName}
              errorText={errors.fullName?.message}
            >
              <Input placeholder="e.g Kenyan" {...register("fullName")} />
            </Field>
            <Field
              label="Your Email"
              required
              invalid={!!errors.email}
              errorText={errors.email?.message}
            >
              <Input
                placeholder="e.g john@example.com"
                type="email"
                {...register("email")}
              />
            </Field>
            <Field
              label="Your Phone"
              required
              invalid={!!errors.phone}
              errorText={errors.phone?.message}
            >
              <Input placeholder="e.g +254711234567" {...register("phone")} />
            </Field>

            <Field
              label="Number of Participant's to Sponsor"
              required
              invalid={!!errors.numberOfParticipants}
              errorText={errors.numberOfParticipants?.message}
            >
              <Input
                placeholder="e.g 2"
                type="number"
                {...register("numberOfParticipants", {
                  valueAsNumber: true,
                })}
              />
            </Field>
            <Field
              label="Event"
              required
              invalid={!!errors.eventId}
              errorText={errors.eventId?.message}
            >
              <NativeSelectRoot size="sm">
                <NativeSelectField
                  placeholder="Select option"
                  {...register("eventId", {
                    valueAsNumber: true,
                  })}
                >
                  {upcomingEvents.map((event, i) => (
                    <option value={event.id} key={i}>
                      {event.title} ({event.currency}{" "}
                      {event.price.toLocaleString()})
                    </option>
                  ))}
                </NativeSelectField>
              </NativeSelectRoot>
            </Field>
            <Text fontSize="sm" color="gray.500">
              Total Amount: {getTotalAmount()}
            </Text>

            <Button
              loading={loading}
              w="fit-content"
              type="submit"
              colorPalette="primary"
            >
              Sponsor
            </Button>
          </Stack>
        </SimpleGrid>
      </Stack>
    </Box>
  );
};

export default SponsorContent;
