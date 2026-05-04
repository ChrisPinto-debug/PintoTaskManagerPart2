// Check if connection and models files are working
//Run the database connection file
require('./db/mongoose');

//Import the models
let User = require('./models/user');
let Task = require('./models/task');

async function runTest(){
        try{

            //Create a new user document using the User model
            let user = new User({
                name: 'Test User',
                age: 25,
                email: 'test@Mail.com',
                password:'passTest1'
            })

            //Save the user document to MongoDB Atlas
            await user.save();
            console.log('User document was saved successfully')
            console.log(user);
            

            //Create a new task document using the User model
            let task = new Task({
                title: 'Learn how to create Mongoose DB models'
            })

            //Save the user document to MongoDB Atlas
            await task.save();
            console.log('task document was saved successfully')
            console.log(task);
           
            

        }
        catch(error){
            //Print any error
            console.log('Error', error.message);
        }
}

//Execute runTest
runTest();