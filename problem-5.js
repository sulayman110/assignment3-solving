// Value of  Student ( object ) 
// Output (string)
// { name: "jhankar" , roll: 1014 ,department: "cse"  }
// jhankar1014.cse@ph.ac.bd
// { name: "monu" , roll: 99,department: "eee"  }
// monu99.eee@ph.ac.bd
// { name: "mewo" , roll: 96 ,department: "cse"  }
// mewo96.cse@ph.ac.bd


// নিচের কোড স্নিপেট টি কপি করো ,  প্রোগ্রাম টি কে  কমপ্লিট করো  এবং console.log করে ঠিক যেভাবে আউটুপুট দেখাতে বলা হয়েছে সে আউটপুট দেখাও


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




