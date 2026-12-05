import Contact from "../models/contact.model.js";

// CREATE CONTACT
export const createContact = async (req, res) => {
    try {
        const { name, email } = req.body;

        const contact = await Contact.create({
            name,
            email,
            user: req.userId
        });

        res.status(201).json({
            success: true,
            message: "Contact created successfully",
            data: contact
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        }); 
    }
};

// GET ALL CONTACTS
export const getContacts = async (req, res) => {
    try {
        // 1. Pagination
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
        const skip = (page - 1) * limit;

        // 2. Search
        const search = req.query.search || "";

        // 3. Sorting
        const sortBy = req.query.sortBy || "createdAt";
        const sortOrder = req.query.sortOrder === "asc" ? 1 : -1;

        // 4. Filter
        const filter = req.userRole === "admin"
            ? {}
            : { user: req.userId };

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } }
            ];
        }

        // 5. Get Contacts
        const [contacts, total] = await Promise.all([
            Contact.find(filter)
                .sort({ [sortBy]: sortOrder })
                .skip(skip)
                .limit(limit),

            Contact.countDocuments(filter)
        ]);

        // 6. Response
        res.status(200).json({
            success: true,
            data: contacts,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET SINGLE CONTACT
export const getContactById = async (req, res) => {
    try {
        const filter = { _id: req.params.id };
        if (req.userRole !== "admin") {
            filter.user = req.userId;
        }
        const contact = await Contact.findOne(filter);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        res.status(200).json({
            success: true,
            data: contact
            
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE CONTACT
export const updateContact = async (req, res) => {
    try {
        const { name, email } = req.body;
        const filter = { _id: req.params.id };
        if (req.userRole !== "admin") {
            filter.user = req.userId;
        }
        const contact = await Contact.findOneAndUpdate(
            filter,
            { name, email },
            { new: true, runValidators: true }
        );

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Contact updated successfully",
            data: contact
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE CONTACT
export const deleteContact = async (req, res) => {
    try {
        const filter = { _id: req.params.id };
        if (req.userRole !== "admin") {
            filter.user = req.userId;
        }
        const contact = await Contact.findOneAndDelete(filter);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Contact deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};