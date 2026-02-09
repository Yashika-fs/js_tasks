function step1(camera){  //this is the higher order function
    console.log("Image Clicked");
    const image = camera + 10;
    return new promise((resolve, reject) => {
        setTimeout(() => {
        resolve(image);
    }, 5000)
})

}
function step2(image){
    console.log("Image Filtered");
    const filtered = image * 2;
    return new promise((resolve, reject) => {
        setTimeout(() => {
        resolve(filtered);
    }, 4000)
})
}
function step3(filtered){
    console.log("Added Captions");
    const captioned = filtered + 30;
    return new promise((resolve, reject) => {
        setTimeout(() => {
        resolve(captioned);
    }, 3000)        
})
}
function step4(captioned){
    console.log("Image uploaded Successfully", captioned)
}
//promise Hell 
step1(30).then((image)=>{
    step2(image).then((filtered)=>{
        step3(filtered).then((captioned)=>{  
        step4( captioned);
        }).catch(()=>{console.log("Somethin went wrong")})
    }).catch(()=>{console.log("Somethin went wrong")})
}).catch(()=>{console.log("Somethin went wrong")})

//Promise Chaining
step1(30)
.then((image) => {step2(image)})
.then((filtered) => {step3(filtered)})
.then((captioned) => {step4(captioned)})
.catch(() => { console.log("Something went wrong")})
