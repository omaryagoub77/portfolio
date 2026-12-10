import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
  setPersistence,
  signInWithPopup,
  signInWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
import { auth } from "./firebase.js";
const form = document.querySelector("#signin-form, #signup-form");
const message = document.querySelector("#auth-message");
const loginLink = document.querySelector('.header-actions a[href="signin.html"]');
const headerSignout = document.querySelector("[data-header-signout]");
const ADMIN_EMAIL = "omaryagoub77@gmail.com";

function logAuthError(context, error) {
  const details = error && typeof error === "object" ? error : {};
  console.error(context, {
    code: "code" in details ? details.code : "unknown",
    message: "message" in details ? details.message : String(error)
  }, error);
}

if (loginLink instanceof HTMLAnchorElement) {
  onAuthStateChanged(
    auth,
    (user) => {
      loginLink.hidden = Boolean(user);
      if (headerSignout instanceof HTMLButtonElement) headerSignout.hidden = !user;
    },
    (error) => {
      logAuthError("Could not check the signed-in account for the header.", error);
      loginLink.hidden = false;
      if (headerSignout instanceof HTMLButtonElement) headerSignout.hidden = true;
    }
  );
}

if (headerSignout instanceof HTMLButtonElement) {
  headerSignout.addEventListener("click", async () => {
    headerSignout.disabled = true;
    try {
      await signOut(auth);
    } catch (error) {
      logAuthError("Could not sign out from the header.", error);
    } finally {
      headerSignout.disabled = false;
    }
  });
}

