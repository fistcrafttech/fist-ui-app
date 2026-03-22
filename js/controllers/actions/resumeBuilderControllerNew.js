var app = angular.module("fistApp");

app.directive('ckEditor', function($timeout) {
    return {
        require: '?ngModel',
        link: function(scope, elm, attr, ngModel) {
            // Using the safe 4.22.1 version to avoid License Key errors
            var ck = CKEDITOR.replace(elm[0], {
                toolbar: [
                    { name: 'basicstyles', items: ['Bold', 'Italic', 'Underline', 'Strike', '-', 'RemoveFormat'] },
                    { name: 'paragraph', items: ['NumberedList', 'BulletedList', '-', 'Outdent', 'Indent', '-', 'JustifyLeft', 'JustifyCenter', 'JustifyRight'] },
                    { name: 'styles', items: ['Format', 'Font', 'FontSize'] },
                    { name: 'colors', items: ['TextColor', 'BGColor'] },
                    { name: 'tools', items: ['Maximize', 'Source'] }
                ],
                height: '800px',
                removePlugins: 'elementspath',
                resize_enabled: false,
                // This ensures the editor looks like a page
                bodyClass: 'resume-page-body'
            });

            if (!ngModel) return;

            ck.on('instanceReady', function() {
                ck.setData(ngModel.$viewValue);
            });

            ck.on('change', function() {
                scope.$apply(function() {
                    ngModel.$setViewValue(ck.getData());
                });
            });

            ngModel.$render = function() {
                if (ck) ck.setData(ngModel.$viewValue);
            };

            scope.$on('$destroy', function() {
                if (ck) {
                    ck.destroy(true);
                }
            });
        }
    };
});

// app.controller('resumeBuilderController', function($scope, $http, $timeout, $sce) {
    
//     $scope.selectedTemplate = 'basic';
//     $scope.isExporting = false;

//     // Initial Full-Page Template
//     const defaultTemplate = `
//         <div style="text-align:center;">
//             <h1 style="margin-bottom:0px;">NARENDRA TEST USER</h1>
//             <p>fistcrafttechnologies@gmail.com | Hyderabad, Telangana</p>
//         </div>
//         <hr />
//         <h3>PROFESSIONAL EXPERIENCE</h3>
//         <ul>
//             <li><strong>Software Developer</strong> | FistCraft (2024 - Present)
//                 <ul>
//                     <li>Integrated CKEditor 4 for full-page resume editing.</li>
//                     <li>Developed PDF export functionality using html2pdf.</li>
//                 </ul>
//             </li>
//         </ul>
//         <h3>EDUCATION</h3>
//         <p><strong>Bachelor of Technology</strong><br>Your University Name (2020 - 2024)</p>
//         <h3>SKILLS</h3>
//         <p>AngularJS, Java, Spring Boot, SQL, HTML2PDF</p>
//     `;

//     $scope.resumeHtml = defaultTemplate;

//     $scope.exportToPDF = function() {
//         $scope.isExporting = true;
        
//         $timeout(function() {
//             // We print from a hidden div to ensure no UI elements (toolbars) appear in PDF
//             const element = document.getElementById('resume-print-area');
            
//             const opt = {
//                 margin: [10, 10, 10, 10],
//                 filename: 'Resume_Narendra.pdf',
//                 image: { type: 'jpeg', quality: 0.98 },
//                 html2canvas: { scale: 2, useCORS: true },
//                 jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
//             };

//             html2pdf().set(opt).from(element).save().then(function() {
//                 $scope.isExporting = false;
//                 $scope.$apply();
//             });
//         }, 500);
//     };

//     $scope.trustAsHtml = function(html) {
//         return $sce.trustAsHtml(html);
//     };
// });


var app = angular.module("fistApp");

// ... (Keep your ckEditor directive exactly as it is) ...

app.controller('resumeBuilderController', function($scope, $http, $timeout, $sce) {
    
    $scope.isExporting = false;
    $scope.resumeHtml = ""; 

    function init() {
        var templatePath = 'views/actions/resumeTemplates/resume-template1.html'; 

        $http.get(templatePath)
            .then(function(response) {
                $scope.resumeHtml = response.data;
                console.log("Template loaded successfully.");
                $timeout(function() {
                    if (window.CKEDITOR && CKEDITOR.instances) {
                        // We look for the first instance or the one bound to your textarea
                        for (var instance in CKEDITOR.instances) {
                            CKEDITOR.instances[instance].setData($scope.resumeHtml);
                        }
                    }
                }, 200);
            })
            .catch(function(err) {
                console.error("Error: Could not find resumeTemplate1.html at " + templatePath, err);
                $scope.resumeHtml = "<h3>Template not found. Please check the file path in the controller.</h3>";
            });
    }

    init();

    $scope.exportToPDF = function() {
        $scope.isExporting = true;
        
        $timeout(function() {
            const element = document.getElementById('resume-print-area');
            
            const opt = {
                margin: [5, 5, 5, 5], // T, R, B, L in mm
                filename: 'Professional_Resume.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { 
                    scale: 2, 
                    useCORS: true,
                    logging: false,
                    letterRendering: true
                },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            html2pdf().set(opt).from(element).save().then(function() {
                $scope.isExporting = false;
                $scope.$apply();
            });
        }, 600);
    };

    $scope.trustAsHtml = function(html) {
        return $sce.trustAsHtml(html);
    };
});