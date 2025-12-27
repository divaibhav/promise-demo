const myPromise = new Promise(
    (resolve, reject)=>{
        let sucess = false;
        setTimeout(()=>{
            if(sucess){
                resolve("Data loaded");
            }else{
                reject("Error:Data not loaded");
            }
        },2000);
    }
);

myPromise
    .then((data1) => {
        console.log(data1); // "Data loaded successfully!"
    })
    .catch((error1) => {
        console.warn(error1); // "Error: Could not fetch data."
    })
    .finally(() => {
        console.log("Operation finished.");
    });


// accept userdata, name and email, call promise to get this data,
// by promting the user


