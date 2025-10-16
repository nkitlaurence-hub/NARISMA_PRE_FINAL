const express = require ("express");
const router = express.Router();

//import model
const{Category} = require("../models");

//routes
//add new category
router.post("../new" , async (req,res) => {
    try{
        //add new category
        const category = req.body;
        await Category.create (category);
        res.status(200).send({
            message:"Successfully created",
        });
    } catch (error) {
        res.status(500).status({
            message:"An error occured during adding new category",
            error,
        });
    }
});

//get all categories
router.get("/" , async ( req,res) => {
    try{
        const listOfCategory = await Category.findAll();
        res.status(200).json(listOfCategory);
    } catch (error) {
        res.status(500).send({
            message: "An error accured while retrieving category data.",
            error,
        });
    }
});

router.put("/:id", async (rec,res) => {
    try {
        const id = req.params.id;
        const {CategoryName} = req.body; 
        const updatedCategory = await Category.update({
        CategoryName: CategoryName,
        },
        {where: {id: id}}
    );
        res.status(200).send({
            message: "successfully updated",
            data: updatedCategory,
        });
    } catch (error) {
        res.status(500).send({
            message: " an error accured when updating category record",
            error,
        });
    }
});
    module.exports = router