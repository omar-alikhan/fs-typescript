import patients from "../data/patients.ts";
import {
  type Patient,
  type NonSensitivePatient,
  type NewPatient,
  type Entry,
  type NewEntry,
} from "../types.ts";
import { v1 as uuid } from "uuid";

const getPatients = (): Patient[] => {
  return patients;
};

const getPatient = (id: string): Patient | undefined => {
  return patients.find(patient => patient.id === id);
};

const getNonSensitivePatients = (): NonSensitivePatient[] => {
  return patients.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation,
  }));
};

const addPatient = (patient: NewPatient): Patient => {
  const newPatient = {
    id: uuid(),
    entries: [],
    ...patient,
  };

  patients.push(newPatient);
  return newPatient;
};

const addPatientEntry = (patientId: string, entry: NewEntry): Entry => {
  const patient = patients.find(patient => patient.id === patientId);

  if (patient) {
    const newEntry: Entry = { id: uuid(), ...entry };

    patient.entries.push(newEntry);

    return newEntry;
  }

  throw new Error("Patient not found!");
};

export default {
  getPatients,
  getPatient,
  getNonSensitivePatients,
  addPatient,
  addPatientEntry,
};
