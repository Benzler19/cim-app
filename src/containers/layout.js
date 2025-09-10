import React, { useState } from "react"
import AppBar from "./AppBar"
import Drawer from "./Drawer"
import Content from "./Content"
import { AuthConsumer } from "../role-access/authContext"
import PropTypes from "prop-types"
import CssBaseline from "@mui/material/CssBaseline"
import Box from "@mui/material/Box"
import { useMediaQuery } from "@mui/material"
const Login = React.lazy(() => import("../views/pages/Login"))
const drawerWidth = 240
function TheLayout(props) {
  const { window } = props
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const container =
    window !== undefined ? () => window().document.body : undefined

  return (
    <AuthConsumer>
      {({ authenticated, user, permissions }) =>
        authenticated ? (
          <Box>
            <CssBaseline />
            <AppBar
              drawerWidth={drawerWidth}
              handleDrawerToggle={handleDrawerToggle}
              PERMISSIONS={permissions}
              USER={user}
            />

            <Drawer
              drawerWidth={drawerWidth}
              mobileOpen={mobileOpen}
              handleDrawerToggle={handleDrawerToggle}
              sx={{
                backgroundColor: "#f3fbff",
              }}
            />

            <Box
              component="main"
              sx={{
                flexGrow: 1,
                p: 3,
                width: { sm: `calc(100% - ${drawerWidth}px)` },
                marginLeft: { sm: `${drawerWidth}px` },
                backgroundColor: "#e9eff2",
              }}
            >
              <Content />
            </Box>
          </Box>
        ) : (
          <Login />
        )
      }
    </AuthConsumer>
  )
}

export default TheLayout
