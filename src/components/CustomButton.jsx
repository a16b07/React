import Button from "@mui/material/Button";

export default function CustomButton({ children, onClick, color = "primary", variant = "contained", ...props }) {
  return (
    <Button
      onClick={onClick}
      color={color}
      variant={variant}
      sx={{
        borderRadius: "999px",
        textTransform: "none",
        fontWeight: 600,
        fontSize: "0.95rem",
        px: 3,
        py: 1,
        boxShadow: "none",
        "&:hover": { boxShadow: "0 4px 14px rgba(0,0,0,0.15)" },
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
