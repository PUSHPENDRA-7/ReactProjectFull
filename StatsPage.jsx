import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";
import { StorageAPI } from "../storage";
import { computeExpiryDate } from "../utils";

export default function StatsPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(StorageAPI.listMappings());
  }, []);

  return (
    <div>
      <Typography variant="h5" gutterBottom>
        Statistics
      </Typography>
      {items.map((item) => (
        <Card key={item.shortcode} sx={{ mt: 2 }}>
          <CardContent>
            <Typography>Original: {item.longUrl}</Typography>
            <Typography>
              Short: <a href={`/${item.shortcode}`}>{window.location.origin}/{item.shortcode}</a>
            </Typography>
            <Typography>
              Expires at: {computeExpiryDate(item.createdAt, item.validityMinutes).toString()}
            </Typography>
            <Button
              onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/${item.shortcode}`);
              }}
            >
              Copy Link
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}