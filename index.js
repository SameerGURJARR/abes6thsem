// FileSystem.unlinksync("./abes.txt");
// FileSystem.unlink("./a1.txt",() =>()  );
//     if(err) {
//     console.log("Error", err)
//     }
//     else{
//         console.log("data delete")
//     }
// });

const os= require('os');

console.log("system.platform",os.platform());
console.log("userinfo",os.userInfo());
console.log("cpu", os.arch());
console.log("free memory", os.freemem()); //to check the free memory in system
console.log("total memory", os.totalmem()); //to check the total memory in system
console.log("uptime", os.uptime()); //to check the uptime of system
console.log("homedir", os.homedir()); //to check the home directory of system
console.log("host name", os.hostname()); //to check the hostname of system
