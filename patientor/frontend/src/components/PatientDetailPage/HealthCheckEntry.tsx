import { Card, CardContent, List, ListItem, Typography } from "@mui/material";

import { MonitorHeart, MedicalInformation } from "@mui/icons-material";
import { Diagnosis, type HealthCheckEntry } from "../../types";
import { useEffect, useState } from "react";
import diagnosesService from "../../services/diagnoses";

const HealthCheckEntry = ({ entry }: { entry: HealthCheckEntry }) => {
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>();

  useEffect(() => {
    const fetchData = async () => {
      const diagnosesData = await diagnosesService.getAll();
      setDiagnoses(diagnosesData);
    };

    fetchData();
  }, []);

  if (!diagnoses) {
    return <p>Loading...</p>;
  }

  const ratingColors = ["#2e7d32", "#fbc02d", "#e53935", "#7f0000"];

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6">
          {entry.date} <MedicalInformation></MedicalInformation>
        </Typography>
        <Typography variant="body1" sx={{ fontStyle: "italic" }}>
          {entry.description}
        </Typography>
        {entry.diagnosisCodes && (
          <List sx={{ listStyleType: "disc", pl: 4 }}>
            {entry.diagnosisCodes.map(code => (
              <ListItem sx={{ display: "list-item" }} key={code}>
                {code} {diagnoses.find(d => d.code === code)?.name}
              </ListItem>
            ))}
          </List>
        )}
        <Typography variant="body1">
          <MonitorHeart sx={{ color: ratingColors[entry.healthCheckRating] }} />
        </Typography>
        <Typography variant="body2">diagnosed by {entry.specialist}</Typography>
      </CardContent>
    </Card>
  );
};

export default HealthCheckEntry;
