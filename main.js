// Initialize Firebase (ADD YOUR OWN DATA)
var config = {
 apiKey: "AIzaSyA8DNflv7Vur6D1hGjqD5vcpcwwwglnEX0",
  authDomain: "buildcraft-88308.firebaseapp.com",
  projectId: "buildcraft-88308",
  storageBucket: "buildcraft-88308.firebasestorage.app",
  messagingSenderId: "509119752712",
  appId: "1:509119752712:web:78c234684b9eb5da093fbd",
  databaseURL: "https://buildcraft-88308-default-rtdb.firebaseio.com/"
};
firebase.initializeApp(config);

// Reference messages collection
var messagesRef = firebase.database().ref('messages');

// Listen for form submit
document.getElementById('contactForm').addEventListener('submit', submitForm);

// Submit form
function submitForm(e){
  e.preventDefault();

  // Get values
  var name = getInputVal('name');
  var worktype = getInputVal('worktype');
  var email = getInputVal('email');
  var phone = getInputVal('phone');
  var message = getInputVal('message');

  // Save message
  saveMessage(name, worktype, email, phone, message);

  // Show alert
  document.querySelector('.alert').style.display = 'block';

  // Hide alert after 3 seconds
  setTimeout(function(){
    document.querySelector('.alert').style.display = 'none';
  },3000);

  // Clear form
  document.getElementById('contactForm').reset();
}

// Function to get get form values
function getInputVal(id){
  return document.getElementById(id).value;
}

// Save message to firebase
function saveMessage(name, worktype, email, phone, message){
  var newMessageRef = messagesRef.push();
  newMessageRef.set({
    name: name,
    company:worktype,
    email:email,
    phone:phone,
    message:message
  });
}