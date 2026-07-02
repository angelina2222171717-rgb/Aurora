// Prosty serwer proxy do wywołań z frontu; przechowuje klucz w zmiennej środowiskowej
require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch'); // jeżeli używasz Node 18+, możesz użyć global fetch
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json({ limit: '20mb' })); // pozwala na przesyłanie obrazów base64

const EXTERNAL_API_URL = process.env.EXTERNAL_API_URL; // np. https://build.nvidia.com/.... (podmień)
const API_KEY = process.env.NVIDIA_API_KEY; // twój klucz, ustaw w .env

if(!EXTERNAL_API_URL || !API_KEY){
  console.warn('Uwaga: ustaw EXTERNAL_API_URL i NVIDIA_API_KEY w pliku .env');
}

// Serve frontend (umieść index.html w /public)
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/generate-listing', async (req, res) => {
  try{
    const body = req.body;
    if(!body || (!body.description && !body.image_base64)){
      return res.status(400).json({ error: 'Brak danych wejściowych (description lub image_base64)' });
    }

    // Przygotuj payload zgodnie z tym, czego oczekuje zewnętrzne API.
    // Tutaj forwardujemy body dalej jako JSON (dostosuj w razie potrzeby).
    const externalPayload = {
      // przykładowa struktura; podmień zgodnie z dokumentacją NVIDIA
      input: {
        text: body.description || '',
        image_base64: body.image_base64 || null
      }
    };

    const response = await fetch(EXTERNAL_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}` // zmień jeśli wymagany inny nagłówek/auth
      },
      body: JSON.stringify(externalPayload),
      // opcjonalnie: timeout, etc.
    });

    const data = await response.text(); // czasem API zwraca tekst z JSON-em w środku
    // spróbuj sparsować JSON, ale zwracaj surowy tekst jeśli nie można
    try{
      const parsed = JSON.parse(data);
      if(!response.ok) return res.status(502).json({ error: 'Błąd zewnętrznego API', details: parsed });
      return res.json(parsed);
    }catch(e){
      if(!response.ok) return res.status(502).send(data);
      return res.send(data);
    }
  }catch(err){
    console.error('Server error:', err);
    res.status(500).json({ error: 'Błąd serwera', message: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server uruchomiony na porcie ${PORT}`);
});
