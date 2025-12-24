const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/ask', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true
});


// membuat Schema




// Menambah satau data
// const contact1 = new Contact({
//     nama: 'Gulliman',
//     noHP: "0897563232",
//     email: 'ultra@gmail.com'
// });


// contact1.save().then((contact) => {
//     console.log(contact);
// })