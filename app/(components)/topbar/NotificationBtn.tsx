import * as React from "react";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import Badge, { badgeClasses } from "@mui/material/Badge";
import { Bell } from "lucide-react";


const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }
`;

export default function NotificationBtn() {
  return (
    <IconButton>
      <Bell color="#fff" />
      <CartBadge badgeContent={2} color="warning" overlap="circular" />
    </IconButton>
  );
}
