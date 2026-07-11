import ApiService from "../../Service/apiService.mjs";
import User from "./userMd.mjs";

const getAllUsers = async (query) => {
    const feature = new ApiService(User, query).find().sort().pagination().select().populate();

    const result = await feature.execute();
    return result;
};

const getOneUser = async (id) => {
    const user = await User.findById(id);
    return user;
};

const updateUser = async (id, fields) => {
    const user = await User.findByIdAndUpdate(id, { fields }, { new: true, runValidators: true });

    return user;
};

const removeUser = async (id) => {
    const user = await User.findByIdAndDelete(id)

    return user
}

export {
    getAllUsers,
    getOneUser,
    updateUser,
    removeUser,
}