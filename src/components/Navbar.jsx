import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const links = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Products", to: "/cocktails" },
  ];
  return (
    <nav style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "18px 40px",
      background: "#fff",
      borderBottom: "1px solid #e5e7eb",
    }}>
      <div
        onClick={() => navigate("/")}
        style={{ fontWeight: 800, fontSize: 18, color: "#00bcd4", cursor: "pointer", letterSpacing: 1 }}
      >
        COCKTAIL APP
      </div>
      <div style={{ display: "flex", gap: 28 }}>
        {links.map(({ label, to }) => (
          <NavLink key={to} to={to} end={to === "/"} style={({ isActive }) => ({
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: 15,
            fontWeight: isActive ? 700 : 400,
            color: isActive ? "#00bcd4" : "#111",
            fontFamily: "'Segoe UI', sans-serif",
            textDecoration: "none",
          })}>
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
