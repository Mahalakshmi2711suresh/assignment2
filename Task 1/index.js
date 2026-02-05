<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Training</title>
</head>
<body>
    <h1>JavaScript Training Exercises</h1>
    <script>
        /***********************
         1. Welcome Program
        ************************/
        let userName = prompt("Enter your name:");
        alert("Hi " + userName + ", Welcome to JavaScript Training");
        console.log("Hi " + userName + ", Welcome to JavaScript Training");

        /***********************
         2. Console Methods
        ************************/
        console.log(500);
        console.warn("This is a warning message");
        console.error("This is an error message");
        // console.clear(); // uncomment to clear console

        /***********************
         3. Data Type Identification
        ************************/
        let str = "JavaScript";
        let num = 25;
        let bool = true;
        let undef;
        let nul = null;

        console.log(str, typeof str);
        console.log(num, typeof num);
        console.log(bool, typeof bool);
        console.log(undef, typeof undef);
        console.log(nul, typeof nul);

        /***********************
         4. Arithmetic Operations
        ************************/
        let a = 20;
        let b = 5;

        console.log("Addition:", a + b);
        console.log("Subtraction:", a - b);
        console.log("Multiplication:", a * b);
        console.log("Division:", a / b);
        console.log("Modulus:", a % b);
        console.log("Exponent:", a ** b);

        /***********************
         5. Increment & Decrement
        ************************/
        let x = 10;

        console.log("Pre Increment:", ++x);
        console.log("Post Increment:", x++);
        console.log("After Post Increment:", x);

        console.log("Pre Decrement:", --x);
        console.log("Post Decrement:", x--);
        console.log("After Post Decrement:", x);

        /***********************
         6. Assignment Operators
        ************************/
        let num1 = 10;

        num1 += 5;
        console.log("+= :", num1);

        num1 -= 2;
        console.log("-= :", num1);

        num1 *= 3;
        console.log("*= :", num1);

        num1 /= 2;
        console.log("/= :", num1);

        num1 %= 4;
        console.log("%= :", num1);

        /***********************
         7. Array Access
        ************************/
        let skills = ["HTML", "CSS", "JavaScript", "React"];

        console.log("First Element:", skills[0]);
        console.log("Second Element:", skills[1]);
        console.log("Last Element:", skills[skills.length - 1]);
        console.log("Total Elements:", skills.length);

        /***********************
         8. Modify Array
        ************************/
        skills.push("Node.js");
        skills.pop();

        console.log("Updated Array:", skills);

        /***********************
         9. Student Object
        ************************/
        let student = {
          name: "Sharmila",
          age: 21,
          course: "JavaScript",
          city: "Chennai"
        };

        console.log(student.name);
        console.log(student.age);
        console.log(student.course);
        console.log(student.city);

        /***********************
        10. Nested Object Practice
        ************************/
        let company = {
          companyName: "Tech Solutions",
          trainer: {
            name: "Akash",
            subject: "JavaScript"
          }
        };

        console.log("Company Name:", company.companyName);
        console.log("Trainer Name:", company.trainer.name);
        console.log("Trainer Subject:", company.trainer.subject);
    </script>
</body>
</html>