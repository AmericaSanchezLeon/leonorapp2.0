import * as React from "react";
import * as Icons from "@mui/icons-material";
import roomData from "../data/roomData.json";

const getIconComponent = (iconName) => {
  if (Icons[iconName]) {
    const IconComponent = Icons[iconName];
    return <IconComponent fontSize="large" />;
  }
  return null;
};

export default function BottomBar() {

  const handleClick = (room) => {
    changeRoom(room);
  };

  return (
    <section className="bottom-bar"
    >
      {roomData.map((room, index) => (
        <button
          key={index}
          onClick={() => handleClick(room)}
        >
          {getIconComponent(room.icon)}
        </button>
      ))}
    </section>
  );
}
