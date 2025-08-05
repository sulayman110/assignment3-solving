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
