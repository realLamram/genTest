import { faker } from "@faker-js/faker";

export const Categories = ["Meeting", "Deadline", "Task"] as const;
export const Statuses = ["Pending", "Completed", "Cancelled"] as const;

export interface Event {
  id: string;
  title: string;
  date: string;
  category: (typeof Categories)[number];
  status: (typeof Statuses)[number];
  description?: string;
}

const generateMockData = (count: number): Event[] => {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    title: faker.lorem.sentence({ min: 2, max: 4 }),
    date: faker.date
      .between({ from: "2026-06-01", to: "2026-08-31" })
      .toISOString(),
    category: faker.helpers.arrayElement(Categories),
    status: faker.helpers.arrayElement(Statuses),
    description: faker.lorem.paragraphs(1),
  }));
};

export const mockData: Event[] = generateMockData(300);
