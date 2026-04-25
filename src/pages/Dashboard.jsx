import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { useAuth } from "../context/AuthContext";

const stats = [
  { label: "Proyectos", value: "12" },
  { label: "Tareas completadas", value: "48" },
  { label: "Días activo", value: "7" },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Resumen de actividad para {user?.username}
      </Typography>

      <Grid container spacing={3}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={4} key={stat.label}>
            <Paper elevation={2} sx={{ p: 4, borderRadius: 3, textAlign: "center" }}>
              <Typography variant="h3" fontWeight={700} color="primary">
                {stat.value}
              </Typography>
              <Typography variant="body1" color="text.secondary" mt={1}>
                {stat.label}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
