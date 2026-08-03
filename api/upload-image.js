import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

const uploadsDir = path.join(process.cwd(), 'public', 'uploads');

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

export default async function handler(req, res) {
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

    const { file, fileName } = req.body;

    if (!file) {
      return res.status(400).json({ error: 'Nenhum arquivo enviado' });
    }

    // Converter base64 para buffer
    const buffer = Buffer.from(file, 'base64');
    
    // Gerar nome único
    const ext = path.extname(fileName);
    const uniqueName = `${uuidv4()}${ext}`;
    const filePath = path.join(uploadsDir, uniqueName);

    // Salvar arquivo
    fs.writeFileSync(filePath, buffer);

    // Retornar URL acessível
    const fileUrl = `/uploads/${uniqueName}`;
    res.status(200).json({ 
      success: true, 
      path: fileUrl,
      message: 'Arquivo enviado com sucesso'
    });
  } catch (error) {
    console.error('Erro ao fazer upload:', error);
    res.status(500).json({ error: error.message });
  }
}