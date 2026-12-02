import { Alert, Box, Button, TextField, Typography } from "@mui/material";
import { HealthCheckRating, type NewEntry } from "../../types";
import React, { useState } from "react";

interface NewEntryFormProps {
  onCancel: () => void;
  onSubmit: (values: NewEntry) => void;
  error: string | null;
}

const NewEntryForm = ({ onCancel, onSubmit, error }: NewEntryFormProps) => {
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [healthCheckRating, setHealthcheckRating] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState("");

  const addEntry = (event: React.SyntheticEvent) => {
    event.preventDefault();

    const newEntry: NewEntry = {
      date,
      type: "HealthCheck",
      specialist,
      diagnosisCodes: diagnosisCodes.split(","),
      description,
      healthCheckRating: Number(healthCheckRating) as HealthCheckRating,
    };

    onSubmit(newEntry);
    // setDate("");
    // setDescription("");
    // setSpecialist("");
    // setHealthcheckRating("");
    // setDiagnosisCodes("");
  };

  return (
    <Box
      component="form"
      onSubmit={addEntry}
      sx={{ border: "1px dashed", borderColor: "grey.500", p: 3, mb: 2 }}
    >
      <Typography variant="h6" gutterBottom>
        New HealthCheck Entry
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        fullWidth
        required
        margin="dense"
        label="Date"
        value={date}
        onChange={e => setDate(e.target.value)}
      />
      <TextField
        fullWidth
        required
        margin="dense"
        label="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <TextField
        fullWidth
        required
        margin="dense"
        label="Specialist"
        value={specialist}
        onChange={e => setSpecialist(e.target.value)}
      />
      <TextField
        fullWidth
        required
        margin="dense"
        label="Health Check Rating (0-3)"
        value={healthCheckRating}
        onChange={e => setHealthcheckRating(e.target.value)}
      />
      <TextField
        fullWidth
        margin="dense"
        label="Diagnosis Codes (comma-separated)"
        value={diagnosisCodes}
        onChange={e => setDiagnosisCodes(e.target.value)}
      />

      <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
        <Button type="submit" variant="contained">
          Add
        </Button>
        <Button variant="outlined" onClick={onCancel}>
          Cancel
        </Button>
      </Box>
    </Box>
  );
};

export default NewEntryForm;
