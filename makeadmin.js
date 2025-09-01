const User = require('./models/User');
const bcrypt = require('bcrypt');
async function makeAdmin() {
    try {
        let user = await User.findOne({ email: "tyguishi1703@gmail.com" })
        if (user) {
            console.log("user updated");
        } else {
            let user = new User();
            user.firstName = "Ishika";
            user.lastName = "Tyagi";
            user.email = "tyguishi1703@gmail.com";
            let encryptedPassword = bcrypt.hashSync('12345', 10);
            user.password = encryptedPassword;
            user.userType = 'Admin';
            await user.save();
            console.log("user saved sucessfully...");
        }

    } catch (err) {
        console.log(err);
    }
}
module.exports = makeAdmin