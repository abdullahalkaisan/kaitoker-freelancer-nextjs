import * as React from "react";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import Badge, { badgeClasses } from "@mui/material/Badge";
import { MessageCircleMore } from "lucide-react";


const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }
`;

export default function MessageBtn() {
  return (
    <IconButton>
      <MessageCircleMore color="#fff" />

      <CartBadge badgeContent={2} color="warning" overlap="circular" />
      
    </IconButton>
  );
}
