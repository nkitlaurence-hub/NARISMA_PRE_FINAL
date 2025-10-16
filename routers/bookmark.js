const express = require ("express");
const router = express.Router();

//import model
const{Bookmark} = require("../models");
const { where } = require("sequelize");

//routes
//add new bookmark
router.post("../new" , async (req,res) => {
    try{
        //add new bookmark
        const bookmark = req.body;
        await Bookmark.create (bookmark);
        res.status(200).send({
            message:"Successfully created",
        });
    } catch (error) {
        res.status(500).status({
            message:"An error occured during adding new bookmark",
            error,
        });
    }
});

//get all bookmarks
router.get("/" , async ( req,res) => {
    try{
        const listOfBookmark = await Bookmark.findAll();
        res.status(200).json(listOfBookmark);
    } catch (error) {
        res.status(500).send({
            message: "An error accured while retrieving bookmark data.",
            error,
        });
    }
});

router.put("/:id", async (rec,res) => {
    try {
        const id = req.params.id;
        const {Title,URL,DateAdded} = req.body; 
        const updatedBokmark = await Bookmark.update({
            Title: Title,
            URL: URL,
            DateAdded: DateAdded,
        },
        {where: {id: id}}
    );
        res.status(200).send({
            message: "successfully updated",
            data: updatedBokmark,
        });
    } catch (error) {
        res.status(500).send({
            message: " an error accured when updating bookmark record",
            error,
        });
    }
});

router.delete("/:id", async (req,res) =>{
    try{
        const id = req.params.id;
        const delBook = await Bookmark.destroy({
            where: {id: id},
        });
        res.status(200).send({
            message:"delete successfully",
            bookmark: delBook,
        });
    } catch(error) {
        res.status(500).send({
            message: "an error accured while deleting bookmark data",
            error,
        })
    }
});

    module.exports = router;