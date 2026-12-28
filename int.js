const PromptSync = require("prompt-sync")();

const age = PromptSync("Please enter your age ");

if(age<17){
    console.log("You can not vote.")
}else{
    console.log("You can vote e")
}


