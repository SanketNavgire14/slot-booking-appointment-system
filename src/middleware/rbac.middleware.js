import { appError } from "../utils/appError.js";

const restrict = (...role) => {
    return (req, res, next) => {
        if (!req.user || !role.includes(req.user.role)) {
            return next(
                new appError("You are not authoriz", 403)
            )
        };
        next();
    };
};

export default restrict;