import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

import AppError from "../../Utils/AppError.mjs";
import User from "../User/userMd.mjs";
import ApiResponse from "../../Utils/ApiResponse.mjs";

dotenv.config();

// * register
export const register = async (req, res, next) => {
    try {
        const { password: userPass, email, firstName, lastName, salutation } = req.body;

        // user exist
        const userExist = await User.findOne({ email }).lean();
        if (userExist) {
            throw AppError.conflict("This email already exist.");
        }

        // validation password
        const passReg = new RegExp(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#()_\-+=])[A-Za-z\d@$!%*?&^#()_\-+=]{8,}$/);
        if (!passReg.test(userPass)) throw AppError.badRequest("Invalid Password");

        // hashing password
        const passHash = bcrypt.hashSync(userPass, 10);
        const user = await User.create({ email, password: passHash, firstName, lastName, salutation });

        const plainUser = user.toObject();
        // todo - create cart

        const { password, ...otherFields } = plainUser;
        return res.status(201).json(ApiResponse.created(otherFields, "Register Successfully"));
    } catch (err) {
        next(err);
    }
};

// * login
export const login = async (req, res, next) => {
    try {
        const { email, password: userPass } = req.body;

        // finding user
        const user = await User.findOne({ email }).select("+password").lean();
        if (!user) throw AppError.notFound("email is incorrect.");

        // compare password
        const comparePass = bcrypt.compareSync(userPass, user.password);
        if (!comparePass) throw AppError.badRequest("password is incorrect.");

        // tokenization
        const token = jwt.sign(
            {
                sub: user._id,
                role: user.role,
                language: user.language,
            },
            process.env.JWT_SECRET,
        );

        // const plainUser = user.toObject();

        const { password, ...otherFields } = user;
        return res.status(200).json(ApiResponse.ok({ token, user: otherFields }, "Login successfully."));
    } catch (err) {
        next(err);
    }
};
