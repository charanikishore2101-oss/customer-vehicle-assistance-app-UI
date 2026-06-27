/* Icon system */
const iconPaths = {
  home: ['<path d="m3 10.5 9-7 9 7"></path><path d="M5 10v10h14V10"></path><path d="M9 20v-6h6v6"></path>'],
  booking: ['<path d="M8 2v4"></path><path d="M16 2v4"></path><rect x="3" y="4" width="18" height="18" rx="3"></rect><path d="M3 10h18"></path>'],
  help: ['<path d="M12 22a10 10 0 1 0-10-10"></path><path d="M9.1 9a3 3 0 1 1 5.2 2c-.9.8-1.3 1.2-1.3 2.5"></path><path d="M12 17h.01"></path>'],
  alerts: ['<path d="M10.3 3.9 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path>'],
  profile: ['<circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path>'],
  bell: ['<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 7h18s-3 0-3-7"></path><path d="M13.7 21a2 2 0 0 1-3.4 0"></path>'],
  search: ['<circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path>'],
  map: ['<path d="M12 21s7-5.3 7-12a7 7 0 1 0-14 0c0 6.7 7 12 7 12Z"></path><circle cx="12" cy="9" r="2.5"></circle>'],
  star: ['<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"></path>'],
  tyre: ['<circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle><path d="M12 4v3"></path><path d="M12 17v3"></path><path d="M4 12h3"></path><path d="M17 12h3"></path>'],
  battery: ['<rect x="3" y="7" width="16" height="10" rx="2"></rect><path d="M21 11v3"></path><path d="M7 11h4"></path><path d="M9 9v4"></path><path d="M14 12h3"></path>'],
  fuel: ['<path d="M5 21V5a2 2 0 0 1 2-2h7v18"></path><path d="M8 7h3"></path><path d="M14 8h2l3 3v8a2 2 0 0 0 4 0v-7"></path>'],
  engine: ['<path d="M4 10h3l2-3h4l2 3h3v8H8l-4-4Z"></path><path d="M10 7V4h5"></path><path d="M2 13H1"></path><path d="M22 13h1"></path>'],
  oil: ['<path d="m4 14 8-8 6 6-8 8H4Z"></path><path d="M14 8 16 6"></path><path d="M19 16s2 2.1 2 3.4a2 2 0 1 1-4 0C17 18.1 19 16 19 16Z"></path>'],
  brake: ['<circle cx="12" cy="12" r="8"></circle><path d="M8 7v10"></path><path d="M16 7v10"></path><path d="M10 12h4"></path>'],
  car: ['<path d="M5 16h14l-2-6H7l-2 6Z"></path><path d="M7 16v2"></path><path d="M17 16v2"></path><circle cx="8" cy="16" r="1"></circle><circle cx="16" cy="16" r="1"></circle>'],
  bike: ['<circle cx="6" cy="17" r="3"></circle><circle cx="18" cy="17" r="3"></circle><path d="M8 17h4l3-6h3"></path><path d="M10 11h3"></path>'],
  edit: ['<path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path>'],
  chevron: ['<path d="m6 9 6 6 6-6"></path>'],
  arrow: ['<path d="m9 18 6-6-6-6"></path>'],
  phone: ['<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z"></path>'],
  chat: ['<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"></path>'],
  shield: ['<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"></path>']
};

function svgIcon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24">${iconPaths[name].join('')}</svg>`;
}

function hydrateStaticIcons() {
  document.querySelectorAll('[data-icon]').forEach((node) => {
    const iconName = node.dataset.icon;
    if (iconPaths[iconName]) {
      node.innerHTML = svgIcon(iconName);
    }
  });
}

