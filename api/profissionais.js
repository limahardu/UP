const fs = require('fs');
const path = require('path');

const dataPath = path.join(process.cwd(), 'data', 'profissionais.json');

module.exports = async function handler(req, res) {
  // Habilitar CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    if (req.method === 'GET') {
      // Ler dados
      if (!fs.existsSync(dataPath)) {
        return res.status(200).json({ profissionais: [] });
      }
      const data = fs.readFileSync(dataPath, 'utf-8');
      res.status(200).json(JSON.parse(data));
    } 
    else if (req.method === 'POST') {
      // Salvar dados
      const jsonData = req.body;
      
      // Garantir que o diretório existe
      const dir = path.dirname(dataPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      
      fs.writeFileSync(dataPath, JSON.stringify(jsonData, null, 2), 'utf-8');
      res.status(200).json({ success: true, message: 'Dados salvos com sucesso' });
    }
    else {
      res.status(405).json({ error: 'Método não permitido' });
    }
  } catch (error) {
    console.error('Erro:', error);
    res.status(500).json({ error: error.message });
  }
};