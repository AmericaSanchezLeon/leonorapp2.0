import React, { useState } from 'react';
import '../styles/Components/_card.scss';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

// Explicit imports for each mascot image
import minotaura from '../assets/img/mascotas/mascotas_minotaura.svg';
import monseur from '../assets/img/mascotas/mascotas_monseur.svg';
import ramona from '../assets/img/mascotas/mascotas_ramona.svg';
import yeti from '../assets/img/mascotas/mascotas_yeti.svg';

// Import mascot text data
import mascotData from '../data/mascotData.json';

// Map mascot names to their imported image variables
const mascotMap = {
  'mascotas_minotaura': minotaura,
  'mascotas_monseur': monseur,
  'mascotas_ramona': ramona,
  'mascotas_yeti': yeti,
};

export default function Card({ mascotName, roomId }) {
    const [textIndex, setTextIndex] = useState(0);

    // Dynamically load texts based on roomId and mascotName
    const allMascotTexts = mascotData[roomId]?.[mascotName];
    const texts = allMascotTexts ? allMascotTexts.map(item => item.es) : ["No text available."];

    // Get the correct image source from the map
    const currentMascotImage = mascotMap[mascotName];

    const handleNextText = () => {
        setTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    };

    return (
        <div className="card">
            {/* Left Side */}
            <div className="card__left" onClick={handleNextText}>
                <p className="card__text">
                    {texts[textIndex]}
                </p>
                <div className="card__tap-indicator">
                    {texts.map((_, index) => (
                        <span
                            key={index}
                            className={`card__tap-dot ${index === textIndex ? 'card__tap-dot--active' : ''}`}>
                        </span>
                    ))}
                </div>
                 <div className="card__tap-prompt">
                    <ChevronRightIcon />
                </div>
            </div>

            {/* Right Side */}
            <div className="card__right">
                <img
                    className="card__image"
                    src={currentMascotImage} // Use the currentMascotImage
                    alt="Illustration for the card"
                />
            </div>
        </div>
    );
}