import * as React from 'react';
import { useLocation } from 'react-router-dom';
import Card from '../Card.jsx';
import * as Icons from "@mui/icons-material";

const getIconComponent = (iconName) => {
    if (Icons[iconName]) {
        const IconComponent = Icons[iconName];
        return <IconComponent fontSize="large" />;
    }
    return null;
};

export default function Room() {
    const location = useLocation();
    const { room } = location.state;

    return (
        <div className={`room-container ${room.color}`}>
          <h1 className='room__title'>{room["es-id"]}</h1>
          {getIconComponent(room.icon)}
        <Card mascotName={room.mascot} roomId={room.id} />
        </div>
    )
}