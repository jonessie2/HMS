
import User from "../models/User";

// REGISTER USER
const registerUser = async (req, res) => {
    try {
        const user= await User.create(req.body);
    await user.save();
    res.json(user);
    }catch(error){
        res.status(500).json({
            message: error.message
        }); 

    }
}
export default registerUser;