type EventType = "ONLINE" | "OFFLINE";

export interface ITimeWindow {
  _id: string;
  date: string;
  startTime: string;
  endTime: string;
  type: EventType;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ITimeSlot {
  start: string;
  end: string;
  disabled: boolean;
}

type AppointmentType = "ONLINE" | "OFFLINE";
type Gender = "male" | "female" | "other";

export interface IBookData {
  patientName: string;
  patientGender: Gender;
  patientDateOfBirth: string;
  patientPhone: string;
  patientEmail: string;
  patientProblem: string;
  type: AppointmentType;
  date: string;
  startTime: string;
  endTime: string;
}
