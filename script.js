document.addEventListener("DOMContentLoaded", ()=>{

    const allBorder = document.getElementById('all-border-radius');
    const allValue = document.getElementById('all-value');
    const code = document.getElementById('code');
    const container = document.querySelector('.container');
    const btnCopy = document.getElementById("btnCopy");

    let allRadius = 10;
    let coding = "Test";
    

    function allBordersUpdate(value){
        allRadius=value;
        allValue.innerText= allRadius+"px";
        coding=`border-radius:${allRadius}px`;
        code.value=coding;
        container.style.cssText=coding;
        
    };

   allBorder.addEventListener("mousemove", (e)=>{
    allBordersUpdate(e.target.value)
   });
   allBorder.addEventListener("change",(e)=> {
    allBordersUpdate(e.target.value);
   });
   btnCopy.addEventListener('click', ()=>{
        document.querySelector('textarea').select();
        document.execCommand('copy');
        alert("Code Coppied");
   })

    
})