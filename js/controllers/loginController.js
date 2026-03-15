var app = angular.module("fistApp");
app.controller("loginController", function($scope,$state,$http) {

    $scope.showLogoutMessage = false;
  
    $scope.signInWithGoogle = function() {
      var provider = new firebase.auth.GoogleAuthProvider();
  
      firebase.auth()
        .signInWithPopup(provider)
        .then(function(result) {
          $scope.$apply(function() {
            $scope.user = result.user;
            if($scope.user) {
              console.info("Login Successful:", $scope.user);
              // addUserToDatabase();

              localStorage.setItem("user", JSON.stringify($scope.user));
              $state.go("dashboard.userHome");
            }
          });
        })
        .catch(function(error) {
          console.error("Login Error:", error);
        });
    };

    function addUserToDatabase(user) {
        var nameParts = $scope.user.displayName ? $scope.user.displayName.split(' ') : ['', ''];
        var payload = {
            email: $scope.user.email,
            firstname: nameParts[0],
            lastname: nameParts.slice(1).join(' '), 
            googleSignIn:true
        };

        var apiEndpoint = "https://axl6icoqul.execute-api.ap-south-1.amazonaws.com/fistcraft_v2/user";

        $http.post(apiEndpoint, payload)
          .then(function(response) {
                  var userId = response.data.id; 
                  
                  // $scope.user = dbUser;
                  localStorage.setItem("userId",userId);
                  $scope.user.userId = userId;
                  localStorage.setItem("user", JSON.stringify($scope.user));
                  $state.go("dashboard.userHome");
              
          })
          .catch(function(err) {
              console.error("Database Synchronization Failed:", err);
              alert("Logged in with Google, but failed to sync with Database.");
          });
    }

  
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