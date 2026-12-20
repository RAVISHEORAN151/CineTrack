const registerValidator = (data) => {
    const errors = [];

    const { name, email, password } = data;

    if (!name || !name.trim()) {
        errors.push("Name is required");
    } else if (name.trim().length < 2) {
        errors.push("Name must contain at least 2 characters");
    } else if (name.trim().length > 50) {
        errors.push("Name cannot exceed 50 characters");
    }

    if (!email || !email.trim()) {
        errors.push("Email is required");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Please enter a valid email address");
    }

    if (!password) {
        errors.push("Password is required");
    } else if (password.length < 8) {
        errors.push("Password must contain at least 8 characters");
    }

    return errors;
};

const loginValidator = (data) => {
    const errors = [];

    const { email, password } = data;

    if (!email || !email.trim()) {
        errors.push("Email is required");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Please enter a valid email address");
    }

    if (!password) {
        errors.push("Password is required");
    }

    return errors;
};

export {
    registerValidator,
    loginValidator,
};