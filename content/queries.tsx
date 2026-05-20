import {
  Activity,
  Blog,
  Contact,
  Event,
  Gallery,
  Hero,
  MisionAndVision,
  Newsletter,
  OurStory,
  PrivacyPolicy,
  Program,
  Purpose,
  Sponsor,
  Stat,
  Team,
  Terms,
  Testimonial,
  Value,
  WhatWeBelieve,
} from "@/types";
import { getCMSUrl } from "@/utils/functions";

export async function getTerms(): Promise<Terms | null> {
  try {
    const res = await fetch(`${getCMSUrl()}/terms_and_conditions`, {
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch terms data");

    const data: { data: Terms } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch terms data", error);
    return null;
  }
}
export async function getPrivacyPolicy(): Promise<PrivacyPolicy | null> {
  try {
    const res = await fetch(`${getCMSUrl()}/privacy_policy`, {
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch privacy policy data");

    const data: { data: PrivacyPolicy } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch privacy data", error);
    return null;
  }
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/blogs/${slug}?filter[status][_eq]=published`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) throw new Error("Failed to fetch blog by slug");

    const data: { data: Blog } = await res.json();

    return data.data;
  } catch (error) {
    console.error(`Failed to fetch blog by slug -slug ${slug}`, error);
    return null;
  }
}

export async function getBlogs(
  limit: number,
  fields = "",
): Promise<Blog[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/blogs?sort=date_created&filter[status][_eq]=published&limit=${limit}${
        fields && `&fields=${fields}`
      }`,
      { cache: "no-store" },
    );

    if (!res.ok) throw new Error("Failed to fetch blogs");

    const data: { data: Blog[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch blogs", error);
    return null;
  }
}

export async function getContact(): Promise<Contact | null> {
  try {
    const res = await fetch(`${getCMSUrl()}/contact`, { cache: "no-store" });

    if (!res.ok) throw new Error("Failed to fetch contact data");

    const data: { data: Contact } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch contact data", error);
    return null;
  }
}

export async function getGallery(): Promise<Gallery[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/gallery?sort=-date_created&filter[status][_eq]=published`,

      { cache: "no-store" },
    );

    if (!res.ok) throw new Error("Failed to fetch gallery data");

    const data: { data: Gallery[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch gallery data", error);
    return null;
  }
}

export async function getTestimonials(): Promise<Testimonial[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/testimonials?sort=-date_created&filter[status][_eq]=published`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) throw new Error("Failed to fetch testimonials data");

    const data: { data: Testimonial[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch testimonials data", error);
    return null;
  }
}

export async function getActivities(): Promise<Activity[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/activities?sort=-date_created&filter[status][_eq]=published`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) throw new Error("Failed to fetch activities data");

    const data: { data: Activity[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch activities data", error);
    return null;
  }
}

export async function getOurPurpose(): Promise<Purpose[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/our_purpose?sort=-date_created&filter[status][_eq]=published`,

      { cache: "no-store" },
    );

    if (!res.ok) throw new Error("Failed to fetch our purpose data");

    const data: { data: Purpose[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch our purpose data", error);
    return null;
  }
}

export async function getWhatWeBelieve(): Promise<WhatWeBelieve | null> {
  try {
    const res = await fetch(`${getCMSUrl()}/what_we_believe`, {
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch what we believe data");

    const data: { data: WhatWeBelieve } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch what we believe data", error);

    return null;
  }
}

export async function getOurStory(): Promise<OurStory | null> {
  try {
    const res = await fetch(`${getCMSUrl()}/our_story`, {
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch our story data");

    const data: { data: OurStory } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch our story data", error);
    return null;
  }
}

export async function getPrograms(): Promise<Program[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/our_programs?sort=-date_created&filter[status][_eq]=published`,
      { cache: "no-store" },
    );

    if (!res.ok) throw new Error("Failed to fetch programs data");

    const data: { data: Program[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch programs data", error);
    return null;
  }
}

export async function getStats(): Promise<Stat[] | null> {
  try {
    const res = await fetch(`
      ${getCMSUrl()}/our_stats?sort=-date_created&filter[status][_eq]=published&limit=3
    `);

    if (!res.ok) throw new Error("Failed to fetch stats data");

    const data: { data: Stat[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch stats data", error);
    return null;
  }
}

export async function getMisionAndVision(): Promise<MisionAndVision | null> {
  try {
    const res = await fetch(`${getCMSUrl()}/mision_and_vision`, {
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch mision and vision data");

    const data: { data: MisionAndVision } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch team data", error);
    return null;
  }
}

export async function getTeam(limit: number): Promise<Team[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/team?sort=order&filter[status][_eq]=published&limit=${limit}`,
      { cache: "no-store" },
    );

    if (!res.ok) throw new Error("Failed to fetch team data");

    const data: { data: Team[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch team data", error);
    return null;
  }
}
export async function getCoaches(): Promise<Team[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/coaches?sort=date_created&filter[status][_eq]=published`,
      { cache: "no-store" },
    );

    if (!res.ok) throw new Error("Failed to fetch coaches data");

    const data: { data: Team[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch coaches data", error);
    return null;
  }
}

export async function getHeroData(): Promise<Hero[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/hero?sort=-date_created&filter[status][_eq]=published`,
    );

    if (!res.ok) throw new Error("Failed to fetch hero data");

    const data: { data: Hero[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch hero data", error);
    return null;
  }
}

export async function getOurValues(): Promise<Value[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/our_values?sort=-date_created&filter[status][_eq]=published`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) throw new Error("Failed to fetch values");

    const data: { data: Value[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch values", error);
    return null;
  }
}

export async function getEvents(
  status: "published" | "archived",
): Promise<Event[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/events?sort=-date_created&filter[status][_eq]=${status}`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) throw new Error("Failed to fetch events");

    const data: { data: Event[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch events", error);
    return null;
  }
}

export async function getEventById(id: number): Promise<Event | null> {
  try {
    const res = await fetch(`${getCMSUrl()}/events/${id}`);

    if (!res.ok) throw new Error("Failed to fetch event");

    const data: { data: Event } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch event", error);

    return null;
  }
}
export async function getSponsors(): Promise<Sponsor[] | null> {
  try {
    const res = await fetch(
     `${getCMSUrl()}/sponsors?sort=sort&fields=id,sponsorname,sponsorlogo,sponsorurl&filter[status][_eq]=published`,
      { cache: "no-store" }
    );

    if (!res.ok) throw new Error("Failed to fetch sponsors");

    const data: { data: Sponsor[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch sponsors", error);
    return null;
  }
  }
export async function getNewsletters(): Promise<Newsletter[] | null> {
  try {
    const res = await fetch(
      `${getCMSUrl()}/newsletters?sort=-date_created&filter[status][_eq]=published`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) throw new Error("Failed to fetch newsletters");

    const data: { data: Newsletter[] } = await res.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch newsletters", error);
    return null;
  }
}
