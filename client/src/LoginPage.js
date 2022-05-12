import React from "react";
import {Container, Grid, TextField} from "@mui/material";

export default function LoginPage() {
  return <Container>
    <Grid container spacing={1}>
      <Grid item xs={12}>
        <TextField id="username" required label="Username" />
      </Grid>
      <Grid item xs={12}>
        <TextField id="password" type="password" required label="Password" />
      </Grid>
    </Grid>
  </Container>;
}
