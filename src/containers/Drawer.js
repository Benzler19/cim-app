import * as React from "react"
import { Link, useLocation } from "react-router-dom"
import Drawer from "@mui/material/Drawer"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemButton from "@mui/material/ListItemButton"
import Divider from "@mui/material/Divider"
import CssBaseline from "@mui/material/CssBaseline"
import Toolbar from "@mui/material/Toolbar"
import ListItemText from "@mui/material/ListItemText"
import ListItemIcon from "@mui/material/ListItemIcon"
import Box from "@mui/material/Box"
import VideocamIcon from "@mui/icons-material/Videocam"
import SearchIcon from "@mui/icons-material/Search"
import LocationOnIcon from "@mui/icons-material/LocationOn"
import SettingsIcon from "@mui/icons-material/Settings"
import AccountCircleIcon from "@mui/icons-material/AccountCircle"

function SideBar(props) {
  const drawer = (
    <div
      sx={{
        backgroundColor: "#f3fbff",
      }}
    >
      <Toolbar>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>CCTV Issue Monitoring</ListItemIcon>
            <ListItemText />
          </ListItemButton>
        </ListItem>
      </Toolbar>

      <List>
        <Divider />
        <ListItem disablePadding>
          <ListItemButton
            component={Link}
            to="/"
            sx={{
              backgroundColor:
                useLocation().pathname === "/" ? "#46a3f7" : "transparent",
            }}
          >
            <ListItemIcon>
              <VideocamIcon />
            </ListItemIcon>
            <ListItemIcon>Overview</ListItemIcon>
            <ListItemText />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton
            component={Link}
            to="/issues"
            sx={{
              backgroundColor:
                useLocation().pathname === "/issues"
                  ? "#46a3f7"
                  : "transparent",
            }}
          >
            <ListItemIcon>
              <SearchIcon />
            </ListItemIcon>
            <ListItemIcon>Issues</ListItemIcon>
            <ListItemText />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton 
           component={Link}
           to="/device"
           sx={{
             backgroundColor:
               useLocation().pathname === "/device"
                 ? "#46a3f7"
                 : "transparent",
           }}>
            <ListItemIcon>
              <SearchIcon />
            </ListItemIcon>
            <ListItemIcon>device</ListItemIcon>
            <ListItemText />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton 
           component={Link}
           to="/history"
           sx={{
             backgroundColor:
               useLocation().pathname === "/history"
                 ? "#46a3f7"
                 : "transparent",
           }}>
            <ListItemIcon>
              <SearchIcon />
            </ListItemIcon>
            <ListItemIcon>history</ListItemIcon>
            <ListItemText />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton
          component={Link}
          to="/location"
          sx={{
            backgroundColor:
              useLocation().pathname === "/location"
                ? "#46a3f7"
                : "transparent",
          }}>
            <ListItemIcon>
              <LocationOnIcon />
            </ListItemIcon>
            <ListItemIcon>Location</ListItemIcon>
            <ListItemText />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <SettingsIcon />
            </ListItemIcon>
            <ListItemIcon>Setting</ListItemIcon>
            <ListItemText />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <AccountCircleIcon />
            </ListItemIcon>
            <ListItemIcon>User</ListItemIcon>
            <ListItemText />
          </ListItemButton>
        </ListItem>
      </List>
    </div>
  )

  return (
    <Box
      component="nav"
      sx={{
        width: { sm: props.drawerWidth },
        flexShrink: { sm: 0 },
        backgroundColor: "#f3fbff",
      }}
    >
      <CssBaseline />
      <Drawer
        variant="temporary"
        open={props.mobileOpen}
        onClose={props.handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: "block", sm: "none" },
          backgroundColor: "#f3fbff",
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: props.drawerWidth,
          },
        }}
      >
        {drawer}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          backgroundColor: "red",
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: props.drawerWidth,
          },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  )
}

export default SideBar
