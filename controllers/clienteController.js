const model = require("../models/clienteModel");

exports.index = (req,res) => {
    const cliente = model.listar();
    res.render("cliente/index", {cliente});
};