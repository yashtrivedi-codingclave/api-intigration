import express from "express";
import {
  createContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact
} from "../controllers/contact.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(protect);

router.route("/")
  .get(getContacts)
  .post(createContact);

router.route("/:id")
  .get(getContactById)
  .put(updateContact)
  .delete(deleteContact);

export default router;