let input = document.getElementById('inputbox'); // input field
let buttons = document.querySelectorAll('button'); // all buttons
let string = "";

let arr = Array.from(buttons);

arr.forEach(button => {
  button.addEventListener('click', (e) => {
    // Use a variable for internal value
    let btnText = e.target.innerHTML;

    // Convert × or x to *
    if (btnText === '×' || btnText === 'x') {
      btnText = '*';
    }

    // If "=" is clicked → evaluate
    if (btnText === '=') {
      try {
        string = eval(string);
        input.value = string;
      } catch {
        input.value = "Error";
        string = "";
      }
    } 
    // If "AC" is clicked → clear all
    else if (btnText === 'AC') {
      string = "";
      input.value = string;
    } 
    // If "C" is clicked → backspace
    else if (btnText === 'C') {
      string = string.slice(0, -1);
      input.value = string;
    } 
    // Otherwise append button text to string
    else {
      string += btnText;
      input.value = string;
    }
  });
});

