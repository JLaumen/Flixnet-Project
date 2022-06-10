/*
Override many of the Material UI default styles globally in a theme. Used in App.jsx
 */

import {createTheme} from "@mui/material";

let theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      light: "#6f80ff",
      main: "#2954df",
      dark: "#002cac",
      contrastText: "#fff"
    }
  },
  typography: {
    fontFamily: "Montserrat, sans-serif",
    button: {
      textTransform: "unset"
    }
  },
  shape: {
    borderRadius: 19
  }
});

theme = createTheme(theme, {
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        color: "primary"
      },
      styleOverrides: {
        outlined: {
          color: theme.palette.text.primary,
          borderColor: theme.palette.text.primary,
          borderWidth: "0.125rem",
          ":hover": {
            borderWidth: "0.125rem"
          }
        },
        text: {
          color: theme.palette.text.primary,
          ":hover": {
            color: theme.palette.primary.main
          }
        }
      }
    },
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true
      },
      styleOverrides: {
        root: {
          "&.Mui-focusVisible": {
            textDecoration: "underline"
          }
        }
      }
    },
    MuiToolbar: {
      defaultProps: {
        variant: "regular"
      }
    },
    MuiDialog: {
      defaultProps: {
        maxWidth: "sm",
        PaperProps: {elevation: 1, sx: {flexGrow: 1, p: 3}}
      }
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontSize: "2.125rem",
          fontWeight: 400,
          padding: 0
        }
      }
    },
    MuiDialogContent: {
      styleOverrides: {
        padding: 0
      }
    }
  }
});

export default theme;
