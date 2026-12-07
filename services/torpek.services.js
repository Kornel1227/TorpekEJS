const db = require('../config/database.js');

const getAll = () => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM torpek', (err, rows) => {
            if (err) reject(err);
            resolve(rows);
        });
    });
};

const getById = (id) => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM torpek WHERE id = ?', [id], (err, rows) => {
            if (err) reject(err);
            resolve(rows[0]);
        });
    });
}

const insert = (torp) => {
    return new Promise((resolve, reject) => {
        const { nev, klan, nem, suly, magassag } = torp;
        db.query('INSERT INTO torpek (nev, klan, nem, suly, magassag) VALUES (?, ?, ?, ?, ?)', [nev, klan, nem, suly, magassag], (err, result) => {
            if (err) reject(err);
            resolve(result);
        });
    });
}

const update = (id,torp) => {
    return new Promise((resolve, reject) => {
        const { nev, klan, nem, suly, magassag } = torp;
        db.query('UPDATE torpek SET nev = ?, klan = ?, nem = ?, suly = ?, magassag = ? WHERE id = ?', [nev, klan, nem, suly, magassag, id], (err, result) => {
            if (err) reject(err);
            resolve(result);
        });
    });
}

const remove = (id) => {
    return new Promise((resolve, reject) => {
        db.query('DELETE FROM torpek WHERE id = ?', [id], (err, results) => {
            if (err) reject(err);
            resolve(results);
        });
    });
}

module.exports = {
    getAll,
    getById,
    insert,
    update,
    remove
};