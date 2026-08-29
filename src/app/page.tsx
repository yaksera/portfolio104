import { Metadata } from "next";

import { SliceZone } from "@prismicio/react";

import { components } from "@/slices";
import { homePage } from "@/content/site";

export const metadata: Metadata = {
  title: homePage.metaTitle,
  description: homePage.metaDescription,
  openGraph: {
    title: homePage.metaTitle,
    description: homePage.metaDescription,
  },
};

export default function Index() {
  return <SliceZone slices={homePage.slices} components={components} />;
}
