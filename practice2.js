const promiseGreeting = new Promise(
    (resolve, reject)=>{
        let greeting;
        setTimeout(
            ()=>{
                greeting = prompt("enter greeting");
                 if(greeting != null){
            resolve(greeting)
        }else{
            reject("Invalid Greeting")
        }
            }, 3 * 1000
        );

       
    }
);
promiseGreeting
    .then((data)=> resolved(data))
    .catch(data=>errorHandler(data))
function resolved(data){
    console.log(data);
    
}
function errorHandler(data){
    console.log("ERROR", data);
    
}