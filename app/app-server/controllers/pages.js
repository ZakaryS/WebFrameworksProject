
const request = require('request');
const apiOptions = { server : 'http://localhost:3000' };
if (process.env.NODE_ENV === 'production') { apiOptions.server = 'INSERT RENDER SERVER ADDRESS'; }
const _renderHomepage = (req, res, foods) => { res.render('home', {title: 'Grocery App', foods: foods}); };

const login = (req, res) => {
    res.render('login', { title: "Login Page" });
};
const register = (req, res) => {
    res.render('register', { title: "Register Page" });
};
const home = (req, res) => { request.get({ url: apiOptions.server + '/api/products', json: true }, (err, response, body) => { (!err && response.statusCode === 200) ? _renderHomepage(req, res, body) : res.status(500).send("Error retrieving products."); }) };

module.exports = {
    login,
    register,
    home
};