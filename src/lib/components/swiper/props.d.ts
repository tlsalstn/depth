import type { HTMLAttributes } from "svelte/elements";
import type Swiper from "./lib/swiper.svelte";
import type { SwiperOptions } from "./lib/swiper.svelte";

interface Props extends HTMLAttributes<HTMLDivElement>, SwiperOptions {
  swiper?: Swiper;
}

export type {
  Props,
};
