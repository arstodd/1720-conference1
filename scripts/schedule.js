import { sessions } from "../data/sessions.mjs";

const destination = document.querySelector("#schedule-here");

sessions.forEach(item => {

    const row = document.createElement("tr");

    // Session time
    const time = document.createElement("td");
    time.innerHTML = `
        <p class="time">${item.startTime} - ${item.endTime}</p>
    `;

    // Session information
    const topic = document.createElement("td");
    topic.innerHTML = `
        <p class="title">${item.title}</p>
        <p class="description">${item.description}</p>
    `;

    // Featured speaker
    const speaker = document.createElement("td");
    speaker.innerHTML = `
        <p class="name">${item.featuredSpeaker}</p>
        <img src="images/${item.image}" alt="${item.featuredSpeaker}">
    `;

    
    row.appendChild(time);
    row.appendChild(topic);
    row.appendChild(speaker);

   
    destination.appendChild(row);

});