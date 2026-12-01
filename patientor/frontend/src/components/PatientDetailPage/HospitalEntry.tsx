import { Card, CardContent, List, ListItem, Typography } from "@mui/material";

import { LocalHospital } from "@mui/icons-material";
import { Diagnosis, type HospitalEntry } from "../../types";
import { useEffect, useState } from "react";
import diagnosesService from "../../services/diagnoses";

const HospitalEntry = ({ entry }: { entry: HospitalEntry }) => {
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

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6">
          {entry.date} <LocalHospital></LocalHospital>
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
          discharge date:{entry.discharge.date}
        </Typography>
        <Typography variant="body1">
          discharge criteria: {entry.discharge?.criteria}
        </Typography>
        <Typography variant="body2">diagnosed by {entry.specialist}</Typography>
      </CardContent>
    </Card>
  );
};

export default HospitalEntry;
