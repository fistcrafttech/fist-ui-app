angular.module("fistApp")
.service("authService", function($q, $timeout) {

  var self = this;
  self.user = null;

  firebase.auth().onAuthStateChanged(function(user) {
    $timeout(function() {
      self.user = user;
    });
  });

  this.waitForAuth = function() {
    var deferred = $q.defer();
    var unsubscribe = firebase.auth().onAuthStateChanged(function(user) {
      unsubscribe(); 
      self.user = user;
      deferred.resolve(user);
    });
    return deferred.promise;
  };

  this.isLoggedIn = function() {
    return self.user !== null;
  };

  this.logout = function() {
    return firebase.auth().signOut().then(function() {
      $timeout(function() {
        self.user = null;
      });
    });
  };
});