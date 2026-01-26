const express = require("express")
const mongoose = require("mongoose")
const ruta = express.Router()
const udao = require("../model/usuario.model")
const usuarios = require("../bbdd/usuarios.bbdd")

class UsuarioController{

    async registro(req,res){
        try{
            const usuarios = req.body;
            const usuarioNuevo = new udao(usuario);
            const result = await usuarioNuevo.save();
            return res.status(200).send(result)
        }
        catch(err){
            console.error("Error en registro", err)
            res.status(500).json({mensaje: "error interno "})
        
        }

    }

    async findByUsernameAndPassword(req,res){
        const result = await udao.findOne({username: req.body.username, password: req.body.password});
        if(!result){
            return res.status(404).send("Usuario o password incorrrectos")

        }return res.status(200).send(result)


    }

    async findByid (req,res) {
        try{
            const result = await udao.findById(req.params.id);
            if(!result){
                return res.status(404).send("Usuario no exixtente ")

            }return res.status(200).send(result)

        }catch(err){
            console.error("Error en findByid de usuarios", err)
            return res.status(500).json({mensaje: "Error general "})
        }
        
    }
    

    async cargaInicial(req,res){
        try{
            await udao.insertMany(usuarios)
            return res.status(201).send("carga finalizada")
        }catch(err){
            console.error("Error en cargainicial de usuarios", err)
            return res.status(500).json({mensaje: "Error general, ver consola "})
        }
        
    }
}

module.exports = new UsuarioController();