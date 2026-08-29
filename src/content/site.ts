import type {
  Content,
  ImageField,
  LinkField,
  RichTextField,
  TitleField,
} from "@prismicio/client";

/**
 * All copy for the Xtreme landing page lives here.
 *
 * The site was originally wired to a Prismic repository. The slice components
 * and their generated types are untouched, so everything below is shaped exactly
 * like the API response — swap `homePage` for a `createClient().getByUID(...)`
 * call and the page renders from the CMS again with no other changes.
 */

export const brand = {
  name: "Xtreme",
  product: "Xtreme Energy Drink",
  tagline: "Vitalize body and mind",
  hashtag: "#GOXTREME",
  handle: "@goxtreme",
  colors: {
    blue: "#1E2FA0",
    deep: "#111C6E",
    ink: "#0A1240",
    light: "#2E42CD",
    red: "#E4141C",
    yellow: "#FFD500",
    paper: "#F4F6FF",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* helpers                                                                     */
/* -------------------------------------------------------------------------- */

const heading = (
  text: string,
  level: "heading1" | "heading2" = "heading2",
): TitleField => [{ type: level, text, spans: [] }];

const paragraph = (...lines: string[]): RichTextField =>
  lines.map((text) => ({
    type: "paragraph" as const,
    text,
    spans: [],
  })) as unknown as RichTextField;

const webLink = (url: string): LinkField => ({
  link_type: "Web",
  url,
});

const image = (url: string, width: number, height: number, alt: string): ImageField => ({
  id: url,
  url,
  dimensions: { width, height },
  edit: { x: 0, y: 0, zoom: 1, background: "transparent" },
  alt,
  copyright: null,
});

/* -------------------------------------------------------------------------- */
/* slices                                                                      */
/* -------------------------------------------------------------------------- */

const hero: Content.HeroSlice = {
  id: "hero$xtreme",
  slice_type: "hero",
  slice_label: null,
  variation: "default",
  version: "initial",
  primary: {
    heading: heading("Go Xtreme", "heading1"),
    subheading: paragraph("Vitalize body and mind."),
    body: paragraph(
      "150 mg of caffeine, 1000 mg of taurine and a full B-vitamin stack, packed into one cold 250 ml can.",
    ),
    button_text: "Grab a can",
    button_link: webLink("#lineup"),
    cans_image: image("/images/xtreme-can.png", 506, 1200, "A chilled can of Xtreme Energy Drink Classic"),
    second_heading: heading("No crash"),
    second_body: paragraph(
      "Most energy drinks trade twenty good minutes for an hour of fog. Xtreme is built the other way round — a measured caffeine load carried by taurine and B-vitamins, so the lift arrives fast and leaves quietly.",
      "One can. Full send. Nothing to pay back later.",
    ),
  },
  items: [],
};

const skyDive: Content.SkyDiveSlice = {
  id: "sky_dive$xtreme",
  slice_type: "sky_dive",
  slice_label: null,
  variation: "default",
  version: "initial",
  primary: {
    sentence: "Vitalize body and mind",
    flavor: "lemonLime",
  },
  items: [],
};

const alternatingText: Content.AlternatingTextSlice = {
  id: "alternating_text$xtreme",
  slice_type: "alternating_text",
  slice_label: null,
  variation: "default",
  version: "initial",
  primary: {
    text_group: [
      {
        heading: heading("Focus"),
        body: paragraph(
          "150 mg of caffeine is enough to sharpen a session and small enough to stay out of your evening. Paired with 20 mg of niacin so the lift lands smooth instead of jagged.",
        ),
      },
      {
        heading: heading("Endurance"),
        body: paragraph(
          "1000 mg of taurine and a B6 and B12 stack keep the tank open through the last set, the late shift and the long drive home.",
        ),
      },
      {
        heading: heading("Recovery"),
        body: paragraph(
          "No syrupy aftertaste, no sudden drop. Xtreme lets go gradually, so the hour after the can feels like the hour before it.",
        ),
      },
    ],
  },
  items: [],
};

const carousel: Content.CarouselSlice = {
  id: "carousel$xtreme",
  slice_type: "carousel",
  slice_label: null,
  variation: "default",
  version: "initial",
  primary: {
    heading: heading("One can. Full send."),
    price_copy: paragraph("250 ml · sold as singles or a case of 24"),
  },
  items: [],
};

const bigText: Content.BigTextSlice = {
  id: "big_text$xtreme",
  slice_type: "big_text",
  slice_label: null,
  variation: "default",
  version: "initial",
  primary: {},
  items: [],
};

/* -------------------------------------------------------------------------- */
/* page                                                                        */
/* -------------------------------------------------------------------------- */

export const homePage = {
  title: "Xtreme Energy Drink",
  metaTitle: "Xtreme Energy Drink — Vitalize body and mind",
  metaDescription:
    "Xtreme Energy Drink Classic: 150 mg caffeine, 1000 mg taurine and a full B-vitamin stack in a 250 ml can. Vitalize body and mind.",
  slices: [
    hero,
    skyDive,
    alternatingText,
    carousel,
    bigText,
  ] satisfies Content.PageDocumentDataSlicesSlice[],
};
