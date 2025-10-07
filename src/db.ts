import Dexie, { Table } from "dexie";

export interface Task {
  id?: number;
  name: string;
  priority: "high" | "medium" | "low";
  status: "done" | "inProgress" | "pending";
  dateAdded: number;
}

export class MyDatabase extends Dexie {
  tasks!: Table<Task>;

  constructor() {
    super("TaskDatabase");
    this.version(1).stores({
      tasks: "++id,name,priority,status,dateAdded",
    });
  }
}

export const db = new MyDatabase();