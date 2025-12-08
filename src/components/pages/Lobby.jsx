import * as React from 'react';
import Card from '../Card';

export default function Lobby() {
    return (
        <section className="lobby">
            <h1 className="lobby__title">Bienvenido a la casa estudio Leonora Carrington</h1>
            <Card mascotName="mascotas_yeti" roomId="home" />
        </section>
    )
}