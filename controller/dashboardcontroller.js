import {dashboard}  from '../model/usersdbschema.js'; 

const getDashboradData = async(req,res) => {
    try {
        const data = await dashboard.find({});
        res.send(data);
        
    } catch (error) {
        console.log(error.message);

    }
   
}
const createNewRecord = async (req, res) => {
    const { month, students, employees } = req.body;
    const data = await dashboard({
        month: month,
        students: students,
        employees: employees

    });
    try {
        if (data) {
            await data.save();
            console.log("New record Created");
        }
        res.send(data);
    } catch (error) {
        console.log(error.message)
    }

};

export {getDashboradData,createNewRecord};