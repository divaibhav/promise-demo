const getUserData = new Promise(
    (resolve, reject)=>{
        let userName = prompt("Enter your name");
        let userEmail = prompt("Enter your email");

        if(userName != null && userEmail != null){
            const user ={
                uName: userName,
                uEmail: userEmail
            };

            resolve(user);
        }else{
            reject("Invalid data");
        }
    }
);

getUserData
.then((user)=>{
    console.log(user);
    
})
.catch((error)=>{
    console.log(error);
    
}
);