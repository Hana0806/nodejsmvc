// file system fs -> responsavel pelo CRUD em arquivos
const fs = require("fs");

// possibilita enxergar o caminho do json
const path = require("path");

// caminho json
const caminho = path.join(__dirname, "../data/fornecedor.json");

function lerDados() {
    const dados = fs.readFileSync(caminho);
    return JSON.parse(dados);
}

function listar() {
    return lerDados();
}

module.exports = {
    listar
};