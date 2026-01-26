const express = require("express")
//const mongoose = require("mongoose")
const ruta = express.Router()
const vdao = require("../model/venta.models");
const cdao = require("../model/coche.models");
const udao = require("../model/usuario.model");
//const usuarios = require("../bbdd/usuarios.bbdd")

class VentaController{

    async registro(req,res){
        try{
            const usuarioVenta = await udao.findById(req.body.idUsuario); 
            if(!usuarioVenta)
                return res.status(404).send("usuario no existe");

            const cocheVenta = await cdao.findById(req.body.idCoche);
            if(!cocheVenta)
                return res.status(404).send("Coche no existe");

            if(cocheVenta.isVendido)
                return res.status(400).send("Este coche esta vendido")
            const ventaNueva = new vdao({
                idUsuario: usuarioVenta._id,
                idCoche : cocheVenta._id,
                precio: req.body.precio
            });

            const resultVenta = await ventaNueva.save();
            cocheVenta.isVendido = true;
            const resultCoche = await cocheVenta.save();
            return res.status(201).json({mensaje: "Venta registrada",resultVenta})
        }
        catch(err){
            console.error("Error en registro en venta", err)
            res.status(500).json({mensaje: "error interno "})

        }

    }
}



module.exports = new VentaController();
