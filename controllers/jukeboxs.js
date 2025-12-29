const Jukebox = require('../models/jukebox')
const express = require('express')
const router = express.Router()

router.get('/', async (req,res)=>{
    try {
        const allJukeboxs = await Jukebox.find()
        res.status(200).json(allJukeboxs)
    } catch (err) {
        console.error('Ran into an error' + err)
        res.status(500).json({error: "Failed to get ALL"})
    }
})

router.post('/', async (req,res)=>{
    try {
        const newJukebox = await Jukebox.create(req.body)
        res.status(201).json(newJukebox)
    } catch (err) {
        console.error('Ran into an error' + err)
        res.status(500).json({error: "Failed to create"})
    }
})

router.get('/:id', async (req,res)=>{
    try {
        const {id} = req.params
        const oneJukebox = await Jukebox.findById(id)
        if (!oneJukebox) {
            res.status(404).json({err: 'track Not Found'})
        } else {
            res.status(200).json(oneJukebox)
        }
    } catch (err) {
        console.error('Ran into an error' + err)
        res.status(500).json({error: "Failed to get"})
    }
})

router.delete('/:id', async (req,res)=>{
    try {
        const {id} = req.params
        const oneJuckbox = await Jukebox.findByIdAndDelete(id)
        if (!oneJuckbox) {
            res.status(404).json({err: 'track Not Found'})
        } else {
            res.status(200).json({message: "Deleted"})
        }
    } catch (err) {
        console.error('Ran into an error' + err)
        res.status(500).json({error: "Failed to delete"})
    }
})

router.put('/:id', async (req,res)=>{
    try {
        const {id} = req.params
        const oneJukebox = await Jukebox.findByIdAndUpdate(id, req.body, {new: true})
        if (!oneJukebox) {
            res.status(404).json({err: 'track Not Found'})
        } else {
            res.status(200).json({oneJukebox})
        }
    } catch (err) {
        console.error('Ran into an error' + err)
        res.status(500).json({error: "Failed to update"})
    }
})


module.exports = router;