const slots = [
  { id: 1, name: "Slot A1", occupied: false },
  { id: 2, name: "Slot A2", occupied: true },
  { id: 3, name: "Slot B1", occupied: false },
  { id: 4, name: "Slot B2", occupied: false }
];

function showSlots() {
  const container = document.getElementById("slots");
  container.innerHTML = "";
  slots.forEach(slot => {
    const div = document.createElement("div");
    div.className = "slot";
    div.innerHTML = `
      <strong>${slot.name}</strong>
      <span class="badge ${slot.occupied ? "occupied" : "free"}">
        ${slot.occupied ? "Occupied" : "Free"}
      </span>
      ${!slot.occupied ? `<button onclick="bookSlot(${slot.id})">Book</button>` : ""}
    `;
    container.appendChild(div);
  });
}

function predict() {
  const message = document.getElementById("message");
  const random = Math.random();
  let prediction = "";
  
  if (random < 0.3) {
    prediction = "High parking availability expected in next 30 mins.";
  } else if (random < 0.7) {
    prediction = "Moderate parking availability expected.";
  } else {
    prediction = "Low availability — high demand area.";
  }

  message.textContent = "🔮 Prediction: " + prediction;
}

function bookSlot(id) {
  const slot = slots.find(s => s.id === id);
  if (slot && !slot.occupied) {
    slot.occupied = true;
    alert("✅ " + slot.name + " has been booked successfully!");
    showSlots();
  } else {
    alert("❌ Slot already occupied!");
  }
}
