import { img, photo } from "./img";

/** /leadership. ALL NAMES AND ROLES ARE PLACEHOLDERS. */
export const leadership = {
  meta: {
    title: "Leadership — CGE Solar",
    description: "The board, leadership team and regional heads steering CGE Solar across Ghana.",
  },
  hero: {
    title: "Leadership",
    subtitle:
      "The board, executive team and regional leaders steering CGE Solar's rooftop solar and home energy business across Ghana.",
    image: img(photo.meeting, 2000),
  },
  groups: [
    {
      title: ["Board", "of", "Directors"],
      members: [
        { name: "Kwame Mensah", role: "Chairman" },
        { name: "Ama Darko", role: "Director" },
        { name: "Nana Adjei", role: "Director" },
        { name: "Elizabeth Quartey", role: "Independent Director" },
      ],
    },
    {
      title: ["Executive", "Leadership", "Team"],
      members: [
        { name: "Akosua Boateng", role: "Group CEO" },
        { name: "Ama Darko", role: "Group CFO" },
        { name: "Yaw Boateng", role: "Chief Development Officer" },
        { name: "Kofi Asante", role: "Group CTO" },
        { name: "Efua Owusu", role: "Chief Customer Officer" },
        { name: "Samuel Nkrumah", role: "Head of Energy Services" },
        { name: "Grace Mensimah", role: "Chief Human Resources Officer" },
        { name: "Ibrahim Alhassan", role: "Group ESG and Sustainability" },
      ],
    },
    {
      title: ["Regional", "Heads"],
      members: [
        { name: "Daniel Osei", role: "Greater Accra" },
        { name: "Mary Appiah", role: "Ashanti" },
        { name: "Joseph Tetteh", role: "Western & Central" },
        { name: "Fatima Abubakar", role: "Northern" },
        { name: "Emmanuel Agyei", role: "Volta & Eastern" },
      ],
    },
  ],
} as const;
