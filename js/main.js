// Shared script: builds header + footer, handles modal

// Build header
function buildHeader(activePage) {
  var pages = [
    { href: "index.html",          label: "Home" },
    { href: "explore.html",        label: "Explore" },
    { href: "budget-planner.html", label: "Budget Planner" },
    { href: "random-trip.html",    label: "Random Trip" },
    { href: "travel-mood.html",    label: "Travel Mood" },
    { href: "feedback.html",       label: "Feedback" }
  ];

  var links = "";
  for (var i = 0; i < pages.length; i++) {
    var cls = pages[i].href === activePage ? "active" : "";
    links += '<li><a href="' + pages[i].href + '" class="' + cls + '">' + pages[i].label + '</a></li>';
  }

  var html = ''
    + '<header class="site-header">'
    +   '<div class="container header-inner">'
    +     '<a href="index.html" class="logo"><img src="assets/icons/TravelNest Logo V2 (RB).png" alt="TravelNest Logo" class="logo-img"> TravelNest</a>'
    +     '<nav><ul class="nav-list" id="navList">' + links + '</ul></nav>'
    +     '<button class="menu-btn" id="menuBtn" aria-label="Menu">☰</button>'
    +   '</div>'
    + '</header>';

  document.getElementById("header").innerHTML = html;

  document.getElementById("menuBtn").onclick = function () {
    document.getElementById("navList").classList.toggle("show");
  };
}

// Build footer
function buildFooter() {
  var html = ''
    + '<footer class="site-footer">'
    +   '<div class="container">'
    +     '<div class="footer-grid">'
    +       '<div>'
    +         '<h4 class="footer-logo"><img src="assets/icons/TravelNest Logo V2 (RB).png" alt="TravelNest Logo" class="footer-logo-img"> TravelNest</h4>'
    +         '<p style="font-size:14px;">Your companion for discovering and planning unforgettable travel experiences.</p>'
    +       '</div>'
    +       '<div>'
    +         '<h4>Quick Links</h4>'
    +         '<ul>'
    +           '<li><a href="index.html">Home</a></li>'
    +           '<li><a href="explore.html">Explore</a></li>'
    +           '<li><a href="budget-planner.html">Budget Planner</a></li>'
    +           '<li><a href="feedback.html">Contact Us</a></li>'
    +         '</ul>'
    +       '</div>'
    +       '<div>'
    +         '<h4>Newsletter</h4>'
    +         '<p style="font-size:14px;">Get travel tips in your inbox.</p>'
    +         '<form class="newsletter-form" id="newsForm">'
    +           '<input type="email" id="newsEmail" placeholder="Your email" required>'
    +           '<button class="btn btn-purple" type="submit">Subscribe</button>'
    +         '</form>'
    +         '<p id="newsMsg" style="font-size:13px;margin-top:8px;color:#86efac;"></p>'
    +       '</div>'
    +     '</div>'
    +     '<div class="footer-bottom">© 2026 TravelNest. All rights reserved.</div>'
    +   '</div>'
    + '</footer>';

  document.getElementById("footer").innerHTML = html;

  document.getElementById("newsForm").onsubmit = function (e) {
    e.preventDefault();
    var email = document.getElementById("newsEmail").value;
    saveData("travelnest_newsletter", email);
    document.getElementById("newsMsg").textContent = "Subscribed! Check your inbox.";
    document.getElementById("newsEmail").value = "";
  };
}

// Modal — show full destination details
function openModal(destId) {
  var d = null;
  for (var i = 0; i < DESTINATIONS.length; i++) {
    if (DESTINATIONS[i].id === destId) { d = DESTINATIONS[i]; break; }
  }
  if (!d) return;

  var attractions = "";
  for (var j = 0; j < d.attractions.length; j++) {
    attractions += "<li>" + d.attractions[j] + "</li>";
  }

  var rows = "";
  for (var k = 0; k < STANDARD_COSTS.length; k++) {
    var c = STANDARD_COSTS[k];
    rows += "<tr><td>" + c.category + "</td><td>" + c.low + "</td><td>" + c.medium + "</td><td>" + c.high + "</td></tr>";
  }

  var html = ''
    + '<div class="modal">'
    +   '<button class="modal-close" onclick="closeModal()">×</button>'
    +   '<img src="' + d.image + '" alt="' + d.name + '">'
    +   '<div class="body">'
    +     '<h2>' + d.name + '</h2>'
    +     '<div class="country">' + d.country + ' • ' + d.continent + '</div>'
    +     '<span class="budget-badge budget-' + d.budget + '">' + d.budget + ' BUDGET</span>'
    +     '<p style="margin-top:14px;">' + d.description + '</p>'
    +     '<h3>Top Attractions</h3>'
    +     '<ul class="attractions">' + attractions + '</ul>'
    +     '<h3>Cost Comparison</h3>'
    +     '<table class="cost-table">'
    +       '<thead><tr><th>Category</th><th>Low</th><th>Medium</th><th>High</th></tr></thead>'
    +       '<tbody>' + rows + '</tbody>'
    +     '</table>'
    +   '</div>'
    + '</div>';

  var overlay = document.getElementById("modalOverlay");
  overlay.innerHTML = html;
  overlay.classList.add("show");
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("show");
}