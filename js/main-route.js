var app = angular.module("fistApp", ["ui.router", "oc.lazyLoad"]);

app.run(function($transitions, $state, authService) {
  
  $transitions.onStart({}, function(trans) {
    return authService.waitForAuth().then(function(user) {
      var toState = trans.to();
      
      var isPublic = !!(toState.data && toState.data.isPublic);

      if (!isPublic && !user) {
        return $state.target("login");
      }
    });
  });
});

app.config(function($stateProvider, $urlRouterProvider) {

  $urlRouterProvider.otherwise(function($injector) {
    var $state = $injector.get('$state');
    var authService = $injector.get('authService');

    if (authService.isLoggedIn()) {
      return "/home/user-dashboards";
    } else {
      return "/login";
    }
  });

  $stateProvider

    .state("login", {
      url: "/login",
      templateUrl: "views/login.html",
      controller: "loginController",
      data: { isPublic: true },
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "css/style.css",
            "js/controllers/loginController.js"
          ]);
        }
      }
    })

    .state("logout", {
      url: "/logout",
      templateUrl: "views/login.html",
      controller: "loginController",
      data: { isPublic: true },
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "css/style.css",
            "js/controllers/loginController.js"
          ]);
        }
      }
    })

    .state("dashboard", {
      url: "/home",
      templateUrl: "views/homePage.html",
      controller: "dashboardController",  
      abstract: true, 
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "css/layout.css",
            "js/controllers/dashBoardController.js"
          ]);
        }
      }
    })
    .state("dashboard.home", {
      url: "/dashboard",
      templateUrl: "views/homePage.html",
      controller: "dashboardController",  
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "css/layout.css",
            "js/controllers/dashBoardController.js"
          ]);
        }
      }
    })
    .state("dashboard.modules", {
      url: "/modules",
      templateUrl: "views/modules.html",
      controller: "dashboardController",
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "js/controllers/dashBoardController.js"
          ]);
        }
      }
    })

    .state("dashboard.editProfile", {
      url: "/edit-profile",
      templateUrl: "views/profile/edit-profile.html",
      controller: "dashboardController",  
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "css/profile/edit-profile.css",
            "js/controllers/dashBoardController.js"
          ]);
        }
      }
    })

    .state("dashboard.userHome", {
      url: "/user-dashboards",
      templateUrl: "views/user/user-dashboard.html",
      controller: "dashboardController",  
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "css/user/user-dashboard.css",
            "js/controllers/dashBoardController.js"
          ]);
        }
      }
    })

    .state("dashboard.jobs", {
      url: "/careers/job-details",
      templateUrl: "views/careers/careerSearch.html",
      controller: "careerSearchController",  
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "css/careers/careerSearch.css",
            "js/controllers/careerSearchController.js"
          ]);
        }
      }
    })

    .state("dashboard.careers", {
      url: "/careers/career-all-jobs",
      templateUrl: "views/careers/career-jobs-card-view.html",
      controller: "careerJobsController",  
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "css/careers/career-jobs-card-view.css",
            "js/controllers/careerJobsController.js"
          ]);
        }
      }
    })

    .state("dashboard.careersJob", {
      url: "/careers/career-jobs",
      templateUrl: "views/careers/careerJobDetails.html",
      controller: "careerJobsController",
      params: {
        selectedJobData: null 
      },
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "css/careers/careerJobDetails.css",
            "js/controllers/careerJobsController.js"
          ]);
        }
      }
    })

    .state("dashboard.resumeBuilder", {
      url: "/actions/resume-builder",
      templateUrl: "views/actions/resume-builder.html",
      controller: "resumeBuilderController",
      params: {
        selectedJobData: null 
      },
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "css/actions/resume-builder.css",
            "js/controllers/actions/resumeBuilderController.js"
          ]);
        }
      }
    })

    .state("dashboard.resumeBuilderNew", {
      url: "/actions/resume-builder-new",
      templateUrl: "views/actions/resume-builder-new.html",
      controller: "resumeBuilderController",
      params: {
        selectedJobData: null 
      },
      resolve: {
        loadFiles: function($ocLazyLoad) {
          return $ocLazyLoad.load([
            "https://cdn.ckeditor.com/4.22.1/standard/ckeditor.js", 
        "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js",
            "css/actions/resume-builder-new.css",
            "js/controllers/actions/resumeBuilderControllerNew.js"
          ]);
        }
      }
    })

    .state("settings", {
      url: "/settings",
      templateUrl: "views/settings.html"
    })

    .state("careers", {
      url: "/careers",
      templateUrl: "views/careers.html"
    })

    .state("jobDetails", {
      url: "/job/:id",
      templateUrl: "views/job-details.html"
    });
});



