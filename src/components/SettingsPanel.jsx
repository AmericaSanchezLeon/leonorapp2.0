import * as React from 'react';
import { Paper, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';


export default function SettingsPanel({ onClose }) {
  return (
    <Paper className="settings-panel" sx={{ p: 2, width: 300 }}>
      <div>
        <h2>Settings</h2>
        <IconButton onClick={onClose} >
            <CloseIcon />
        </IconButton>

<div>
  Languaje
</div>

<div>
  Color mode
</div>

      </div>
    </Paper>
  );
}