// DOM Elements
const bookingForm = document.getElementById('bookingForm');
const paymentForm = document.getElementById('paymentForm');
const paymentModal = document.getElementById('paymentModal');
const successModal = document.getElementById('successModal');
const proceedBtn = document.getElementById('proceedBtn');
const closeModal = document.getElementById('closeModal');
const cancelPayment = document.getElementById('cancelPayment');
const newBookingBtn = document.getElementById('newBookingBtn');

// Form Fields
const dateInput = document.getElementById('date');
const timeInput = document.getElementById('time');
const guestsInput = document.getElementById('guests');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const requestsInput = document.getElementById('requests');

// Price Elements
const estimateGuests = document.getElementById('estimateGuests');
const estimateTotal = document.getElementById('estimateTotal');
const totalAmount = document.getElementById('totalAmount');

// Constants
const PRICE_PER_PERSON = 45.00;
const RESTAURANT_HOURS = {
    monday: { open: '17:00', close: '23:00' },
    tuesday: { open: '17:00', close: '23:00' },
    wednesday: { open: '17:00', close: '23:00' },
    thursday: { open: '17:00', close: '23:00' },
    friday: { open: '17:00', close: '00:00' },
    saturday: { open: '17:00', close: '00:00' },
    sunday: 'closed'
};

// Initialize
document.addEventListener('DOMContentLoaded', initializeApp);

function initializeApp() {
    // Set minimum date (24 hours from now)
    setMinimumDate();
    
    // Add event listeners
    guestsInput.addEventListener('change', calculateTotal);
    proceedBtn.addEventListener('click', handleProceedPayment);
    closeModal.addEventListener('click', closePaymentModal);
    cancelPayment.addEventListener('click', closePaymentModal);
    paymentModal.addEventListener('click', closeOnBackdropClick);
    paymentForm.addEventListener('submit', handlePaymentSubmit);
    newBookingBtn.addEventListener('click', resetBooking);
    
    // Format card number input
    document.getElementById('cardNumber').addEventListener('input', formatCardNumber);
    
    // Format expiry input
    document.getElementById('expiry').addEventListener('input', formatExpiry);
    
    // CVV input - numbers only
    document.getElementById('cvv').addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/\D/g, '');
    });
}

/**
 * Set minimum date to 24 hours from now
 */
function setMinimumDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T')[0];
    dateInput.min = minDate;
    dateInput.value = minDate;
}

/**
 * Calculate total price based on number of guests
 */
function calculateTotal() {
    const guests = parseInt(guestsInput.value);
    
    if (isNaN(guests)) {
        estimateGuests.textContent = '0';
        estimateTotal.textContent = '$0.00';
        totalAmount.textContent = '$0.00';
        return;
    }
    
    const total = guests * PRICE_PER_PERSON;
    estimateGuests.textContent = guests;
    estimateTotal.textContent = `$${total.toFixed(2)}`;
    totalAmount.textContent = `$${total.toFixed(2)}`;
}

/**
 * Validate booking form
 */
function validateBookingForm() {
    const errors = [];
    
    // Validate date
    if (!dateInput.value) {
        errors.push('Please select a date');
    }
    
    // Validate time
    if (!timeInput.value) {
        errors.push('Please select a time');
    }
    
    // Validate restaurant is open
    if (dateInput.value && timeInput.value) {
        const isOpen = isRestaurantOpen(dateInput.value, timeInput.value);
        if (!isOpen) {
            errors.push('Restaurant is closed at this time');
        }
    }
    
    // Validate guests
    if (!guestsInput.value) {
        errors.push('Please select party size');
    }
    
    // Validate name
    if (!nameInput.value.trim()) {
        errors.push('Please enter your name');
    }
    
    // Validate email
    if (!isValidEmail(emailInput.value)) {
        errors.push('Please enter a valid email address');
    }
    
    // Validate phone
    if (!isValidPhone(phoneInput.value)) {
        errors.push('Please enter a valid phone number');
    }
    
    if (errors.length > 0) {
        alert('Please fix the following errors:\n\n' + errors.join('\n'));
        return false;
    }
    
    return true;
}

/**
 * Check if restaurant is open at given date and time
 */
function isRestaurantOpen(dateStr, timeStr) {
    const date = new Date(dateStr);
    const dayOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][date.getDay()];
    
    const hours = RESTAURANT_HOURS[dayOfWeek];
    
    if (hours === 'closed') {
        return false;
    }
    
    const time = timeStr.replace(':', '');
    const openTime = hours.open.replace(':', '');
    const closeTime = hours.close.replace(':', '');
    
    return time >= openTime && time < closeTime;
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone format
 */
function isValidPhone(phone) {
    const phoneRegex = /^[+\d\s\-()]{10,}$/;
    return phoneRegex.test(phone);
}

/**
 * Handle proceed to payment button click
 */
