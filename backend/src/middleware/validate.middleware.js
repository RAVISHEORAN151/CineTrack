import ApiError from "../utils/ApiError.js";

const validate = (validationFunction) => {
    return (req, res, next) => {
        const errors = validationFunction(req.body);

        if (errors.length > 0) {
            return next(
                new ApiError(400, errors.join(", "))
            );
        }

        next();
    };
};

export default validate;