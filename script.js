// 1. Current date print karo (YYYY-MM-DD format).
var currentDate = new Date();
console.log(`Current date (YYYY-MM-DD format): ${currentDate.getFullYear()}-${currentDate.getMonth()+1}-${currentDate.getDate()}`);

// 2. Current time print karo (HH:MM:SS 24-hour format).
var currentTime = new Date();
console.log(`Current time (HH:MM:SS 24-hour format): ${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`);

// 3. Aaj ka day name print karo (e.g., Monday).
var currentDay = new Date();
var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var dayName = days[currentDay.getDay()];
console.log(`Day Name: ${dayName}`);

// // 4. Month ka name print karo (e.g., December).
var currentMonth = new Date();
var months = ["January", "Febrary", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var monthName = months[currentMonth.getMonth()];
console.log(`Month Name: ${monthName}`);

// 5. Kisi given string "2025-01-01" ko Date object me convert karo aur:
var givenString = "01-01-2025";        
var dateObject = new Date(givenString);
console.log(dateObject);
console.log(`Type of dateObject(variable): ${typeof(dateObject)}`);

var $Year = dateObject.getFullYear();
var $Month = dateObject.getMonth()+1;
var $Day = dateObject.getDate();
var $dayName = days[dateObject.getDay()];


// Year print karo
console.log(`Year: ${$Year}`);

// Month print karo
console.log(`Month: 0${$Month}`);

// Day print karo
console.log(`Day: 0${$Day}`);
console.log(`Day Name: ${$dayName}`);