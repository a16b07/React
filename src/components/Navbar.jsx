import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import CustomButton from "./CustomButton";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <AppBar position="static" color="primary" elevation={0}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight={700} sx={{ letterSpacing: "-0.5px" }}>
          Mi App
        </Typography>

        <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
          <Link to="/home" style={{ color: "white", textDecoration: "none", fontWeight: 500 }}>
            Inicio
          </Link>
          <Link to="/dashboard" style={{ color: "white", textDecoration: "none", fontWeight: 500 }}>
            Dashboard
          </Link>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            Hola, {user?.username}
          </Typography>
          <CustomButton color="inherit" variant="outlined" onClick={handleLogout}
            sx={{ borderColor: "rgba(255,255,255,0.5)", color: "white",
              "&:hover": { borderColor: "white", background: "rgba(255,255,255,0.1)" }
            }}>
            Cerrar sesión
          </CustomButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
