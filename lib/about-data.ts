export type StoryPoint = {
  id: string;
  label: string;
  location: string;
  date: string;
  description: string;
  media?: string;
};

export const storyPoints: StoryPoint[] = [
  {
    id: "first-internship",
    label: "First internship",
    location: "MINDELO, CV",
    date: "OCTOBER, 10 2021",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    media: undefined,
  },
  {
    id: "first-job",
    label: "First job",
    location: "MINDELO, CV",
    date: "JANUARY, 15 2023",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    media: undefined,
  },
];
