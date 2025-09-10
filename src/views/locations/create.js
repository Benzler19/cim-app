import React from "react";
import {
  Grid,
  Button,
  Paper,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  Divider,
} from "@mui/material";
import useCreateLocationHooks from "./hooks/create";

const Create = (props) => {
  const { province, distrinct, subdistrinct, data, setvalue } =
    useCreateLocationHooks();
  return (
    <Paper style={{ padding: 10 }}>
      <h3>เพิ่มข้อมูล</h3>
      <Divider />
      <Grid container spacing={2} p={2}>
        <Grid item sm={3}>
          <TextField name="site_name" label="ชื่อไซต์" fullWidth />
        </Grid>
        <Grid item sm={3}>
          <TextField name="site_code" label="รหัสไซต์" fullWidth />
        </Grid>
      </Grid>
      <Grid container spacing={2} p={2}>
        <Grid item sm={3}>
          <TextField name="address_info" label="ชื่อไซต์" fullWidth />
        </Grid>
      </Grid>
      <Grid container spacing={2} p={2}>
        <Grid item sm={2}>
          <InputLabel id="jangwad">จังหวัด</InputLabel>
          <Select
            labelId="jangwad"
            name="province_id"
            fullWidth
            value={data.province_id}
            onChange={setvalue}
          >
            {province.map((val, key) => {
              return (
                <MenuItem key={key} value={val.code}>
                  {val.name_th}
                </MenuItem>
              );
            })}
          </Select>
        </Grid>
        <Grid item sm={2}>
          <InputLabel id="amphor">อำเภอ</InputLabel>
          <Select
            labelId="amphor"
            name="district_id"
            fullWidth
            value={data.district_id}
            onChange={setvalue}
          >
            {distrinct
              .filter((dist) => {
                return dist.province_code == data.province_id;
              })
              .map((val, key) => {
                return (
                  <MenuItem key={key} value={val.code}>
                    {val.name_th}
                  </MenuItem>
                );
              })}
          </Select>
        </Grid>
        <Grid item sm={2}>
          <InputLabel id="tambol">ตำบล</InputLabel>
          <Select labelId="tambol" fullWidth value={""}>
            {subdistrinct
              .filter((sub) => {
                return sub.district_code == data.district_id;
              })
              .map((val, key) => {
                return (
                  <MenuItem key={key} value={val.code}>
                    {val.name_th}
                  </MenuItem>
                );
              })}
          </Select>
        </Grid>
      </Grid>
      <Divider />
      <div style={{ display: "flex", justifyContent: "end", marginTop: 5 }}>
        <Button
          variant="outlined"
          color="error"
          onClick={() => {
            props.history.goBack();
          }}
        >
          ยกเลิก
        </Button>
        &nbsp;
        <Button variant="outlined" color="info">
          เพิ่มข้อมูล
        </Button>
      </div>
    </Paper>
  );
};

export default Create;
