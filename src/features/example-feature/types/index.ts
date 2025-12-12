// Types specific to this feature
export interface ExampleData {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
}

export interface ExampleFormData {
  name: string;
  description: string;
}

export type ExampleStatus = "pending" | "completed" | "failed";