/* Shared placeholder data */
const garages = [
  { id: 'garage-a20', name: 'A20 Garage', address: '5-54/1 Thotagiri Street, Atmakur', distance: '1.1 km', rating: '4.8', status: 'Open', image: 'images/garage-a20.svg' },
  { id: 'garage-bike-doctor', name: 'MR.BIKEDOCTOR', address: 'Near Infosys, Pocharam, Secunderabad', distance: '1.7 km', rating: '4.7', status: 'Open', image: 'images/garage-bike-doctor.svg' },
  { id: 'garage-roadready', name: 'RoadReady Motors', address: 'Main Road, Karkhana, Secunderabad', distance: '2.4 km', rating: '4.6', status: 'Closed', image: 'images/garage-roadready.svg' },
  { id: 'garage-quickfix', name: 'QuickFix Auto Care', address: 'SP Road, Secunderabad', distance: '2.7 km', rating: '4.5', status: 'Open', image: 'images/garage-quickfix.svg' },
  { id: 'garage-city', name: 'City Garage', address: 'Paradise Circle, Secunderabad', distance: '2.9 km', rating: '4.4', status: 'Open', image: 'images/garage-city.svg' }
];

const popularServices = [
  { id: 'flat-tyre', title: 'Flat Tyre Repair', subtitle: 'On-road puncture help', icon: 'tyre' },
  { id: 'battery', title: 'Battery Jump Start', subtitle: 'Start support nearby', icon: 'battery' },
  { id: 'fuel', title: 'Fuel Delivery', subtitle: 'Petrol or diesel assist', icon: 'fuel' },
  { id: 'engine', title: 'Engine Repair', subtitle: 'Quick fault diagnosis', icon: 'engine' },
  { id: 'oil', title: 'Oil Change', subtitle: 'Routine service', icon: 'oil' },
  { id: 'brake', title: 'Brake Service', subtitle: 'Inspection and repair', icon: 'brake' }
];

const nearbyServices = [
  { id: 'srv-101', service: 'Flat Tyre Repair', garage: 'A20 Garage', distance: '1.1 km', rating: '4.8', icon: 'tyre', garageId: 'garage-a20' },
  { id: 'srv-102', service: 'Battery Jump Start', garage: 'MR.BIKEDOCTOR', distance: '1.7 km', rating: '4.7', icon: 'battery', garageId: 'garage-bike-doctor' },
  { id: 'srv-103', service: 'Fuel Delivery', garage: 'RoadReady Motors', distance: '2.4 km', rating: '4.6', icon: 'fuel', garageId: 'garage-roadready' },
  { id: 'srv-104', service: 'Engine Repair', garage: 'QuickFix Auto Care', distance: '2.7 km', rating: '4.5', icon: 'engine', garageId: 'garage-quickfix' }
];

const activeBookings = [
  { id: 'bk-101', garageId: 'garage-a20', garage: 'A20 Garage', service: 'Flat Tyre Repair', status: 'Scheduled', mechanic: 'Rajesh', date: '27 Jun 2026', time: '2:00 PM', eta: '18 min' },
  { id: 'bk-102', garageId: 'garage-bike-doctor', garage: 'MR.BIKEDOCTOR', service: 'Battery Jump Start', status: 'Mechanic Assigned', mechanic: 'Suresh Kumar', date: '27 Jun 2026', time: '2:25 PM', eta: '22 min' },
  { id: 'bk-103', garageId: 'garage-roadready', garage: 'RoadReady Motors', service: 'Fuel Delivery', status: 'Mechanic On The Way', mechanic: 'Mahesh', date: '27 Jun 2026', time: '2:45 PM', eta: '11 min' },
  { id: 'bk-104', garageId: 'garage-quickfix', garage: 'QuickFix Auto Care', service: 'Engine Repair', status: 'In Progress', mechanic: 'Anil', date: '27 Jun 2026', time: '3:10 PM', eta: 'Arrived' },
  { id: 'bk-105', garageId: 'garage-city', garage: 'City Garage', service: 'Brake Service', status: 'Scheduled', mechanic: 'Rajesh', date: '27 Jun 2026', time: '4:00 PM', eta: '46 min' }
];

