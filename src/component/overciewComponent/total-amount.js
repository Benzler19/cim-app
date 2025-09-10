import * as React from "react"
import Box from "@mui/material/Box"
import Card from "@mui/material/Card"
import CardActions from "@mui/material/CardActions"
import CardContent from "@mui/material/CardContent"
import Button from "@mui/material/Button"
import Typography from "@mui/material/Typography"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import Paper from "@mui/material/Paper"
const bull = (
  <Box
    component="span"
    sx={{ display: "inline-block", mx: "2px", transform: "scale(0.8)" }}
  >
    •
  </Box>
)
function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein }
}

const rows = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
  createData("Eclair", 262, 16.0, 24, 6.0),
  createData("Cupcake", 305, 3.7, 67, 4.3),
  createData("Gingerbread", 356, 16.0, 49, 3.9),
]
export default function TotalAmount() {
  return (
    <Card sx={{ minWidth: 275, backgroundColor: "#1d9ad6",color: "white" }}>
      <CardContent>
        <Typography sx={{ fontSize: 14,color: "white" }} color="text.secondary" gutterBottom>
          Total amount
        </Typography>
      </CardContent>
      <CardContent>
        <TableContainer component={Paper} sx={{ backgroundColor: "#1d9ad6" }}>
          <Table aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell align="center"  sx={{color: "white" }}>Phase</TableCell>
                <TableCell align="center" sx={{color: "white" }}>NVR</TableCell>
                <TableCell align="center" sx={{color: "white" }}>CCTV</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow
                  key={row.name}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="center" sx={{ border: 0,color: "white" }}>
                    {row.name}
                  </TableCell>
                  <TableCell align="center" sx={{ border: 0,color: "white" }}>
                    {row.calories}
                  </TableCell>
                  <TableCell align="center" sx={{ border: 0,color: "white" }}>
                    {row.fat}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  )
}
