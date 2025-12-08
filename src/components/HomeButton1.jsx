import * as React from 'react';
import image from '../assets/img/room-icons/icono-biblioteca-libro.png';
import hoverImage from '../assets/img/room-icons-svg/icono-hover-biblioteca-libro.png';

export default function HomeButton1() {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <>
            <img
                className="btn__image"
                src={isHovered ? hoverImage : image}
                alt=""
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            />
        </>
    )
}
