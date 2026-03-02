var app = angular.module("fistApp");
app.controller("dashboardController", function($scope,$state,$http) {
    console.info("Dashboard Controller Loaded");
    $scope.user = JSON.parse(localStorage.getItem("user"));

    $scope.goToProfile=function(){
        $state.go("dashboard.editProfile");
    }

    $scope.loginProfile={
        "user": {
          "identity": {
            "userId": "FC-1020003",
            "firstName": $scope.user.displayName.split(" ")[0],
            "lastName": $scope.user.displayName.split(" ")[1],
            "displayName": $scope.user.displayName, 
            "dateOfBirth": "1995-08-15",
            "photoURL": $scope.user.photoURL,
            "email": $scope.user.email
          },
          "contact": {
            "phoneNumber": $scope.user.phoneNumber || "N/A",
          },
          "location": { 
            "city": "Hyderabad",
            "state": "Telangana",
            "country": "India"
          },
          "educationAndWork": {
            "highestEducation": "Btech",
            "fieldOfStudy": "CSE",
            "currentOccupation": "Software",
            "industry": "IT",
            "yearsOfExperience": 1
          },
          "systemInfo": {
            "role": "ADMINISTRATOR",
            "accountStatus": "ACTIVE",
            "lastLogin": $scope.user.lastLoginAt ? new Date(parseInt($scope.user.lastLoginAt)).toLocaleString() : "N/A",
          }
        }
      };

      $scope.activeTab = 'login'; // Set default open tab

      $scope.toggleTab = function(tabName) {
          if ($scope.activeTab === tabName) {
              $scope.activeTab = null; // Close if clicking the same one
          } else {
              $scope.activeTab = tabName; // Open new one
          }
      };



  });