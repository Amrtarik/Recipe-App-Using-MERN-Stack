const Recipes = require('../models/recipe');

const getRecipes = async (req, res) => {
    const recipes = await Recipes.find({});
    res.json(recipes);
}

const getRecipe = async (req, res) => {
const recipe = await Recipes.findById(req.params.id);
   if(!recipe){
    return res.status(404).json({ message: 'Recipe not found' });
    }
    res.json(recipe);

}

const addRecipe = async (req, res) => {
    const {title, ingredients, instructions} = req.body;
    if(!title || !ingredients || !instructions){
        return  res.status(400).json({ message: 'Please provide all required fields' });
    }

    const newRecipe = await Recipes.create({
        title,
        ingredients,
        instructions
    });
    return res.json(newRecipe);
}
const editeRecipe = async (req, res) => {
    const {title, ingredients, instructions} = req.body;
    let recipe = Recipes.findById(req.params.id);
    if(!recipe){
        return res.status(404).json({ message: 'Recipe not found' });
    }
    else{
        recipe=  await Recipes.findByIdAndUpdate(req.params.id, req.body, {new:true});
    }
      return  res.json(recipe);

}
const deleteRecipe = (req, res) => {
    res.json({ message: `Delete recipe with id ${req.params.id}` });
}

module.exports = { getRecipes, getRecipe, addRecipe, editeRecipe, deleteRecipe };