const bookingHistory = [
  { garage: 'A20 Garage', service: 'Flat Tyre Repair', completedDate: '18 Jun 2026', rating: '4.8', garageId: 'garage-a20' },
  { garage: 'MR.BIKEDOCTOR', service: 'Battery Jump Start', completedDate: '14 Jun 2026', rating: '4.7', garageId: 'garage-bike-doctor' },
  { garage: 'RoadReady Motors', service: 'Fuel Delivery', completedDate: '09 Jun 2026', rating: '4.6', garageId: 'garage-roadready' },
  { garage: 'QuickFix Auto Care', service: 'Engine Repair', completedDate: '02 Jun 2026', rating: '4.5', garageId: 'garage-quickfix' },
  { garage: 'City Garage', service: 'Oil Change', completedDate: '25 May 2026', rating: '4.4', garageId: 'garage-city' },
  { garage: 'A20 Garage', service: 'Brake Service', completedDate: '16 May 2026', rating: '4.8', garageId: 'garage-a20' },
  { garage: 'MR.BIKEDOCTOR', service: 'Flat Tyre Repair', completedDate: '08 May 2026', rating: '4.7', garageId: 'garage-bike-doctor' },
  { garage: 'RoadReady Motors', service: 'Engine Repair', completedDate: '30 Apr 2026', rating: '4.6', garageId: 'garage-roadready' },
  { garage: 'QuickFix Auto Care', service: 'Fuel Delivery', completedDate: '22 Apr 2026', rating: '4.5', garageId: 'garage-quickfix' },
  { garage: 'City Garage', service: 'Battery Check', completedDate: '10 Apr 2026', rating: '4.4', garageId: 'garage-city' }
];

const helpIssues = [
  { title: 'Flat Tyre', subtitle: 'Tyre puncture or low air', icon: 'tyre' },
  { title: 'Battery Dead', subtitle: 'Jump start support', icon: 'battery' },
  { title: 'Engine Trouble', subtitle: 'Smoke, noise, overheating', icon: 'engine' },
  { title: 'Fuel Empty', subtitle: 'Fuel delivery nearby', icon: 'fuel' },
  { title: 'Accident', subtitle: 'Emergency assistance', icon: 'alerts' },
  { title: "Vehicle Won't Start", subtitle: 'Starter or ignition issue', icon: 'car' }
];

const faqs = [
  { question: 'How long does mechanic take?', answer: 'Most mechanics arrive within 15 to 30 minutes depending on your current location, garage availability, and traffic conditions.' },
  { question: 'How payment works?', answer: 'The app shows the estimated service cost before confirmation. Payment can be collected after service completion based on the configured business workflow.' },
  { question: 'Can I cancel booking?', answer: 'Yes. You can cancel an active booking before the mechanic starts the service. A placeholder cancel action is available on booking cards.' },
  { question: 'How to track mechanic?', answer: 'Use Track Mechanic on an active booking or live ETA notifications in Alerts to open the live tracking placeholder.' }
];

const notifications = [
  { id: 'nt-1', category: 'Booking Updates', icon: 'alerts', title: 'Service Update', description: 'Mechanic Rajesh is 1 km away.', time: 'Live ETA', read: false, map: true },
  { id: 'nt-2', category: 'Booking Updates', icon: 'booking', title: 'Booking Confirmed', description: 'A20 Garage confirmed Flat Tyre Repair at 2 PM.', time: '10 min ago', read: false },
  { id: 'nt-3', category: 'Offers', icon: 'star', title: 'Special Offer', description: '20% off your next Oil Change.', time: 'Today', read: true, offer: '20% OFF' },
  { id: 'nt-4', category: 'Emergency Alerts', icon: 'alerts', title: 'Weather Warning', description: 'Heavy rain expected near Secunderabad. Drive carefully.', time: '22 min ago', read: false },
  { id: 'nt-5', category: 'Emergency Alerts', icon: 'map', title: 'Road Closed', description: 'One route near Paradise Circle is temporarily closed.', time: '35 min ago', read: true },
  { id: 'nt-6', category: 'System Notifications', icon: 'shield', title: 'Profile Verified', description: 'Your customer account details are up to date.', time: 'Yesterday', read: true }
];

const profileData = {
  name: 'Suresh',
  phone: '+91 9876543210',
  email: 'suresh@gmail.com',
  location: 'Secunderabad'
};

const vehicles = [
  { id: 'veh-1', model: 'Royal Enfield Classic 350', registration: 'TS08AB1234', insurance: 'Insurance Active', image: 'images/vehicle-classic-350.svg' },
  { id: 'veh-2', model: 'Honda Activa 6G', registration: 'TS09XY9876', insurance: 'Insurance Expiring Soon', image: 'images/vehicle-activa.svg' }
];

