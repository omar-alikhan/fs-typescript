import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import patientsService from "../services/patientsService.ts";
import {
  type Patient,
  type NewPatient,
  type NonSensitivePatient,
  type Entry,
  type NewEntry,
  NewPatientSchema,
  NewEntrySchema,
} from "../types.ts";
import { z } from "zod";

const router = express.Router();

const newPatientParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    NewPatientSchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const newEntryParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    NewEntrySchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (error instanceof z.ZodError) {
    res.status(400).json({
      message: "Validation failed",
      issues: error.issues,
    });
  } else {
    next(error);
  }
};

router.get("/", (_req, res: Response<NonSensitivePatient[]>) => {
  const data = patientsService.getNonSensitivePatients();
  res.json(data);
});

router.get("/:id", (req, res: Response<Patient>) => {
  const id = req.params.id;
  const patient = patientsService.getPatient(id);
  res.json(patient);
});

router.post(
  "/",
  newPatientParser,
  (req: Request<unknown, unknown, NewPatient>, res: Response<NewPatient>) => {
    const addedPatient = patientsService.addPatient(req.body);
    res.status(201).json(addedPatient);
  },
);

router.post(
  "/:id/entries",
  newEntryParser,
  (req: Request<{ id: string }, unknown, NewEntry>, res: Response<Entry>) => {
    const patientId = req.params.id;
    const patientEntry = req.body;
    const addedPatient = patientsService.addPatientEntry(
      patientId,
      patientEntry,
    );
    res.status(201).json(addedPatient);
  },
);

router.use(errorMiddleware);

export default router;
