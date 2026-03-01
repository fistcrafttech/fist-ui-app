var app = angular.module("myApp", []);

app.run(function() {

  var firebaseConfig = {
    apiKey: "AIzaSyDnkJFx6VueJ4bLCD5neU_01cekNr4jhjQ",
    authDomain: "open-fist.firebaseapp.com",
    projectId: "open-fist",
    appId: "1:571244137413:web:965c54f4a607b3c59159ac"
  };

  firebase.initializeApp(firebaseConfig);
});

app.controller("AuthController", function($scope) {

  // Google Sign-In
  $scope.signInWithGoogle = function() {
    var provider = new firebase.auth.GoogleAuthProvider();

    firebase.auth()
      .signInWithPopup(provider)
      .then(function(result) {
        $scope.$apply(function() {
          $scope.user = result.user;
          localStorage.setItem("user", JSON.stringify(result.user));
        });
      })
      .catch(function(error) {
        console.error("Login Error:", error);
      });
  };

  // Logout
  $scope.logout = function() {
    firebase.auth().signOut().then(function() {
      $scope.$apply(function() {
        $scope.user = null;
        localStorage.removeItem("user");
      });
    });
  };

  // Track login state
  firebase.auth().onAuthStateChanged(function(user) {
    $scope.$apply(function() {
      $scope.user = user;
    });
  });

});