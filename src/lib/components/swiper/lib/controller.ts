import type Swiper from "./swiper.svelte";

class Controller {
  constructor(public swiper: Swiper) {}

  prev(): void {
    this.swiper.index = this.swiper.index - 1;
  }

  next(): void {
    console.log(this.swiper);
    this.swiper.index = this.swiper.index + 1;
  }
}

export default Controller;
