// 1.Convert the following highlighted identifiers to Camel Case notation:

//     // let some_month
// let someMonth;

//     // function the Month()
// function theMonth() {
// };

//     // let current-month
// let currentMonth;

//     // let summer_month
// let summerMonth;

//     // let MyLibrary-function
// let myLibraryFunction;


//2. Give me an example of a numeric literal expression, a string literal expression,
//  a Boolean literal expression, and a null literal expression.

// //numeric literal expression
// 345;

// //string literal expression
// "hypertrophy";

// //boolean literal expression
// true;

// //null literal expression
// null;

//3. Give me two examples of complex / variable expressions.

// //variable expression
// let iThisNumber = 4;
// let strMyName = "Lii";

// // complex variable expression
// let iManipulatedNumber = iThisNumber * (iThisNumber/2);
// let iOtherNumber = iManipulatedNumber / iThisNumber;


//4. Declare (but do not assign) 9 variables for the following identifiers: 
// First Name, Last Name, Address, City, State, Zip Code, Your Age, Referral Source,
//  May We Contact You. Use Camel Casing and Hungarian Notation when naming your identifiers.

// let strFirstName, strLastName, strAddress, strCity, strState, iZipCode, iYourAge, strReferralSource, bMayWeContactYou;

//5. Take the 3 of the 9 variables that you created above and demonstrate 3 ways for
//  declaring and assigning values to those variables.

// const iZipCode = 90210;
// let bMayWeContactYou = false;
// var strCity = "San Diego";

//6. Create a variable.
// Add a number and a string and display the coerced result in the browser’s console window.
// let strIAndStr = 43 + "string";
// console.log(strIAndStr);


//7. Create two variables.
// For the first variable, add a Boolean and a string and display the coerced result.
// For the second variable, add a number and a Boolean and display the coerced result.

// let strBAndStr = true + "string";
// console.log(strBAndStr);

// //Result: "truestring"

// let strIAndB = 123 + false;
// console.log(strIAndB);

//Result: 123

//8. Is the following string literal valid? If not, how would you fix it?

// let someString = 'Who once said, "Only two things are infinite, the universe and human stupidity, and I'm not sure about the former."'
// console.log(someString)

//No, it is not a valid string literal.

//Correction :
//let someString = "Who once said, \"Only two things are infinite, the universe 
// and human stupidity, and I'm not sure about the former.\""
// console.log(someString)


//9. Create a variable that produces a null value in the console window.
// Then, create a variable that produces an undefined value in the console window.

// let varRandom = null;

// console.log(varRandom);

// let varUndefinedValue;

// console.log(varUndefinedValue);

//10. Use the unary typeof operator on various literals to return the following types
//  within the console window: string, number, Boolean, object, and undefined.

// console.log(typeof("string"));
// console.log(typeof(7892));
// console.log(typeof(false));
// console.log(typeof(console));
// console.log(typeof(randomString));

//11. Within an alert box, use the concatenation operator (+) to 
// display text in the alert box that appears as follows:
// Substitute my name for your name. Although not necessary in practice, I want you to use
// 2 concatenation operators to construct this string of text. One after the text “Hello”
// and a second one after your name and before the comma.

// Hello Zak Ruvalcaba, welcome to the JavaScript class!


// window.alert("Hello " + "Lii Togiaso" + ", welcome to the JavaScript class!");


//12. Declare a variable called name and set it equal to your name.
// Substitute your name in the previous alert string with the variable instead.

// let strMyName = "Lii Togiaso";

// window.alert("Hello " + strMyName + ", welcome to the JavaScript class!");

//13. Declare a variable called course and set it equal to “JavaScript”.
// Rework your alert string so that it displays the string of text but using the variables
//  as opposed to hard coded text.

// let strCourse = "JavaScript";

// window.alert("Hello " + strMyName + ", welcome to the " + strCourse + " class!");


//14. Rework the above string so that a line break is added right before the word “Welcome”.
// Your alert box should display as follows:

// Hello Zak Ruvalcaba.
// Welcome to the JavaScript class!

// window.alert("Hello " + "Zak Ruvalcaba" + ". \nWelcome to the JavaScript class!");

//15. Replace the hardcoded string of your name with a prompt that asks the user for their name.
//  The prompt’s response will now be captured in the name variable.


// let strMyName = window.prompt("What is your full name?");

// window.alert("Hello " + strMyName + ". \nwelcome to the JavaScript class!");

//16. Replace the hardcoded string of the class you are taking with a prompt that asks
// the user for the class they are taking. The prompt’s response will now be captured in 
// the course variable.

// let strMyName = window.prompt("What is your full name?");
// let strCourse = window.prompt("What is the name of the class you are taking?");

// window.alert("Hello " + strMyName + ". \nWelcome to the " + strCourse + " class!");

//17. Declare a variable called x and assign it a value of 10.
// Declare a variable called y and assign it a value of 20.
// Display the sum of those two numbers in the console window.

// let iX = 10;
// let iY = 20;

// console.log(iX + iY);

//18. Declare a variable called x and assign it a value of 20.
// Add and assign 20 to that variable and display the result in the console window.
// The result should be 40.

// let iX = 20;
// iX = iX + 20;

// console.log(iX);

//19. Declare a variable called x and assign it a value of 20.
// Multiply and assign 5 to that variable and display the result in the console window.
// The result should be 100.


// let iX = 20;
// iX = iX * 5;

// console.log(iX);

//20. Declare a variable called x and assign it a value that equals the remainder of 20
//  divided by 3.
// Divide and assign 1 to that variable and display the result in the console window.
// The result should be 2. If you got 6.66 try again.

// let iX = 20 % 3;
// iX = iX / 1;

// console.log(iX);

//21. Using a set of Comparison and Logical operators
// , write an application that evaluates to true and displays the result within the console window.

// let iX = 92;

// let iY = 99;

// console.log(iX < iY && iY - iX > 5);


//22. Using a set of Comparison and Logical operators,
//  write an application that evaluates to false and displays the result within the console window.
//  The application cannot use the same operators used in the previous application.


// let iX = 100;

// let iY = 33;

// console.log(iX == iY &&  iX % iY == 0 );
