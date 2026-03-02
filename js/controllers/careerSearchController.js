var app = angular.module("fistApp");
app.controller("careerSearchController", function($scope,$state,$http,$sce) {
      $scope.jobs = [];
      $scope.isLoading = false;
      $scope.nextPageToken = null;

      $scope.searchJobs = function(isNextPage) {
          $scope.isLoading = true;
          
          if (!isNextPage) {
              $scope.jobs = [];
              $scope.nextPageToken = null;
          }

          const proxy = "https://corsproxy.io/?";
          let targetUrl = "https://serpapi.com/search.json?engine=google_jobs&q=" 
                          + encodeURIComponent($scope.searchQuery) 
                          + "&ltype=1&api_key=dbaea46dec16d844debb3bc969f1c513e06539c90ba8eef4ae169ecdf8309465";

          if (isNextPage && $scope.nextPageToken) {
              targetUrl += "&next_page_token=" + $scope.nextPageToken;
          }

          $http.get(proxy + encodeURIComponent(targetUrl))
              .then(function(response) {
                  const data = response.data;
                  
                  if (isNextPage) {
                      $scope.jobs = $scope.jobs.concat(data.jobs_results); 
                  } else {
                      $scope.jobs = data.jobs_results || [];
                  }
                  $scope.nextPageToken = data.serpapi_pagination ? data.serpapi_pagination.next_page_token : null;
                  
                  $scope.isLoading = false;
              })
              .catch(function(error) {
                  console.error("Error:", error);
                  $scope.isLoading = false;
              });
      };

    //   $scope.openJobDetail = function(job) {
    //     $scope.job=job;
    //     $mdDialog.show({
    //         templateUrl: '../../../views/careers/models/careerSearch-model.html',
    //         parent: angular.element(document.body),
    //         clickOutsideToClose: false,
    //         scope: $scope,
    //         preserveScope: true,
    //         controller: function($scope) {
                
    //             $scope.confirmThis = function() {
    //                 $mdDialog.hide();
    //             };

    //             $scope.cancel = function() {
    //                 $mdDialog.cancel();
    //             };

    //         }
    //     })
    // };

    $scope.isPopupOpen = false;
    $scope.popupTemplate = "";

    $scope.openJobDetail = function(job) {
        $scope.job = job; 
        $scope.popupTemplate = "/views/careers/models/careerSearch-model.html"; 
        $scope.isPopupOpen = true;
    };

    $scope.closePopup = function() {
        $scope.isPopupOpen = false;
        $scope.popupTemplate = "";
    };




  });