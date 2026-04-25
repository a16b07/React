import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import { useAuth } from "../context/AuthContext";
import CustomButton from "../components/CustomButton";

const mensajes = [
  "Bienvenido a tu aplicación React con MUI 🎉",
  "React usa componentes reutilizables para construir UIs.",
  "Los hooks como useState y useContext hacen React poderoso.",
  "Material UI facilita crear interfaces profesionales.",
  "¡Sigue aprendiendo, vas muy bien!",
];

export default function Home() {
  const { user } = useAuth();
  const [mensajeIndex, setMensajeIndex] = useState(0);

  const actualizarMensaje = () => {
    setMensajeIndex((prev) => (prev + 1) % mensajes.length);
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>
        Hola, {user?.username} 👋
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Esta es tu página de inicio.
      </Typography>

      <Paper elevation={2} sx={{ p: 4, borderRadius: 3, maxWidth: 600 }}>
        <Typography variant="h6" fontWeight={600} mb={2}>
          Mensaje dinámico
        </Typography>
        <Divider sx={{ mb: 3 }} />

        {/* Párrafo con variable */}
        <Typography variant="body1" sx={{ mb: 3, minHeight: 48, fontSize: "1.05rem" }}>
          {mensajes[mensajeIndex]}
        </Typography>

        {/* Botón que actualiza la variable */}
        <CustomButton onClick={actualizarMensaje}>
          Siguiente mensaje
        </CustomButton>
      </Paper>
    </Box>
  );
}