const accountItems = ['Change Password', 'Notification Preferences', 'Privacy Policy', 'Terms', 'Help'];

const bookingStatuses = ['All', 'Scheduled', 'Mechanic Assigned', 'Mechanic On The Way', 'In Progress', 'Completed', 'Cancelled'];
const notificationCategories = ['All', 'Booking Updates', 'Emergency Alerts', 'Offers', 'System Notifications'];

/* Shared component helpers */
function getGarage(garageId) {
  return garages.find((garage) => garage.id === garageId) || garages[0];
}

function statusBadgeClass(status) {
  if (status === 'Completed') return 'success-badge';
  if (status === 'Cancelled') return 'danger-badge';
  if (status === 'In Progress' || status === 'Mechanic On The Way') return 'warning-badge';
  return 'unread-badge';
}

function renderBottomNav(page) {
  const nav = document.querySelector('#bottomNav');
  if (!nav) return;

  const items = [
    { key: 'home', label: 'Home', href: 'index.html', icon: 'home' },
    { key: 'booking', label: 'Booking', href: 'booking.html', icon: 'booking' },
    { key: 'help', label: 'Help', href: 'help.html', icon: 'help', special: true },
    { key: 'alerts', label: 'Alerts', href: 'alerts.html', icon: 'alerts' },
    { key: 'profile', label: 'Profile', href: 'profile.html', icon: 'profile' }
  ];

  nav.innerHTML = items.map((item) => `
    <a class="nav-item ${item.special ? 'nav-help' : ''} ${page === item.key ? 'active' : ''}" href="${item.href}" ${page === item.key ? 'aria-current="page"' : ''}>
      ${item.special ? `<span class="help-orb">${svgIcon(item.icon)}</span>` : svgIcon(item.icon)}
      <span>${item.label}</span>
    </a>
  `).join('');
}

function renderFilter(containerId, values, activeValue) {
  const container = document.querySelector(`#${containerId}`);
  if (!container) return;

  container.innerHTML = values.map((value) => `
    <button class="filter-chip ${value === activeValue ? 'active' : ''}" type="button" data-filter="${value}">
      ${value}
    </button>
  `).join('');
}

function navigateToGarage(garageId) {
  const garage = getGarage(garageId);
  alert(`Navigation placeholder: opening ${garage.name} details page.`);
}

/* Home screen rendering */
function renderPopularServices() {
  const container = document.querySelector('#popularServices');
  if (!container) return;

  container.innerHTML = popularServices.map((service) => `
    <article class="service-chip-card" tabindex="0" data-action="popular-service" data-service="${service.title}">
      <div class="service-icon">${svgIcon(service.icon)}</div>
      <h3>${service.title}</h3>
      <p>${service.subtitle}</p>
    </article>
  `).join('');
}

function renderNearbyServices(services = nearbyServices) {
  const container = document.querySelector('#nearbyServices');
  if (!container) return;

  container.innerHTML = services.map((item) => `
    <article class="service-card" data-action="service-card" data-garage-id="${item.garageId}">
      <div class="card-top">
        <div class="nearby-service-icon">${svgIcon(item.icon)}</div>
        <div class="service-copy">
          <h3>${item.service}</h3>
          <p>Garage: ${item.garage}</p>
        </div>
      </div>
      <div class="badge-row">
        <span class="badge">${svgIcon('map')}${item.distance}</span>
        <span class="badge rating-badge">${svgIcon('star')}${item.rating}</span>
      </div>
      <button class="outline-button" type="button" data-action="view-garage" data-garage-id="${item.garageId}">
        View Garage
      </button>
    </article>
  `).join('');
}

function renderNearbyGarages(items = garages) {
  const container = document.querySelector('#nearbyGarages');
  if (!container) return;

  container.innerHTML = items.map((garage) => `
    <article class="garage-card">
      <img src="${garage.image}" alt="${garage.name} garage" />
      <div class="garage-body">
        <h3>${garage.name}</h3>
        <p class="garage-address">${garage.address}</p>
        <div class="garage-meta">
          <span class="badge">${svgIcon('map')}${garage.distance}</span>
          <span class="badge rating-badge">${svgIcon('star')}${garage.rating}</span>
          <span class="badge ${garage.status === 'Open' ? 'open-badge' : 'closed-badge'}">${garage.status}</span>
        </div>
        <button class="quick-button" type="button" data-action="quick-view" data-garage-id="${garage.id}">
          Quick View
        </button>
      </div>
    </article>
  `).join('');
}

