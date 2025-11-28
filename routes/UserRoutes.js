import express from 'express';

import {
    getUser,
    createUser,
    userlogin,
    deleteUser,
    updateuser,
    UserByid
} from '../controller/UserController.js';

import { FindId } from '../middleware/GetId.js';
import { ReadUsers } from '../middleware/readFile.js';

const router = express.Router();


router.use(ReadUsers);


router.get('/user', getUser);
router.get('/user/:id', FindId, UserByid);
router.post('/user', createUser);
router.post('/login', userlogin);
router.delete('/user/:id', FindId, deleteUser);
router.put('/user/:id', FindId, updateuser);

export default router;
