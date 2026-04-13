const mongoose = require('mongoose')
const Trip = require('../models/travlr'); // Regiser model
const Model = mongoose.model('trips');

// GET: /trips - lists all the trips
// Regardless of outocme, response must include HTML status code
// and JSON message to the request client
const tripsList = async(req, res) => {
    const q = await Model
        .find({}) // No filter, return all records
        .exec();
        
    if(!q)
    { // Database returned no data
        return res
                .status(404)
                .json(err);
    } else { // Return resulting trip list
        return res
            .status(200)
            .json(q);
    }
};

// GET: /trips/:tripCode - lists a single trip
// Regardless of outocme, response must include HTML status code
// and JSON message to the request client
const tripsFindByCode = async(req, res) => {
    const q = await Model
        .find({'code' : req.params.tripCode}) // Return single record
        .exec();

        // Uncomment the following line to show results of query
        // on the console
        // console.log(q);
    if(!q)
    { // Database returned no data
        return res
                .status(404)
                .json(err);
    } else { // Return resulting trip list
        return res
            .status(200)
            .json(q);
    }
};

// POST: /trips - Adds a new Trip
// Regardless of outocme, response must include HTML status code
// and JSON message to the request client
const tripsAddTrip = async(req, res) => {
    const newTrip = await Model.create({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    });

    if(!newTrip) {
        return res
            .status(400)
            .json(err);
    } else {
        return res
            .status(201)
            .json(newTrip);
    }
};


// PUT: /trips/:tripCode - Updates a Trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsUpdateTrip = async(req, res) => {
    // Uncomment for debugging
    // console.log(req.params);
    // console.log(req.body);
    const q = await Model
        .findOneAndUpdate(
            { 'code' : req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            }
        )
        .exec();
    if(!q) {
        return res
            .status(400)
            .json({ message: 'Trip not found'});
    } else {
        return res
            .status(201)
            .json(q);
    }
};

// DELETE: /trips/:tripCode - Deletes a Trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client

const tripsDeleteTrip = async(req, res) => {
    const q = await Model
        .findOneAndDelete({'code' : req.params.tripCode})
        .exec();
    if(!q) {
        return res
            .status(400)
            .json({
                message: "Trip not found"
            });
    } else {
        return res
            .status(200)
            .json({
                message: "Trip deleted successfully"
            });
    }
}

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};