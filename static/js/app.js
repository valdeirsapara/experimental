var app = angular.module("RootApp",[]);

app.config(function($httpProvider){
    function _getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== ''){
            const cookies = document.cookie.split(';');
            for (let i= 0; i <cookies.length;i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) ===(name + '=')){
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                }
            }
        }
        return cookieValue
    }

    let csrf_token =  $('input[name=csrfmiddlewaretoken]').val() || _getCookie('csrftoken');

    $httpProvider.defaults.headers.post['X-CSRFToken'] = csrf_token;
    $httpProvider.defaults.headers.patch['X-CSRFToken'] = csrf_token;
    $httpProvider.defaults.headers.put['X-CSRFToken'] = csrf_token;
    $httpProvider.defaults.headers.delete= { 'X-CSRFToken': csrf_token};
    $httpProvider.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
})

app.config(function($interpolateProvider){
    $interpolateProvider.startSymbol('[[');
    $interpolateProvider.endSymbol(']]');
});

app.directive('mask', ['$parse', function ($parse) {
	return {
		restrict: 'A',
		link: function (scope, elem, attrs) {
            $(elem).mask(attrs.mask);
		}
	};
}]);

app.directive('fileModel', ['$parse', function ($parse) {
	return {
		restrict: 'A',
		link: function (scope, element, attrs) {
			var model = $parse(attrs.fileModel);
			var modelSetter = model.assign;

			element.bind('change', function () {
				scope.$apply(function () {
					modelSetter(scope, element[0].files[0]);
				});
			});
		}
	};
}]);

// Controller principal padrão
app.controller('mainController', ['$scope', '$http', function($scope, $http) {
    // Controller padrão para páginas que não precisam de controller específico
    console.log('mainController initialized');
    $scope.app = {
        name: 'GEST',
        version: '1.0'
    };
    
    // Initialize any default functionality
    $scope.init = function() {
        console.log('App initialized:', $scope.app);
    };
    
    // Call init when controller loads
    $scope.init();
}]);