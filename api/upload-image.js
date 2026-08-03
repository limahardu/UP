const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const busboy = require('busboy');

const uploadsDir = path.join(process.cwd(), 'uploads');

async function handler(req, res) {
  // Habilitar CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  try {
    // Garantir que o diretório existe
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const bb = busboy({ headers: req.headers });
    let fileName = '';
    let fileBuffer = Buffer.alloc(0);

    bb.on('file', (fieldname, file, info) => {
      if (fieldname !== 'image') return;
      
      fileName = info.filename;
      const chunks = [];

      file.on('data', (data) => {
        chunks.push(data);
      });

      file.on('end', () => {
        fileBuffer = Buffer.concat(chunks);
      });
    });

    bb.on('close', () => {
      if (!fileName || fileBuffer.length === 0) {
        return res.status(400).json({ error: 'Nenhum arquivo enviado' });
      }

      try {
        // Gerar nome único
        const ext = path.extname(fileName);
        const uniqueName = `${uuidv4()}${ext}`;
        const filePath = path.join(uploadsDir, uniqueName);

        // Salvar arquivo
        fs.writeFileSync(filePath, fileBuffer);

        // Retornar URL acessível
        const fileUrl = `/uploads/${uniqueName}`;
        res.status(200).json({ 
          success: true, 
          path: fileUrl,
          message: 'Arquivo enviado com sucesso'
        });
      } catch (error) {
        console.error('Erro ao salvar arquivo:', error);
        res.status(500).json({ error: error.message });
      }
    });

    req.pipe(bb);
  } catch (error) {
    console.error('Erro:', error);
    res.status(500).json({ error: error.message });
  }
}

module.exports = handler;