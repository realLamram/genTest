import { faker } from "@faker-js/faker";

export interface Event {
  id: string;
  title: string;
  date: string;
  category: "Meeting" | "Deadline" | "Task";
  status: "Pending" | "Completed" | "Cancelled";
}

// Funkce pro generování dat
export const generateMockData = (count: number): Event[] => {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    title: faker.lorem.sentence({ min: 2, max: 4 }),
    date: faker.date
      .between({ from: "2026-06-01", to: "2026-08-31" })
      .toISOString(),
    category: faker.helpers.arrayElement(["Meeting", "Deadline", "Task"]),
    status: faker.helpers.arrayElement(["Pending", "Completed", "Cancelled"]),
  }));
};

// Vygenerujeme 200 záznamů (splňuje požadavek 100-500)
export const mockData: Event[] = generateMockData(200);
