/*
Right now all of the API endpoints are publicly accessible, which allows for anyone who accesses the APP
to update add and delete the contents of the database

We will put everything behind authentication - users will need to sign up and login before doing CRUD actions

We will set up relationships between users and tasks

User #1 will not be able to CRUD tasks created by User #2 and so on

In this part we will discuss Authentication, Password Security, and Database Data Relations


To start off, lets look at how users and passwords are currently stored in the database,

we see the passwords in the database in 'plain text' - in a real world application this exposes all of the user's
information 

To help, we will use a hashed password that looks nothing like the plain text passwords - even if hacked, the
hashed passwords will look nothing like the originals as we will make it so that the passwords are not reversable

*/

let bcrypt = require('bcryptjs');

//create a simple saync function to test
let myFunction = async() => {
	//1.create a simple plain text password
	let password = 'Black0006!';

	//2. use bcrypt.hash() function to create a hashed password
		//.hash() function two arguments
		//1. the user password in plain text
		//2. a number representing the 'rounds' of ciphering to generate a hash 
				// 8 is a balanced number for security and speed

		let hashedPassword = await bcrypt.hash(password, 8);

		//display the plain text password
		console.log(password);
		//display the hashed password
		console.log(hashedPassword);

		// use bcrypt.compare() to compare the hash values
			//two arguments - the plainText and the hashed password
		let isMatch = await bcrypt.compare('Black0007!',hashedPassword);
		console.log(isMatch);

}

myFunction();

// encryption vs hashing

// original password -> encrypted password -> decrypted password
// apple123!!		 -> lksdjflkj249832!@D -> apple123!!

// hashing is 1 way -> cannot convert back to original -> will need to store a hash and compare it
// apple123!!		-> cjklsnkdjc.n2822#@##@32.mkmld2@