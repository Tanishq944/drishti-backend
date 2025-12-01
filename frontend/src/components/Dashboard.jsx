import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaCamera, FaChartBar, FaBolt, FaClock } from "react-icons/fa";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Dashboard.css";

const Dashboard = () => {
  const crowdData = [
    { time: "10:00", people: 2 },
    { time: "10:05", people: 4 },
    { time: "10:10", people: 7 },
    { time: "10:15", people: 5 },
    { time: "10:20", people: 9 },
  ];

  return (
    <div className="dashboard-bg">
      {/* Header */}
      <motion.header
        className="py-4 text-center text-white shadow-sm"
        style={{
          background: "linear-gradient(90deg, #007bff, #00c6ff)",
          borderBottomLeftRadius: "20px",
          borderBottomRightRadius: "20px",
        }}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h2 className="fw-bold mb-1">
          <FaCamera className="me-2" />
          Project Drishti Dashboard
        </h2>
        <p className="fs-5 mb-0">Real-Time Crowd Monitoring</p>
      </motion.header>

      {/* Main Content */}
      <div className="container py-5">
        <div className="row g-4 justify-content-center">
          {/* Live Feed */}
          <motion.div
            className="col-md-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="card border-0 shadow-lg rounded-4 p-4">
              <h4 className="fw-bold text-primary mb-3">
                <FaCamera className="me-2" />
                Live Crowd Monitoring
              </h4>
              <div className="d-flex gap-3 mb-3">
                <button className="btn btn-success btn-sm">Start Camera</button>
                <button className="btn btn-danger btn-sm">Stop Camera</button>
              </div>
              <p className="text-muted">🎥 Waiting for camera feed...</p>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="col-md-5"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="card border-0 shadow-lg rounded-4 p-4">
              <h4 className="fw-bold text-primary mb-3">
                <FaChartBar className="me-2" />
                Crowd Statistics
              </h4>
              <div className="d-flex flex-column gap-2 fs-5">
                <div><FaUsers className="text-primary me-2" /> <b>People Count:</b> 1</div>
                <div><FaBolt className="text-warning me-2" /> <b>Speed:</b> 0.5</div>
                <div><FaClock className="text-info me-2" /> <b>Last Update:</b> Just now</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Chart */}
        <motion.div
          className="mt-5 bg-white rounded-4 shadow-lg p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h4 className="fw-bold text-primary mb-3">📈 Crowd Flow (Last 20 minutes)</h4>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={crowdData}>
              <Line type="monotone" dataKey="people" stroke="#007bff" strokeWidth={3} />
              <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
