export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
  scheduledDate?: Date;  // When task is scheduled for
  scheduledTime?: string; // Time in HH:mm format (e.g., "09:00", "14:30")
  duration?: number;      // Duration in minutes (default 60)
}
