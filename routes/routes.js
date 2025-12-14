import express from 'express';
import { createUserRecord,getUserRecord } from '../controller/signupcontroller.js';
import { getDashboradData } from '../controller/dashboardcontroller.js';
import { getStudentrecords ,createStudentRecord} from '../controller/studentTablecontroller.js';
import { getEmployeesrecords,createEmployeesRecord } from '../controller/employeeTablecontroller.js';
import { createfileUpload,sendUploadedFile,deleteFiles } from '../controller/fileUploadcontroller.js';
import { createVideoUpload,getVideoUploadedFile,deleteVideoFile } from '../controller/videocontroller.js';
import { createFormTRecord,getFormrecords } from '../controller/formcontroller.js';
import { verifyToken } from '../middleware/verifyToken.js';

const routes = express.Router();

routes.post('/usersDB/signups/create',createUserRecord);
routes.post('/usersDB/signups',getUserRecord);

routes.get('/usersDB/dashboardData', verifyToken,getDashboradData);

routes.get('/usersDB/students', verifyToken, getStudentrecords);
routes.post('/usersDB/students/create', verifyToken, createStudentRecord);

routes.get('/usersDB/employees', verifyToken, getEmployeesrecords);
routes.post('/usersDB/employees/create', verifyToken,createEmployeesRecord);

routes.post('/usersDB/files/create', verifyToken,createfileUpload);
routes.get('/usersDB/files', verifyToken,sendUploadedFile);
routes.delete('/usersDB/files/:id', verifyToken,deleteFiles);

routes.post('/usersDB/videos/create', verifyToken, createVideoUpload);
routes.get('/usersDB/videos', verifyToken,getVideoUploadedFile);
routes.delete('/usersDB/videos/:id', verifyToken,deleteVideoFile);


routes.post('/usersDB/forms/create', verifyToken, createFormTRecord);
routes.get('/usersDB/forms', verifyToken, getFormrecords);

export default routes;