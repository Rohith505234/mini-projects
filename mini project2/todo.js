

let form=document.querySelector("form");
let input=document.querySelector("input");
let ul=document.querySelector("ul");


form.addEventListener("submit",addTask);

function addTask(event){
   event.preventDefault();
   if(input.value=="")return;
let li=document.createElement("li");
ul.append(li);
li.innerText=input.value;

let btn=document.createElement("button");
btn.innerText="delete";
li.appendChild(btn);

btn.addEventListener("click",function(){
   li.remove();
   btn.remove();
});
input.value = "";
}

