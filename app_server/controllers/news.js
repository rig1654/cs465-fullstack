var fs = require('fs');
var news = JSON.parse(fs.readFileSync('./data/news.json', 'utf8'));

const newsPage = (req, res) => {
    res.render('news', { title: 'News - Travlr Getaways', news });
};

module.exports = { 
    newsPage 
};