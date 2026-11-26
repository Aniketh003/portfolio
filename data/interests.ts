export interface InterestItem {
  id: "motorcycles" | "exploring" | "sports";
  label: string;
  title: string;
  description: string;
}

export const interestsData: InterestItem[] = [
  {
    id: "motorcycles",
    label: "Machines",
    title: "Two wheels, endless possibilities.",
    description:
      "I'm interested in motorcycles, automotive technology, and the intersection of software and machines. My Royal Enfield Guerrilla 450 is also a playground for experimenting with technology.",
  },
  {
    id: "exploring",
    label: "Curiosity",
    title: "Always exploring.",
    description:
      "I enjoy discovering new technologies, experimenting with new ideas, discovering music, and taking systems apart to understand how they work underneath.",
  },
  {
    id: "sports",
    label: "Outdoors",
    title: "A little competition.",
    description:
      "Volleyball and badminton are two of the things I enjoy outside engineering — fast games that reset the mind after long hours in front of a screen.",
  },
];
