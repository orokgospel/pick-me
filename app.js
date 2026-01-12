// --- EXPANDED DATA ---
const CARS = [
    { id: 1, name: "Toyota Corolla", cat: "Economy", price: 20, img: "🚗" },
    { id: 2, name: "Hyundai Elantra", cat: "Economy", price: 22, img: "🚘" },
    { id: 3, name: "Kia Rio", cat: "Economy", price: 18, img: "🚗" },
    { id: 4, name: "Honda Fit", cat: "Economy", price: 19, img: "🚙" },
    { id: 5, name: "Toyota Camry", cat: "Standard", price: 35, img: "🏎️" },
    { id: 6, name: "Honda Accord", cat: "Standard", price: 38, img: "🚙" },
    { id: 7, name: "Nissan Altima", cat: "Standard", price: 33, img: "🚘" },
    { id: 8, name: "VW Passat", cat: "Standard", price: 37, img: "🚗" },
    { id: 9, name: "Mercedes S-Class", cat: "Luxury", price: 120, img: "💎" },
    { id: 10, name: "BMW 7 Series", cat: "Luxury", price: 115, img: "👑" },
    { id: 11, name: "Audi A8", cat: "Luxury", price: 110, img: "💍" },
    { id: 12, name: "Lexus LS", cat: "Luxury", price: 105, img: "✨" },
    { id: 13, name: "Range Rover", cat: "SUV", price: 150, img: "🏔️" },
    { id: 14, name: "Toyota Land Cruiser", cat: "SUV", price: 140, img: "🚜" },
    { id: 15, name: "Jeep Grand Cherokee", cat: "SUV", price: 100, img: "🌲" },
    { id: 16, name: "Ford Explorer", cat: "SUV", price: 90, img: "🛣️" }
];

let state = {
    selectedCat: '',
    selectedCar: null,
    tripDetails: {},
    history: [],
    user: { email: 'orokgospel@gmail.com' }
};

// --- NAVIGATION ENGINE ---
function navigate(screenFn, addToHistory = true) {
    const app = document.getElementById('app');
    if (addToHistory && state.currentScreen) state.history.push(state.currentScreen);
    state.currentScreen = screenFn;
    app.innerHTML = '';
    const noHeader = [Screens.Splash, Screens.Onboarding1, Screens.Onboarding2, Screens.Onboarding3, Screens.Login];
    if (!noHeader.includes(screenFn)) app.appendChild(renderHeader());
    app.appendChild(screenFn());
}

function goBack() {
    if (state.history.length > 0) navigate(state.history.pop(), false);
}

function logout() {
    localStorage.removeItem('session');
    state.history = [];
    navigate(Screens.Login, false);
}

// --- GLOBAL UI COMPONENTS ---
function renderHeader() {
    const nav = document.createElement('div');
    nav.className = 'nav-header';
    nav.innerHTML = `
        <button onclick="goBack()">Back</button>
        <button onclick="navigate(Screens.CategorySelection)">Home</button>
        <button onclick="logout()" class="logout-btn">Logout</button>
    `;
    return nav;
}

