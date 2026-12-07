const torpekService = require('../services/torpek.services.js');

const getAllTorpekTable = async (req, res) => {
    try {
        const torpek = await torpekService.getAll();
        res.render('public/index', { torpek });
    } catch (error) {
        console.error(error);
        res.status(500).json( 'Hiba történt a törpék lekérdezése során' );
    }
}

const getNewTorpeForm = (req, res) => {
    const torpe = {}
    res.render('public/torpeform', { torpe, mode: 'new' });
}

const getEditTorpeForm = async (req, res) => {
    const torpe = await torpekService.getById(req.params.id);
    res.render('public/torpeform', { torpe, mode: 'edit' });
}

const deleteTorpeForm = async (req, res) => {
    const torpe = await torpekService.getById(req.params.id);
    res.render('public/torpeform', { torpe, mode: 'delete' });
}

const createTorpe = async (req, res) => {
    const torpe = {
        nev: req.body.nev,
        klan: req.body.klan,
        nem: req.body.nem,
        suly: req.body.suly,
        magassag: req.body.magassag
    }

    try{
        await torpekService.insert(torpe);
        res.redirect('/');
    } catch(error){
        console.error(error);
        res.status(500).json({ error: 'Hiba történt a törpe létrehozása során' });
    }
}

const updateTorpe = async (req, res) => {
    
    const torpe = {
        nev: req.body.nev,
        klan: req.body.klan,
        nem: req.body.nem,
        suly: req.body.suly,
        magassag: req.body.magassag
    }

    await torpekService.update(req.params.id, torpe);
    res.redirect('/')
}

const deleteTorpe = async (req, res) => {
    await torpekService.remove(req.params.id);
    res.redirect('/')
}


module.exports = {
    getAllTorpekTable,
    getNewTorpeForm,
    getEditTorpeForm,
    deleteTorpeForm,
    createTorpe,
    updateTorpe,
    deleteTorpe
}