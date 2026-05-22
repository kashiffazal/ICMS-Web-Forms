//import firebase from 'firebase';
import firebase from 'firebase/app';
import 'firebase/app';
import 'firebase/firestore';
// change lines below with your own Firebase snippets!
var config = {
    apiKey: "AIzaSyCpq1QamSOVqm8xoSKXmid5qjsOvl7Jc5g",
    authDomain: "complain-management-syst-6adc8.firebaseapp.com",
    databaseURL: "https://complain-management-syst-6adc8.firebaseio.com",
    projectId: "complain-management-syst-6adc8",
    storageBucket: "complain-management-syst-6adc8.appspot.com",
    messagingSenderId: "799612843388",
    appId: "1:799612843388:web:bd4a8f65abef6685"
};
const Firestore = firebase.initializeApp(config);
export default Firestore;