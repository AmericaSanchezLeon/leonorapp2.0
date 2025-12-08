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

    let texts = [];
    let adjustedRoomId = roomId;

    if (roomId === 'home') {
        adjustedRoomId = 'lobby';
    }

    const mascotKey = mascotName ? mascotName.replace('mascotas_', '') : '';

    if (mascotData[adjustedRoomId]) {
        if (Array.isArray(mascotData[adjustedRoomId])) {
            texts = mascotData[adjustedRoomId].map(item => item.es);
        } else if (typeof mascotData[adjustedRoomId] === 'object') {
            let textData;
            if (adjustedRoomId === 'biblioteca') {
                textData = mascotData.biblioteca.hija_minotauro;
            } else {
                textData = mascotData[adjustedRoomId][mascotKey];
            }

            if (textData && Array.isArray(textData)) {
                texts = textData.map(item => item.es);
            }
        }
    }

    // Fallback if no texts are found
    if (texts.length === 0) {
        texts = ["No text available."];
    }

    const currentMascotImage = mascotMap[mascotName];

    const handleNextText = () => {
        setTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    };

    return (
        <div className="card">
            <div className="card__left-side" onClick={handleNextText}>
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

            <div className="card__right-side">
                {currentMascotImage && (
                    <div className="card__mascot-image-container">
                        <img
                            className="card__mascot-image"
                            src={currentMascotImage}
                            alt="Illustration for the card"
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
