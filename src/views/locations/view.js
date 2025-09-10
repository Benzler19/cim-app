import React from "react";
import {
  Card,
  CardContent,
  Grid,
  Button,
  Paper,
  Container
} from "@mui/material";
import { Link } from "react-router-dom";

const View = () => {
  return (
    <Paper style={{ padding: 10 }}>
      <div>
        <h3>จัดการตำแหน่ง</h3>
        <Link to="/location/create">
          <Button variant="contained">เพิ่มข้อมูล</Button>
        </Link>
      </div>
    </Paper>
  );
};

export default View;
