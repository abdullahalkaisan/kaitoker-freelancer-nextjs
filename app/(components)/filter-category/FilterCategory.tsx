"use client"
import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import Image from "next/image";
export default function FilterCategory() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };


  const filterCategories = [
    {
      index: 0,
      label: `All (0)`,
      icon: "https://img.icons8.com/color/48/repeat.png",
    },
    {
      index: 1,
      label: `Web development (0)`,
      icon: "https://img.icons8.com/color/48/web.png",
    },
    {
      index: 4,
      label: `Android/IOS (0)`,
      icon: "https://img.icons8.com/color/48/smartphone.png",
    },
    {
      index: 4,
      label: `UI/UX Design (0)`,
      icon: "https://img.icons8.com/color/48/vector.png",
    },
    {
      index: 2,
      label: `Video editing (0)`,
      icon: "https://img.icons8.com/color/48/video-trimming.png",
    },
    {
      index: 3,
      label: `Graphics design (0)`,
      icon: "https://img.icons8.com/color/48/paint-palette.png",
    },
    {
      index: 6,
      label: `Digital Marketing (0)`,
      icon: "https://img.icons8.com/color/48/speaker_1.png",
    },
    {
      index: 5,
      label: `SEO & SEM (0)`,
      icon: "https://img.icons8.com/color/48/positive-dynamic.png",
    },
    {
      index: 5,
      label: `Voiceover (0)`,
      icon: "https://img.icons8.com/color/48/microphone.png",
    },
    {
      index: 5,
      label: `Writing & Translation (0)`,
      icon: "https://img.icons8.com/color/48/pencil-tip.png",
    },
  ];


  return (
    <Box sx={{ width: 1, bgcolor: "background.paper" }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="scrollable auto tabs example"
        TabIndicatorProps={{
          style: {
            backgroundColor: "black",
          },
        }}
      >
        {filterCategories.map((item, index)=>{return (
          <Tab
            key={index}
            sx={{
              textTransform: "none",
              "&.Mui-selected": {
                color: "#000",
              },
            }}
            iconPosition="start"
            icon={<Image alt="icon" width={24} height={24} src={item.icon} />}
            label={item.label}
          />
        );})}


      </Tabs>
    </Box>
  );
}
