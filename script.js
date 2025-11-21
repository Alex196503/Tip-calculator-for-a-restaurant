let allButtons=document.querySelectorAll('.first-box>button');

let Bill=document.querySelector('#dollars');
let custom=document.querySelector('#custom');
let numberOfPeople=document.querySelector('#people');
let amountPerPeople=document.querySelector('.box1>span');
let totalAmount=document.querySelector('.box2>span');
Bill.addEventListener(('input'),validateAll);
let theSelectedOne;

numberOfPeople.addEventListener(('input'), validateAll);
custom.addEventListener(('input'), ()=>{
    custom.disabled=false;
    theSelectedOne=null;
    allButtons.forEach((btn)=>{
        btn.classList.remove('buton-selectat');
        btn.disabled=true;
    })
    validateAll();

});
let buttonReset=document.querySelector('.section2>button');
buttonReset.addEventListener(('click'), resetAll);
allButtons.forEach((buton)=>{
    buton.addEventListener(('click'),(event)=>{
        allButtons.forEach((btn)=>btn.classList.remove('buton-selectat'));
        custom.disabled=true;
        event.target.classList.add('buton-selectat');
        theSelectedOne=Number(event.target.dataset.percent)/100;
        validateAll();
    })
})
let paragraf1=document.querySelector('#dollar');
let paragraf2=document.querySelector('#paragraf');
function resetAll()
{    
    amountPerPeople.innerHTML=`$0.00`;
    totalAmount.innerHTML=`$0.00`;
    Bill.value='1';
    custom.value='';
    numberOfPeople.value='1';
    let allInputs=document.querySelectorAll('input');
    allInputs.forEach((input)=>{
        input.style.border='none';
        input.style.outline='none';
        input.style.color='hsl(185, 41%, 84%)';
    })
    allButtons.forEach((buton)=>{
        buton.disabled=false;
        buton.classList.remove('buton-selectat');
    })
    custom.disabled=false;
    paragraf1.innerHTML='';
    paragraf2.innerHTML='';

}
function validateAll()
{
    let billValid = validateCalcul(Bill);
    let numberOfPeopleValid=validateCalcul(numberOfPeople);
    let customValid;
    if(custom.value=='')
    {
        customValid=true;
    }
    else{
        customValid=validateCalcul(custom);
    }
    if(billValid && numberOfPeopleValid && customValid)
    {
        calculTotal();
    }
    else{
        amountPerPeople.innerHTML=`$0.00`;
        totalAmount.innerHTML=`$0.00`;
    }
}
function validateCalcul(selector)
{
    let paragraf;
    let isValid=true;
    if(selector.id=='dollars')
    {
        paragraf=document.querySelector('#dollar');
    }
    else if(selector.id=='people')
    {
        paragraf=document.querySelector('#paragraf');
    }
  
    if(selector.value<=0)
    {
        selector.style.border='2px solid red';
        selector.style.outline='none';
        if(paragraf)
        {
            paragraf.innerHTML='Can not be null!';
        }
        isValid=false;
    }
    else{
        selector.style.border='none';
        selector.style.color='hsl(183, 100%, 15%)';
        selector.style.fontWeight='bold';
        selector.style.outline='3px solid hsl(172, 67%, 45%)';
        if(paragraf)
        {
            paragraf.innerHTML='';
        }
    }
    return isValid;
}
function calculTotal()
{
    let billValue=Number(Bill.value);
    let customValue;
    if(theSelectedOne==null)
    {
        customValue= Number(custom.value)/100;
    }
    else{
        customValue=theSelectedOne;
    }
    let numberOfPeopleValue=Number(numberOfPeople.value);
    let TipAmount=(billValue * customValue) /numberOfPeopleValue;
    amountPerPeople.innerHTML=`$${TipAmount.toFixed(2)}`;
    let Total=(billValue + (billValue * customValue))/numberOfPeopleValue;
    totalAmount.innerHTML=`$${Total.toFixed(2)}`;
}