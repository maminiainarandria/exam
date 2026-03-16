import { data } from "./tokimahery.data.js";

const courses = data.courses;

const container = document.getElementById("coursesContainer");

const techFilter = document.getElementById("technology");
const levelFilter = document.getElementById("level");

const searchFilter = document.getElementById("search");
const clearBtn = document.getElementById("clear");

const count = document.getElementById("courseCount");

/* LANGUAGE FLAGS */

const flags = document.querySelectorAll(".flag");
let selectedLang = "all";


/* PRICE RANGE */

const minRange = document.getElementById("minRange");
const maxRange = document.getElementById("maxRange");

const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");


/* DISPLAY COURSES */

function displayCourses(list){

container.innerHTML="";

count.textContent = `${list.length} courses found`;

if(list.length === 0){

container.innerHTML=`

<div class="noCourses">

No courses match your filters.

<span class="clearFilters" id="clearFilters">CLEAR FILTERS</span>

</div>

`;

document.getElementById("clearFilters").addEventListener("click",()=>{

clearBtn.click();

});

return;

}


list.forEach(course=>{

const card=document.createElement("div");

card.classList.add("course");

card.innerHTML=`

<img src="${course.thumbnail}">

<div class="course-content">

<div class="badges">

<span class="badge language">${course.language.toUpperCase()}</span>
<span class="badge level">${course.level}</span>

</div>

<h3>${course.title}</h3>

<p>${course.description.substring(0,90)}...</p>

<p class="price">MGA ${course.price}</p>

<div class="course-buttons">

<button class="learnMore">Learn more</button>

<button class="addCart">Add to cart</button>

</div>

</div>

`;

const btn=card.querySelector(".addCart");

btn.addEventListener("click",()=>{

alert(`Thank you so much for buying our course!
We'll be in touch shortly with all the details.`);

});

container.appendChild(card);

});

}

displayCourses(courses);


/* FILTER COURSES */

function filterCourses(){

const tech = techFilter.value;
const level = levelFilter.value;
const lang = selectedLang;

const min = parseInt(minRange.value);
const max = parseInt(maxRange.value);

const search = searchFilter.value.toLowerCase();

const filtered = courses.filter(course=>{

const matchTech =
tech==="all" || course.technologies.includes(tech);

const matchLevel =
level==="all" || course.level===level;

const matchLang =
lang==="all" || course.language===lang;

const matchPrice =
course.price >= min && course.price <= max;

const matchSearch =
course.title.toLowerCase().includes(search);

return matchTech && matchLevel && matchLang && matchPrice && matchSearch;

});

displayCourses(filtered);

}


/* TECHNOLOGY & LEVEL */

techFilter.addEventListener("change",filterCourses);
levelFilter.addEventListener("change",filterCourses);


/* SEARCH */

searchFilter.addEventListener("input",filterCourses);


/* FLAGS LANGUAGE */

flags.forEach(flag=>{

flag.addEventListener("click",()=>{

flags.forEach(f=>f.classList.remove("active"));

flag.classList.add("active");

selectedLang = flag.dataset.lang;

filterCourses();

});

});


/* PRICE RANGE */

function updatePrice(){

let min = parseInt(minRange.value);
let max = parseInt(maxRange.value);

if(min > max){

minRange.value = max;
min = max;

}

minPrice.textContent = min.toLocaleString();
maxPrice.textContent = max.toLocaleString();

filterCourses();

}

minRange.addEventListener("input",updatePrice);
maxRange.addEventListener("input",updatePrice);

updatePrice();


/* CLEAR FILTER */

clearBtn.addEventListener("click",()=>{

techFilter.value="all";
levelFilter.value="all";

selectedLang="all";

flags.forEach(f=>f.classList.remove("active"));

minRange.value=0;
maxRange.value=85000;

searchFilter.value="";

updatePrice();

displayCourses(courses);

});



