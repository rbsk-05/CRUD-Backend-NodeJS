function sayHello(name){
  console.log("Hello, " + name + "!");
}
sayHello("Darshan");

var message = "";
console.log(global.message);

var logger = require('./logger');
logger("HEY!");

const path = require('path');
var pathObj = path.parse(__filename);
console.log(pathObj.base);

const os = require('os');
var totalMemory = os.totalmem();
var freeMemory = os.freemem();
console.log(`Total Memory: ${totalMemory}`);
console.log(`Free Memory: ${freeMemory}`);

const fs = require('fs');
const files = fs.readdirSync('./');
console.log(files);
fs.readdir('./', function(err, files){
  if(err) console.log('Error', err);
  else console.log('Result', files);
});

const EventEmitter = require('events');
const emitter = new EventEmitter();

emitter.on('messageLogged', function(){
  console.log('Listener called');
});

emitter.emit('messageLogged');

emitter.on('messageLogged', function(arg){
  console.log('Listener called', arg);
});

emitter.emit('messageLogged', {id: 1, url: 'http://'} );

const log = require('./logger');
log('message from app.js');