function handleProceedPayment(e) {
    e.preventDefault();
    
    if (!validateBookingForm()) {
        return;
    }
    
    // Populate summary in payment modal
    document.getElementById('summaryName').textContent = nameInput.value;
    document.getElementById('summaryDate').textContent = formatDate(dateInput.value);
    document.getElementById('summaryTime').textContent = timeInput.value;
    document.getElementById('summaryGuests').textContent = guestsInput.value;
    document.getElementById('summaryEmail').textContent = emailInput.value;
    document.getElementById('summaryPhone').textContent = phoneInput.value;
    
    // Show payment modal
    paymentModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

/**
 * Close payment modal
 */
function closePaymentModal() {
    paymentModal.style.display = 'none';
    paymentForm.reset();
    document.body.style.overflow = 'auto';
}

/**
 * Close modal on backdrop click
 */
function closeOnBackdropClick(e) {
    if (e.target === paymentModal) {
        closePaymentModal();
    }
}

/**
 * Format card number with spaces
 */
function formatCardNumber(e) {
    let value = e.target.value.replace(/\s/g, '').replace(/\D/g, '');
    let formattedValue = '';
    
    for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formattedValue += ' ';
        }
        formattedValue += value[i];
    }
    
    e.target.value = formattedValue.substring(0, 19);
}

/**
 * Format expiry date as MM/YY
 */
function formatExpiry(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    
    e.target.value = value;
}

/**
 * Handle payment form submission
 */
function handlePaymentSubmit(e) {
    e.preventDefault();
    
    // Validate payment form
    const cardName = document.getElementById('cardName').value.trim();
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const expiry = document.getElementById('expiry').value;
    const cvv = document.getElementById('cvv').value;
    
    let errors = [];
    
    if (!cardName) {
        errors.push('Card name is required');
    }
    
    if (cardNumber.length !== 16) {
        errors.push('Card number must be 16 digits');
    }
    
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        errors.push('Expiry date must be in MM/YY format');
    } else {
        // Check if card is expired
        const [month, year] = expiry.split('/');
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear() % 100;
        const currentMonth = currentDate.getMonth() + 1;
        
        if (parseInt(year) < currentYear || (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
            errors.push('Card has expired');
        }
    }
    
    if (cvv.length < 3 || cvv.length > 4) {
        errors.push('CVV must be 3 or 4 digits');
    }
    
    if (errors.length > 0) {
        alert('Payment validation failed:\n\n' + errors.join('\n'));
        return;
    }
    
    // Simulate payment processing
    processPayment();
}

/**
 * Process payment and show confirmation
 */
function processPayment() {
    // Disable submit button
    paymentForm.querySelector('button[type="submit"]').disabled = true;
    paymentForm.querySelector('button[type="submit"]').textContent = 'Processing...';
    
    // Simulate API call
    setTimeout(() => {
        // Close payment modal
        paymentModal.style.display = 'none';
        
        // Generate confirmation number
        const confirmationNumber = generateConfirmationNumber();
        
        // Save booking to localStorage
        saveBooking(confirmationNumber);
        
        // Populate success modal
        document.getElementById('confirmationNumber').textContent = confirmationNumber;
        document.getElementById('confirmName').textContent = nameInput.value;
        document.getElementById('confirmDateTime').textContent = 
            `${formatDate(dateInput.value)} at ${timeInput.value}`;
        document.getElementById('confirmPartySize').textContent = guestsInput.value;
        document.getElementById('confirmAmount').textContent = totalAmount.textContent;
        document.getElementById('confirmEmail').textContent = emailInput.value;
        
        // Show success modal
        successModal.style.display = 'block';
        
        // Re-enable button
        paymentForm.querySelector('button[type="submit"]').disabled = false;
        paymentForm.querySelector('button[type="submit"]').textContent = 'Complete Payment';
    }, 2000);
}

/**
 * Save booking to localStorage
 */
function saveBooking(confirmationNumber) {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    
    const booking = {
        confirmationNumber: confirmationNumber,
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        date: dateInput.value,
        time: timeInput.value,
        guests: guestsInput.value,
        requests: requestsInput.value || 'None',
        total: totalAmount.textContent.replace('$', ''),
        status: 'confirmed',
        bookedAt: new Date().toISOString(),
        cardName: document.getElementById('cardName').value
    };
    
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    // Optional: Send to server/backend here
    // sendBookingToServer(booking);
}

/**
 * Generate unique confirmation number
 */
function generateConfirmationNumber() {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `RES-${random}${timestamp}`;
}

/**
 * Format date from YYYY-MM-DD to readable format
 */
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

/**
 * Reset booking form and show initial state
 */
function resetBooking() {
    // Hide success modal
    successModal.style.display = 'none';
    
    // Reset all forms
    bookingForm.reset();
    paymentForm.reset();
    
    // Reset minimum date
    setMinimumDate();
    
    // Reset calculations
    calculateTotal();
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Add event listener for modal close on success
 */
document.addEventListener('click', function(e) {
    if (e.target.id === 'successModal' && e.target === successModal) {
        resetBooking();
    }
});
