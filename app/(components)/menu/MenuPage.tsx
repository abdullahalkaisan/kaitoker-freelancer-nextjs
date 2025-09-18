"use client";
import { useSetupStore } from "@/app/lib/store/useSetupStore";
import { Tab, Tabs } from "@mui/material";
import {
  BriefcaseBusiness,
  CircleDollarSign,
  ShieldUser,
  User,
} from "lucide-react";
import React from "react";
const MenuPage = () => {
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      "aria-controls": `simple-tabpanel-${index}`,
    };
  }

  const { isClient } = useSetupStore();


  const clientMenu = [
    {
      index: 0,
      label: `Jobs`,
      icon: <CircleDollarSign />,
    },
    {
      index: 1,
      label: `Gigs`,
      icon: <BriefcaseBusiness />,
    },
    {
      index: 2,
      label: `Freelancers`,
      icon: <User />,
    },
  ];


  const freelancerMenu = [
    {
      index: 0,
      label: `Jobs`,
      icon: <CircleDollarSign />,
    },
    {
      index: 1,
      label: `Clients`,
      icon: <ShieldUser />,
    },
  ];



  const menuTabs = isClient ? clientMenu : freelancerMenu;
  





  return (
    <div className="bg-black text-white px-4">
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="basic tabs example"
        TabIndicatorProps={{
          style: {
            backgroundColor: "orange",
          },
        }}
      >
        {menuTabs.map((item, index) => {
          return (
            <Tab
              key={index}
              sx={{
                textTransform: "none",
                color: "#fff",
                "&.Mui-selected": {
                  color: "orange",
                },
              }}
              iconPosition="start"
              icon={item.icon}
              label={item.label}
              {...a11yProps(item.index)}
            />
          );
        })}
      </Tabs>
    </div>
  );
};

export default MenuPage;
