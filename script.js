let events = [];

function addEvent(){

const name =
document.getElementById("eventName").value;

const date =
document.getElementById("eventDate").value;

const venue =
document.getElementById("eventVenue").value;

const category =
document.getElementById("eventCategory").value;

if(
name === "" ||
date === "" ||
venue === ""
){
alert("Please fill all fields");
return;
}

events.push({
name,
date,
venue,
category
});

saveEvents();

displayEvents();

clearFields();
}

function displayEvents(){

const list =
document.getElementById("eventList");

list.innerHTML = "";

let upcoming = 0;

const today =
new Date().toISOString().split("T")[0];

events.forEach((event,index)=>{

if(event.date >= today){
upcoming++;
}

list.innerHTML += `
<div class="event-card">

<h3>${event.name}</h3>

<p><strong>Date:</strong> ${event.date}</p>

<p><strong>Venue:</strong> ${event.venue}</p>

<p><strong>Category:</strong> ${event.category}</p>

<button
class="delete-btn"
onclick="deleteEvent(${index})">
Delete
</button>

</div>
`;
});

document.getElementById("eventCount")
.innerText = events.length;

document.getElementById("upcomingCount")
.innerText = upcoming;
}

function deleteEvent(index){

events.splice(index,1);

saveEvents();

displayEvents();
}

function saveEvents(){

localStorage.setItem(
"events",
JSON.stringify(events)
);
}

function loadEvents(){

const saved =
localStorage.getItem("events");

if(saved){

events =
JSON.parse(saved);

displayEvents();
}
}

function clearFields(){

document.getElementById("eventName").value="";
document.getElementById("eventDate").value="";
document.getElementById("eventVenue").value="";
}

loadEvents();