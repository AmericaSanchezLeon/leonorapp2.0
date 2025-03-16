import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import SettingsIcon from '@mui/icons-material/Settings';



export default function TopBar() {

    return (
        <section className="nav-bar">
              <p>Leonorapp</p>

            <IconButton>
                <SettingsIcon className="icon"/>
            </IconButton>
        </section>
    );
}

