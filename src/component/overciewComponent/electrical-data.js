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

export default function ElectricalData() {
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
              Daily electrical data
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
          <Grid xs={5}>
            <Typography variant="h5" component="div">
              66
            </Typography>
          </Grid>
          <Grid xs={7}>
            <Typography
              sx={{ fontSize: 14 }}
              color="text.secondary"
              gutterBottom
            >
              <span style={{ color: 'red' }}>+25 %</span> Today
            </Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}
