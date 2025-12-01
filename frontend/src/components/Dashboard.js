import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, Grid, Button } from "@mui/material";
import LiveMap from "./LiveMap";

import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    person_count: 0,
    density: 0,
    speed: 0,
    anomalies: [],
  });

  const [chartData, setChartData] = useState([]);
  const [summary, setSummary] = useState("");

  // ---------------------- FAST REAL-TIME DATA FETCH ----------------------
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch("http://localhost:8000/get_stats");
        const data = await res.json();

        setStats(data);

        const isAnomaly = data.person_count > 5;

        const newPoint = {
          time: new Date().toLocaleTimeString("en-US", { hour12: false }),
          people: data.person_count,
          density: data.density,
          normalPeople: isAnomaly ? null : data.person_count,
          anomalyPeople: isAnomaly ? data.person_count : null,
        };

        setChartData((prev) => {
          const updated = [...prev, newPoint];
          return updated.slice(-15);
        });

      } catch (err) {
        console.log("Stats fetch error:", err);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);


  // ---------------------- GENERATE AI SUMMARY ----------------------
  const generateSummary = async () => {
    const res = await fetch("http://localhost:8000/generate_summary?zone=A");
    const data = await res.json();
    setSummary(data.summary);
  };


  // ---------------------- REPORT INCIDENT WITH REAL LIVE GPS ----------------------
  const reportIncident = () => {
    if (!navigator.geolocation) {
      alert("❌ Geolocation is not supported on this device.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;

        console.log("📍 User Live Location:", userLat, userLng);

        const body = {
          type: "medical",
          location: { lat: userLat, lng: userLng }  // ✅ REAL LOCATION
        };

        const res = await fetch("http://localhost:8000/report_incident", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });

        const data = await res.json();

        alert(
          `🚨 Incident Reported!\n\nTeam Dispatched: ${data.dispatched_team.name}`
        );
      },

      (error) => {
        console.log(error);
        alert("❌ Could not get your live location. Please allow location access.");
      }
    );
  };


  return (
    <div className="p-8 bg-blue-950 min-h-screen text-white">
      <Typography variant="h4" align="center" style={{ marginBottom: 20 }}>
        Project Drishti Dashboard
      </Typography>

      <Grid container spacing={3}>

        {/* ----------- STAT CARDS ----------- */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Current People Count</Typography>
              <Typography variant="h3" color="secondary">
                {stats.person_count}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Anomalies Detected</Typography>
              <Typography variant="h3" color="error">
                {stats.anomalies?.length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Crowd Density</Typography>
              <Typography variant="h3" color="primary">
                {stats.density}
              </Typography>
            </CardContent>
          </Card>
        </Grid>


        {/* ----------- LINE CHART ----------- */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6">Live Crowd Data</Typography>

              <LineChart width={1100} height={300} data={chartData}>
                <Line
                  type="monotone"
                  dataKey="normalPeople"
                  stroke="#1976d2"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  connectNulls
                />

                <Line
                  type="monotone"
                  dataKey="anomalyPeople"
                  stroke="red"
                  strokeWidth={3}
                  dot={{ r: 7, stroke: "white", strokeWidth: 2 }}
                  connectNulls
                />

                <CartesianGrid stroke="#444" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
              </LineChart>
            </CardContent>
          </Card>
        </Grid>

        {/* ----------- MAP SECTION ----------- */}
        <Grid item xs={12}>
          <LiveMap />
        </Grid>

        {/* ----------- BUTTONS ----------- */}
        <Grid item xs={12} style={{ textAlign: "center" }}>

          <Button variant="contained" onClick={generateSummary}>
            Generate Summary
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={reportIncident}
            style={{ marginLeft: 10 }}
          >
            Report Incident
          </Button>

        </Grid>

        {/* ----------- AI SUMMARY ----------- */}
        {summary && (
          <Grid item xs={12}>
            <Card style={{ padding: 20 }}>
              <Typography variant="h6">AI Summary</Typography>
              <Typography>{summary}</Typography>
            </Card>
          </Grid>
        )}

      </Grid>
    </div>
  );
}
