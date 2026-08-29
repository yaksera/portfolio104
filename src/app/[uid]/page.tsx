import { notFound } from "next/navigation";

/**
 * The landing page now renders from local content (see `src/content/site.ts`),
 * so there are no secondary CMS-backed routes to build. The route is kept as a
 * placeholder: restore the Prismic `getByUID` lookup here to bring it back.
 */
export default function Page() {
  notFound();
}

export function generateStaticParams() {
  return [];
}
