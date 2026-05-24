// Task 4: delUser(number)

import{getServerURL}from"./task1.js" ;

async function delUser (id) {
    try{                   // string template texto -------------variable para formar un URL//
        const response =await fetch (`${getServerURL()}/users/${id}`,{
//SIEMPRE despues de un FETCH poner METHOD//
method:"DELETE",
})
//Usares IF //
if (response.ok){
    console.log (`EL USER NUMERO ${id} se eliminó`)
}else {
    console.log ("NO PUDIMOS ELIMINAR USUARIO " +id)
}
    }catch (error) {
        console.error ("Error deleting user :",error);

    }
    
}
export {delUser}