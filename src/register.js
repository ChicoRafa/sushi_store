const util = require("./util.js")

function registerAccount(email){
    util.log ("[REGISTER] " + email);
}

registerAccount("test@example.com");