import React, { useEffect, useState } from "react";

export default function LiveMap() {
  const [map, setMap] = useState(null);
  const [incident, setIncident] = useState(null);
  const [team, setTeam] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [routePolyline, setRoutePolyline] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // ---------------------------------------------
  // Initialize Google Map after SDK loads
  // ---------------------------------------------
  useEffect(() => {
    const interval = setInterval(() => {
      if (window.google && window.google.maps) {
        clearInterval(interval);

        const mapObj = new window.google.maps.Map(
          document.getElementById("live-map"),
          {
            center: { lat: 20.5937, lng: 78.9629 }, // India center
            zoom: 14,
          }
        );

        setMap(mapObj);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // ---------------------------------------------
  // Fetch user real location with HIGH ACCURACY
  // ---------------------------------------------
  const fetchUserLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;

        const loc = { lat: latitude, lng: longitude };
        setUserLocation(loc);

        if (map) map.panTo(loc);

        // Add user marker (blue dot)
        new window.google.maps.Marker({
          position: loc,
          map,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: "#4285F4",
            fillOpacity: 1,
            strokeColor: "white",
            strokeWeight: 2,
          },
        });
      },
      (err) => {
        console.error("Geolocation error:", err);
        alert("Unable to get your location. Enable GPS.");
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );
  };

  // ---------------------------------------------
  // Poll backend for incident and dispatched team
  // ---------------------------------------------
  useEffect(() => {
    if (!map) return;

    const interval = setInterval(async () => {
      const res = await fetch("http://localhost:8000/get_latest_incident");
      const data = await res.json();

      if (!data.incident) return;

      setIncident(data.incident);
      setTeam(data.team);

      drawIncidentAndTeam(data.incident, data.team);
      drawRoute(data.team, data.incident);
    }, 2000);

    return () => clearInterval(interval);
  }, [map]);

  // ---------------------------------------------
  // Draw incident + team markers
  // ---------------------------------------------
  const drawIncidentAndTeam = (incident, team) => {
    if (!map) return;

    markers.forEach((m) => m.setMap(null));
    const newMarkers = [];

    const m1 = new window.google.maps.Marker({
      position: incident.location,
      map,
      label: "🚨",
    });

    const m2 = new window.google.maps.Marker({
      position: { lat: team.lat, lng: team.lng },
      map,
      label: "🚑",
      icon: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",
    });

    newMarkers.push(m1, m2);
    setMarkers(newMarkers);

    map.setCenter(incident.location);
  };

  // ---------------------------------------------
  // Decode route polyline
  // ---------------------------------------------
  const decodePolyline = (encoded) => {
    let points = [];
    let index = 0,
      lat = 0,
      lng = 0;

    while (index < encoded.length) {
      let b,
        shift = 0,
        result = 0;

      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);

      let dlat = (result & 1) ? ~(result >> 1) : result >> 1;
      lat += dlat;

      shift = 0;
      result = 0;

      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);

      let dlng = (result & 1) ? ~(result >> 1) : result >> 1;
      lng += dlng;

      points.push({
        lat: lat / 1e5,
        lng: lng / 1e5,
      });
    }

    return points;
  };

  // ---------------------------------------------
  // Draw route from team → incident
  // ---------------------------------------------
  const drawRoute = async (team, incident) => {
    if (!map || !team || !incident) return;

    const res = await fetch("http://localhost:8000/get_route", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        origin: { lat: team.lat, lng: team.lng },
        destination: incident.location,
      }),
    });

    const data = await res.json();
    if (!data.routes) return;

    const points = decodePolyline(
      data.routes[0].overview_polyline.points
    );

    if (routePolyline) routePolyline.setMap(null);

    const poly = new window.google.maps.Polyline({
      path: points,
      map,
      strokeColor: "#ff0000",
      strokeWeight: 5,
    });

    setRoutePolyline(poly);
  };

  // ---------------------------------------------
  // Search hospitals (BACKEND API)
  // ---------------------------------------------
  const searchHospitals = async () => {
    if (!userLocation) {
      alert("Click 'Use my location' first.");
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/search_hospitals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location: userLocation,
          radius: 3000,
        }),
      });

      const data = await res.json();

      if (!data.hospitals || data.hospitals.length === 0) {
        alert("No hospitals found near you.");
        return;
      }

      data.hospitals.forEach((h) => {
        new window.google.maps.Marker({
          position: { lat: h.lat, lng: h.lng },
          map,
          title: h.name,
          icon: "https://maps.google.com/mapfiles/ms/icons/hospitals.png",
        });
      });

      alert(`Found ${data.hospitals.length} hospitals near you.`);
    } catch (e) {
      console.error(e);
      alert("Hospital search failed.");
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Live Emergency Map</h2>

      <button
        onClick={fetchUserLocation}
        style={{
          marginBottom: "10px",
          padding: "8px 15px",
          background: "#d9534f",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
          marginRight: "10px",
        }}
      >
        📍 Use my location
      </button>

      <button
        onClick={searchHospitals}
        style={{
          marginBottom: "10px",
          padding: "10px 20px",
          background: "green",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        🏥 Search Nearest Hospitals
      </button>

      <div
        id="live-map"
        style={{
          width: "100%",
          height: "500px",
          borderRadius: "12px",
          border: "3px solid #fff",
        }}
      ></div>
    </div>
  );
}