// --- SCREENS ---
const Screens = {
    Splash: () => {
        const div = document.createElement('div');
        div.className = 'screen splash';
        div.innerHTML = `<h1>Pick ME</h1><p>2026 Premium Hire</p>`;
        setTimeout(() => navigate(Screens.Onboarding1), 2000);
        return div;
    },

    Onboarding1: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        div.innerHTML = `<h2>Affordable</h2><p>Best rates in town.</p><button class="btn" onclick="navigate(Screens.Onboarding2)">Next</button>`;
        return div;
    },

    Onboarding2: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        div.innerHTML = `<h2>Security</h2><p>Vetted personnel.</p><button class="btn" onclick="navigate(Screens.Onboarding3)">Next</button>`;
        return div;
    },

    Onboarding3: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        div.innerHTML = `<h2>Easy</h2><p>Book in seconds.</p><button class="btn" onclick="navigate(Screens.Login)">Finish</button>`;
        return div;
    },

    Login: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        div.innerHTML = `
            <h2>Login</h2>
            <input type="email" id="email" value="orokgospel@gmail.com">
            <input type="text" id="otp" placeholder="Enter 2026">
            <button class="btn" id="lbtn">Enter</button>
        `;
        div.querySelector('#lbtn').onclick = () => {
            if(div.querySelector('#otp').value === '2026') navigate(Screens.CategorySelection);
            else alert("Wrong OTP");
        };
        return div;
    },

    CategorySelection: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        
        // Search Section
        const searchBox = document.createElement('div');
        searchBox.innerHTML = `
            <h2>Find a Car</h2>
            <input type="text" id="carSearch" placeholder="Search by name (e.g. Toyota)..." style="margin-bottom:20px;">
            <div id="searchResults"></div>
        `;
        
        const catList = document.createElement('div');
        catList.id = "categoryList";
        catList.innerHTML = `<h3 style="margin-top:10px;">Or Browse Categories</h3>`;
        
        ['Economy', 'Standard', 'Luxury', 'SUV'].forEach(cat => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `<h3>${cat}</h3><p>${CARS.filter(c => c.cat === cat).length} Cars Available</p>`;
            card.onclick = () => { state.selectedCat = cat; navigate(Screens.CarList); };
            catList.appendChild(card);
        });

        div.appendChild(searchBox);
        div.appendChild(catList);

        // Search Logic
        const input = searchBox.querySelector('#carSearch');
        const resultsDiv = searchBox.querySelector('#searchResults');
        
        input.oninput = (e) => {
            const query = e.target.value.toLowerCase();
            resultsDiv.innerHTML = '';
            
            if (query.length > 0) {
                catList.style.display = 'none'; // Hide categories when searching
                const filtered = CARS.filter(c => c.name.toLowerCase().includes(query));
                
                if (filtered.length > 0) {
                    filtered.forEach(car => {
                        const item = document.createElement('div');
                        item.className = 'card';
                        item.style.borderColor = 'var(--primary)';
                        item.innerHTML = `<strong>${car.img} ${car.name}</strong> <small>(${car.cat})</small> <br> $${car.price}/hr`;
                        item.onclick = () => { state.selectedCar = car; navigate(Screens.CarDetails); };
                        resultsDiv.appendChild(item);
                    });
                } else {
                    resultsDiv.innerHTML = '<p>No cars found.</p>';
                }
            } else {
                catList.style.display = 'block'; // Show categories if search is empty
            }
        };

        return div;
    },

    CarList: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        div.innerHTML = `<h2>${state.selectedCat} Fleet</h2>`;
        CARS.filter(c => c.cat === state.selectedCat).forEach(car => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `<span>${car.img}</span> <strong>${car.name}</strong> - $${car.price}/hr`;
            card.onclick = () => { state.selectedCar = car; navigate(Screens.CarDetails); };
            div.appendChild(card);
        });
        return div;
    },

    CarDetails: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        const car = state.selectedCar;
        div.innerHTML = `
            <div class="car-img" style="font-size:60px; text-align:center;">${car.img}</div>
            <h2 style="text-align:center;">${car.name}</h2>
            <div class="card">
                <p>💰 Price: $${car.price}/hr</p>
                <p>👤 Driver: Included</p>
                <p>🛡️ Security: Professional Personnel</p>
            </div>
            <button class="btn" onclick="navigate(Screens.TripSetup)">Continue to Booking</button>
        `;
        return div;
    },

    TripSetup: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        div.innerHTML = `
            <h2>Trip Setup</h2>
            <label>Pickup Location</label>
            <input type="text" id="loc" placeholder="Street Address">
            <label>Duration (Min 12 Hours)</label>
            <input type="number" id="hrs" value="12" min="12">
            <button class="btn" id="nxt">Calculate Total</button>
        `;
        div.querySelector('#nxt').onclick = () => {
            const hrs = div.querySelector('#hrs').value;
            if(hrs < 12) return alert("Minimum 12 hours required.");
            state.tripDetails = { hrs, loc: div.querySelector('#loc').value };
            navigate(Screens.TripSummary);
        };
        return div;
    },

    TripSummary: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        const car = state.selectedCar;
        const total = car.price * state.tripDetails.hrs;
        div.innerHTML = `
            <h2>Trip Summary</h2>
            <div class="card">
                <p><strong>Car:</strong> ${car.name}</p>
                <p><strong>Location:</strong> ${state.tripDetails.loc}</p>
                <p><strong>Hours:</strong> ${state.tripDetails.hrs}</p>
                <hr>
                <h3>Total: $${total}</h3>
            </div>
            <button class="btn" onclick="navigate(Screens.Payment)">Proceed to Payment</button>
        `;
        return div;
    },

    Payment: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        div.innerHTML = `
            <h2>Secure Payment</h2>
            <p>Select Payment Method</p>
            <div class="card">Wallet Balance: $5,000</div>
            <button class="btn" onclick="navigate(Screens.BookingConfirmation)">Pay Now</button>
        `;
        return div;
    },

    BookingConfirmation: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        div.innerHTML = `
            <h2 style="color:green;">Booking Confirmed!</h2>
            <p>Your Ride is on its way.</p>
            <div class="card">Booking Ref: #PK-${Math.floor(Math.random()*10000)}</div>
            <button class="btn" onclick="navigate(Screens.BookingHistory)">View Bookings</button>
        `;
        return div;
    },

    BookingHistory: () => {
        const div = document.createElement('div');
        div.className = 'screen';
        div.innerHTML = `<h2>My Bookings</h2><div class="card">Recent Trip: ${state.selectedCar ? state.selectedCar.name : 'No trips yet'}</div>`;
        return div;
    }
};

window.onload = () => navigate(Screens.Splash);