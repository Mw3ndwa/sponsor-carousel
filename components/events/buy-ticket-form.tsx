"use client";
import { Flex, Heading, Input, Stack, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { Field } from "../ui/field";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { buyTicketFormdata, buyTicketSchema } from "@/schema";
import { Event } from "@/types";
import { Button } from "../ui/button";
import { GoArrowUpRight } from "react-icons/go";
import { marginX } from "@/utils/constants";
import { buyTicketAction } from "@/actions/buy-ticket";
import { toast } from "react-toastify";

interface Props {
  event: Event;
}

const BuyTicketForm = ({ event }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    control,
    formState: { errors },
  } = useForm<buyTicketFormdata>({
    resolver: zodResolver(buyTicketSchema),
    mode: "onBlur",
    defaultValues: {
      numberOfTickets: 1,
      participants: [{ participantFullName: "", participantPhoneNumber: "" }],
    },
  });
  const { fields, append, remove } = useFieldArray({
    name: "participants",
    control: control,
  });
  const [isLoading, setIsLoading] = useState(false);

  const numberOfParticipants = watch("numberOfTickets", 0);

  useEffect(() => {
    if (numberOfParticipants > fields.length) {
      for (let i = fields.length; i < numberOfParticipants; i++) {
        append({ participantFullName: "", participantPhoneNumber: "" });
      }
    }
    if (numberOfParticipants < fields.length) {
      for (let i = fields.length; i > numberOfParticipants; i--) {
        remove(i - 1);
      }
    }
  }, [numberOfParticipants, append, fields.length, remove]);

  const getTotalAmount = () => {
    if (!numberOfParticipants) return 0;

    return (
      event.currency +
      " " +
      (event.price * numberOfParticipants).toLocaleString()
    );
  };

  const onSubmit = async (data: buyTicketFormdata) => {
    setIsLoading(true);

    const res = await buyTicketAction(data, event.id);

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
  return (
    <Stack gap={4} mx={marginX}>
      <Stack
        gap={4}
        boxShadow="md"
        w="100%"
        bg="white"
        p={{ base: 2, sm: 6 }}
        borderRadius="xl"
        as="form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Heading>Fill in the details below</Heading>
        <Field
          label="Guardian/Parent Full Name"
          required
          invalid={!!errors.guardianFullName}
          errorText={errors.guardianFullName?.message}
        >
          <Input
            placeholder="Enter your full name"
            {...register("guardianFullName")}
          />
        </Field>
        <Field
          label="Guardian/Parent Phone Number"
          required
          invalid={!!errors.guardianPhoneNumber}
          errorText={errors.guardianPhoneNumber?.message}
        >
          <Input
            placeholder="e.g +254711234567"
            {...register("guardianPhoneNumber")}
          />
        </Field>
        <Field
          label="Guardian/Parent Email"
          required
          invalid={!!errors.guardianEmail}
          errorText={errors.guardianEmail?.message}
        >
          <Input
            placeholder="e.g john@example.com"
            type="email"
            {...register("guardianEmail")}
          />
        </Field>
        <Field
          label={`Number of Tickets @ ${event.currency} ${event.price}`}
          required
          invalid={!!errors.numberOfTickets}
          errorText={errors.numberOfTickets?.message}
        >
          <Input
            type="number"
            placeholder="e.g 2"
            {...register("numberOfTickets", {
              valueAsNumber: true,
            })}
          />
        </Field>
        <Heading>Participants</Heading>
        {fields.map((field, index) => (
          <Flex key={index} gap={2} flexDir="column">
            <Field
              label={`Participant ${index + 1} Full Name`}
              required
              invalid={!!errors.participants?.[index]?.participantFullName}
              errorText={
                errors.participants?.[index]?.participantFullName?.message
              }
            >
              <Input
                placeholder="Full name"
                {...register(`participants.${index}.participantFullName`)}
              />
            </Field>
            <Field
              label={`Participant ${index + 1} Phone Number`}
              invalid={!!errors.participants?.[index]?.participantPhoneNumber}
              errorText={
                errors.participants?.[index]?.participantPhoneNumber?.message
              }
            >
              <Input
                placeholder="phone number"
                {...register(`participants.${index}.participantPhoneNumber`)}
              />
            </Field>
          </Flex>
        ))}
        <Text fontSize="sm" color="gray.500">
          Total Amount: {getTotalAmount()}
        </Text>
        <Button
          type="submit"
          loading={isLoading}
          w={{ base: "100%", sm: "fit-content" }}
          size="xs"
          colorPalette="red"
        >
          Checkout Now <GoArrowUpRight />
        </Button>
      </Stack>
    </Stack>
  );
};

export default BuyTicketForm;
