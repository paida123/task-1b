let counter = document.getElementById("counter");
let increaseBtn = document.getElementById("increaseBtn");
let decreaseBtn = document.getElementById("decreaseBtn");
let resetBtn = document.getElementById("resetBtn");

let count = 0;

function updateCounter() {
  counter.textContent = count;
  
  if (count <= 10) {
    counter.style.color = "#ffffff";
  } else if (count <= 20) {
    counter.style.color = "#fbbf24";
  } else {
    counter.style.color = "#4ade80";
  }
  
  counter.classList.add("animate");
  setTimeout(function() {
    counter.classList.remove("animate");
  }, 250);
}

increaseBtn.addEventListener("click", function() {
  count++;
  updateCounter();
});

decreaseBtn.addEventListener("click", function() {
  if (count > 0) {
    count--;
    updateCounter();
  }
});

resetBtn.addEventListener("click", function() {
  count = 0;
  updateCounter();
});