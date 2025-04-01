module.exports = (req, res, next) => {
    if (req.session.user && req.session.user.isAdmin) {
        next(); // User is an admin, proceed
    } else {
        res.status(403).json({ message: "Forbidden. Admin access required." });
    }
};
