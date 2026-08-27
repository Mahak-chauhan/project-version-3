const PROFILE_API =
    "http://localhost:5000/api/users/profile";

const PASSWORD_API =
    "http://localhost:5000/api/users/change-password";


// ==========================================
// PAGE LOAD
// ==========================================

window.addEventListener(
    "load",
    () => {

        loadSettingsProfile();

    }
);


// ==========================================
// LOAD USER PROFILE
// ==========================================

function loadSettingsProfile() {

    const userData =
        localStorage.getItem("user");


    if (!userData) {

        return;

    }


    try {

        const user =
            JSON.parse(userData);


        const name =
            user.name || "User";


        const email =
            user.email || "user@example.com";


        // Name input

        const nameInput =
            document.getElementById("name");


        if (nameInput) {

            nameInput.value =
                name;

        }


        // Email input

        const emailInput =
            document.getElementById("email");


        if (emailInput) {

            emailInput.value =
                email;

        }


        // Display name

        const displayName =
            document.getElementById(
                "settingsDisplayName"
            );


        if (displayName) {

            displayName.textContent =
                name;

        }


        // Display email

        const displayEmail =
            document.getElementById(
                "settingsDisplayEmail"
            );


        if (displayEmail) {

            displayEmail.textContent =
                email;

        }


        // Avatar

        updateSettingsAvatar(name);


        // Sidebar name

        const sidebarName =
            document.getElementById(
                "userName"
            );


        if (sidebarName) {

            sidebarName.textContent =
                name;

        }


        // Sidebar email

        const sidebarEmail =
            document.getElementById(
                "userEmail"
            );


        if (sidebarEmail) {

            sidebarEmail.textContent =
                email;

        }


    } catch (error) {

        console.error(
            "Error loading profile:",
            error
        );

    }

}


// ==========================================
// PROFILE FORM
// ==========================================

const profileForm =
    document.getElementById(
        "profileForm"
    );


if (profileForm) {

    profileForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const nameInput =
                document.getElementById(
                    "name"
                );


            const newName =
                nameInput.value.trim();


            if (!newName) {

                showProfileMessage(
                    "Please enter your name.",
                    "error"
                );

                return;

            }


            const token =
                localStorage.getItem(
                    "token"
                );


            if (!token) {

                alert(
                    "Please login again."
                );

                window.location.href =
                    "login.html";

                return;

            }


            try {

                const response =
                    await fetch(
                        PROFILE_API,
                        {

                            method: "PUT",

                            headers: {

                                "Content-Type":
                                    "application/json",

                                "Authorization":
                                    `Bearer ${token}`

                            },

                            body:
                                JSON.stringify({

                                    name:
                                        newName

                                })

                        }
                    );


                const data =
                    await response.json();


                if (
                    response.status === 401
                ) {

                    alert(
                        "Your session has expired. Please login again."
                    );

                    localStorage.removeItem(
                        "token"
                    );

                    localStorage.removeItem(
                        "user"
                    );

                    window.location.href =
                        "login.html";

                    return;

                }


                if (!response.ok) {

                    throw new Error(
                        data.message ||
                        "Failed to update profile"
                    );

                }


                // ==========================================
                // UPDATE LOCAL STORAGE
                // ==========================================

                const oldUser =
                    JSON.parse(
                        localStorage.getItem(
                            "user"
                        )
                    ) || {};


                const updatedUser = {

                    ...oldUser,

                    name:
                        data.user.name

                };


                localStorage.setItem(
                    "user",
                    JSON.stringify(
                        updatedUser
                    )
                );


                // ==========================================
                // UPDATE PAGE
                // ==========================================

                const displayName =
                    document.getElementById(
                        "settingsDisplayName"
                    );


                if (displayName) {

                    displayName.textContent =
                        data.user.name;

                }


                updateSettingsAvatar(
                    data.user.name
                );


                const sidebarName =
                    document.getElementById(
                        "userName"
                    );


                if (sidebarName) {

                    sidebarName.textContent =
                        data.user.name;

                }


                showProfileMessage(
                    "Profile updated successfully!",
                    "success"
                );


            } catch (error) {

                console.error(
                    "Profile update error:",
                    error
                );


                showProfileMessage(
                    error.message,
                    "error"
                );

            }

        }
    );

}


// ==========================================
// CHANGE PASSWORD FORM
// ==========================================

const passwordForm =
    document.getElementById(
        "passwordForm"
    );


