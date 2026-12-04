// The full menu. Descriptions are her own words from the live site.
// TODO(content): every price, size and allergen list below is unconfirmed (null).
import type { MenuCategory } from "./types";

export const menu: MenuCategory[] = [
  {
    id: "sourdough",
    name: "Organic Sourdough",
    items: [
      {
        id: "classic-loaf",
        name: "Classic Sourdough Loaf",
        description:
          "The original. A crusty, chewy loaf with an open, airy crumb. Perfect for toast, sandwiches, or just warm with butter.",
        variants: [{ label: "", size: null, price: null }],
        allergens: null,
        status: "available",
        photo: { src: "/photos/02-classic-loaf.webp", alt: "A classic sourdough loaf cut open to show its airy crumb, wrapped in a mustard linen beside a buttered slice.", shot: 2 },
      },
      {
        id: "garlic-rosemary-loaf",
        name: "Garlic & Rosemary Loaf",
        description:
          "Fresh garlic and rosemary folded into our classic sourdough. Savory, aromatic, and impossible to stop eating.",
        variants: [{ label: "", size: null, price: null }],
        allergens: null,
        status: "available",
        photo: { src: "/photos/03-garlic-rosemary-loaf.webp", alt: "A garlic and rosemary sourdough on a wooden board, three slices cut to show roasted garlic in the crumb.", shot: 3 },
      },
      {
        id: "everything-loaf",
        name: "Everything Seasoned Loaf",
        description:
          "Topped with our everything blend: sesame, poppy seed, garlic, onion, and salt. Crunchy, savory, and packed with flavor.",
        variants: [{ label: "", size: null, price: null }],
        // TODO(content): her description lists sesame. Confirm the full allergen list.
        allergens: null,
        status: "available",
        photo: { src: "/photos/04-everything-loaf.webp", alt: "An everything seasoned sourdough loaf on a wooden board, its crust covered in sesame, poppy seed, garlic and onion.", shot: 4 },
      },
    ],
  },
  {
    id: "cookies",
    name: "Cookies",
    items: [
      {
        id: "chocolate-chip",
        name: "Chocolate Chip Cookies",
        description: "Crisp edges, soft centers, and plenty of chocolate. The classic, done right.",
        variants: [{ label: "", size: null, price: null }],
        allergens: null,
        status: "available",
        photo: { src: "/photos/05-chocolate-chip-cookies.webp", alt: "A stack of chocolate chip cookies with one leaning against it, studded with chocolate chips.", shot: 5 },
      },
      {
        id: "snickerdoodles",
        name: "Snickerdoodles",
        description: "Soft and pillowy, rolled in cinnamon sugar. A little tangy, a lot of comfort.",
        variants: [{ label: "", size: null, price: null }],
        allergens: null,
        status: "available",
        photo: { src: "/photos/06-snickerdoodles.webp", alt: "A stack of snickerdoodles with one leaning against it, coated in cinnamon sugar.", shot: 6 },
      },
      {
        id: "ginger-molasses",
        name: "Ginger Molasses Cookies",
        description: "Deep, dark molasses with warm ginger spice. Chewy, rich, and perfectly spiced.",
        variants: [{ label: "", size: null, price: null }],
        allergens: null,
        status: "available",
        photo: { src: "/photos/07-ginger-molasses-cookies.webp", alt: "A ginger molasses cookie with a crackled, sugar-sparkled top on white marble.", shot: 7 },
      },
    ],
  },
  {
    id: "cinnamon-rolls",
    name: "Cinnamon Rolls",
    items: [
      {
        id: "cinnamon-roll",
        name: "Classic Cinnamon Roll",
        description:
          "A fluffy, gooey cinnamon roll swirled with brown sugar and cinnamon, topped with buttercream frosting. Pure indulgence.",
        variants: [
          { label: "Single", size: null, price: null },
          { label: "4-pack", size: null, price: null },
        ],
        allergens: null,
        status: "available",
        photo: { src: "/photos/08-cinnamon-rolls.webp", alt: "Eight frosted cinnamon rolls in a baking dish, seen from above, with two small plates beside it.", shot: 8 },
      },
    ],
  },
];

/** Find a menu item by its id. */
export function findItem(id: string) {
  for (const category of menu) {
    const item = category.items.find((i) => i.id === id);
    if (item) return item;
  }
  throw new Error(`content/drops.ts refers to "${id}", which is not an id in content/menu.ts`);
}
