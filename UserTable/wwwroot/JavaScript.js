var app = angular.module('studenttableApp', []);

app.controller('StudentController', function ($scope) {

    $scope.students = [
        { id: 1, name: "Jana", gender: "Female" },
        { id: 2, name: "Jawad", gender: "Male" },
        { id: 3, name: "Ali", gender: "Male" },
        { id: 4, name: "Sara", gender: "Female" },
        { id: 5, name: "Jad", gender: "Male" },
        { id: 6, name: "Lea", gender: "Female" }
    ];

    $scope.displayedStudents = [...$scope.students];

    $scope.SearchStudents = function () {
        var search = ($scope.searchValue || "").toLowerCase();

        $scope.displayedStudents = $scope.students.filter(function (student) {
            return student.name.toLowerCase().includes(search) ||
                student.gender.toLowerCase().includes(search);
        });
    };

});