if (passwordForm) {

    passwordForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const currentPassword =
                document.getElementById(
                    "currentPassword"
                ).value;


            const newPassword =
                document.getElementById(
                    "newPassword"
                ).value;


            const confirmPassword =
                document.getElementById(
                    "confirmPassword"
                ).value;


            // ==========================================
            // VALIDATION
            // ==========================================

            if (
                !currentPassword ||
                !newPassword ||
                !confirmPassword
            ) {

                showPasswordMessage(
                    "Please fill in all password fields.",
                    "error"
                );

                return;

            }


            if (
                newPassword.length < 6
            ) {

                showPasswordMessage(
                    "New password must be at least 6 characters.",
                    "error"
                );

                return;

            }


            if (
                newPassword !==
                confirmPassword
            ) {

                showPasswordMessage(
                    "New passwords do not match.",
                    "error"
                );

                return;

            }


            // ==========================================
            // TOKEN
            // ==========================================

            const token =
                localStorage.getItem(
                    "token"
                );


            if (!token) {

                alert(
                    "Please login again."
                );

                window.location.href =
                    "login.html";

                return;

            }


            // ==========================================
            // SEND REQUEST
            // ==========================================

            try {

                const response =
                    await fetch(
                        PASSWORD_API,
                        {

                            method: "PUT",

                            headers: {

                                "Content-Type":
                                    "application/json",

                                "Authorization":
                                    `Bearer ${token}`

                            },

                            body:
                                JSON.stringify({

                                    currentPassword:
                                        currentPassword,

                                    newPassword:
                                        newPassword,

                                    confirmPassword:
                                        confirmPassword

                                })

                        }
                    );


                const data =
                    await response.json();


                // ==========================================
                // SESSION EXPIRED
                // ==========================================

                if (
                    response.status === 401
                ) {

                    alert(
                        "Your session has expired. Please login again."
                    );

                    localStorage.removeItem(
                        "token"
                    );

                    localStorage.removeItem(
                        "user"
                    );

                    window.location.href =
                        "login.html";

                    return;

                }


                // ==========================================
                // ERROR
                // ==========================================

                if (!response.ok) {

                    throw new Error(
                        data.message ||
                        "Failed to change password"
                    );

                }


                // ==========================================
                // SUCCESS
                // ==========================================

                showPasswordMessage(
                    "Password changed successfully!",
                    "success"
                );


                // Clear password fields

                document.getElementById(
                    "currentPassword"
                ).value = "";


                document.getElementById(
                    "newPassword"
                ).value = "";


                document.getElementById(
                    "confirmPassword"
                ).value = "";


            } catch (error) {

                console.error(
                    "Change password error:",
                    error
                );


                showPasswordMessage(
                    error.message,
                    "error"
                );

            }

        }
    );

}


// ==========================================
// AVATAR
// ==========================================

function updateSettingsAvatar(
    name
) {

    const avatar =
        document.getElementById(
            "settingsAvatar"
        );


    if (!avatar) {

        return;

    }


    const initials =
        name
            .split(" ")
            .filter(
                word =>
                    word.length > 0
            )
            .map(
                word =>
                    word[0]
            )
            .join("")
            .substring(
                0,
                2
            )
            .toUpperCase();


    avatar.textContent =
        initials || "U";


    const sidebarAvatar =
        document.getElementById(
            "userAvatar"
        );


    if (sidebarAvatar) {

        sidebarAvatar.textContent =
            initials || "U";

    }

}


// ==========================================
// PROFILE MESSAGE
// ==========================================

function showProfileMessage(
    message,
    type
) {

    const messageElement =
        document.getElementById(
            "profileMessage"
        );


    if (!messageElement) {

        return;

    }


    messageElement.textContent =
        message;


    if (
        type === "success"
    ) {

        messageElement.style.color =
            "#10B981";

    } else {

        messageElement.style.color =
            "#EF4444";

    }


    setTimeout(
        () => {

            messageElement.textContent =
                "";

        },
        4000
    );

}


// ==========================================
// PASSWORD MESSAGE
// ==========================================

function showPasswordMessage(
    message,
    type
) {

    const messageElement =
        document.getElementById(
            "passwordMessage"
        );


    if (!messageElement) {

        return;

    }


    messageElement.textContent =
        message;


    if (
        type === "success"
    ) {

        messageElement.style.color =
            "#10B981";

    } else {

        messageElement.style.color =
            "#EF4444";

    }


    setTimeout(
        () => {

            messageElement.textContent =
                "";

        },
        5000
    );

}


// ==========================================
// LOGOUT
// ==========================================

function logout() {

    localStorage.removeItem(
        "token"
    );

    localStorage.removeItem(
        "user"
    );

    localStorage.removeItem(
        "isLoggedIn"
    );

    localStorage.removeItem(
        "userEmail"
    );


    window.location.href =
        "login.html";

}