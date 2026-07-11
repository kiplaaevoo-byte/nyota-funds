module.exports = function(req, res, next) {

    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: "Please login."
        });
    }

    if (req.session.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Access denied."
        });
    }

    next();

};