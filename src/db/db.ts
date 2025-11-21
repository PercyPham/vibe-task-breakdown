import Dexie, { type Table } from 'dexie';

export interface Settings {
  id: string;
  apiKey: string;
  userContext: string;
}

export interface Subtask {
  id: string;
  title: string;
  estimatedTime: string;
  isCompleted: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: number;
  status: 'pending' | 'completed';
  subtasks: Subtask[];
}

export class TaskBreakdownDB extends Dexie {
  settings!: Table<Settings>;
  tasks!: Table<Task>;

  constructor() {
    super('TaskBreakdownDB');
    this.version(1).stores({
      settings: 'id',
      tasks: 'id, createdAt, status'
    });
  }
}

export const db = new TaskBreakdownDB();
