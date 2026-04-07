const auth = firebase.auth();

const signedOutSect = document.getElementById("signedOut");
const signedInSect = document.getElementById("signedIn");

const signInBtn = document.getElementById("signInBtn");
const signOutBtn = document.getElementById("signOutBtn"); 

const name = document.getElementById("name");
const email = document.getElementById("email");

const provider = new firebase.auth.GoogleAuthProvider();

signInBtn.onclick = () => auth.signInWithPopup(provider);
signOutBtn.onclick = () => auth.signOut();

auth.onAuthStateChanged(user => {
    if (user) {
        signedIn.hidden = false;
        signedOut.hidden = true;

        name.textContent = "Hello " + user.displayName + "!";
        email.textContent = "Your email: " + user.email;

    } else {
        signedIn.hidden = true;
        signedOut.hidden = false;
    }
});

const db = firebase.firestore();

const createClass = document.getElementById("createClass");
const classList = document.getElementById("classes");

