// Site wide settings and words. Edit the text between the quotes.
import type { Photo } from "./types";

export const site = {
  name: "Wild Hearts Home Bakery",
  shortName: "Wild Hearts",
  /** The live web address, used for search engines and link previews. */
  url: "https://wildheartshomebakery.com",

  /** The Hotplate storefront. Every Order button goes here. */
  hotplateUrl: "https://hotplate.com/tnbhofficial",

  email: "lauren@wildheartshomebakery.com",

  /** TODO(content): Instagram handle without the @. null hides the link. */
  instagram: null as string | null,

  /**
   * Privacy: only the city is ever shown. Never put a street address here.
   */
  location: {
    city: "Worcester",
    region: "MA",
    addressNote: "The exact pickup address is sent with your order confirmation.",
  },

  /** Short description for search engines and link previews. */
  description:
    "Organic sourdough, cookies and cinnamon rolls, baked to order in a Worcester, MA home kitchen. Weekly pickup drops through Hotplate.",

  hero: {
    eyebrow: "Small-batch · Made to order",
    // Wordmark: first word heavy, second in her script, third line heavy.
    wordmark: { first: "Wild", script: "Hearts", second: "Home Bakery" },
    tagline: "Organic sourdough, cookies & cinnamon rolls",
    // From the live site, lightly edited: em dash removed.
    lede: "Organic sourdough, fresh-baked cookies, and gooey buttercream cinnamon rolls from my home kitchen.",
    photo: {
      src: "/photos/01-hero.webp",
      alt: "A sourdough loaf cut open to show its airy crumb, wrapped in a mustard linen, with slices on a plate and a candle behind.",
      shot: 1,
    },
  },

  /** The dark band that rises over the first screen. All her words. */
  night: {
    label: "From my kitchen",
    statement:
      "Every loaf, cookie, and cinnamon roll comes from my home kitchen, made in small batches with simple, honest ingredients.",
    ribbon: "baked to order",
  },

  story: {
    heading: "About me",
    // Verbatim from the live site, em dash replaced with a period.
    paragraphs: [
      "I'm a stay-at-home mom who believes the quality of the food we eat really matters. That's why I use organic ingredients in all my bakes. No exceptions.",
      "What started as baking for my own family grew into sharing with neighbors, friends, and now you. Every loaf, cookie, and cinnamon roll comes from my home kitchen, made in small batches with simple, honest ingredients.",
    ],
    signatureLine: "If I wouldn't feed it to my family, I won't feed it to yours.",
    signedAs: "Lauren",
    // TODO(content): a real photo of her kitchen table. Swap in a portrait of Lauren when she has one (shot 14).
    photo: {
      src: "/photos/14-kitchen-table.webp",
      alt: "A sliced seeded sourdough on a wooden board by a window, a buttered slice on a white plate and a lit candle.",
      shot: 14,
    } as Photo,
  },

  stallPhoto: {
    src: "/photos/13-pickup-table.webp",
    alt: "Four sourdough loaves in clear bags tied with red ribbons and labeled, lined up on a wooden table by a sunny window.",
    shot: 13,
  },

  /** Shown in the holiday section whenever no holiday menu is live. Her words, em dash removed. */
  holidayStanding: {
    heading: "Holiday specials",
    body: "During the holidays, I put together special seasonal menus. Think festive flavors, gift-worthy treats, and limited-time bakes you won't find the rest of the year.",
    follow: "Follow along on Hotplate so you don't miss the next holiday drop.",
    photo: {
      src: "/photos/10-holiday-cookies.webp",
      alt: "A platter of cookies with jam-filled hearts, ginger molasses and chocolate chip cookies, on a sage linen with a gold ribbon.",
      shot: 10,
    } as Photo,
  },

  /**
   * Photo grid after the menu. Six photos read best (three columns on computers, two on phones).
   * Each has a short title and caption. Keep captions to what is in the photo.
   */
  gallery: {
    label: "Recent bakes",
    heading: "From my kitchen",
    ribbon: "small batches",
    intro: "What's on each drop changes week to week. Hotplate always has the current menu.",
    items: [
      {
        title: "Sourdough bagels",
        caption: "Plain, everything and cheddar",
        photo: { src: "/photos/16-bagels.webp", alt: "Three sourdough bagels stacked: plain on top, everything in the middle, cheddar at the bottom.", shot: 16 },
      },
      {
        title: "Classic cinnamon roll",
        caption: "Topped with buttercream frosting",
        photo: { src: "/photos/09-cinnamon-roll.webp", alt: "Hands holding a frosted cinnamon roll over a floral plate.", shot: 9 },
      },
      {
        title: "Jam-filled hearts",
        caption: "Dusted with powdered sugar",
        photo: { src: "/photos/18-jam-hearts.webp", alt: "A sandwich cookie with a heart cut out showing red jam, dusted with powdered sugar, on marble.", shot: 18 },
      },
      {
        title: "Cinnamon raisin sourdough",
        caption: "With organic raisins and cinnamon",
        photo: { src: "/photos/17-cinnamon-raisin-loaf.webp", alt: "A cut cinnamon raisin sourdough in a mustard linen beside a candle, a slice on a floral plate.", shot: 17 },
      },
      {
        title: "Chocolate chip toffee cookies",
        caption: "Chocolate chips and toffee pieces",
        photo: { src: "/photos/19-chocolate-chip-toffee.webp", alt: "A chocolate chip cookie with a melted toffee piece on top, on marble.", shot: 19 },
      },
      {
        title: "Classic sourdough",
        caption: "Just warm with butter",
        photo: { src: "/photos/20-classic-with-butter.webp", alt: "A cut sourdough loaf on a board by a window, with a buttered slice on a glass plate and a candle.", shot: 20 },
      },
    ] as { title: string; caption: string; photo: Photo }[],
  },

  /** Short lines that introduce sections. Written for the site; edit freely in her voice. */
  sections: {
    menuIntro:
      "What I bake, with sizes, prices and allergens. Each week's drop on Hotplate is chosen from this list.",
    howIntro: "Three plain steps, from Hotplate to your table.",
    /** One photo per How it works step, in order. */
    howPhotos: [
      { src: "/photos/15-bagged-cookies.webp", alt: "A labeled bag of classic chocolate chip cookies on a table by a sunny window.", shot: 15 },
      { src: "/photos/12-bagged-loaf.webp", alt: "A classic sourdough loaf in a clear bag tied with a red ribbon, labeled with its ingredients.", shot: 12 },
      { src: "/photos/11-hands-loaf.webp", alt: "Hands setting a cinnamon raisin sourdough loaf on a wooden board.", shot: 11 },
    ] as Photo[],
    closingNote: "Every drop is ordered and paid for on Hotplate.",
  },

  /**
   * Shown in the footer while any photo is marked illustration: true. Delete the text (set to null)
   * once every illustration has been replaced by a real photo of her bakes.
   */
  illustrationNote:
    null as string | null,

  /** Footer line, from the live site. */
  footerLine: "Organic sourdough · Cookies · Cinnamon rolls",

  closing: {
    // Verbatim from the live site.
    heading: "Ready to taste the difference?",
  },

  /**
   * TODO(content): the Massachusetts cottage food and labeling statement, exactly as she
   * confirms it against current state requirements. null hides it.
   * Do not write this wording yourself.
   */
  complianceStatement: null as string | null,

  /**
   * TODO(content): she has not yet confirmed the organic claim wording for this site.
   * The words "organic" above are copied exactly from her current site.
   */
  organicClaimConfirmed: false,
};
