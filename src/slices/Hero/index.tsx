"use client";

import { useEffect, useState } from "react";
import { asText, Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { View } from "@react-three/drei";

import { Bounded } from "@/components/Bounded";
import Button from "@/components/Button";
import { TextSplitter } from "@/components/TextSplitter";
import Scene from "./Scene";
import { Bubbles } from "./Bubbles";
import { useStore } from "@/hooks/useStore";
import { useMediaQuery } from "@/hooks/useMediaQuery";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Props for `Hero`.
 */
export type HeroProps = SliceComponentProps<Content.HeroSlice>;

/**
 * Component for "Hero" Slices.
 */
const Hero = ({ slice }: HeroProps): JSX.Element => {
  const ready = useStore((state) => state.ready);
  const isDesktop = useMediaQuery("(min-width: 768px)", true);

  // The intro waits for the 3D scene so the cans and the copy arrive together.
  // If the canvas is slow or never boots at all — no WebGL, a blocked CDN, a
  // failed model fetch — this releases it anyway, so the hero and its call to
  // action can never be left invisible.
  const [timedOut, setTimedOut] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setTimedOut(true), 2500);
    return () => window.clearTimeout(id);
  }, []);

  const canAnimate = ready || timedOut || !isDesktop;

  useGSAP(
    () => {
      if (!canAnimate) return;

      // Every reveal below is a fromTo, never a from. A `from` tween infers its
      // END state from whatever the element is when the tween is built, so a
      // re-run mid-animation (Fast Refresh, a dependency change, an interrupted
      // timeline) can capture opacity: 0 as the resting value and leave the
      // element invisible for good. fromTo pins both ends, so the copy and the
      // CTA always finish visible.
      const introTl = gsap.timeline();

      introTl
        .set(".hero", { opacity: 1 })
        .fromTo(
          ".hero-header-word",
          { scale: 3, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            ease: "power4.in",
            delay: 0.2,
            stagger: 0.55,
          },
        )
        .fromTo(
          ".hero-subheading",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.45 },
          "+=.3",
        )
        .fromTo(
          ".hero-body",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4 },
        )
        .fromTo(
          ".hero-button",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45 },
        );

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      scrollTl
        .fromTo(
          "body",
          {
            backgroundColor: "#1E2FA0",
          },
          {
            backgroundColor: "#111C6E",
            overwrite: "auto",
          },
          1,
        )
        .fromTo(
          ".text-side-heading .split-char",
          { scale: 1.3, y: 40, rotate: -25, opacity: 0 },
          {
            scale: 1,
            y: 0,
            rotate: 0,
            opacity: 1,
            stagger: 0.1,
            ease: "back.out(3)",
            duration: 0.5,
          },
        )
        .fromTo(
          ".text-side-body",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1 },
        );
    },
    // revertOnUpdate clears the previous run's tweens before rebuilding, so a
    // breakpoint change can't leave two timelines fighting over the same nodes
    { dependencies: [canAnimate, isDesktop], revertOnUpdate: true },
  );

  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="hero opacity-0"
    >
      {isDesktop && (
        <View className="hero-scene pointer-events-none sticky top-0 z-50 -mt-[100vh] hidden h-screen w-screen md:block">
          <Scene />
          <Bubbles count={300} speed={2} repeat={true} />
        </View>
      )}

      <div className="grid">
        <div className="grid h-screen place-items-center">
          <div className="grid auto-rows-min place-items-center text-center">
            {/* sized against viewport height as well as width, so the whole
                stack — headline through CTA — still fits a short laptop screen */}
            <h1 className="hero-header text-[clamp(3.5rem,min(20vh,22vw),13rem)] font-black uppercase leading-[.8] text-xtreme-yellow drop-shadow-[0_6px_0_rgba(10,18,64,0.35)]">
              <TextSplitter
                text={asText(slice.primary.heading)}
                wordDisplayStyle="block"
                className="hero-header-word"
              />
            </h1>
            <div className="hero-subheading mt-[min(2.5rem,4vh)] text-[clamp(1.5rem,3.2vh,3rem)] font-black uppercase tracking-[0.08em] text-xtreme-paper">
              <PrismicRichText field={slice.primary.subheading} />
            </div>
            <div className="hero-body mt-[min(1rem,2vh)] max-w-xl text-balance text-lg font-normal text-xtreme-paper/75 md:text-xl">
              <PrismicRichText field={slice.primary.body} />
            </div>
            {/* z-index keeps the CTA clear of the floating cans, which the
                canvas paints above the rest of the hero copy */}
            <Button
              buttonLink={slice.primary.button_link}
              buttonText={slice.primary.button_text}
              className="hero-button relative z-[60] mt-[min(3rem,5vh)]"
            />
          </div>
        </div>

        <div className="text-side relative z-[80] grid h-screen items-center gap-4 md:grid-cols-2">
          {slice.primary.cans_image.url && (
            <Image
              className="mx-auto w-2/3 max-w-xs drop-shadow-2xl md:hidden"
              src={slice.primary.cans_image.url}
              alt={slice.primary.cans_image.alt ?? ""}
              width={slice.primary.cans_image.dimensions.width}
              height={slice.primary.cans_image.dimensions.height}
              priority
            />
          )}
          <div>
            <h2 className="text-side-heading text-balance text-6xl font-black uppercase text-xtreme-yellow lg:text-8xl">
              <TextSplitter text={asText(slice.primary.second_heading)} />
            </h2>
            <div className="text-side-body mt-4 max-w-xl text-balance text-xl font-normal text-xtreme-paper">
              <PrismicRichText field={slice.primary.second_body} />
            </div>
          </div>
        </div>
      </div>
    </Bounded>
  );
};

export default Hero;
