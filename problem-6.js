/** Problem 06 :  (Current Salary )  */

var experience = 3;
var startingSalary = 15000;
var currentSalary =startingSalary; 

for (var i = 1; i <= experience; i++) {
  currentSalary +=  currentSalary *5/100;}

console.log(currentSalary.toFixed(2));