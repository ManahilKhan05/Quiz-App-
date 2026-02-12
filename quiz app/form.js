function signup() {
  var email = document.getElementById("signupEmail").value;
  var password = document.getElementById("signupPassword").value;

  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then(function () {
      alert("Signup Successful!");
      window.location.href = "index.html"; // Redirects to quiz
    })
    .catch(function (error) {
      alert(error.message);
    });
}

function login() {
  var email = document.getElementById("loginEmail").value;
  var password = document.getElementById("loginPassword").value;

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then(function () {
      alert("Login Successful!");
      window.location.href = "index.html"; // Redirects to quiz
    })
    .catch(function (error) {
      alert("Wrong email or password");
    });
}