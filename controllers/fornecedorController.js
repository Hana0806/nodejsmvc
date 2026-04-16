const model = require("../models/fornecedorModel");

exports.index = (req,res) => {
    const fornecedor = model.listar();
    res.render("fornecedor/index", {fornecedor});
};