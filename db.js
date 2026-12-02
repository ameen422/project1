const mysql=require('mysql2');

const db=mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '3306',
    database: 'formlogin'
});
db.connect((err)=>{
    if(err) {
        console.log("database not connected",err)
    }else{
    console.log('mysql connected');
}   });

module.exports=db;