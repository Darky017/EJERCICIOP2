const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;
const SWAPI_BASE = 'https://swapi.py4e.com/api';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// Proxy: GET /api/people/:id
app.get('/api/people/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`${SWAPI_BASE}/people/${id}/`, {
      timeout: 10000,
    });
    res.json(response.data);
  } catch (err) {
    if (err.response && err.response.status === 404) {
      return res.status(404).json({ error: 'Personaje no encontrado', code: 'NOT_FOUND' });
    }
    if (err.code === 'ECONNABORTED') {
      return res.status(504).json({ error: 'La API no respondió a tiempo', code: 'TIMEOUT' });
    }
    res.status(err.response?.status || 500).json({
      error: err.response?.data?.detail || 'Error al consultar el personaje',
      code: 'API_ERROR',
    });
  }
});

// SPA: enviar index.html para cualquier ruta no API
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
  }
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
