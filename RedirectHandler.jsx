import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { StorageAPI } from "../storage";
import { computeExpiryDate } from "../utils";
import { Typography } from "@mui/material";

export default function RedirectHandler() {
  const { shortcode } = useParams();
  const [error, setError] = React.useState("");

  useEffect(() => {
    const mapping = StorageAPI.getMapping(shortcode);
    if (!mapping) {
      setError("Shortcode not found");
      return;
    }
    const expiry = computeExpiryDate(mapping.createdAt, mapping.validityMinutes);
    if (Date.now() > expiry.getTime()) {
      setError("Link expired");
      return;
    }
    window.location.href = mapping.longUrl;
  }, [shortcode]);

  return error ? <Typography color="error">{error}</Typography> : <Typography>Redirecting...</Typography>;
}