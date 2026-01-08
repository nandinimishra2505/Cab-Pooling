let trips = JSON.parse(localStorage.getItem("trips")) || [];

function addTrip() {
  const name = document.getElementById("name").value;
  const destination = document.getElementById("destination").value.toLowerCase();
  const time = document.getElementById("time").value;
  const cost = Number(document.getElementById("cost").value);

  if (!name || !destination || !time || !cost) {
    alert("Please fill all fields");
    return;
  }

  trips.push({ name, destination, time, cost });
  localStorage.setItem("trips", JSON.stringify(trips));

  showGroups();
}

function showGroups() {
  let groups = {};

  trips.forEach(trip => {
    if (!groups[trip.destination]) {
      groups[trip.destination] = [];
    }
    groups[trip.destination].push(trip);
  });

  let output = "";

  for (let dest in groups) {
    let people = groups[dest];
    let count = people.length;
    let splitCost = people[0].cost / count;

    output += `
      <div class="group">
        <b>Destination:</b> ${dest}<br>
        <b>People:</b> ${count}<br>
        <b>Cost per person:</b> ₹${splitCost.toFixed(0)}
      </div>
    `;
  }

  document.getElementById("results").innerHTML = output;
}

showGroups();
