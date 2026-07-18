import { Router } from "express";
import { authMiddleware } from "../middelwares/authMiddleware";
import { getNotes, createNote, updateNote, deleteNote } from "../controllers/noteController";

const router = Router();

router.use(authMiddleware);

router.get("/", getNotes);
router.post("/", createNote);
router.patch("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;