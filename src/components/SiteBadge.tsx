import { Chip, Menu, MenuItem } from "@mui/material";
import { useState, type MouseEvent } from "react";
import { useNavigate } from "react-router";
import type { SiteLink } from "../sites/useSiteUpLinks";

type Props = {
  // City (franchise site) or country name (country site)
  label: string;
  links: SiteLink[];
};

// "Brașov" next to the logo; opens links to the other cities and the global site
const SiteBadge = ({ label, links }: Props) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const navigate = useNavigate();

  const goTo = (path: string) => {
    setAnchorEl(null);
    navigate(path);
  };

  return (
    <>
      <Chip
        label={label}
        onClick={(event: MouseEvent<HTMLElement>) =>
          setAnchorEl(event.currentTarget)
        }
        sx={{
          marginTop: "25px",
          fontWeight: 700,
          fontSize: "15px",
          color: "white",
          bgcolor: "nextColors.green",
          "&:hover": { bgcolor: "nextColors.green", opacity: 0.85 },
        }}
      />
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        {links.map((link) => (
          <MenuItem key={link.path} onClick={() => goTo(link.path)}>
            {link.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default SiteBadge;
