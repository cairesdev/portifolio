export const subjects = ["project", "job", "mentoring"] as const;

export type Subject = (typeof subjects)[number];

export function toSubject(value: unknown): Subject {
  return subjects.find((subject) => subject === value) ?? "project";
}

export type ContactValues = { name: string; email: string; subject: Subject; message: string };

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; code: "invalid" | "rate" | "unavailable" | "failed"; values: ContactValues };
