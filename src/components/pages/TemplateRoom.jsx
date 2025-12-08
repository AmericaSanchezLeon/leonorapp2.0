import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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
    const navigate = useNavigate();

    // Check if location.state and room exist
    if (!location.state || !location.state.room) {
        // Redirect to home or show an error message
        // For now, let's just render null or a loading message
        // Or redirect to home
        React.useEffect(() => {
            navigate('/');
        }, [navigate]);
        return null; 
    }

    const { room } = location.state;

    const handleLinkClick = (link) => {
        navigate(`/${link.template}`, { state: { room: room } });
    };

    return (
        <div className={`template-room template-room--${room.color}`}>
            <h1 className='template-room__title'>{room["es-id"]}</h1>
            <div className="template-room__icon">{getIconComponent(room.icon)}</div>
            {room.mascot && <Card mascotName={room.mascot} roomId={room.id} />}
            <div className="template-room__actions">
                {room.link1 && <button className="template-room__button" onClick={() => handleLinkClick(room.link1)}>{room.link1.title_es}</button>}
                {room.link2 && <button className="template-room__button" onClick={() => handleLinkClick(room.link2)}>{room.link2.title_es}</button>}
            </div>
        </div>
    )
}