const express = require("express")
const mongoose = require("mongoose")
const ruta = express.Router()
const cdao = require("../model/coche.models")
const coches = require("../bbdd/coche.bbdd")


const deleteOne = async (req,res) =>{
    try{
        const coche = req.body
        const result = await cdao.findByIdAndDelete(req.params.id)
        if(!result)
            return res.status(404).send("Coche no existe")
    } catch(error){
        console.error("Error en deleteOne de coches", error)
        return res.status(500).json({mensaje:"error inerno "})
    }
}

const upDateOne = async (req,res) =>{
    try{
        if(!mongoose.Types.ObjectID.isValid(req.params.id))
            return res.status(400).send("Id invalido")
        const coche = req.body;
        const cocheActualizado = await cdao.findByIdAndUpdate(req.params.id)
        if(cocheActualizado)
            return res.status(404).send("coche no existe")

        return res.status(200).sen(cocheActualizado)
    } catch(error){
        console.error("Error en upDateOne de coches", error)
        return res.status(500).json({mensaje:"error inerno "})
    }
}



const insertOne = async (req,res) =>{
    try{
        const coche = req.body;
        const cocheNuevo = new cdao(coche);
        const result = await cocheNuevo.save();
        return res.status(201).send(result)
    }
    catch(error){
        console.error("Error en Insert one de coches", error)
        return res.status(500).json({mensaje:"error inerno "})
    }

}


const findByid = async (req,res) => {
    try{
        const result = await cdao.findById(req.params.id);
        return res.status(200).send(result)
    }catch(error){
        return res.status(500).send("Cochee no encintrado")
    }
    
}


const findByPrecioGreaterThan = async (req,res) => {
    const result = await cdao.find({precio: {$gt: req.params.precio}});
    return res.status(200).send(result)
}


const findByMarca = async (req,res) => {
    const result = await cdao.find({marca: req.params.marca});
    return res.status(200).send(result)
}


const findAll = async (req,res) => {
    result = await cdao.find();
    return res.status(200).send(result)
}

const cargaInicial = async (req,res) => {

    cdao.insertMany(coches)
    return res.status(201).send("Carga finalizada")
}


module.exports = {
    cargaInicial,
    findAll,
    findByMarca,
    findByPrecioGreaterThan,
    findByid,
    insertOne,
    upDateOne,
    deleteOne
}