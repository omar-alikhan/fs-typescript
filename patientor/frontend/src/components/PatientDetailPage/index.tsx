import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import patientsService from "../../services/patients";
import diagnosesService from "../../services/diagnoses";
import { Diagnosis, Patient } from "../../types";
import {
  Box,
  Divider,
  Grid,
  List,
  ListItem,
  Paper,
  Typography,
} from "@mui/material";

const PatientDetailPage = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState<Patient>();
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>();

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      const patientData = await patientsService.get(id);
      const diagnosesData = await diagnosesService.getAll();
      setDiagnoses(diagnosesData);
      setPatient(patientData);
    };

    fetchData();
  });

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
                <div key={entry.id}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {entry.date}
                  </Typography>
                  <Typography
                    key={entry.description}
                    variant="body1"
                    sx={{ mb: 1 }}
                  >
                    {entry.description}
                  </Typography>
                  <List sx={{ listStyleType: "disc", pl: 4 }}>
                    {entry.diagnosisCodes?.map(code => (
                      <ListItem sx={{ display: "list-item" }} key={code}>
                        {code} {diagnoses.find(d => d.code === code)?.name}
                      </ListItem>
                    ))}
                  </List>
                </div>
              ))}
            </Paper>
          </Grid>
        </Grid>
        <Divider sx={{ my: 3 }} />
      </Box>
    </>
  );
};

export default PatientDetailPage;
