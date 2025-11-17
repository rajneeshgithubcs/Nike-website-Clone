import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  slides: [
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/w_1496,c_limit/b187fb16-c4a9-4617-8db8-87bc38c338db/nike-just-do-it.jpg",
      title: "RUN ANYWAY",
      subtitle:
        "Make inclement weather your advantage in the Vomero 18 GORE-TEX.",
      buttonText: "Shop",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/w_1496,c_limit/d256aee7-06f2-4625-b94f-43563d393959/nike-just-do-it.jpg",
      title: "TIMELESS.",
      subtitle:
        "No human is limited. Push beyond what you thought possible with the Eliud Kipchoge Collection.",
      buttonText: "Shop Now",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/w_1496,c_limit/1965c32c-36dc-4f68-b040-ae2e7698b9df/nike-just-do-it.png",
      title: "JUST DO IT.",
      subtitle:
        "The classics never fade. Step back into the energy that defines generations.",
      buttonText: "Discover",
    },
  ],
  current: 0,
  next: null,
  isSliding: false,
  paused: false,
};

const heroSlice = createSlice({
  name: "hero",
  initialState,
  reducers: {
    nextSlide: (state) => {
      const nextIndex = (state.current + 1) % state.slides.length;
      state.next = nextIndex;
      state.isSliding = true;
    },
    prevSlide: (state) => {
      const prevIndex =
        (state.current - 1 + state.slides.length) % state.slides.length;
      state.next = prevIndex;
      state.isSliding = true;
    },
    completeSlide: (state) => {
      state.current = state.next;
      state.isSliding = false;
      state.next = null;
    },
    togglePause: (state) => {
      state.paused = !state.paused;
    },
  },
});

export const { nextSlide, prevSlide, completeSlide, togglePause } =
  heroSlice.actions;
export default heroSlice.reducer;
