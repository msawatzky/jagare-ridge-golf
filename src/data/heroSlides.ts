export interface HeroSlide {
  src: string;
  alt: string;
  /** Caption title — exact copy from jagaregolf.com homepage slideshow */
  title: string;
  /** Caption subtext — omitted when the live slide has title only */
  subtext?: string;
}

/** Slide order, images, and copy match the live homepage carousel at jagaregolf.com */
export const heroSlides: HeroSlide[] = [
  {
    src: "/images/hero-panorama.jpg",
    alt: "Holes 1 and 18 at Jagare Ridge Golf Club",
    title: "SIGNIFICANT ELEVATION CHANGES",
    subtext: "RANGING UP TO 80 FEET"
  },
  {
    src: "/images/hero-slide-2.jpg",
    alt: "Fully equipped pro shop at Jagare Ridge",
    title: "FULLY EQUIPPED PROSHOP",
    subtext: "WITH BREATHTAKING VIEWS"
  },
  {
    src: "/images/hero-slide-7.jpg",
    alt: "Dramatic seventy-foot cliffs at Jagare Ridge",
    title: "DRAMATIC SEVENTY-FOOT CLIFFS"
  },
  {
    src: "/images/hero-slide-8.jpg",
    alt: "Challenging tee boxes at Jagare Ridge",
    title: "CHALLENGING TEES",
    subtext: "PLAYABLE FOR ALL LEVELS"
  },
  {
    src: "/images/hero-slide-clubhouse.jpg",
    alt: "Full service clubhouse at Jagare Ridge",
    title: "FULL SERVICE CLUBHOUSE",
    subtext: "WITH STUNNING VIEWS OF THE COURSE"
  },
  {
    src: "/images/hero-slide-5.jpg",
    alt: "Natural wildlife environment in the Whitemud Creek Valley",
    title: "NATURAL WILDLIFE ENVIRONMENT",
    subtext: "IN THE WHITEMUD CREEK VALLEY"
  },
  {
    src: "/images/hero-slide-4.jpg",
    alt: "Traditional links-style holes at Jagare Ridge",
    title: "TRADITIONAL LINKS",
    subtext: "STYLE HOLES"
  }
];

export const heroSlideIntervalMs = 9000;
export const heroSlideFadeMs = 2400;
