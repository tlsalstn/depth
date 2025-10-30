import Controller from "./controller.js";

interface Options {
  slidesPerView?: number;
  gap?: number;
}

class Swiper {
  readonly #options: Options;

  readonly #controller: Controller;

  #slides = new Set<HTMLDivElement>();
  #index = $state(0);

  constructor(options: Options) {
    this.#options = {
      slidesPerView: options.slidesPerView ?? 1,
    };

    this.#controller = new Controller(this);
  }

  get options(): Options {
    return this.#options;
  }

  get controller(): Controller {
    return this.#controller;
  }

  set index(index: number) {
    this.#index = index;
  }

  get index() {
    return this.#index;
  }

  mount(slide: HTMLDivElement | null): void {
    if (!slide) {
      return;
    }

    this.#slides.add(slide);
  }

  unmount(slide: HTMLDivElement | null): void {
    if (!slide) {
      return;
    }

    this.#slides.delete(slide);
  }
}

export type {
  Options as SwiperOptions,
};
export default Swiper;
