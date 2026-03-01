// var app = angular.module("fistApp",["ui.router"]);
// app.config(function ($stateProvider, $urlRouterProvider) {

//     $urlRouterProvider.otherwise("/dashboard");

//     $stateProvider

//         .state("dashboard", {
//       url: "/dashboard",
//       templateUrl: "views/dashboard.html",
//       controller: "dashboardController",  
//       resolve: {
//         loadFiles: function($ocLazyLoad) {
//           return $ocLazyLoad.load([
//             "/css/layout.css",
//             "/home/js/dashBoardController.js"
//           ]);
//         }
//       }
//     })

//     .state("editProfile", {
//       url: "/edit-profile",
//       templateUrl: "views/edit-profile.html",
//       controller: "dashboardController",  
//       resolve: {
//         loadFiles: function($ocLazyLoad) {
//           return $ocLazyLoad.load([
//             "/css/edit-profile.css",
//             "/home/js/dashBoardController.js"
//           ]);
//         }
//       }
//     })

//         .state("modules", {
//             url: "/modules",
//             templateUrl: "pages/modules.html"
//         })

//         .state("reports", {
//             url: "/reports",
//             templateUrl: "pages/reports.html"
//         })

//         .state("settings", {
//             url: "/settings",
//             templateUrl: "pages/settings.html"
//         });
// })

// app.controller("mainController", function($scope) {
//     // global logic here if needed
// });