if (form) {
  if (!(message instanceof HTMLElement)) {
    throw new Error("The authentication status message element is missing.");
  }

  const emailInput = form.elements.namedItem("email");
  const passwordInput = form.elements.namedItem("password");
  const passwordToggle = form.querySelector("[data-password-toggle]");
  const submitButton = form.querySelector('button[type="submit"]');
  const googleSignInButton = document.querySelector("#google-signin");
  const isSignUp = form.id === "signup-form";

  if (!(passwordInput instanceof HTMLInputElement) || !(passwordToggle instanceof HTMLButtonElement)) {
    throw new Error("The password field or its visibility toggle is missing.");
  }

  const showPasswordIcon = passwordToggle.querySelector(".password-toggle-show");
  const hidePasswordIcon = passwordToggle.querySelector(".password-toggle-hide");
  if (!(showPasswordIcon instanceof SVGElement) || !(hidePasswordIcon instanceof SVGElement)) {
    throw new Error("The password visibility icons are missing.");
  }

  passwordToggle.addEventListener("click", () => {
    const showPassword = passwordInput.type === "password";
    passwordInput.type = showPassword ? "text" : "password";
    passwordToggle.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
    passwordToggle.setAttribute("aria-pressed", String(showPassword));
    showPasswordIcon.hidden = showPassword;
    hidePasswordIcon.hidden = !showPassword;
  });

  form.addEventListener("reset", () => {
    passwordInput.type = "password";
    passwordToggle.setAttribute("aria-label", "Show password");
    passwordToggle.setAttribute("aria-pressed", "false");
    showPasswordIcon.hidden = false;
    hidePasswordIcon.hidden = true;
  });

  function showMessage(text, state = "error") {
    message.textContent = text;
    message.dataset.state = state;
    message.hidden = false;
  }

  function redirectHome(user) {
    const isAdmin = !isSignUp && user.email?.toLowerCase() === ADMIN_EMAIL;
    const destination = isAdmin || (!isSignUp && new URLSearchParams(window.location.search).get("next") === "admin.html")
      ? "admin.html"
      : "index.html";
    if (isAdmin) {
      window.location.replace(destination);
    } else {
      window.setTimeout(() => window.location.replace(destination), 800);
    }
  }

  function signedInMessage(user) {
    return !isSignUp && user.email?.toLowerCase() === ADMIN_EMAIL
      ? "You’re signed in. Opening your writing desk..."
      : "You are signed in successfully. Taking you home...";
  }

  function getAuthErrorMessage(error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : "";
    const messages = {
      "auth/email-already-in-use": "An account with this email already exists. Try signing in instead.",
      "auth/invalid-credential": "The email or password is incorrect. Please try again.",
      "auth/invalid-login-credentials": "The email or password is incorrect. Please try again.",
      "auth/invalid-email": "Enter a valid email address.",
      "auth/missing-email": "Enter your email address first.",
      "auth/operation-not-allowed": "This sign-in method is not enabled for this Firebase project. Enable it in Firebase Authentication settings.",
      "auth/account-exists-with-different-credential": "An account already exists with this email. Sign in using its original method.",
      "auth/cancelled-popup-request": "Another sign-in window is already open. Complete or close it, then try again.",
      "auth/popup-blocked": "Your browser blocked the Google sign-in window. Allow popups for this site and try again.",
      "auth/popup-closed-by-user": "The Google sign-in window was closed before sign-in finished.",
      "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
      "auth/unauthorized-domain": "This site domain is not authorized for Firebase sign-in. Add it in Firebase Authentication settings.",
      "auth/user-disabled": "This account has been disabled. Contact the site owner for help.",
      "auth/user-not-found": "Could not send a reset email. Check the address and try again.",
      "auth/weak-password": "Choose a stronger password with at least 8 characters.",
      "auth/network-request-failed": "Could not connect. Check your internet connection and try again."
    };

    return messages[code] || "Authentication failed. Please try again.";
  }

  if (googleSignInButton instanceof HTMLButtonElement) {
    googleSignInButton.addEventListener("click", async () => {
      message.hidden = true;
      googleSignInButton.disabled = true;
      submitButton.disabled = true;
      form.setAttribute("aria-busy", "true");

      try {
        if (isSignUp) {
          await setPersistence(auth, browserLocalPersistence);
        } else {
          const rememberMe = form.elements.namedItem("remember").checked;
          await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
        }
        const credential = await signInWithPopup(auth, new GoogleAuthProvider());
        showMessage(isSignUp ? "Your account is ready. Taking you home..." : signedInMessage(credential.user), "success");
        redirectHome(credential.user);
      } catch (error) {
        logAuthError("Google sign-in request failed.", error);
        showMessage(getAuthErrorMessage(error));
      } finally {
        googleSignInButton.disabled = false;
        submitButton.disabled = false;
        form.removeAttribute("aria-busy");
      }
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (form.getAttribute("aria-busy") === "true") return;
    message.hidden = true;
    submitButton.disabled = true;
    if (googleSignInButton instanceof HTMLButtonElement) googleSignInButton.disabled = true;
    form.setAttribute("aria-busy", "true");

    try {
      if (isSignUp) {
        const name = form.elements.namedItem("name").value.trim();
        const credential = await createUserWithEmailAndPassword(auth, emailInput.value.trim(), passwordInput.value);

        let profileUpdated = true;
        try {
          await updateProfile(credential.user, { displayName: name });
        } catch (error) {
          logAuthError("Could not update the new account profile.", error);
          profileUpdated = false;
        }

        if (emailInput.value.trim().toLowerCase() === "omaryagoub77@gmail.com") {
          await sendEmailVerification(credential.user);
          await signOut(auth);
          showMessage(
            profileUpdated
              ? "Check your inbox and verify your email before signing in to the blog dashboard."
              : "A verification link was sent, but we could not save your name. Verify your email, then sign in to the dashboard.",
            profileUpdated ? "success" : "warning"
          );
          form.reset();
          return;
        }

        if (!profileUpdated) {
          showMessage("Your account was created, but we could not save your name. You can update it later.", "warning");
          form.reset();
          redirectHome();
          return;
        }

        showMessage("Your account was created successfully. Taking you home...", "success");
        form.reset();
        redirectHome();
        return;
      }

      const rememberMe = form.elements.namedItem("remember").checked;
      await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
      const credential = await signInWithEmailAndPassword(auth, emailInput.value.trim(), passwordInput.value);
      showMessage(signedInMessage(credential.user), "success");
      form.reset();
      redirectHome(credential.user);
    } catch (error) {
      logAuthError("Authentication request failed.", error);
      showMessage(getAuthErrorMessage(error));
    } finally {
      submitButton.disabled = false;
      if (googleSignInButton instanceof HTMLButtonElement) googleSignInButton.disabled = false;
      form.removeAttribute("aria-busy");
    }
  });

  const resetButton = document.querySelector("#reset-password");
  if (resetButton) {
    resetButton.addEventListener("click", async () => {
      message.hidden = true;
      if (!emailInput.reportValidity()) return;

      resetButton.disabled = true;
      try {
        await sendPasswordResetEmail(auth, emailInput.value.trim());
        showMessage("If an account exists for that email, a password reset link has been sent.", "success");
      } catch (error) {
        logAuthError("Could not send the password reset email.", error);
        showMessage(getAuthErrorMessage(error));
      } finally {
        resetButton.disabled = false;
      }
    });
  }
}
