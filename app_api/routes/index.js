const express = require("express"); // Express app
const router = express.Router(); // Router logic
const jwt = require('jsonwebtoken'); // Enable JSON WebTokens

// Method to authenticate our JWT
function authenticateJWT(req, res, next) {
    // console.log('In Middleware');
    const authHeader = req.headers['authorization'];
    // console.log('Auth Header: ' + authHeader);
    if(authHeader == null) {
        console.log('Auth Header Required but NOT PRESENT!');
        return res.sendStatus(401);
    }
    let headers = authHeader.split(' ');
    if(headers.length < 1) {
        console.log('Not enough tokens in Auth Header: ' + headers.length);
        return res.sendStatus(501);
    }
    const token = authHeader.split(' ')[1];
    // console.log('Token: ' + token);
    if(token == null) {
        console.log('Null Bearer Token');
        return res.sendStatus(401);
    }
    const verified = jwt.verify(token, process.env.JWT_SECRET, (err, verified) => {
        if(err) {
            return res.sendStatus(401).json('Token Validation Error!');
        }
        req.auth = verified;
    });
    next();
}

//This is where we import the controllers we will route
const tripsController = require("../controllers/trips");
const authController = require('../controllers/authentication');

router.route('/register').post(authController.register);
router.route('/login').post(authController.login);

// define route for trips endpoint
router
    .route('/trips')
    .get(tripsController.tripsList) //Get Method routes tripList
    .post(authenticateJWT, tripsController.tripsAddTrip); //Post Method Adds a Trip


router
    .route('/trips/:tripCode') 
    .get(tripsController.tripsFindByCode) //Get method Finds a trip by the code
    .put(authenticateJWT, tripsController.tripsUpdateTrip) //Put method updates a trip
    .delete(authenticateJWT, tripsController.tripsDeleteTrip); //Delete method deletes a trip

module.exports = router;