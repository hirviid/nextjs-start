// Services/API calls specific to this feature
import type { ExampleData, ExampleFormData } from "../types";

export async function getExamples(): Promise<ExampleData[]> {
  // Mock implementation - replace with actual API call
  return [];
}

export async function createExample(data: ExampleFormData): Promise<ExampleData> {
  // Mock implementation - replace with actual API call
  return {
    id: crypto.randomUUID(),
    ...data,
    createdAt: new Date(),
  };
}

export async function updateExample(
  id: string,
  data: Partial<ExampleFormData>
): Promise<ExampleData> {
  // Mock implementation - replace with actual API call
  throw new Error("Not implemented");
}

export async function deleteExample(id: string): Promise<void> {
  // Mock implementation - replace with actual API call
  throw new Error("Not implemented");
}
