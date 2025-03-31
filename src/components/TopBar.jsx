import * as React from 'react';
import { useState } from 'react';
import IconButton from '@mui/material/IconButton';
import SettingsIcon from '@mui/icons-material/Settings';
import SettingsPanel from './SettingsPanel';



export default function TopBar() {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    const toggleSettings = () => {
        setIsSettingsOpen(!isSettingsOpen);
    };

    return (
        <div className="topbar-container">
            <section className="nav-bar">
                <p>Leonorapp</p>

                <IconButton onClick={toggleSettings}>
                    <SettingsIcon className="icon" />
                </IconButton>
            </section>

            {isSettingsOpen && (
                <SettingsPanel onClose={() => setIsSettingsOpen(false)} />
            )}
        </div>
    );
}
