const express = require("express");
const Note = require("../models/Note");
const { auth } = require("../middleware/auth");

const router = express.Router();

// CREATE NOTE
router.post("/", auth, async (req, res) => {
    try {
        const note = await Note.create({
            title: req.body.title,
            content: req.body.content,
            user: req.user.id
        });

        res.status(201).json({
            message: "Note Created Successfully",
            note
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ PERSONAL NOTES
router.get("/", auth, async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user.id });

        res.json({
            message: "Notes Retrieved Successfully",
            notes
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE NOTE
router.put("/:id", auth, async (req, res) => {
    try {
        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            {
                title: req.body.title,
                content: req.body.content
            },
            { new: true }
        );

        if (!note) {
            return res.status(404).json({
                message: "Note Not Found"
            });
        }

        res.json({
            message: "Note Updated Successfully",
            note
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE NOTE
router.delete("/:id", auth, async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note Not Found"
            });
        }

        res.json({
            message: "Note Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;