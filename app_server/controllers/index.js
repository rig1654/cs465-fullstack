var fs = require('fs');
var posts = JSON.parse(fs.readFileSync('./data/posts.json', 'utf8'));

const index = (req, res) => {
    res.render('index', { title: 'Travlr Getaways', posts });
};

module.exports = {
    index
}