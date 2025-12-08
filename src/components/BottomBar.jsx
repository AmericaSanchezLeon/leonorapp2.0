import * as React from "react";
import { useNavigate, useLocation } from 'react-router-dom';
import * as Icons from "@mui/icons-material";
import roomData from "../data/roomData.json";

const getIconComponent = (iconName, sx) => {
  if (Icons[iconName]) {
    const IconComponent = Icons[iconName];
    return <IconComponent fontSize="large" sx={sx} />;
  }
  return null;
};

export default function BottomBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (room) => {
    if (room.id === 'home') {
      navigate('/lobby');
    } else {
      navigate('/template-room', { state: { room } });
    }
  };

  // Determine the active room ID from the location state or path
  const activeRoomId = location.state?.room?.id || (location.pathname === '/lobby' ? 'home' : null);

  return (
    <section className="bottom-bar">
      {roomData.map((room, index) => {
        const isActive = room.id === activeRoomId;
        // Find the active room's color from roomData, default to a fallback color if not found
        const activeRoom = roomData.find(r => r.id === activeRoomId);
        const activeColor = activeRoom ? `var(--${activeRoom.color})` : 'inherit';
        const buttonClassName = `bottom-bar__button ${isActive ? 'bottom-bar__button--active' : ''}`;

        return (
          <button
            key={index}
            onClick={() => handleClick(room)}
            className={buttonClassName}
          >
            {getIconComponent(room.icon, { color: isActive ? activeColor : 'inherit' })}
          </button>
        );
      })}
    </section>
  );
}