function setupHomeSearch() {
  const searchInput = document.querySelector('#homeSearch');
  if (!searchInput) return;

  searchInput.addEventListener('input', (event) => {
    const searchTerm = event.target.value.trim().toLowerCase();
    const filteredServices = nearbyServices.filter((item) => `${item.service} ${item.garage}`.toLowerCase().includes(searchTerm));
    const filteredGarages = garages.filter((item) => `${item.name} ${item.address}`.toLowerCase().includes(searchTerm));

    renderNearbyServices(searchTerm ? filteredServices : nearbyServices);
    renderNearbyGarages(searchTerm ? filteredGarages : garages);
  });
}

/* Booking screen rendering */
function renderActiveBookings(items = activeBookings) {
  const container = document.querySelector('#activeBookings');
  if (!container) return;

  container.innerHTML = items.map((booking) => {
    const garage = getGarage(booking.garageId);
    return `
      <article class="booking-card">
        <div class="booking-card-layout">
          <img src="${garage.image}" alt="${booking.garage} garage" />
          <div>
            <div class="booking-title-row">
              <div>
                <h3>${booking.garage}</h3>
                <p>${booking.service}</p>
              </div>
              <span class="badge ${statusBadgeClass(booking.status)}">${booking.status}</span>
            </div>
            <div class="booking-meta">
              <span class="badge">${svgIcon('profile')}${booking.mechanic}</span>
              <span class="badge">${booking.date}</span>
              <span class="badge">${booking.time}</span>
              <span class="badge rating-badge">ETA ${booking.eta}</span>
            </div>
          </div>
        </div>
        <div class="booking-actions">
          <button class="quick-button" type="button" data-action="confirm-arrival">Confirm Arrival</button>
          <button class="outline-button" type="button" data-action="track-mechanic">Track Mechanic</button>
          <button class="danger-button" type="button" data-action="cancel-booking">Cancel Booking</button>
        </div>
      </article>
    `;
  }).join('');
}

