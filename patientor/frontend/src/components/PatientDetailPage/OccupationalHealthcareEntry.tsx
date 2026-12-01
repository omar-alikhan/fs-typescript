import { Card, CardContent, List, ListItem, Typography } from "@mui/material";

import { Work } from "@mui/icons-material";
import { Diagnosis, type OccupationalHealthcareEntry } from "../../types";
import { useEffect, useState } from "react";
import diagnosesService from "../../services/diagnoses";

const OccupationalHealthcareEntry = ({
  entry,
}: {
  entry: OccupationalHealthcareEntry;
}) => {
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
          {entry.date} <Work></Work>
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
        {entry.sickLeave && (
          <>
            <Typography variant="body1">
              sick leave start date:{entry.sickLeave?.startDate}
            </Typography>
            <Typography variant="body1">
              sick leave end date: {entry.sickLeave?.endDate}
            </Typography>
          </>
        )}
        <Typography variant="body2">
          employed by {entry.employerName}
        </Typography>
        <Typography variant="body2">diagnosed by {entry.specialist}</Typography>
      </CardContent>
    </Card>
  );
};

export default OccupationalHealthcareEntry;
