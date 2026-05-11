import { CMS_ASSETS_URL, CMS_URL } from "@/config";
import { IconType } from "react-icons";
import { FaPhone, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaFacebookF, FaLocationDot, FaXTwitter } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";
import { SiInstagram } from "react-icons/si";

export function formatContact({
  mail,
  call,
  location_label,
  maps_share,
  maps_embend,
}: {
  mail: string;
  call: string;
  location_label: string;
  maps_share: string;
  maps_embend: string;
}) {
  return [
    {
      label: mail,
      title: "Email Address",
      icon: IoMail,
      link: `mailto:${mail}`,
    },
    {
      label: call,
      title: "Phone",
      link: `tel:${call}`,
      icon: FaPhone,
    },
    {
      label: location_label,
      icon: FaLocationDot,
      title: "Address",
      link: maps_share,
      embend: maps_embend,
    },
  ];
}

export function getCMSUrl() {
  return `${CMS_URL}/items`;
}

export function getAssetDownloadUrl(id: string) {
  return `${CMS_ASSETS_URL}/${id}?download`;
}

export function getAssetUrl(id: string) {
  return `${CMS_ASSETS_URL}/${id}`;
}

export function formatSocials({
  fb_link,
  x_link,
  ig_link,
  tiktok_link,
  yt_link,
  in_link,
}: {
  fb_link?: string;
  x_link?: string;
  ig_link?: string;
  tiktok_link?: string;
  yt_link?: string;
  in_link?: string;
}) {
  const socials: { name: string; link: string; icon: IconType }[] = [];

  if (in_link) {
    socials.push({
      name: "LinkedIn",
      link: in_link,
      icon: SiInstagram,
    });
  }

  if (yt_link) {
    socials.push({
      name: "Youtube",
      link: yt_link,
      icon: FaYoutube,
    });
  }
  if (tiktok_link) {
    socials.push({
      name: "Tiktok",
      link: tiktok_link,
      icon: FaTiktok,
    });
  }

  if (fb_link) {
    socials.push({
      name: "Facebook",
      link: fb_link,
      icon: FaFacebookF,
    });
  }
  if (x_link) {
    socials.push({
      name: "Twitter",
      link: x_link,
      icon: FaXTwitter,
    });
  }
  if (ig_link) {
    socials.push({
      name: "Instagram",
      link: ig_link,
      icon: SiInstagram,
    });
  }

  return socials;
}
