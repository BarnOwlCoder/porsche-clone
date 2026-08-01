import {Router} from "express"
import { create, getAll, getOne, remove, update } from "./sliderCn.mjs";

const sliderRouter = Router()
sliderRouter.route('/').get(getAll).post(create)
sliderRouter.route('/:id').get(getOne).patch(update).delete(remove)

export default sliderRouter