import React, { useEffect, useState } from "react";
import {
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { BASE_URL } from "../library/Helper"; //  import base URL


export default function Success() {
  const location = useLocation();
  const [data, setData] = useState([]);
  const fetchData = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/api/emails`);
      setData(response?.data?.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Paper sx={{ padding: 3 }}>
      <Typography variant="h5" align="center" gutterBottom>
        🎉 Login Success & Data Saved!
      </Typography>

      {/*  Show the email/password just submitted */}
      {location.state && (
        <Typography align="center" mb={2}>
          You submitted: <strong>{location.state.email}</strong> /{" "}
          <strong>{location.state.password}</strong>
        </Typography>
      )}

      <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
        This is our backend data:
      </Typography>

      {/*  Table showing backend records */}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Password</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.email}</TableCell>
                <TableCell>{item.password}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
