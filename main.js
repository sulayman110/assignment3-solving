// * Problem -01 ( Divide the Asset ) */

var area = 2060;
if(area <= 3000){
    area=area/2 ;
    console.log(area)
}

//  Problem -02 ( Cycle or Laptop ) */
var money = 30000;
if(money >=25000){console.log('Laptop')
}
else if(money >= 10000){
    console.log('Cycle')
}
else{console.log('Chocolate')
    
}

// /** Problem -03 ( Medicine Planner ) *
var lastDay = 0;
while (lastDay <= 30) {
  if (lastDay % 3 === 0) {
    console.log(lastDay, "- medicine");
  } else {
    console.log(lastDay, "- rest");
  }
  lastDay++;
}


/** Problem 04 - (Delete / Store) */

var fileName = [
    "result.pdf",
    "data.docx",
    "pdfData.jpg",
    "#exp.mp4",
    "docx.txt",
    "docx.xpdf",
    "slipdf.txt"
];
for(var  fileName of fileName)
    if (fileName[0] === '#' || fileName.endsWith('.pdf') || fileName.endsWith('.docx')) {
        console.log("Store");
    } else {
        console.log("Delete");
    }

    /** Problem 05 - ( PH Email Generator )  */
var student = [
    { name: "jhankar", roll: 1014, department: "cse" },
    { name: "monu", roll: 99, department: "eee" },
    { name: "mewo", roll: 96, department: "cse" }
];

for (let students of student) {
    let email = students.name + students.roll + '.' + students.department + '@ph.ac.bd';
    console.log(email);
}


/** Problem 06 :  (Current Salary )  */

var experience = 3;
var startingSalary = 15000;
var currentSalary =startingSalary; 

for (var i = 1; i <= experience; i++) {
  currentSalary +=  currentSalary *5/100;}

console.log(currentSalary.toFixed(2));
