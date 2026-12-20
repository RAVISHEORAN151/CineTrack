
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Input, Button } from "../Components";
import Avatar from "../Components/Avatar/Avatar.jsx";

import { updateProfile, logout } from "../store/authSlice";
import { deleteMovie } from "../store/movieSlice";
import api from "../services/api";

const card = {
    backgroundColor: "var(--card)",
    borderColor: "var(--border)",
};

function Settings() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const fileRef = useRef(null);

    const user = useSelector((state) => state.auth.user);
    const movies = useSelector((state) => state.movies.movies);

    const [profileLoading, setProfileLoading] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [deletingMovies, setDeletingMovies] = useState(false);

    const [form, setForm] = useState({
        name: user?.name || "",
        bio: user?.bio || "",
        avatar: user?.avatar || "",
    });

    const [password, setPassword] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [passwordMessage, setPasswordMessage] = useState("");
    const [passwordError, setPasswordError] = useState(false);

    const [saved, setSaved] = useState(false);
    const [error, setError] = useState("");

    // Sync profile form with Redux user data
    useEffect(() => {
        setForm({
            name: user?.name || "",
            bio: user?.bio || "",
            avatar: user?.avatar || "",
        });
    }, [user]);

    // Profile input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        setSaved(false);
        setError("");
    };

    // Password input changes
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPassword((prev) => ({
            ...prev,
            [name]: value,
        }));

        setPasswordMessage("");
        setPasswordError(false);
    };

    // Change password
    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        if (
            !password.currentPassword ||
            !password.newPassword ||
            !password.confirmPassword
        ) {
            setPasswordError(true);
            setPasswordMessage("Please fill in all password fields.");
            return;
        }

        if (password.newPassword.length < 8) {
            setPasswordError(true);
            setPasswordMessage(
                "New password must contain at least 8 characters."
            );
            return;
        }

        if (password.newPassword !== password.confirmPassword) {
            setPasswordError(true);
            setPasswordMessage("New passwords do not match.");
            return;
        }

        try {
            setPasswordLoading(true);
            setPasswordError(false);
            setPasswordMessage("");

            const response = await api.patch("/users/change-password", {
                currentPassword: password.currentPassword,
                newPassword: password.newPassword,
            });

            setPasswordMessage(
                response.data.message || "Password changed successfully."
            );

            setPassword({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });

            setShowPassword(false);
        } catch (error) {
            setPasswordError(true);

            setPasswordMessage(
                error.response?.data?.message ||
                "Unable to change password. Please try again."
            );
        } finally {
            setPasswordLoading(false);
        }
    };

    // Upload profile picture
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError("Image must be smaller than 2 MB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            setForm((prev) => ({
                ...prev,
                avatar: reader.result,
            }));

            setSaved(false);
            setError("");
        };

        reader.onerror = () => {
            setError("Unable to read the selected image.");
        };

        reader.readAsDataURL(file);
        e.target.value = "";
    };

    // Remove profile picture
    const removeImage = () => {
        setForm((prev) => ({
            ...prev,
            avatar: "",
        }));

        setSaved(false);
        setError("");

        if (fileRef.current) {
            fileRef.current.value = "";
        }
    };

    // Save profile to MongoDB
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.name.trim()) {
            setError("Display name cannot be empty.");
            return;
        }

        if (form.bio.length > 250) {
            setError("Bio cannot exceed 250 characters.");
            return;
        }

        try {
            setProfileLoading(true);
            setError("");
            setSaved(false);

            await dispatch(
                updateProfile({
                    name: form.name.trim(),
                    bio: form.bio.trim(),
                    avatar: form.avatar,
                })
            ).unwrap();

            setSaved(true);
        } catch (error) {
            setError(
                typeof error === "string"
                    ? error
                    : "Unable to save profile. Please try again."
            );
        } finally {
            setProfileLoading(false);
        }
    };

    // Delete all movies
    const clearData = async () => {
        if (!movies.length) {
            window.alert("Your movie collection is already empty.");
            return;
        }

        if (
            !window.confirm(
                "Delete all your movies? This cannot be undone."
            )
        ) {
            return;
        }

        setDeletingMovies(true);

        try {
            await Promise.all(
                movies.map((movie) =>
                    dispatch(deleteMovie(movie.id)).unwrap()
                )
            );

            window.alert("All movies deleted successfully.");
        } catch (error) {
            window.alert(
                error?.message ||
                "Unable to delete all movies. Please try again."
            );
        } finally {
            setDeletingMovies(false);
        }
    };

    // Logout
    const handleLogout = () => {
        if (window.confirm("Are you sure you want to log out?")) {
            dispatch(logout());
            navigate("/login");
        }
    };

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">

            {/* Heading */}
            <div className="mb-7">
                <h1
                    className="text-2xl font-bold tracking-tight sm:text-3xl"
                    style={{ color: "var(--accent)" }}
                >
                    Settings
                </h1>

                <p
                    className="mt-2 text-sm"
                    style={{ color: "var(--text-secondary)" }}
                >
                    Manage your profile and account preferences.
                </p>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">

                {/* LEFT COLUMN - ACCOUNT SETTINGS */}
                <form
                    onSubmit={handleSubmit}
                    className="flex h-full flex-col gap-6"
                >

                    {/* Profile Picture */}
                    <section
                        className="rounded-2xl border p-5 sm:p-6"
                        style={card}
                    >
                        <div className="mb-5">
                            <h2
                                className="text-base font-semibold"
                                style={{ color: "var(--text-main)" }}
                            >
                                Profile Picture
                            </h2>

                            <p
                                className="mt-1 text-sm"
                                style={{ color: "var(--text-secondary)" }}
                            >
                                Choose a picture for your CineTrack profile.
                            </p>
                        </div>

                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                            <Avatar
                                src={form.avatar}
                                name={form.name}
                                size={88}
                                className="border border-[var(--border)]"
                            />

                            <div>
                                <div className="flex flex-wrap gap-3">
                                    <input
                                        ref={fileRef}
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />

                                    <Button
                                        type="button"
                                        onClick={() => fileRef.current?.click()}
                                    >
                                        <i className="fa-solid fa-upload text-xs" />
                                        Upload picture
                                    </Button>

                                    {form.avatar && (
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            onClick={removeImage}
                                        >
                                            Remove picture
                                        </Button>
                                    )}
                                </div>

                                <p
                                    className="mt-3 text-xs"
                                    style={{ color: "var(--text-secondary)" }}
                                >
                                    JPG, PNG or WEBP. Maximum file size: 2 MB.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Personal Information */}
                    <section
                        className="flex-1 rounded-2xl border p-5 sm:p-6"
                        style={card}
                    >
                        <div className="mb-6">
                            <h2
                                className="text-base font-semibold"
                                style={{ color: "var(--text-main)" }}
                            >
                                Personal Information
                            </h2>

                            <p
                                className="mt-1 text-sm"
                                style={{ color: "var(--text-secondary)" }}
                            >
                                Update your personal details.
                            </p>
                        </div>

                        <div className="space-y-5">
                            <Input
                                label="Display Name"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                            />

                            <div>
                                <label
                                    className="mb-2 block text-sm font-medium"
                                    style={{ color: "var(--text-main)" }}
                                >
                                    Email Address
                                </label>

                                <div
                                    className="flex items-center gap-3 rounded-lg border px-3 py-3"
                                    style={{
                                        backgroundColor: "var(--secondary)",
                                        borderColor: "var(--border)",
                                        color: "var(--text-secondary)",
                                    }}
                                >
                                    <i className="fa-solid fa-envelope text-sm" />

                                    <span className="min-w-0 break-all text-sm">
                                        {user?.email}
                                    </span>

                                    <i className="fa-solid fa-lock ml-auto text-xs" />
                                </div>
                            </div>

                            <div>
                                <label
                                    className="mb-2 block text-sm font-medium"
                                    style={{ color: "var(--text-main)" }}
                                >
                                    Bio
                                </label>

                                <textarea
                                    name="bio"
                                    rows={4}
                                    maxLength={250}
                                    value={form.bio}
                                    onChange={handleChange}
                                    placeholder="Tell something about yourself..."
                                    className="w-full resize-y rounded-lg border px-3 py-3 text-sm leading-6 outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                                    style={{
                                        backgroundColor: "var(--secondary)",
                                        color: "var(--text-main)",
                                        borderColor: "var(--border)",
                                    }}
                                />

                                <p
                                    className="mt-1 text-right text-xs"
                                    style={{ color: "var(--text-secondary)" }}
                                >
                                    {form.bio.length}/250 characters
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Profile Error */}
                    {error && (
                        <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
                            <i className="fa-solid fa-circle-exclamation mr-2" />
                            {error}
                        </p>
                    )}

                    {/* Save Changes */}
                    <div className="flex flex-wrap items-center gap-3">
                        <Button
                            type="submit"
                            disabled={profileLoading}
                        >
                            <i className="fa-solid fa-floppy-disk text-xs" />
                            {profileLoading ? "Saving..." : "Save Changes"}
                        </Button>

                        {saved && (
                            <span
                                className="text-sm font-medium"
                                style={{ color: "var(--accent)" }}
                            >
                                <i className="fa-solid fa-check-circle mr-1" />
                                Changes saved successfully.
                            </span>
                        )}
                    </div>
                </form>

                {/* RIGHT COLUMN - DANGER ZONE */}
                <section
                    className="h-full overflow-hidden rounded-2xl border"
                    style={{
                        ...card,
                        borderColor: "rgba(220,70,70,0.35)",
                    }}
                >
                    <div className="border-b border-red-500/20 px-5 py-4 sm:px-6">
                        <h2 className="text-base font-semibold text-red-500">
                            Danger Zone
                        </h2>

                        <p
                            className="mt-1 text-sm"
                            style={{ color: "var(--text-secondary)" }}
                        >
                            Manage sensitive account actions.
                        </p>
                    </div>

                    <div className="divide-y divide-[var(--border)] px-5 sm:px-6">

                        {/* Change Password */}
                        <div className="py-5">
                            <div className="mb-5">
                                <h3
                                    className="text-sm font-semibold"
                                    style={{ color: "var(--text-main)" }}
                                >
                                    Change Password
                                </h3>

                                <p
                                    className="mt-1 text-xs"
                                    style={{ color: "var(--text-secondary)" }}
                                >
                                    Update your account password.
                                </p>
                            </div>

                            {/* Separate Password Form */}
                            <form
                                onSubmit={handlePasswordSubmit}
                                className="space-y-4"
                            >
                                {[
                                    {
                                        label: "Current Password",
                                        name: "currentPassword",
                                        placeholder: "Enter current password",
                                    },
                                    {
                                        label: "New Password",
                                        name: "newPassword",
                                        placeholder: "Enter new password",
                                    },
                                    {
                                        label: "Confirm New Password",
                                        name: "confirmPassword",
                                        placeholder: "Confirm new password",
                                    },
                                ].map((field) => (
                                    <Input
                                        key={field.name}
                                        label={field.label}
                                        name={field.name}
                                        inputType={showPassword ? "text" : "password"}
                                        value={password[field.name]}
                                        onChange={handlePasswordChange}
                                        placeholder={field.placeholder}
                                    />
                                ))}

                                <label
                                    className="flex cursor-pointer items-center gap-2 text-sm"
                                    style={{ color: "var(--text-secondary)" }}
                                >
                                    <input
                                        type="checkbox"
                                        checked={showPassword}
                                        onChange={(e) =>
                                            setShowPassword(e.target.checked)
                                        }
                                        className="accent-[var(--accent)]"
                                    />
                                    Show passwords
                                </label>

                                {passwordMessage && (
                                    <p
                                        className={`rounded-lg border px-3 py-3 text-sm ${
                                            passwordError
                                                ? "border-red-500/20 bg-red-500/10 text-red-500"
                                                : "border-[var(--border)]"
                                        }`}
                                        style={
                                            !passwordError
                                                ? {
                                                    backgroundColor: "var(--secondary)",
                                                    color: "var(--text-secondary)",
                                                }
                                                : {}
                                        }
                                    >
                                        {passwordMessage}
                                    </p>
                                )}

                                <Button
                                    type="submit"
                                    variant="secondary"
                                    disabled={passwordLoading}
                                >
                                    <i className="fa-solid fa-key text-xs" />
                                    {passwordLoading
                                        ? "Updating..."
                                        : "Update Password"}
                                </Button>
                            </form>
                        </div>

                        {/* Logout */}
                        <div className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
                            <div>
                                <h3
                                    className="text-sm font-semibold"
                                    style={{ color: "var(--text-main)" }}
                                >
                                    Log out
                                </h3>

                                <p
                                    className="mt-1 text-xs"
                                    style={{ color: "var(--text-secondary)" }}
                                >
                                    Sign out of your CineTrack account.
                                </p>
                            </div>

                            <Button
                                type="button"
                                variant="secondary"
                                onClick={handleLogout}
                            >
                                <i className="fa-solid fa-right-from-bracket text-xs" />
                                Log out
                            </Button>
                        </div>

                        {/* Delete Movies */}
                        <div className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
                            <div>
                                <h3
                                    className="text-sm font-semibold"
                                    style={{ color: "var(--text-main)" }}
                                >
                                    Delete all movies
                                </h3>

                                <p
                                    className="mt-1 text-xs"
                                    style={{ color: "var(--text-secondary)" }}
                                >
                                    Remove your entire movie collection.
                                </p>
                            </div>

                            <Button
                                type="button"
                                variant="danger"
                                disabled={deletingMovies}
                                onClick={clearData}
                            >
                                <i className="fa-solid fa-trash text-xs" />
                                {deletingMovies
                                    ? "Deleting..."
                                    : "Delete collection"}
                            </Button>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Settings;
