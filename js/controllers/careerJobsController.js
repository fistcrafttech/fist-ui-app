var app = angular.module("fistApp");
app.controller("careerJobsController", function($scope,$state,$http,$sce,$stateParams) {
      $scope.jobs = [];
      $scope.isLoading = false;
      $scope.nextPageToken = null;

      $scope.isLoading=true;

      $scope.searchJobs = function(searchString) {
            var payload = {
                fetchAllJobs:true,
                fetchCareers:true,
                searchJob:searchString
            };
      
            var apiEndpoint = "https://axl6icoqul.execute-api.ap-south-1.amazonaws.com/fistcraft_v2/user";
      
            $http.post(apiEndpoint, payload)
              .then(function(response) {
                $scope.isLoading=false;
                $scope.jobs=response.data.response;
              })
              .catch(function(err) {
                  console.error("unable to fetch the user data", err);
              });
      
      };


      $scope.viewJobDetails = function(job) {
        $state.go("dashboard.careersJob", {
            selectedJobData: job 
        });
      };


    if ($stateParams.selectedJobData) {
        $scope.selectedJob = $stateParams.selectedJobData;
    } else {
        $state.go("dashboard.careers"); 
    }

    $scope.backToList = function() {
        $state.go("dashboard.careers"); 
    };

      $scope.searchJobs();
    $scope.isPopupOpen = false;
    $scope.popupTemplate = "";

    $scope.openJobDetail = function(job) {
        $scope.job = job; 
        $scope.popupTemplate = "views/careers/models/careerSearch-model.html"; 
        $scope.isPopupOpen = true;
    };

    $scope.closePopup = function() {
        $scope.isPopupOpen = false;
        $scope.popupTemplate = "";
    };




  });