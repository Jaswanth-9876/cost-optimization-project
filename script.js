// Hamburger menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Strategy cards data
const strategies = [
  { title: "Reduce Waste", desc: "Identify unnecessary expenses and cut them down." },
  { title: "Automate Processes", desc: "Use automation tools to save time and costs." },
  { title: "Negotiate Deals", desc: "Negotiate with vendors for discounts." },
  { title: "Monitor Usage", desc: "Track resources to avoid overspending." },
];

// Generate strategy cards dynamically
const strategyContainer = document.getElementById("strategyCards");
strategies.forEach(s => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `<h3>💡 ${s.title}</h3><p>${s.desc}</p>`;
  strategyContainer.appendChild(card);
});

// Tips dynamically
const tips = [
  "Review budgets regularly",
  "Invest in energy-efficient tools",
  "Outsource non-core tasks",
  "Cancel unused subscriptions"
];
const tipsList = document.getElementById("tipsList");
tips.forEach(t => {
  const li = document.createElement("li");
  li.textContent = "✅ " + t;
  tipsList.appendChild(li);
});

// Contact form submit
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("formMessage").textContent = "✅ Message sent successfully!";
  this.reset();
});

// Chart.js - Cost savings
const ctx = document.getElementById('costChart').getContext('2d');
const costChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{
            label: 'Cost Savings ($)',
            data: [500, 700, 600, 800, 900],
            backgroundColor: '#1a73e8'
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
    }
});

// Smooth scroll for navbar links
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});
