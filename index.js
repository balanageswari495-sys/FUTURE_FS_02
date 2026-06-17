
// =========================
// LEADSPHERE CRM SCRIPT
// =========================

const addLeadBtn =
document.getElementById("addLeadBtn");

const modal =
document.getElementById("leadModal");

const leadForm =
document.getElementById("leadForm");

const leadTable =
document.getElementById("leadTable");

const searchInput =
document.getElementById("searchInput");

const statusFilter =
document.getElementById("statusFilter");

const sourceFilter =
document.getElementById("sourceFilter");

// =========================
// OPEN MODAL
// =========================

addLeadBtn.addEventListener(
"click",
()=>{

modal.style.display = "flex";

}
);

// =========================
// CLOSE MODAL
// =========================

window.addEventListener(
"click",
(e)=>{

if(e.target === modal){

modal.style.display = "none";

}

}
);

// =========================
// SAVE LEAD
// =========================

leadForm.addEventListener(
"submit",
function(e){

e.preventDefault();

const inputs =
this.querySelectorAll(
"input, select"
);

const name =
inputs[0].value;

const company =
inputs[1].value;

const email =
inputs[2].value;

const phone =
inputs[3].value;

const source =
inputs[4].value;

const date =
new Date()
.toLocaleDateString();

const row =
document.createElement("tr");

row.innerHTML = `

<td>${name}</td>

<td>${company}</td>

<td>${source}</td>

<td>
<span class="status new">
New
</span>
</td>

<td>${date}</td>

<td>
<button class="view-btn">
View
</button>
<button class="delete-btn">
Delete
</button>
</td>

`;

leadTable.appendChild(row);

saveLeadToStorage({
name,
company,
email,
phone,
source,
date
});

updateStats();

alert(
"Lead Added Successfully!"
);

this.reset();

modal.style.display = "none";

}
);

// =========================
// LOCAL STORAGE
// =========================

function saveLeadToStorage(lead){

let leads =
JSON.parse(
localStorage.getItem("leads")
) || [];

leads.push(lead);

localStorage.setItem(
"leads",
JSON.stringify(leads)
);

}

// =========================
// LOAD LEADS
// =========================

window.addEventListener(
"load",
()=>{

let leads =
JSON.parse(
localStorage.getItem("leads")
) || [];

leads.forEach(lead=>{

const row =
document.createElement("tr");

row.innerHTML = `

<td>${lead.name}</td>

<td>${lead.company}</td>

<td>${lead.source}</td>

<td>
<span class="status new">
New
</span>
</td>

<td>${lead.date}</td>

<td>
<button class="view-btn">
View
</button>

<button class="delete-btn">
Delete
</button>
</td>

`;

leadTable.appendChild(row);

});

updateStats();

}
);

// =========================
// SEARCH
// =========================

searchInput.addEventListener(
"keyup",
()=>{

const searchValue =
searchInput.value.toLowerCase();

const rows =
leadTable.querySelectorAll("tr");

rows.forEach(row=>{

const text =
row.innerText.toLowerCase();

row.style.display =
text.includes(searchValue)
? ""
: "none";

});

}
);

// =========================
// FILTER STATUS
// =========================

statusFilter.addEventListener(
"change",
filterTable
);

sourceFilter.addEventListener(
"change",
filterTable
);

function filterTable(){

const statusValue =
statusFilter.value;

const sourceValue =
sourceFilter.value;

const rows =
leadTable.querySelectorAll("tr");

rows.forEach(row=>{

const status =
row.querySelector(".status")
.innerText
.toLowerCase();

const source =
row.children[2]
.innerText;

let show = true;

if(
statusValue !== "all" &&
status !== statusValue
){
show = false;
}

if(
sourceValue !== "all" &&
source !== sourceValue
){
show = false;
}

row.style.display =
show ? "" : "none";

});

}

// =========================
// DELETE LEAD
// =========================

document.addEventListener(
"click",
(e)=>{

if(
e.target.classList.contains(
"delete-btn"
)
){

if(
confirm(
"Delete this lead?"
)
){

e.target
.closest("tr")
.remove();

updateStats();

}

}

}
);

// =========================
// VIEW LEAD
// =========================

document.addEventListener(
"click",
(e)=>{

if(
e.target.classList.contains(
"view-btn"
)
){

const row =
e.target.closest("tr");

const name =
row.children[0].innerText;

const company =
row.children[1].innerText;

const source =
row.children[2].innerText;

document.querySelector(
".lead-profile h3"
).innerText = name;

document.querySelector(
".lead-profile p"
).innerText = company;

document.querySelectorAll(
".detail-item p"
)[2].innerText = source;

}

}
);

// =========================
// UPDATE STATS
// =========================

function updateStats(){

const rows =
leadTable.querySelectorAll("tr");

document.getElementById(
"totalLeads"
).innerText = rows.length;

}

// =========================
// CONTACT BUTTON
// =========================

const contactBtn =
document.querySelector(
".contact-btn"
);

contactBtn.addEventListener(
"click",
()=>{

alert(
"Contact Initiated!"
);

}
);

// =========================
// CONVERT BUTTON
// =========================

const convertBtn =
document.querySelector(
".convert-btn"
);

convertBtn.addEventListener(
"click",
()=>{

alert(
"Lead Converted Successfully!"
);

}
);

// =========================
// COUNTER ANIMATION
// =========================

const counters =
document.querySelectorAll(
"#totalLeads,#newLeads,#contacted,#converted"
);

counters.forEach(counter=>{

const updateCounter = ()=>{

const target =
+counter.innerText;

let current = 0;

const increment =
target / 50;

const interval =
setInterval(()=>{

current += increment;

if(current >= target){

counter.innerText =
target;

clearInterval(interval);

}else{

counter.innerText =
Math.floor(current);

}

},20);

};

updateCounter();

});

// =========================
// DASHBOARD LOADED
// =========================

console.log(
"LeadSphere CRM Loaded Successfully"
);
