const express = require('express');
const router = express.Router();

const AuthenticationMiddleware = require('../middleware/Authentication');

router.use(AuthenticationMiddleware);

//GET all Notes
router.get('/', async (req, res) => {
    res.json({message: 'All Notes!'});
});

//GET by ID
router.get('/:id', async (req, res) => {
    res.json({message: 'Single Notes!'});
});

//POST
router.post('/', async (req, res) => {
    res.json({message: 'Note Created!'});
});

//Patch
router.patch('/:id', async (req, res) => {
    res.json({message:'Note Updated!'});
});

//DELETE
router.delete("/:id", (req, res) => {
  res.json({ message: "Note Deleted!" });
});

module.exports = router;