import { appError } from '../utils/appError.js';
const validate = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse(req.body ?? {});
        if (!result.success) {
            return next(
                new appError(
                    result.error.issues.map((issue) => issue.message).join("; "),
                    400
                )
            )
        }

        req.validated = result.data

        next()
    }
}

export default validate