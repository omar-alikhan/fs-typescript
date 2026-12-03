import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import patientService from "../../services/patients";
import diagnosesService from "../../services/diagnoses";
import { Diagnosis, NewEntry, Patient, ValidationError } from "../../types";
import { Box, Divider, Grid, Paper, Typography } from "@mui/material";
import EntryDetails from "./EntryDetails";
import NewEntryForm from "./NewEntryForm";
import axios from "axios";

const PatientDetailPage = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState<Patient>();
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>();
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      const patientData = await patientService.get(id);
      const diagnosesData = await diagnosesService.getAll();
      setDiagnoses(diagnosesData);
      setPatient(patientData);
    };

    fetchData();
  }, []);

  const handleSubmit = async (entry: NewEntry) => {
    try {
      if (id) {
        const addedEntry = await patientService.createEntry(id, entry);
        setPatient(currentPatient =>
          currentPatient
            ? {
                ...currentPatient,
                entries: [...currentPatient.entries, addedEntry],
              }
            : currentPatient,
        );
      }
    } catch (e: unknown) {
      if (axios.isAxiosError<ValidationError>(e) && e.response) {
        const { data } = e.response;
        setError(
          data.issues
            .map(issue => `${issue.path.join(".")}: ${issue.message}`)
            .join("; ") || data.message,
        );
      } else {
        setError("Unrecognized axios error");
      }
    }
  };

  if (!patient || !diagnoses) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <Box sx={{ flexGrow: 1, width: "100%" }}>
        <Grid container spacing={2} sx={{ width: "100%" }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper sx={{ px: 2, py: 1 }}>
              <Typography variant="overline">Name</Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                {patient.name}
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper sx={{ px: 2, py: 1 }}>
              <Typography variant="overline">Gender</Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                {patient.gender}
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper sx={{ px: 2, py: 1 }}>
              <Typography variant="overline">Occupation</Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                {patient.occupation}
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper sx={{ px: 2, py: 1 }}>
              <Typography variant="overline">Date Of Birth</Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                {patient.dateOfBirth}
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper sx={{ px: 2, py: 1 }}>
              <Typography variant="overline">SSN</Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                {patient.ssn}
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, sm: 12 }}>
            <Paper sx={{ px: 2, py: 1 }}>
              <Typography variant="overline">Entries</Typography>
              {patient.entries.map(entry => (
                <EntryDetails key={entry.id} entry={entry} />
              ))}
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, sm: 12 }}>
            <NewEntryForm
              onCancel={() => console.log("cancel")}
              onSubmit={handleSubmit}
              error={error}
              diagnoses={diagnoses}
            ></NewEntryForm>
          </Grid>
        </Grid>
        <Divider sx={{ my: 3 }} />
      </Box>
    </>
  );
};

export default PatientDetailPage;
