import { ButtonBase } from '@mui/material';
import Image from 'next/image';
import React from 'react'

const ProfileAvatar = () => {
  return (
    <ButtonBase sx={{ borderRadius: "999px" }} focusRipple>
      <Image
        className="rounded-full cursor-pointer"
        src="https://pbs.twimg.com/profile_images/1544305803888566272/7uAiIOYR_400x400.jpg"
        alt="My Profile Pic"
        width={35}
        height={35}
        priority
      />
    </ButtonBase>
  );
}

export default ProfileAvatar