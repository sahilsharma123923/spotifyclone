const musicModel = require('../models/music.model');
const albumModel=require('../models/album.model')
const { uploadFile } = require('../services/storage.service');
const jwt = require('jsonwebtoken');

async function createMusic(req, res) {
   
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        const file = req.file;

        if (!file) {
            return res.status(400).json({
                message: "Music file is required"
            });
        }

        const result = await uploadFile(file.buffer.toString('base64'));

        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id
        });

        res.status(201).json({
            message: "Music created successfully",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist
            }
        });
}
async function createAlbum(req,res){
    
        const { title , musics } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Title is required"
            });
        }
        const album = await albumModel.create({
            title,
            musics,
            artist: req.user.id
        });

        res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics:album.musics
            }
        });

   

}

async function getAllMusics(req,res){
    const musics=await musicModel.find()
    .limit(1)
    .populate("artist","username email");

    res.status(201).json({
        message:"Music fetched successfully",
        musics:musics
    })
}
async function getAllAlbums(req,res) {

    const albums=await albumModel.find().select("title artist").populate("artist","username email")
    
    res.status(201).json({
        message:"Album fetched successfully",
        albums:albums
    });
}

module.exports = { createMusic , createAlbum , getAllMusics ,  getAllAlbums};