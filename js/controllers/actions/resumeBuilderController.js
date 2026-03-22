
var app = angular.module("fistApp");
app.controller('resumeBuilderController', function($scope, $http, $timeout,$sce,$window) {

    $scope.userDetails = {};
    $scope.selectedTemplate = 'basic';
    $scope.isExporting = false; 
    $scope.resumeConfig = {
        personal: true,
        work: true,
        edu: true,
        skills:true
    };

    function fetchUserDetails() {
        var payload = {
            email: $scope.user.email,
            userid: $scope.userId,
            fetchUserDetails: true
        };

        var apiEndpoint = "https://axl6icoqul.execute-api.ap-south-1.amazonaws.com/fistcraft_v2/user";

        $http.post(apiEndpoint, payload)
            .then(function(response) {
                $scope.userDetails = response.data.userData;
            })
            .catch(function(err) {
                console.error("unable to fetch the user data", err);
            });
    }

    fetchUserDetails();

    $scope.selectTemplate = function(name) {
        $scope.selectedTemplate = name;
    };

    $scope.previewDownload=function(){
        $scope.isExporting = true;
    }
    $scope.switchEditMode=function(){
        $scope.isExporting = false;
    }

    $scope.exportToPDF = function() {
        $scope.isExporting = true;

        $timeout(function() {
            const element = document.getElementById('resume-canvas');
            
            const opt = {
                margin:       [0.2, 0.2, 0.2, 0.2],
                filename:     ($scope.userDetails.firstname || 'User') + '_Resume.pdf',
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { 
                    scale: 2, 
                    useCORS: true, 
                    letterRendering: true,
                    width: 800,
                    scrollX: 0,
                    scrollY: 0
                },
                jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
            };

            html2pdf().set(opt).from(element).toPdf().get('pdf').then(function(pdf) {
                $scope.isExporting = false;
                $scope.$apply();
            }).save();
        }, 600); 
    };

    $scope.trustAsHtml = function(html) {
        return $sce.trustAsHtml(html || "");
    };

    $window.previewImage = function(event) {
        var file = event.target.files[0];
        if (file) {
            var reader = new FileReader();
            reader.onload = function(e) {
                // Update the image src directly
                var output = document.getElementById('profilePic');
                output.src = e.target.result;
                
                // Optional: If you want to save the image to your userDetails object
                $scope.$apply(function() {
                    $scope.userDetails.profileImage = e.target.result;
                });
            };
            reader.readAsDataURL(file);
        }
    };

});