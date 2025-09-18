"use client"

import { Button, ButtonBase, Chip, IconButton, Typography } from '@mui/material';
import { Clock10, Star, MessageCircleMore, Brain } from "lucide-react";
import Image from 'next/image'
import React from 'react'
import { styled } from "@mui/material/styles";
import Badge, { badgeClasses } from "@mui/material/Badge";


const AvatarBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    height: 18px;
    width: 18px;
    border:4px solid white;
    background: #61d161;
    top: 20px;
    right: 5px;
    border-radius:7px;
  }
`;


const FreelancerCard = () => {
  return (
    <div className="w-[60%] p-3 m-3 border-bottom-1 ">
      <div className="flex items-start gap-3">
        <ButtonBase sx={{ borderRadius: "999px" }} focusRipple>
          <Image
            className="rounded-full"
            height={80}
            width={80}
            alt="Profile picture"
            src={
              "https://www.upwork.com/profile-portraits/c1zGdzcBRDQ1fnO207bURCeZ6Yixe4PsH24CsFklFxcGqxktoQlbOckaeQ9zGA06kH"
            }
          />
          <AvatarBadge variant="dot" badgeContent={1} color="success" />
        </ButtonBase>

        <div className="flex flex-col">
          <div className="flex flex-wrap">
            <div className="flex flex-col">
              <Typography
                sx={{
                  "&:hover": { textDecoration: "underline", cursor: "pointer" },
                  width: "fit-content",
                }}
                variant="h6"
                gutterBottom
              >
                Iskuhi H
              </Typography>
              <Typography
                color="#777"
                sx={{ marginTop: "-12px" }}
                variant="subtitle1"
                gutterBottom
              >
                MERN stack developer
              </Typography>
            </div>
            <div className="flex items-center gap-2 mx-3">
              <div>
                <IconButton aria-label="delete">
                  <MessageCircleMore />
                </IconButton>
              </div>
              <Button
                sx={{
                  borderRadius: 999,
                  textTransform: "none",
                  backgroundColor: "#333",
                }}
                variant="contained"
                size="small"
              >
                Hire
              </Button>
            </div>
          </div>

          <Typography
            variant="subtitle2"
            gutterBottom
            sx={{ display: "block" }}
          >
            <div className="flex items-center gap-2 text-gray-500">
              <div className="flex items-center text-orange-600">
                <Star size={14} style={{ marginRight: 2 }} />
                4.5
              </div>
              <div className="text-green-600">৳10K+ earned</div>
              <div className="flex items-center ">
                <Brain size={14} style={{ marginRight: 2 }} />6y
              </div>
              <div className="flex items-center ">
                {/* <Clock10 size={14} style={{ marginRight: 2 }} />  */}
                ৳200/hr
              </div>
            </div>
          </Typography>
        </div>
      </div>

      <div className="w-full flex flex-wrap gap-2 my-3">
        <Chip size="small" onClick={() => {}} label="Javascript" />
        <Chip size="small" onClick={() => {}} label="React" />
        <Chip size="small" onClick={() => {}} label="Web development" />
        <Chip size="small" onClick={() => {}} label="Python" />
        <Chip size="small" onClick={() => {}} label="Graphic design" />
        <Chip size="small" onClick={() => {}} label="Video editing" />
        <Chip size="small" onClick={() => {}} label="Video editing" />
      </div>

      <Typography sx={{ color: "#777" }} variant="body1" gutterBottom>
        body2. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos
        blanditiis tenetur unde suscipit, quam beatae rerum inventore
        consectetur, neque doloribus, cupiditate numquam dignissimos laborum
        fugiat deleniti? Eum quasi quidem quibusdam.
      </Typography>
    </div>
  );
}

export default FreelancerCard