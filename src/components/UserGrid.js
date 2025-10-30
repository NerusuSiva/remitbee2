import React, { useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Collapse,
  IconButton,
  Paper,
  Divider,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LanguageIcon from "@mui/icons-material/Language";
import BusinessIcon from "@mui/icons-material/Business";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const colors = ["#3b82f6", "#f43f5e", "#f59e0b", "#8b5cf6", "#06b6d4"];

const UserGrid = ({ users }) => {
  const [expandedUserId, setExpandedUserId] = useState(null);

  const handleExpand = (id) => {
    setExpandedUserId(expandedUserId === id ? null : id);
  };

  return (
    <Box>
      {users.map((user, i) => (
        <Paper
          key={user.id}
          sx={{
            bgcolor: "#1e293b",
            borderRadius: 4,
            mb: 3,
            p: 3,
            display: "flex",
            flexDirection: "column",
            transition: "0.3s",
            ":hover": { bgcolor: "#334155" },
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          }}
        >
          {/* Top Section */}
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center" gap={2}>
              <Avatar
                sx={{
                  bgcolor: colors[i % colors.length],
                  width: 60,
                  height: 60,
                  fontSize: "1.5rem",
                }}
              >
                {user.name.charAt(0)}
              </Avatar>
              <Box>
                <Typography
                  sx={{ color: "#fff", fontWeight: 600, fontSize: "1.2rem" }}
                >
                  {user.name}
                </Typography>
                <Typography sx={{ color: "#94a3b8", fontSize: "0.95rem" }}>
                  @{user.username}
                </Typography>
              </Box>
            </Box>
            <IconButton
              onClick={() => handleExpand(user.id)}
              sx={{ color: "#94a3b8" }}
            >
              {expandedUserId === user.id ? (
                <ExpandLessIcon />
              ) : (
                <ExpandMoreIcon />
              )}
            </IconButton>
          </Box>

          {/* Expanded Details */}
          <Collapse in={expandedUserId === user.id}>
            <Divider sx={{ my: 2, borderColor: "#334155" }} />
            <Box display="flex" flexDirection="column" gap={1.5}>
              {/* Email */}
              <Box
                display="flex"
                alignItems="center"
                gap={2}
                p={1.5}
                sx={{
                  border: "1px solid rgba(34,197,94,0.3)",
                  borderRadius: "12px",
                  backgroundColor: "#0f172a",
                }}
              >
                <EmailIcon sx={{ color: "#22c55e" }} />
                <Box>
                  <Typography sx={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                    EMAIL
                  </Typography>
                  <Typography sx={{ color: "#fff" }}>{user.email}</Typography>
                </Box>
              </Box>

              {/* Phone */}
              <Box
                display="flex"
                alignItems="center"
                gap={2}
                p={1.5}
                sx={{
                  border: "1px solid rgba(34,197,94,0.3)",
                  borderRadius: "12px",
                  backgroundColor: "#0f172a",
                }}
              >
                <PhoneIcon sx={{ color: "#22c55e" }} />
                <Box>
                  <Typography sx={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                    PHONE
                  </Typography>
                  <Typography sx={{ color: "#fff" }}>{user.phone}</Typography>
                </Box>
              </Box>

              {/* Website */}
              <Box
                display="flex"
                alignItems="center"
                gap={2}
                p={1.5}
                sx={{
                  border: "1px solid rgba(34,197,94,0.3)",
                  borderRadius: "12px",
                  backgroundColor: "#0f172a",
                }}
              >
                <LanguageIcon sx={{ color: "#22c55e" }} />
                <Box>
                  <Typography sx={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                    WEBSITE
                  </Typography>
                  <Typography sx={{ color: "#fff" }}>{user.website}</Typography>
                </Box>
              </Box>

              {/* Company */}
              <Box
                display="flex"
                alignItems="center"
                gap={2}
                p={1.5}
                sx={{
                  border: "1px solid rgba(34,197,94,0.3)",
                  borderRadius: "12px",
                  backgroundColor: "#0f172a",
                }}
              >
                <BusinessIcon sx={{ color: "#22c55e" }} />
                <Box>
                  <Typography sx={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                    COMPANY
                  </Typography>
                  <Typography sx={{ color: "#fff" }}>
                    {user.company.name}
                  </Typography>
                </Box>
              </Box>

              {/* Address */}
              <Box
                display="flex"
                alignItems="center"
                gap={2}
                p={1.5}
                sx={{
                  border: "1px solid rgba(34,197,94,0.3)",
                  borderRadius: "12px",
                  backgroundColor: "#0f172a",
                }}
              >
                <LocationOnIcon sx={{ color: "#22c55e" }} />
                <Box>
                  <Typography sx={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                    ADDRESS
                  </Typography>
                  <Typography sx={{ color: "#fff" }}>
                    {user.address.street}, {user.address.suite},{" "}
                    {user.address.city}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Collapse>
        </Paper>
      ))}
    </Box>
  );
};

export default UserGrid;
