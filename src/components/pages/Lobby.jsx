import * as React from 'react';
import Card from '../Card';

export default function Lobby() {
    return (
        <section className="home">
            Bienvenido a la casa estudio Leonora Carrington
            <Card mascotName="mascotas_yeti" roomId="home" />
        </section>
    )
}