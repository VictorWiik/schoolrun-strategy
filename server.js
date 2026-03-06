const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// Serve arquivos estáticos da pasta /public
app.use(express.static(path.join(__dirname, 'public')));

// Rota raiz → página principal da estratégia
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'SchoolRun_Visual.html'));
});

// Rota de instalação
app.get('/install', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'SchoolRun_InstallGuide.html'));
});

app.listen(PORT, () => {
  console.log(`✅ School Run Strategy rodando na porta ${PORT}`);
});
