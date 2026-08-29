"use client";

import { Content } from "@prismicio/client";
import {
  PrismicRichText,
  PrismicText,
  SliceComponentProps,
} from "@prismicio/react";
import { Center, Environment, View } from "@react-three/drei";
import { useRef, useState } from "react";
import clsx from "clsx";
import { Group } from "three";
import gsap from "gsap";

import FloatingCan from "@/components/FloatingCan";
import { ArrowIcon } from "./ArrowIcon";
import { WavyCircles } from "./WavyCircles";

const SPINS_ON_CHANGE = 8;

/**
 * Xtreme is a one-can line-up, so the carousel spins the same Classic can and
 * steps through what is actually inside it.
 */
const HIGHLIGHTS: {
  name: string;
  detail: string;
  color: string;
}[] = [
  { name: "Classic", detail: "The original blue can", color: "#1E2FA0" },
  { name: "150 mg Caffeine", detail: "A clean, measured lift", color: "#111C6E" },
  { name: "1000 mg Taurine", detail: "Endurance in every sip", color: "#2E42CD" },
  { name: "B3 · B6 · B12", detail: "The full vitamin stack", color: "#0A1240" },
  { name: "250 ml", detail: "Cold, and gone too fast", color: "#243AB8" },
];

/**
 * Props for `Carousel`.
 */
export type CarouselProps = SliceComponentProps<Content.CarouselSlice>;

/**
 * Component for "Carousel" Slices.
 */
const Carousel = ({ slice }: CarouselProps): JSX.Element => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sodaCanRef = useRef<Group>(null);

  function changeHighlight(index: number) {
    if (!sodaCanRef.current) return;

    const nextIndex = (index + HIGHLIGHTS.length) % HIGHLIGHTS.length;

    const tl = gsap.timeline();

    tl.to(
      sodaCanRef.current.rotation,
      {
        y:
          index > currentIndex
            ? `-=${Math.PI * 2 * SPINS_ON_CHANGE}`
            : `+=${Math.PI * 2 * SPINS_ON_CHANGE}`,
        ease: "power2.inOut",
        duration: 1,
      },
      0,
    )
      .to(
        ".background, .wavy-circles-outer, .wavy-circles-inner",
        {
          backgroundColor: HIGHLIGHTS[nextIndex].color,
          fill: HIGHLIGHTS[nextIndex].color,
          ease: "power2.inOut",
          duration: 1,
        },
        0,
      )
      .to(".text-wrapper", { duration: 0.2, y: -10, opacity: 0 }, 0)
      .to({}, { onStart: () => setCurrentIndex(nextIndex) }, 0.5)
      .to(".text-wrapper", { duration: 0.2, y: 0, opacity: 1 }, 0.7);
  }

  return (
    <section
      id="lineup"
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="carousel relative grid h-screen grid-rows-[auto,4fr,auto] justify-center overflow-hidden bg-xtreme-ink py-12 text-white"
    >
      <div className="background pointer-events-none absolute inset-0 bg-[#1E2FA0] opacity-60" />

      <WavyCircles className="absolute left-1/2 top-1/2 h-[120vmin] -translate-x-1/2 -translate-y-1/2 text-[#1E2FA0]" />

      <h2 className="relative text-center text-5xl font-black uppercase tracking-tight">
        <PrismicText field={slice.primary.heading} />
      </h2>

      <div className="grid grid-cols-[auto,auto,auto] items-center">
        {/* Left */}
        <ArrowButton
          onClick={() => changeHighlight(currentIndex + 1)}
          direction="left"
          label="Previous highlight"
        />
        {/* Can */}
        <View className="aspect-square h-[70vmin] min-h-40">
          <Center position={[0, 0, 1.5]}>
            <FloatingCan
              ref={sodaCanRef}
              floatIntensity={0.3}
              rotationIntensity={1}
            />
          </Center>

          <Environment
            files="/hdr/lobby.hdr"
            environmentIntensity={0.6}
            environmentRotation={[0, 3, 0]}
          />
          <directionalLight intensity={6} position={[0, 1, 1]} />
        </View>
        {/* Right */}
        <ArrowButton
          onClick={() => changeHighlight(currentIndex - 1)}
          direction="right"
          label="Next highlight"
        />
      </div>

      <div className="text-area relative mx-auto text-center">
        <div className="text-wrapper">
          <p className="text-4xl font-black uppercase text-xtreme-yellow">
            {HIGHLIGHTS[currentIndex].name}
          </p>
          <p className="mt-1 text-lg font-medium uppercase tracking-[0.2em] text-white/80">
            {HIGHLIGHTS[currentIndex].detail}
          </p>
        </div>
        <div className="mt-3 text-lg font-normal text-white/70">
          <PrismicRichText field={slice.primary.price_copy} />
        </div>
      </div>
    </section>
  );
};

export default Carousel;

type ArrowButtonProps = {
  direction?: "right" | "left";
  label: string;
  onClick: () => void;
};

function ArrowButton({
  label,
  onClick,
  direction = "right",
}: ArrowButtonProps) {
  return (
    <button
      onClick={onClick}
      className="size-12 rounded-full border-2 border-xtreme-yellow bg-white/10 p-3 text-xtreme-yellow opacity-85 ring-xtreme-yellow transition-colors hover:bg-xtreme-yellow/20 focus:outline-none focus-visible:opacity-100 focus-visible:ring-4 md:size-16 lg:size-20"
    >
      <ArrowIcon className={clsx(direction === "right" && "-scale-x-100")} />
      <span className="sr-only">{label}</span>
    </button>
  );
}
