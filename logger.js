const EventEmitter = require('events');
const emitter = new EventEmitter();

emitter.on('messageLogged', function(arg){
  console.log('Listener called', arg);
});

var url = "https://example.com/log";

function log(message){
  // Send an HTTP request
  console.log(message);
  emitter.emit('messageLogged', {id: 1, url: url} );
}

module.exports = log;
