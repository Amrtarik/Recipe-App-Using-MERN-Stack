const express = require('express');
const { getRecipes, getRecipe,addRecipe,editeRecipe,deleteRecipe } = require('../controllers/recipe');
const router = express.Router();
router.get('/', getRecipes );
router.get("/:id", getRecipe );
router.post('/', addRecipe );
router.put('/:id', editeRecipe );
router.delete('/:id', deleteRecipe );
module.exports = router;