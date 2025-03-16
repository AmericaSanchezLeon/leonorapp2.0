import * as React from "react";
import * as Icons from "@mui/icons-material";
import { BottomNavigation, BottomNavigationAction } from "@mui/material";
import roomData from "../data/roomData.json";

 const getIconComponent = (iconName) => {
  if (!iconName) return null;
  const IconComponent = Icons[iconName];
  if (IconComponent) {
    return <IconComponent />;
  }
  return null;
}
export default function BottomBar({ currentRoom, changeRoom }) {
  const [value, setValue] = React.useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
    const newRoom = roomData[newValue]
    changeRoom(newRoom);
  };
  return (
    <>
      <BottomNavigation
        value={value}
        onChange={handleChange}
        showLabels
        sx={{ width: "100%", position: "fixed", bottom: 0 }}
      >
        {roomData.map((room, index) => {
          return (
            <BottomNavigationAction
            
              style={{ color: "black" }}
              
              
              
              
            key={index}
            label={room["es-id"]}
            icon={getIconComponent(room.icon)}
            onClick={() => navigate({ to: `/room/${room["es-id"]}`})}
          />
        )})}
      </BottomNavigation>
    </>
  );
}


