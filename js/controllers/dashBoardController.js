var app = angular.module("fistApp");
app.controller("dashboardController", function($scope,$state,$http) {
    console.info("Dashboard Controller Loaded");
    $scope.user = JSON.parse(localStorage.getItem("user"));
    $scope.userId = JSON.parse(localStorage.getItem("userId"));
    $scope.goToProfile=function(){
        $state.go("dashboard.editProfile");
    }

    function fetchUserDetails(){
      var payload = {
          email: $scope.user.email,
          userid: $scope.userId,
          fetchUserDetails:true
      };

      var apiEndpoint = "https://axl6icoqul.execute-api.ap-south-1.amazonaws.com/fistcraft_v2/user";

      $http.post(apiEndpoint, payload)
        .then(function(response) {
          $scope.userDetails=response.data.userData;

            
        })
        .catch(function(err) {
            console.error("unable to fetch the user data", err);
        });

    }

    if($state.current.name==="dashboard.editProfile"){
      fetchUserDetails();
    }

    $scope.updateUserData=function(){
      var apiEndpoint = "https://axl6icoqul.execute-api.ap-south-1.amazonaws.com/fistcraft_v2/user";
      var payload=$scope.userDetails;
      payload.updateUserDetails=true;

      $http.post(apiEndpoint,payload )
        .then(function(response) {
           showToast("User Data Updated Successfully!");
        })
        .catch(function(err) {
            console.error("unable to fetch the user data", err);
        });
    }

    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast-success';
        toast.innerText = message;
    
        document.body.appendChild(toast);
    
        setTimeout(() => {
            toast.classList.add('hide'); 
            toast.addEventListener('transitionend', () => {
                toast.remove();
            });
        }, 3000);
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