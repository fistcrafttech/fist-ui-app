var app = angular.module("fistApp");
app.controller("loginController", function($scope,$state) {

    $scope.showLogoutMessage = false;
  
    $scope.signInWithGoogle = function() {
      var provider = new firebase.auth.GoogleAuthProvider();
  
      firebase.auth()
        .signInWithPopup(provider)
        .then(function(result) {
          $scope.$apply(function() {
            $scope.user = result.user;
            localStorage.setItem("user", JSON.stringify(result.user));
            if($scope.user) {
              console.info("Login Successful:", $scope.user);
              setTimeout(function() {
                $state.go("dashboard.userHome");
              }, 100);
            }
          });
        })
        .catch(function(error) {
          console.error("Login Error:", error);
        });
    };
  
    $scope.logout = function() {
      firebase.auth().signOut().then(function() {
        $scope.$apply(function() {
          $scope.user = null;
          $scope.showLogoutMessage = true;
          localStorage.removeItem("user");
          $state.go("login");

        });
      });
    };
  
    if($state.current.name === "logout") {
      $scope.logout();
    }

    if($scope.user!=undefined && $scope.user!=null) {
      setTimeout(function() {
        $state.go("dashboard.userHome");
      }, 100);
    }
  
    firebase.auth().onAuthStateChanged(function(user) {
      $scope.$apply(function() {
        $scope.user = user;
      });
    });
  
  });