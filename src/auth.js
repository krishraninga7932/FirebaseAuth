import { auth } from "./firebase";
import {
  loginStart,
  loginFailure,
  isLoggedin,
  logout,
} from "./components/redux/authSlice";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
} from "firebase/auth";

// sign up
const signupUser = (dispatch, email, name, password) => {
  dispatch(loginStart());

  // Return the promise chain so it can be used in the component
  return createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      dispatch(
        isLoggedin({
          uid: userCredential.user.uid,
          email: userCredential.user.email,
          name: userCredential.user.displayName,
        })
      );

      // Return the userCredential so it can be used in the component
      return userCredential;
    })
    .catch((error) => {
      let errorMessage = error.message;
      console.log(error.code);
      console.log(error.message);
      if (error.code === "auth/email-already-in-use") {
        errorMessage = "This email is already registered. Please Login";
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Password is too weak.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address.";
      }

      dispatch(loginFailure(errorMessage));
      return Promise.reject(new Error(errorMessage));
    });
};

// signout
const logOut = (dispatch) => {
  return signOut(auth).then(() => {
    dispatch(logout());
    localStorage.removeItem("user");
  });
};

// login
const loginUser = (dispatch, email, password) => {
  dispatch(loginStart());
  return signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      dispatch(
        isLoggedin({
          uid: userCredential.user.uid,
          email: userCredential.user.email,
        })
      );
      return userCredential;
    })
    .catch((error) => {
      let errorMessage = error.message;
      console.log(error.code);
      console.log(error.message);
      if (error.code === "auth/invalid-credential") {
        errorMessage =
          "Invalid email or password. Please check or sign up first.";
      } else if (error.code === "auth/missing-password") {
        errorMessage = "Password cannot be empty.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Please enter a valid email address.";
      }

      dispatch(loginFailure(errorMessage));
      return Promise.reject(new Error(errorMessage));
    });
};

// reset password
const resetPassword = (dispatch, email) => {
  dispatch(loginStart()); // optional: can show loading

  return sendPasswordResetEmail(auth, email)
    .then(() => {
      // you can use toast in your component instead of here
      console.log(`Password reset email sent to ${email}`);
      return Promise.resolve(`Password reset email sent to ${email}`);
    })
    .catch((error) => {
      let errorMessage = error.message;
      console.log(error.code, error.message);

      if (error.code === "auth/user-not-found") {
        errorMessage = "No user found with this email.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Please enter a valid email address.";
      }

      dispatch(loginFailure(errorMessage));
      return Promise.reject(new Error(errorMessage));
    });
};

export default { signupUser, loginUser, resetPassword, logOut };

/*import { auth, db } from "./firebase";
import {
  loginStart,
  loginFailure,
  isLoggedin,
} from "./components/redux/authSlice";
import { doc, setDoc, getDoc } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

// sign up
const signupUser = (dispatch, email, name, password) => {
  dispatch(loginStart());

  // Return the promise chain so it can be used in the component
  return createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      return setDoc(doc(db, "users", userCredential.user.uid), {
        email,
        name,
        createdAt: new Date(),
      });
    })
    .then(() => {
      dispatch(
        isLoggedin({
          uid: userCredential.user.uid,
          email: userCredential.user.email,
          name: name,
        })
      );

      // Return the userCredential so it can be used in the component
      return userCredential;
    })
    .catch((error) => {
      let errorMessage = error.message;
      console.log(error.code);
      console.log(error.message);
      if (error.code === "auth/email-already-in-use") {
        errorMessage = "This email is already registered.";
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Password is too weak.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address.";
      }

      dispatch(loginFailure(errorMessage));
      return Promise.reject(new Error(errorMessage));
    });
};

const loginUser = (dispatch, email, password) => {
  dispatch(loginStart());
  return signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      return getDoc(doc(db, "users", userCredential.user.uid)).then(
        (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            dispatch(
              isLoggedin({
                uid: userCredential.user.uid,
                email: userCredential.user.email,
                name: data.name,
              })
            );
          } else {
            dispatch(
              isLoggedin({
                uid: userCredential.user.uid,
                email: userCredential.user.email,
                name: "unknown",
              })
            );
          }
          return userCredential;
        }
      );
    })
    .catch((error) => {
      let errorMessage = error.message;
      console.log(error.code);
      console.log(error.message);
      if (error.code === "auth/invalid-credential") {
        errorMessage =
          "Invalid email or password. Please check or sign up first.";
      } else if (error.code === "auth/missing-password") {
        errorMessage = "Password cannot be empty.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Please enter a valid email address.";
      }

      dispatch(loginFailure(errorMessage));
      return Promise.reject(new Error(errorMessage));
    });
};

export default { signupUser, loginUser };
 */
