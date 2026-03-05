function IndexController($scope, $http) {
    console.log('IndexController initialized');
    
    $scope.count = 0;

    $scope.add = function() {
        $scope.count++;
    };
}