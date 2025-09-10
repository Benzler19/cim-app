import React from "react"
import Box from "@mui/material/Box"
import Card from "@mui/material/Card"
import Typography from "@mui/material/Typography"
import Grid from "@mui/material/Grid"
import DataTable from "../../component/overciewComponent/data-table"
import ElectricalData from "../../component/overciewComponent/electrical-data"
import NetworkData from "../../component/overciewComponent/network-data"
import CriticalIssues from "../../component/overciewComponent/critical-issues"
import IssueHistory from "../../component/overciewComponent/issue-history"
import TotalAmount from "../../component/overciewComponent/total-amount"
const bull = (
  <Box
    component="span"
    sx={{ display: "inline-block", mx: "2px", transform: "scale(0.8)" }}
  >
    •
  </Box>
)
function view() {
  return (
    <>
      <div>
        <Typography variant="h3" gutterBottom>
          Dashboard Overview
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={4}>
            <ElectricalData />
          </Grid>
          <Grid item xs={12} sm={12} md={4}>
            <NetworkData />
          </Grid>
          <Grid item xs={12} sm={12} md={4}>
            <CriticalIssues />
          </Grid>
        </Grid>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid item xs={12} sm={12} md={8}>
            <Card>
              <DataTable />
            </Card>
          </Grid>
          <Grid item xs={12} sm={12} md={4}>
            <Box sx={{ mb: 2 }}>
              <IssueHistory />
            </Box>
            <Box sx={{ mt: 2, mb: 2 }}>
              <TotalAmount />
            </Box>
          </Grid>
        </Grid>
      </div>
    </>
  )
}

export default view
