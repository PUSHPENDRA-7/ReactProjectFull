import React, { useState } from "react";
import {
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Typography,
  Snackbar,
} from "@mui/material";
import { StorageAPI } from "../storage";
import { isValidUrl, isValidShortcode, generateRandomShortcode, computeExpiryDate } from "../utils";

export default function ShortenerPage() {
  const [rows, setRows] = useState([{ longUrl: "", validity: "", shortcode: "" }]);
  const [results, setResults] = useState([]);
  const [snackbar, setSnackbar] = useState("");

  const handleChange = (index, field, value) => {
    const updated = [...rows];
    updated[index][field] = value;
    setRows(updated);
  };

  const addRow = () => {
    if (rows.length < 5) setRows([...rows, { longUrl: "", validity: "", shortcode: "" }]);
  };

  const shorten = () => {
    const newResults = [];
    for (const row of rows) {
      if (!isValidUrl(row.longUrl)) {
        setSnackbar("Invalid URL: " + row.longUrl);
        return;
      }
      let validity = parseInt(row.validity || "30", 10);
      if (isNaN(validity) || validity <= 0) validity = 30;
      let shortcode = row.shortcode?.trim();
      if (shortcode) {
        if (!isValidShortcode(shortcode)) {
          setSnackbar("Invalid shortcode: " + shortcode);
          return;
        }
        if (StorageAPI.exists(shortcode)) {
          setSnackbar("Shortcode already exists: " + shortcode);
          return;
        }
      } else {
        do {
          shortcode = generateRandomShortcode();
        } while (StorageAPI.exists(shortcode));
      }
      const mapping = StorageAPI.createMapping({
        shortcode,
        longUrl: row.longUrl,
        validityMinutes: validity,
      });
      newResults.push(mapping);
    }
    setResults(newResults);
  };

  return (
    <div>
      <Typography variant="h5" gutterBottom>
        Shorten URLs
      </Typography>
      <Grid container spacing={2}>
        {rows.map((row, idx) => (
          <Grid item xs={12} key={idx}>
            <Card>
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={5}>
                    <TextField
                      label="Long URL"
                      fullWidth
                      value={row.longUrl}
                      onChange={(e) => handleChange(idx, "longUrl", e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      label="Validity (minutes)"
                      fullWidth
                      value={row.validity}
                      onChange={(e) => handleChange(idx, "validity", e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      label="Custom Shortcode"
                      fullWidth
                      value={row.shortcode}
                      onChange={(e) => handleChange(idx, "shortcode", e.target.value)}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Button onClick={addRow} sx={{ mt: 2 }}>
        Add URL
      </Button>
      <Button variant="contained" onClick={shorten} sx={{ mt: 2, ml: 2 }}>
        Shorten
      </Button>

      {results.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <Typography variant="h6">Results</Typography>
          {results.map((res) => (
            <Card key={res.shortcode} sx={{ mt: 1 }}>
              <CardContent>
                <Typography>Original: {res.longUrl}</Typography>
                <Typography>
                  Short: <a href={`/${res.shortcode}`}>{window.location.origin}/{res.shortcode}</a>
                </Typography>
                <Typography>
                  Expires at: {computeExpiryDate(res.createdAt, res.validityMinutes).toString()}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <Snackbar
        open={!!snackbar}
        autoHideDuration={3000}
        message={snackbar}
        onClose={() => setSnackbar("")}
      />
    </div>
  );
}