function renderBookingHistory(items = bookingHistory) {
  const container = document.querySelector('#bookingHistory');
  if (!container) return;

  container.innerHTML = items.map((booking) => {
    const garage = getGarage(booking.garageId);
    return `
      <article class="history-card">
        <img class="history-thumb" src="${garage.image}" alt="${booking.garage} garage" />
        <div>
          <div class="history-title-row">
            <div>
              <h3>${booking.garage}</h3>
              <p>${booking.service}</p>
            </div>
            <span class="badge rating-badge">${svgIcon('star')}${booking.rating}</span>
          </div>
          <div class="badge-row">
            <span class="badge success-badge">Completed</span>
            <span class="badge">${booking.completedDate}</span>
          </div>
          <div class="history-actions">
            <button class="outline-button" type="button" data-action="review-booking">Review</button>
            <button class="quick-button" type="button" data-action="book-again">Book Again</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function setupBookingFilters() {
  const container = document.querySelector('#bookingFilters');
  const searchInput = document.querySelector('#bookingSearch');
  if (!container) return;

  let activeFilter = 'All';
  let searchTerm = '';

  function applyFilters() {
    const filtered = activeBookings.filter((booking) => {
      const statusMatch = activeFilter === 'All' || booking.status === activeFilter;
      const searchMatch = `${booking.garage} ${booking.service} ${booking.mechanic} ${booking.status}`.toLowerCase().includes(searchTerm);
      return statusMatch && searchMatch;
    });
    renderActiveBookings(filtered);
  }

  renderFilter('bookingFilters', bookingStatuses, activeFilter);

  container.addEventListener('click', (event) => {
    const chip = event.target.closest('.filter-chip');
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    renderFilter('bookingFilters', bookingStatuses, activeFilter);
    applyFilters();
  });

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      searchTerm = event.target.value.trim().toLowerCase();
      applyFilters();
    });
  }
}

/* Help screen rendering */
function renderHelpIssues() {
  const container = document.querySelector('#commonIssues');
  if (!container) return;

  container.innerHTML = helpIssues.map((issue) => `
    <button class="issue-card" type="button" data-action="issue-help" data-issue="${issue.title}">
      <div class="issue-icon">${svgIcon(issue.icon)}</div>
      <h3>${issue.title}</h3>
      <p class="muted-copy">${issue.subtitle}</p>
    </button>
  `).join('');
}

function renderFaqs() {
  const container = document.querySelector('#faqList');
  if (!container) return;

  container.innerHTML = faqs.map((faq, index) => `
    <article class="faq-item ${index === 0 ? 'open' : ''}">
      <button class="faq-trigger" type="button" aria-expanded="${index === 0 ? 'true' : 'false'}">
        <span>${faq.question}</span>
        ${svgIcon('chevron')}
      </button>
      <div class="faq-panel">${faq.answer}</div>
    </article>
  `).join('');

  container.addEventListener('click', (event) => {
    const trigger = event.target.closest('.faq-trigger');
    if (!trigger) return;

    const item = trigger.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
  });
}

function setupSupportForm() {
  const form = document.querySelector('#supportForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Message Sent');
    form.reset();
  });
}

/* Alerts screen rendering */
function renderNotifications(items = notifications) {
  const container = document.querySelector('#notificationList');
  if (!container) return;

  container.innerHTML = items.map((notification) => `
    <article class="notification-card">
      <div class="notification-head">
        <div class="notification-icon">${svgIcon(notification.icon)}</div>
        <div class="notification-content">
          <div class="notification-topline">
            <div>
              <h3>${notification.title}</h3>
              <p>${notification.description}</p>
            </div>
            <span class="notification-time">${notification.time}</span>
          </div>
          <div class="badge-row">
            <span class="badge ${notification.read ? 'read-badge' : 'unread-badge'}">${notification.read ? 'Read' : 'Unread'}</span>
            <span class="badge">${notification.category}</span>
          </div>
          ${notification.map ? `
            <div class="mini-map">
              <img src="images/mini-map.svg" alt="Live ETA mini map" />
              <div class="mini-map-actions">
                <span>Expanded map</span>
                <button class="text-button" type="button" data-action="track-mechanic">Track</button>
              </div>
            </div>
          ` : ''}
          ${notification.offer ? `<div class="offer-strip">${notification.offer}</div>` : ''}
        </div>
      </div>
    </article>
  `).join('');
}

function setupNotificationFilters() {
  const container = document.querySelector('#notificationFilters');
  if (!container) return;

  let activeFilter = 'All';
  renderFilter('notificationFilters', notificationCategories, activeFilter);

  container.addEventListener('click', (event) => {
    const chip = event.target.closest('.filter-chip');
    if (!chip) return;

    activeFilter = chip.dataset.filter;
    renderFilter('notificationFilters', notificationCategories, activeFilter);
    const filtered = activeFilter === 'All' ? notifications : notifications.filter((item) => item.category === activeFilter);
    renderNotifications(filtered);
  });
}

/* Profile screen rendering */
function renderPersonalInfo() {
  const container = document.querySelector('#personalInfo');
  if (!container) return;

  const rows = [
    ['Name', profileData.name],
    ['Phone', profileData.phone],
    ['Email', profileData.email],
    ['Location', profileData.location]
  ];

  container.innerHTML = rows.map(([label, value]) => `
    <div class="info-row">
      <span class="info-label">${label}</span>
      <span class="info-value">${value}<button class="text-button" type="button" data-action="edit-profile-field" aria-label="Edit ${label}">${svgIcon('edit')}</button></span>
    </div>
  `).join('');
}

function renderSavedGarages() {
  const container = document.querySelector('#savedGarages');
  if (!container) return;

  container.innerHTML = garages.map((garage) => `
    <article class="saved-garage-card" tabindex="0" data-action="saved-garage" data-garage-id="${garage.id}">
      <img src="${garage.image}" alt="${garage.name} logo" />
      <div>
        <h3>${garage.name}</h3>
        <span class="badge rating-badge">${svgIcon('star')}${garage.rating}</span>
      </div>
    </article>
  `).join('');
}

function renderVehicles() {
  const container = document.querySelector('#vehicleList');
  if (!container) return;

  container.innerHTML = vehicles.map((vehicle) => `
    <article class="vehicle-card">
      <img src="${vehicle.image}" alt="${vehicle.model}" />
      <div class="vehicle-body">
        <h3>${vehicle.model}</h3>
        <p>${vehicle.registration}</p>
        <div class="badge-row">
          <span class="badge ${vehicle.insurance.includes('Active') ? 'success-badge' : 'warning-badge'}">${vehicle.insurance}</span>
        </div>
        <div class="vehicle-actions">
          <button class="outline-button" type="button" data-action="edit-vehicle">Edit Vehicle</button>
          <button class="danger-button" type="button" data-action="delete-vehicle">Delete Vehicle</button>
        </div>
      </div>
    </article>
  `).join('');
}

function renderAccountItems() {
  const container = document.querySelector('#accountList');
  if (!container) return;

  container.innerHTML = accountItems.map((item) => `
    <button class="account-row" type="button" data-action="${item.toLowerCase().replaceAll(' ', '-')}">
      <span class="account-label">${item}</span>
      ${svgIcon('arrow')}
    </button>
  `).join('');
}

/* Global actions */
function setupGlobalActions() {
  document.addEventListener('click', (event) => {
    const serviceCard = event.target.closest('[data-action="service-card"]');
    const button = event.target.closest('button, [data-action="saved-garage"], [data-action="popular-service"]');
    const clickable = button || serviceCard;
    if (!clickable) return;

    const action = clickable.dataset.action;

    if (action === 'view-garage' || action === 'quick-view' || action === 'service-card' || action === 'saved-garage') {
      navigateToGarage(clickable.dataset.garageId);
      return;
    }

    const actionMessages = {
      'request-mechanic': 'Requesting Mechanic Now',
      'view-all-services': 'Showing All Services',
      'view-all-garages': 'Showing All Garages',
      'change-location': 'Opening Location Selector',
      notifications: 'Opening Notifications',
      'popular-service': `Searching ${clickable.dataset.service || 'service'}`,
      'confirm-arrival': 'Arrival Confirmed',
      'track-mechanic': 'Opening Live Tracking',
      'cancel-booking': 'Booking Cancelled',
      'review-booking': 'Open Review Dialog',
      'book-again': 'Booking Service Again',
      'issue-help': `Opening help for ${clickable.dataset.issue || 'issue'}`,
      'call-roadside': 'Calling Roadside Assistance',
      'chat-mechanic': 'Opening Mechanic Chat',
      'share-location': 'Sharing Live Location',
      'attach-image': 'Opening Image Attachment',
      'edit-profile': 'Opening Profile Editor',
      'edit-profile-field': 'Editing Profile Field',
      'add-vehicle': 'Opening Add Vehicle Form',
      'edit-vehicle': 'Opening Edit Vehicle Form',
      'delete-vehicle': 'Vehicle Deleted',
      'change-password': 'Opening Change Password',
      'notification-preferences': 'Opening Notification Preferences',
      'privacy-policy': 'Opening Privacy Policy',
      terms: 'Opening Terms',
      help: 'Opening Help',
      logout: 'Logging Out'
    };

    if (actionMessages[action]) {
      alert(actionMessages[action]);
      return;
    }

    if (action) {
      alert(`Action placeholder: ${action.replaceAll('-', ' ')}`);
    }
  });
}

/* Page bootstrap */
function initPage() {
  const page = document.body.dataset.page || 'home';

  hydrateStaticIcons();
  renderBottomNav(page);
  setupGlobalActions();

  if (page === 'home') {
    renderPopularServices();
    renderNearbyServices();
    renderNearbyGarages();
    setupHomeSearch();
  }

  if (page === 'booking') {
    renderActiveBookings();
    renderBookingHistory();
    setupBookingFilters();
  }

  if (page === 'help') {
    renderHelpIssues();
    renderFaqs();
    setupSupportForm();
  }

  if (page === 'alerts') {
    renderNotifications();
    setupNotificationFilters();
  }

  if (page === 'profile') {
    renderPersonalInfo();
    renderSavedGarages();
    renderVehicles();
    renderAccountItems();
  }
}

document.addEventListener('DOMContentLoaded', initPage);
