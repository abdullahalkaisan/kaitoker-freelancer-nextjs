import {Button} from '@mui/material';
import React from 'react'

const MoneyPopBtn = () => {
  return (
    <Button
      color="warning"
      sx={{
        borderRadius: 6,
        fontWeight: "bold",
        color: "orange",
        // backgroundColor: "#FFA50020",
        backgroundColor: "#202020",
        fontSize: "16px",
        paddingX: "20px",
      }}
      // variant="outlined"
    >
      ৳310,756
    </Button>
  );
};

export default MoneyPopBtn;