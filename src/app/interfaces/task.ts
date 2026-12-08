export interface TaskItem {
  id: number;
  userId: number;
  title: string;
  description: string;
  deadline: string;
  completed: boolean;
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
}