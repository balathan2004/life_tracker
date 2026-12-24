import { format } from "date-fns";

export interface ResponseConfig {
  message: string;
}

export type DataResponseConfig<T> = ResponseConfig & {
  data: T;
};

export type DataListResponseConfig<T> = ResponseConfig & {
  data: T[];
};

export interface User {
  display_name: string;
  uid: string;
  created_at: number;
  email: string;
}

export interface AuthUser {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export type foods = "breakfast" | "lunch" | "dinner" | "snacks";

export interface dailyLogInterface {
  date: string; // e.g. "2025-05-22"
  wakeUpTime: number;
  sleepTime: number;

  meals: {
    breakfast: string;
    lunch: string;
    dinner: string;
    snacks: string;
  };

  workout?: string;
  bodyMeasurements?: {
    height: string;
    weight: string;
  };

  screenTimeMinutes: number;
  somethingProductive: string;
  isBathTaken: boolean;
  travel: string;
  notes: string;
  encrypted?: boolean;
  mood: "great" | "good" | "okay" | "low" | "bad";
  activities?: Activity[];
}

export type Activity = {
  id?: string;
  name: string;
  description?: string;
  startTime: number;
  endTime: number;
};

export const initDailyLog = () => {
  const data: dailyLogInterface = {
    date: new Date()
      .toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" })
      .slice(0, 10),
    wakeUpTime: 0,
    sleepTime: 0,
    meals: {
      breakfast: "",
      lunch: "",
      snacks: "",
      dinner: "",
    },
    workout: "",
    bodyMeasurements: {
      height: "",
      weight: "",
    },
    screenTimeMinutes: 0,
    somethingProductive: "",
    isBathTaken: false,
    travel: "",
    notes: "",
    mood: "okay",
    activities: [],
  };
  return data;
};

export interface QuoteResponse extends ResponseConfig {
  quote: {
    quoteId: string;
    quote: string;
    author: string;
    userId: string;
    createdAt: number;
    username: string;
  }[];
}

export const formatDailyLogForUI = (data: dailyLogInterface) => {
  return {
    Date: data.date,
    "WakeUp Time":
      data.wakeUpTime === 0 ? "-" : `${format(data.wakeUpTime, "hh:mm a")}`,
    "Sleep Time":
      data.sleepTime === 0 ? "-" : format(data.sleepTime, "hh:mm a"),
    Meals: {
      Breakfast: data?.meals?.breakfast || "Not Added",
      Lunch: data?.meals?.lunch || "Not Added",
      Snacks: data?.meals?.snacks || "Not Added",
      Dinner: data?.meals?.dinner || "Not Added",
    },
    Workout: data.workout || "None",
    "Body Measurements": {
      Height: data?.bodyMeasurements?.height
        ? `${data.bodyMeasurements.height}`
        : "Not Added",
      Weight: data?.bodyMeasurements?.weight
        ? `${data.bodyMeasurements.weight}`
        : "Not Added",
    },
    "Screen Time": `${data.screenTimeMinutes} min`,
    "Productive Things": data.somethingProductive || "-",
    "Bath Taken": data.isBathTaken ? "Yes" : "No",
    Travel: data.travel || "Not Added",
    Notes: data.notes || "Not Added",
    Mood: data.mood,
  };
};
