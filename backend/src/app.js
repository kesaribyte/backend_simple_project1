const express = require('express');
const multer = require('multer');
const {uploadImage} = require('./services/storage.service');
const postmodle = require('./model/post.model');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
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

app.get('/posts', async (req,res)=> {

    const posts = await postmodle.find({});

    return res.status(200).json({
        message: 'posts fetched successfully',
        posts: posts
    })

})

module.exports = app;