import {
  Alert,
  Box,
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import {
  assertNever,
  Diagnosis,
  Discharge,
  EntryType,
  HealthCheckRating,
  type NewEntry,
} from "../../types";
import React, { useState } from "react";
import _default from "@emotion/styled/base";

interface NewEntryFormProps {
  onCancel: () => void;
  onSubmit: (values: NewEntry) => void;
  error: string | null;
  diagnoses: Diagnosis[];
}

interface EntryTypeOption {
  value: EntryType;
  label: string;
}

interface HealthCheckRatingOption {
  value: HealthCheckRating;
  label: string;
}

const entryTypeOptions: EntryTypeOption[] = Object.values(EntryType).map(v => ({
  label: v
    .toString()
    .replace(/([A-Z])/g, " $1")
    .trim(),
  value: v,
}));

const healthCheckRatingOptions: HealthCheckRatingOption[] = Object.entries(
  HealthCheckRating,
).map(([label, value]) => ({
  label: label.replace(/([A-Z])/g, " $1").trim(),
  value,
}));

const NewEntryForm = ({
  onCancel,
  onSubmit,
  error,
  diagnoses,
}: NewEntryFormProps) => {
  // Shared state
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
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
          diagnosisCodes,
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
          diagnosisCodes,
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
          diagnosisCodes,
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
    setDiagnosisCodes([]);
  };

  return (
    <Box
      component="form"
      onSubmit={addEntry}
      sx={{ border: "1px dashed", borderColor: "grey.500", p: 3, mb: 2 }}
    >
      <Typography variant="h6" gutterBottom>
        New {entryTypeOptions.find(option => option.value === type)?.label}{" "}
        Entry
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <FormControl fullWidth>
        <InputLabel id="type-label">Type</InputLabel>
        <Select
          labelId="type-label"
          id="type-select"
          value={type}
          label="Type"
          onChange={e => setType(e.target.value)}
        >
          {entryTypeOptions.map(option => (
            <MenuItem value={option.value}>{option.label}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <TextField
        fullWidth
        required
        margin="dense"
        label="Date"
        value={date}
        type="date"
        slotProps={{ inputLabel: { shrink: true } }}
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
      {/* <TextField
        fullWidth
        margin="dense"
        label="Diagnosis Codes (comma-separated)"
        value={diagnosisCodes}
        onChange={e => setDiagnosisCodes(e.target.value)}
      /> */}
      <FormControl fullWidth margin="dense">
        <InputLabel id="diagnosis-code-label">Diagnosis Code</InputLabel>
        <Select
          labelId="diagnosis-code-label"
          id="diagnosis-code-multiple-select"
          multiple
          value={diagnosisCodes}
          onChange={e => {
            const value = e.target.value;
            setDiagnosisCodes(
              typeof value === "string" ? value.split(",") : value,
            );
          }}
          input={
            <OutlinedInput id="select-multiple-chip" label="Diagnosis Codes" />
          }
          renderValue={selected => (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {selected.map(value => (
                <Chip key={value} label={value} />
              ))}
            </Box>
          )}
        >
          {diagnoses.map(d => (
            <MenuItem key={d.code} value={d.code}>
              {d.code} – {d.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {type === EntryType.HealthCheck && (
        <FormControl fullWidth margin="dense">
          <InputLabel id="healthcheck-rating-label">
            Healthcheck Rating
          </InputLabel>
          <Select
            labelId="healthcheck-rating-label"
            id="healthcheck-rating-select"
            value={healthCheckRating}
            label="Healthcheck Rating"
            onChange={e => setHealthcheckRating(e.target.value)}
          >
            {healthCheckRatingOptions.map(option => (
              <MenuItem value={option.value}>
                {option.value} – {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      )}
      {type === EntryType.Hospital && (
        <>
          <TextField
            fullWidth
            required
            margin="dense"
            type="date"
            label="Discharge date"
            value={discharge.date}
            slotProps={{ inputLabel: { shrink: true } }}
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
