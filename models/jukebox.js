const mongoose = require('mongoose')

const juckboxSchema = mongoose.Schema({

    title:{
        type: String,
        required: true
    },
    artist:{
        type:String,
        required: true
    }

})

const Jukebox = mongoose.model('Jukebox', juckboxSchema)

module.exports = Jukebox