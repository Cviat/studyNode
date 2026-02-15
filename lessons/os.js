const os = require('os');



console.log(os.platform() );
console.log(os.arch() );  
console.log(os.cpus() );


const cpus = os.cpus()


for(let cpu of cpus) {
    console.log(cpu.model);
}