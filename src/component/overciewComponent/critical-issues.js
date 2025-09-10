import * as React from "react"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Grid from "@mui/material/Unstable_Grid2"
const bull = (
  <span
    style={{
      display: "inline-block",
      margin: "0 2px",
      transform: "scale(0.8)",
    }}
  >
    •
  </span>
)

export default function CriticalIssues() {
  const currentDate = new Date()
  const formattedDate = currentDate.toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  })

  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        <Grid container spacing={2}>
          <Grid xs={7}>
            <Typography
              sx={{ fontSize: 14 }}
              color="text.secondary"
              gutterBottom
            >
              Daily network data
            </Typography>
          </Grid>
          <Grid xs={5}>
            <Typography
              sx={{ fontSize: 10 }}
              color="text.secondary"
              gutterBottom
            >
              {formattedDate}
            </Typography>
          </Grid>
          <Grid xs={4}></Grid>
          <Grid xs={4}>
            <Typography
              variant="h5"
              sx={{
                color: "red",
              }}
            >
              25 Issue
            </Typography>
          </Grid>
          <Grid xs={4}></Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}
