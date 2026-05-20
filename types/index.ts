import { IconType } from "react-icons";

export type Terms = {
  content: string;
};
export type PrivacyPolicy = {
  content: string;
};

export type Blog = {
  slug: string;
  title: string;
  thumbnail: string;
  excerpt: string;
  date_created: string;
  content?: string;
};

export type SocialType = {
  name: string;
  link: string;
  icon: IconType;
};

export type Contact = {
  mail: string;
  call: string;
  mobile: string;
  maps_share: string;
  maps_embend: string;
  location_label: string;
  tiktok_link?: string;
  fb_link?: string;
  ig_link?: string;
  x_link?: string;
  yt_link?: string;
  in_link?: string;
};

export type Gallery = {
  id: number;
  image: string;
  description: string;
};

export type Testimonial = {
  id: number;
  heading: string;
  description: string;
  author_name: string;
  author_avatar: string;
  profession: string;
};

export type Activity = {
  id: number;
  title: string;
  thumbnail: string;
  description: string;
};

export type Purpose = {
  id: number;
  background_image: string;
  title: string;
};

export type WhatWeBelieve = {
  id: number;
  title: string;
  description: string;
};

export type OurStory = {
  thumbnail: string;
  description: string;
};

export type Program = {
  id: number;
  title: string;
  description: string;
};

export type Stat = {
  icon: string;
  stat: number;
  description: string;
};

export type MisionAndVision = {
  mision: string;
  vision: string;
};

export type Team = {
  id: number;
  name: string;
  thumbnail: string;
  position: string;
  bio: string;
  order?: number;
  fb_link?: string;
  x_link?: string;
  ig_link?: string;
};

export type Hero = {
  id: number;
  title: string;
  background_image: string;
};

export type Value = {
  id: number;
  title: string;
  description: string;
  icon: string;
};

export type Event = {
  id: number;
  poster: string;
  title: string;
  location: string;
  date: string;
  price: number;
  currency: "USD" | "KES";
  pdf: string;
  follow_up_link?: string;
  content?: string;
};

export interface PaystackResponse {
  status: boolean;
  message: string;
  data: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
}
export type Sponsor = {
  id: number;
  sponsorname: string;
  sponsorlogo: string;
  sponsorurl?: string;
};
export type Newsletter = {
  id: number;
  title: string;
  thumbnail: string;
  excerpt: string;
  date_created: string;
  content?: string;
};