let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const doneTasks = document.getElementById("doneTasks");
const progressTasks = document.getElementById("progressTasks");


// إضافة مهمة

addBtn.onclick = function(){

    let text = taskInput.value.trim();

    if(text === ""){
        alert("اكتب اسم المهمة");
        return;
    }


    let task = {

        id: Date.now(),
        title:text,
        completed:false

    };


    tasks.push(task);

    saveTasks();

    taskInput.value="";

    displayTasks();

};



// عرض المهام

function displayTasks(){

    taskList.innerHTML="";


    tasks.forEach(task=>{


        let div = document.createElement("div");

        div.className="task";


        div.innerHTML=`

        <div>

        <h3>${task.title}</h3>

        <p>
        ${task.completed ? "✅ مكتملة" : "⏳ قيد العمل"}
        </p>

        </div>


        <div>

        <button onclick="completeTask(${task.id})">
        ✔
        </button>


        <button onclick="deleteTask(${task.id})">
        حذف
        </button>

        </div>

        `;


        taskList.appendChild(div);


    });


    updateStats();

}



// حذف مهمة

function deleteTask(id){

    tasks = tasks.filter(task=>task.id !== id);

    saveTasks();

    displayTasks();

}



// إكمال المهمة

function completeTask(id){

    tasks.forEach(task=>{

        if(task.id === id){

            task.completed = !task.completed;

        }

    });


    saveTasks();

    displayTasks();

}



// حفظ البيانات

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}



// تحديث الإحصائيات

function updateStats(){

    totalTasks.innerHTML = tasks.length;


    doneTasks.innerHTML =
    tasks.filter(t=>t.completed).length;


    progressTasks.innerHTML =
    tasks.filter(t=>!t.completed).length;

}



// الوضع الليلي

const themeBtn =
document.getElementById("themeBtn");


themeBtn.onclick=function(){

    document.body.classList.toggle("dark");

};



// تشغيل أول مرة

displayTasks();

const searchInput =
document.getElementById("searchInput");


searchInput.addEventListener("input",function(){

    let value = this.value.toLowerCase();


    let filtered = tasks.filter(task=>

        task.title.toLowerCase().includes(value)

    );


    displaySearch(filtered);


});



function displaySearch(list){

    taskList.innerHTML="";


    list.forEach(task=>{


        let div=document.createElement("div");

        div.className="task";


        div.innerHTML=`

        <div>
        <h3>${task.title}</h3>
        <p>
        ${task.completed ? "✅ مكتملة":"⏳ قيد العمل"}
        </p>
        </div>


        <div>
        <button onclick="completeTask(${task.id})">
        ✔
        </button>

        <button onclick="deleteTask(${task.id})">
        حذف
        </button>
        </div>

        `;


        taskList.appendChild(div);


    });

}

const mobileAdd =
document.getElementById("mobileAdd");


mobileAdd.onclick=function(){

    taskInput.focus();

};