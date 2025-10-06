document.addEventListener("DOMContentLoaded", ()=>{
    
    const button = document.getElementById('cal-button');
    const result = document.getElementById('result');
    button.addEventListener("click", function(){
        const percentage = parseFloat(document.getElementById('percentage').value);
        const valueInput = parseFloat(document.getElementById('value').value);
        const calculatedValue = valueInput * (percentage / 100);
        result.textContent = `${calculatedValue}`;
    })
})