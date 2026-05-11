"use client";
import { useState } from "react";
import { Button } from "../ui/button";
import {
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogHeader,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Prose } from "../ui/prose";

interface Props {
  name: string;
  bio: string;
}

const ViewBio = ({ name, bio }: Props) => {
  const [open, setOpen] = useState(false);
  return (
    <DialogRoot
      placement="center"
      lazyMount
      open={open}
      onOpenChange={(e) => setOpen(e.open)}
    >
      <DialogTrigger asChild>
        <Button h="fit-content" size="sm" colorPalette="secondary">
          Bio
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{name}&apos;s Bio</DialogTitle>
        </DialogHeader>
        <DialogBody maxH="60%">
          <Prose overflowY="auto">
            <div dangerouslySetInnerHTML={{ __html: bio }} />
          </Prose>
        </DialogBody>

        <DialogCloseTrigger />
      </DialogContent>
    </DialogRoot>
  );
};

export default ViewBio;
