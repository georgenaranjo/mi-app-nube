const express = require('express');
const multer = require('multer');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const upload = multer({ storage: multer.memoryStorage() });


const SUPABASE_URL = 'https://ppmzivntuxrrdwbnsuxq.supabase.co'; 
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwbXppdm50dXhycmR3Ym5zdXhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyODQ1NTQsImV4cCI6MjA5Njg2MDU1NH0.g3Ny4iEbbgoibBqwsx82U24vduj5n-7i8gV4e3C20Mc'; 
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);


app.use(express.static('public'));


app.post('/upload', upload.single('archivo'), async (req, res) => {
    if (!req.file) return res.status(400).send('Por favor, selecciona un archivo.');

    const file = req.file;
  
    const nombreUnico = `${Date.now()}-${file.originalname}`;

    // Subida segura y cifrada a Supabase
    const { data, error } = await supabase.storage
        .from('archivos-seguros')
        .upload(nombreUnico, file.buffer, {
            contentType: file.mimetype,
            upsert: false
        });

    if (error) {
        console.error(error);
        return res.status(500).send('Hubo un error al subir el archivo a la nube.');
    }

    res.send(`<h3>¡Éxito! El archivo "${file.originalname}" fue cifrado y guardado de forma segura en la nube.</h3><a href="/">Volver a subir otro</a>`);
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor encendido en el puerto ${PORT}`));