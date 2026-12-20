const mongoose = require('mongoose');


const postSchema = new mongoose.Schema({
    image: "string",
    caption: "string",
})

postmodel = mongoose.model('postmodel', postSchema);

module.exports = postmodel;

