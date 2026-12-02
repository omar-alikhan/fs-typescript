import {
  Alert,
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import {
  assertNever,
  Discharge,
  EntryType,
  HealthCheckRating,
  type NewEntry,
} from "../../types";
import React, { useState } from "react";

interface NewEntryFormProps {
  onCancel: () => void;
  onSubmit: (values: NewEntry) => void;
  error: string | null;
}

interface EntryTypeOption {
  value: EntryType;
  label: string;
}

const entryTypeOptions: EntryTypeOption[] = Object.values(EntryType).map(v => ({
  value: v,
  label: v
    .toString()
    .replace(/([A-Z])/g, " $1")
    .trim(),
}));

const NewEntryForm = ({ onCancel, onSubmit, error }: NewEntryFormProps) => {
  // Shared state
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState("");
  const [type, setType] = useState<EntryType>("HealthCheck");

  // Healthcheck state
  const [healthCheckRating, setHealthcheckRating] = useState<HealthCheckRating>(
    HealthCheckRating.Healthy,
  );

  // Hospital entry state
  const [discharge, setDischarge] = useState<Discharge>({
    date: "",
    criteria: "",
  });

  // Occuptioanl healthcare state
  const [employerName, setEmployerName] = useState("");

  const addEntry = (event: React.SyntheticEvent) => {
    event.preventDefault();

    switch (type) {
      case EntryType.HealthCheck:
        const healthCheckEntry: NewEntry = {
          date,
          type,
          specialist,
          diagnosisCodes: diagnosisCodes.split(","),
          description,
          healthCheckRating,
        };
        onSubmit(healthCheckEntry);
        setHealthcheckRating(HealthCheckRating.Healthy);
        break;
      case EntryType.Hospital:
        const hospitalEntry: NewEntry = {
          date,
          type,
          specialist,
          diagnosisCodes: diagnosisCodes.split(","),
          description,
          discharge,
        };
        onSubmit(hospitalEntry);
        setDischarge({ date: "", criteria: "" });
        break;
      case EntryType.OccupationalHealthcare:
        const occupationalHealthcareEntry: NewEntry = {
          date,
          type,
          specialist,
          diagnosisCodes: diagnosisCodes.split(","),
          description,
          employerName,
        };
        onSubmit(occupationalHealthcareEntry);
        setEmployerName("");
        break;
      default:
        assertNever(type);
    }

    setDate("");
    setDescription("");
    setSpecialist("");
    setDiagnosisCodes("");
  };

  return (
    <Box
      component="form"
      onSubmit={addEntry}
      sx={{ border: "1px dashed", borderColor: "grey.500", p: 3, mb: 2 }}
    >
      <FormControl>
        <InputLabel id="type-label">Type</InputLabel>
        <Select
          labelId="type-label"
          id="type-select"
          value={type}
          label="Type"
          onChange={e => setType(e.target.value)}
          fullWidth
        >
          {entryTypeOptions.map(option => (
            <MenuItem value={option.value}>{option.label}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <Typography variant="h6" gutterBottom>
        New {type} Entry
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
        margin="dense"
        label="Diagnosis Codes (comma-separated)"
        value={diagnosisCodes}
        onChange={e => setDiagnosisCodes(e.target.value)}
      />
      {type === EntryType.HealthCheck && (
        <TextField
          fullWidth
          required
          margin="dense"
          label="Health Check Rating (0-3)"
          value={healthCheckRating}
          onChange={e =>
            setHealthcheckRating(Number(e.target.value) as HealthCheckRating)
          }
        />
      )}
      {type === EntryType.Hospital && (
        <>
          <TextField
            fullWidth
            required
            margin="dense"
            label="Discharge date"
            value={discharge.date}
            onChange={e =>
              setDischarge(prev => ({ ...prev, date: e.target.value }))
            }
          />
          <TextField
            fullWidth
            required
            margin="dense"
            label="Discharge criteria"
            value={discharge.criteria}
            onChange={e =>
              setDischarge(prev => ({ ...prev, criteria: e.target.value }))
            }
          />
        </>
      )}
      {type === EntryType.OccupationalHealthcare && (
        <TextField
          fullWidth
          required
          margin="dense"
          label="Employer Name"
          value={employerName}
          onChange={e => setEmployerName(e.target.value)}
        />
      )}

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
