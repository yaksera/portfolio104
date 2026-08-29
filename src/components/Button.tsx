import { LinkField } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import clsx from "clsx";

type Props = {
  buttonLink: LinkField;
  buttonText: string | null;
  className?: string;
};

export default function Button({ buttonLink, buttonText, className }: Props) {
  return (
    <PrismicNextLink
      className={clsx(
        "rounded-md bg-xtreme-red px-7 py-4 text-center text-xl font-black uppercase tracking-[0.12em] text-white shadow-[0_6px_0_0_#B70F16] transition-all duration-150 hover:-translate-y-0.5 hover:bg-xtreme-red-dark hover:shadow-[0_8px_0_0_#7D0A10] active:translate-y-1 active:shadow-[0_2px_0_0_#7D0A10] md:text-2xl",
        className,
      )}
      field={buttonLink}
    >
      {buttonText}
    </PrismicNextLink>
  );
}
