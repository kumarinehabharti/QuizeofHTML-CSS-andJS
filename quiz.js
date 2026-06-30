const questionBank = [
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], answer: "Hyper Text Markup Language" },
    { question: "Which HTML tag is used to create a hyperlink?", options: ["<a>", "<link>", "<href>", "<url>"], answer: "<a>" },
    { question: "Which HTML tag is used to insert an image?", options: ["<img>", "<image>", "<picture>", "<src>"], answer: "<img>" },
    { question: "Which HTML tag is used for the largest heading?", options: ["<h1>", "<h6>", "<head>", "<heading>"], answer: "<h1>" },
    { question: "Which HTML element is used to create a line break?", options: ["<br>", "<lb>", "<break>", "<hr>"], answer: "<br>" },
    { question: "Which attribute specifies the URL of a link?", options: ["src", "href", "link", "url"], answer: "href" },
    { question: "Which HTML tag is used to create an unordered list?", options: ["<ol>", "<ul>", "<li>", "<list>"], answer: "<ul>" },
    { question: "Which HTML tag is used for a table row?", options: ["<td>", "<tr>", "<th>", "<table>"], answer: "<tr>" },
    { question: "Which HTML tag is used to create a form?", options: ["<form>", "<input>", "<fieldset>", "<label>"], answer: "<form>" },
    { question: "Which HTML tag is used to define a paragraph?", options: ["<para>", "<paragraph>", "<p>", "<text>"], answer: "<p>" },
    { question: "What does CSS stand for?", options: ["Creative Style Sheets", "Computer Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"], answer: "Cascading Style Sheets" },
    { question: "Which CSS property changes text color?", options: ["font-color", "text-color", "color", "background-color"], answer: "color" },
    { question: "Which CSS property changes the background color?", options: ["bgcolor", "background-color", "color", "background-image"], answer: "background-color" },
    { question: "Which selector targets an element with id='demo'?", options: [".demo", "#demo", "*demo", "demo"], answer: "#demo" },
    { question: "Which selector targets elements with class='box'?", options: ["#box", ".box", "*box", "box"], answer: ".box" },
    { question: "Which CSS property controls text size?", options: ["font-style", "font-size", "text-size", "size"], answer: "font-size" },
    { question: "Which CSS property makes text bold?", options: ["font-weight", "font-style", "text-weight", "bold"], answer: "font-weight" },
    { question: "Which CSS property is used to add space inside an element?", options: ["margin", "padding", "border", "spacing"], answer: "padding" },
    { question: "Which CSS property is used to add space outside an element?", options: ["padding", "spacing", "margin", "border"], answer: "margin" },
    { question: "Which CSS property is used to create rounded corners?", options: ["border-style", "border-radius", "corner-radius", "radius"], answer: "border-radius" },
    { question: "Which keyword is used to declare a variable in JavaScript?", options: ["var", "int", "string", "define"], answer: "var" },
    { question: "Which method prints output to the console?", options: ["console.print()", "print()", "console.log()", "log()"], answer: "console.log()" },
    { question: "Which operator is used for strict equality?", options: ["=", "==", "===", "!="], answer: "===" },
    { question: "Which function converts a JSON string into an object?", options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"], answer: "JSON.parse()" },
    { question: "Which loop executes at least once?", options: ["for", "while", "foreach", "do...while"], answer: "do...while" },
    { question: "Which keyword declares a block-scoped variable?", options: ["var", "const", "let", "Both let and const"], answer: "Both let and const" },
    { question: "Which symbol is used for single-line comments in JavaScript?", options: ["<!-- -->", "//", "/* */", "#"], answer: "//" },
    { question: "What is the result of typeof null?", options: ["null", "object", "undefined", "string"], answer: "object" },
    { question: "Which array method adds an element to the end of an array?", options: ["pop()", "shift()", "push()", "unshift()"], answer: "push()" },
    { question: "Which array method removes the last element?", options: ["pop()", "push()", "shift()", "slice()"], answer: "pop()" }
];

function RandomQuestion(){
    // const data = new set();
    // //use set for unique quetion
    // while(data.size!=10){
    //     const index = Math.floor(Math.random()*30);
    //     data.add(questionBank[index]);
    // }
    // // convert set in array
    // return[...data]

//randomly sort 
// questionBank.sort(()=>Math.random()-0.5);
// return questionBank.slice(0,5);




//best optimize way
const arr = [];
let length = questionBank.length;
for(i=0; i<5; i++)
{
    const index = Math.floor(Math.random()*length);
    arr.push(questionBank[index]);
    //swap
    [questionBank[index],questionBank[length-1]] =   [questionBank[length-1],questionBank[index]]
    length--;
}
console.log(arr.length);
return arr;


 }



// select the form and insert all the elements into it 
const form = document.querySelector('form');
const problem = RandomQuestion();
const original_answer = {};

problem.forEach((obj,index)=>{
    const div_element = document.createElement("div");
    div_element.className='question';
    original_answer[`q${index+1}`] =obj['answer'];

    const para = document.createElement('p');
    para.innerHTML = `${index+1}. ${obj['question']}`;
    div_element.appendChild(para);

    //create 4 option

    obj['options'].forEach((data)=>{
        const lable = document.createElement('label');
        const input = document.createElement('input');
        input.type="radio";
        input.name=`q${index+1}`;
        input.value=data;

        lable.appendChild(input);
        lable.appendChild(document.createTextNode(data));
        div_element.appendChild(lable);
        div_element.appendChild(document.createElement('br'));
    })

    form.appendChild(div_element);
    

})

const button = document.createElement('button');
button.type = 'submit';
button.className = 'submit-btn';
button.textContent = "Submit";
form.appendChild(button);


// check the submitted form

form.addEventListener('submit',(event)=>{
    event.preventDefault();
    const data = new FormData(form);

    let result = 0;
    for(let [key,value] of data.entries()){
        if(value==original_answer[key])
            result++;
         
    }
const out = document.getElementById('out');
out.innerHTML = `Result: ${result} out of 5 is correct`;
form.reset();
})

const out = document.getElementById('out');
out.innerHTML = "Result";




