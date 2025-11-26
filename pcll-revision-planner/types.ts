export enum Subject {
  CCP = 'Corporate & Commercial Practice',
  CivLit = 'Civil Litigation',
  Conveyancing = 'Conveyancing',
  ProfConduct = 'Professional Conduct',
  General = 'Consolidation'
}

export enum Status {
  Pending = 'pending',
  Completed = 'completed',
  Deferred = 'deferred'
}

export interface Task {
  id: string;
  subject: Subject;
  topic: string;
  details: string[];
  estimatedMinutes: number;
  actualMinutes: number;
  status: Status;
}

export interface DaySchedule {
  dayId: number;
  dateLabel: string;
  tasks: Task[];
}