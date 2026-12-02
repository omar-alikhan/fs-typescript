import { z } from "zod";

// ---------- Error ----------

export type ValidationError = {
  message: string;
  issues: { path: (string | number)[]; message: string }[];
};

// ---------- Primitives and enums ----------

export const Gender = ["male", "female", "other"];
export const GenderSchema = z.enum(Gender);
export type Gender = z.infer<typeof GenderSchema>;

export const HealthCheckRating = {
  Healthy: 0,
  LowRisk: 1,
  HighRisk: 2,
  CriticalRisk: 3,
} as const;

export const HealthCheckRatingSchema = z.union([
  z.literal(HealthCheckRating.Healthy),
  z.literal(HealthCheckRating.LowRisk),
  z.literal(HealthCheckRating.HighRisk),
  z.literal(HealthCheckRating.CriticalRisk),
]);
export type HealthCheckRating = z.infer<typeof HealthCheckRatingSchema>;

export const EntryType = {
  HealthCheck: "HealthCheck",
  OccupationalHealthcare: "OccupationalHealthcare",
  Hospital: "Hospital",
} as const;

export const EntryTypeSchema = z.enum(EntryType);
export type EntryType = z.infer<typeof EntryTypeSchema>;

// ---------- Diagnosis ----------

export const DiagnosisSchema = z.object({
  code: z.string(),
  name: z.string(),
  latin: z.string().optional(),
});
export type Diagnosis = z.infer<typeof DiagnosisSchema>;

// ---------- Entries ----------

export const BaseEntrySchema = z.object({
  id: z.string(),
  description: z.string(),
  date: z.iso.date(),
  specialist: z.string(),
  diagnosisCodes: z.array(z.string()).optional(),
});
export type BaseEntry = z.infer<typeof BaseEntrySchema>;

export const HealthCheckEntrySchema = BaseEntrySchema.extend({
  type: z.literal("HealthCheck"),
  healthCheckRating: HealthCheckRatingSchema,
});
export type HealthCheckEntry = z.infer<typeof HealthCheckEntrySchema>;

export const SickLeaveSchema = z.object({
  startDate: z.iso.date(),
  endDate: z.iso.date(),
});
export type SickLeave = z.infer<typeof SickLeaveSchema>;

export const OccupationalHealthcareEntrySchema = BaseEntrySchema.extend({
  type: z.literal("OccupationalHealthcare"),
  employerName: z.string(),
  sickLeave: SickLeaveSchema.optional(),
});
export type OccupationalHealthcareEntry = z.infer<
  typeof OccupationalHealthcareEntrySchema
>;

export const DischargeSchema = z.object({
  date: z.iso.date(),
  criteria: z.string(),
});
export type Discharge = z.infer<typeof DischargeSchema>;

export const HospitalEntrySchema = BaseEntrySchema.extend({
  type: z.literal("Hospital"),
  discharge: DischargeSchema,
});
export type HospitalEntry = z.infer<typeof HospitalEntrySchema>;

export const EntrySchema = z.discriminatedUnion("type", [
  HealthCheckEntrySchema,
  HospitalEntrySchema,
  OccupationalHealthcareEntrySchema,
]);
export type Entry = z.infer<typeof EntrySchema>;

// Input for creating an entry: no server-generated id
export const NewEntrySchema = z.discriminatedUnion("type", [
  HealthCheckEntrySchema.omit({ id: true }),
  HospitalEntrySchema.omit({ id: true }),
  OccupationalHealthcareEntrySchema.omit({ id: true }),
]);
export type NewEntry = z.infer<typeof NewEntrySchema>;

// ---------- Patients ----------

export const PatientSchema = z.object({
  id: z.string(),
  name: z.string(),
  ssn: z.string().includes("-"),
  dateOfBirth: z.iso.date(),
  occupation: z.string(),
  gender: GenderSchema,
  entries: z.array(EntrySchema),
});
export type Patient = z.infer<typeof PatientSchema>;

export const NewPatientSchema = PatientSchema.omit({ id: true, entries: true });
export type NewPatient = z.infer<typeof NewPatientSchema>;

export const NonSensitivePatientSchema = PatientSchema.omit({
  ssn: true,
  entries: true,
});
export type NonSensitivePatient = z.infer<typeof NonSensitivePatientSchema>;

export type PatientFormValues = Omit<Patient, "id" | "entries">;

export const assertNever = (value: never): never => {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`,
  );
};
