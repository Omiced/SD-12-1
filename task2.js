// Task 2: listUsers()

import{getServerURL}from"./task1.js"; //se importa con() refrencia de task //
async function listUsers (){
    try{
        const response = await fetch(getServerURL () + "/users");
        const Users =await response.json();
        console.log(Users);
            
        }catch (error){ console.log ("error getching users",error)
    }
};
    
export {listUsers};

