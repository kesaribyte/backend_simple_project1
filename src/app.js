const express = require('express');
const multer = require('multer');
const {uploadImage} = require('./services/storage.service');
const postmodle = require('./model/post.model');

const app = express();

const upload = multer({storage: multer.memoryStorage()});


app.post('/create-post',upload.single('image'), async (req, res) => {

    console.log(req.body);
    console.log(req.file);
    
    const result = await uploadImage(req.file.buffer);

    const post = await postmodle.create({
        image: result,
        caption: req.body.caption 
    });

    return res.status(201).json({
        message: 'post created successfully',
        post: post
    })
})



module.exports = app;
