
const updateProfileValidator = (data) => {
    const errors = [];

    const allowedFields = ["name", "bio", "avatar"];
    const providedFields = Object.keys(data);

    if (providedFields.length === 0) {
        errors.push("At least one field is required");
        return errors;
    }

    const invalidFields = providedFields.filter(
        (field) => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        errors.push(`Invalid fields: ${invalidFields.join(", ")}`);
    }

    if (data.name !== undefined) {
        if (typeof data.name !== "string" || !data.name.trim()) {
            errors.push("Name cannot be empty");
        } else if (data.name.trim().length < 2) {
            errors.push("Name must contain at least 2 characters");
        } else if (data.name.trim().length > 50) {
            errors.push("Name cannot exceed 50 characters");
        }
    }

    if (data.bio !== undefined) {
        if (typeof data.bio !== "string") {
            errors.push("Bio must be a string");
        } else if (data.bio.length > 250) {
            errors.push("Bio cannot exceed 250 characters");
        }
    }

    if (data.avatar !== undefined) {
        if (typeof data.avatar !== "string") {
            errors.push("Avatar must be a valid string");
        }
    }

    return errors;
};

const changePasswordValidator = (data) => {
    const errors = [];

    const { currentPassword, newPassword } = data;

    if (!currentPassword) {
        errors.push("Current password is required");
    }

    if (!newPassword) {
        errors.push("New password is required");
    } else if (newPassword.length < 8) {
        errors.push("New password must contain at least 8 characters");
    }

    if (
        currentPassword &&
        newPassword &&
        currentPassword === newPassword
    ) {
        errors.push("New password must be different from current password");
    }

    return errors;
};

export {
    updateProfileValidator,
    changePasswordValidator,
};
