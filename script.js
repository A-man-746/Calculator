let string = "";
let buttons = document.querySelectorAll('.button');
Array.from(buttons).forEach((button)=>{
    button.addEventListener('click', (e)=>{
        if(e.target.innerHTML === "CE" || e.target.innerHTML ==="C")
        {
            string="";
            document.querySelector('input').value = string;
        }
        else if(e.target.innerHTML === '⌫')
        {
            string=string.slice(0,-1);
            document.querySelector('input').value = string;
        }
        else if(e.target.innerHTML === 'x²')
        {
            string = string.replace(/(\d+\.?\d*)$/, n => n * n);
            // string = (eval(string)**2).toString();
            document.querySelector('input').value = string;
        }
        else if(e.target.innerHTML === '1/x')
        {
            string = string.replace(/(\d+\.?\d*)$/, n => 1/n);
            document.querySelector('input').value=string;
        }
        else if(e.target.innerHTML.trim() === '√x')
        {
            string = string.replace(/(\d+\.?\d*)$/, n => Math.sqrt(n));
            document.querySelector('input').value=string;
        }
        else if(e.target.innerHTML === '%')
        {
            string = string.replace(/(\d+\.?\d*)$/, n=> n/100);
            document.querySelector('input').value=string;
        }
        else if(e.target.innerHTML === '=')
        {
            string = eval(string);
            document.querySelector('input').value = string;
            console.log(string)
        }
        else
        {
            console.log(e.target);
            string+=e.target.innerHTML;
            document.querySelector('input').value = string;
        }
    }
)
})