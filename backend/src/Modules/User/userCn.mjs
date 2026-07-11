import ApiResponse from "../../Utils/ApiResponse.mjs";
import AppError from "../../Utils/AppError.mjs";
import { getAllUsers, getOneUser, removeUser, updateUser } from "./userSer.mjs";

export const getAll = async (req, res, next) => {
    try {
        const data = await getAllUsers(req.query);
        if (data.data.length == 0) throw AppError.notFound("Users Not Found.");

        return res.status(200).json(new ApiResponse.ok(data));
    } catch (err) {
        next(err);
    }
};

export const getOne = async (req, res, next) => {
    try {
        const { id } = req.params;
        const data = await getOneUser(id);
        if (!data) throw AppError.notFound("User Not Found.");

        return res.status(200).json(new ApiResponse.ok(data));
    } catch (err) {
        next(err);
    }
};

export const update = async (req, res, next) => {
    try {
        const { role = null, password = null, ...otherFields } = req.body;
        const data = await updateUser(req.params.id, otherFields);

        if (!data) throw AppError.internal("server problem try again.");

        return res.status(200).json(new ApiResponse.ok(data, "User Update Successfully"));
    } catch (err) {
        next(err);
    }
};

export const remove = async (req, res, next) => {
    try {
        const data = await removeUser(req.params.id);
        if (!data) throw AppError.internal("server problem try again.");

        res.status(204).json(new ApiResponse.remove());
    } catch (err) {
        next(err);
    }
};
