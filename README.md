# Restaurant Booking System

A fully functional online restaurant reservation platform built with vanilla HTML, CSS, and JavaScript.

## Features

### 📋 Booking Form
- **Date Selection**: Secure reservations at least 24 hours in advance
- **Time Picker**: Reserve available restaurant hours
- **Party Size**: Support for 1-10+ guests
- **Guest Information**: Collect name, email, and phone number
- **Special Requests**: Allow customers to add dining preferences
- **Real-time Price Calculation**: Automatic cost estimation

### 💳 Payment System
- **Secure Payment Modal**: Dedicated payment interface
- **Card Formatting**: Auto-formatted card number and expiry inputs
- **Form Validation**: 
  - Card number validation (16 digits)
  - Expiry date validation (MM/YY format)
  - CVV security validation
  - Email format validation
  - Phone number validation
- **Simulated Payment Processing**: 2-second processing delay

### ✅ Confirmation
- **Unique Confirmation Numbers**: Format `RES-XXXXXX######`
- **Booking Summary**: Display all reservation details
- **Email Confirmation**: Shows confirmation email address
- **New Booking Option**: Easy reset to make another reservation

### 🎨 Design
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Modern UI**: Gradient backgrounds, smooth animations, professional styling
- **User-Friendly**: Clear form fields, helpful tooltips, validation messages
- **Accessibility**: Semantic HTML, proper labels, color contrast

## Restaurant Details

Default restaurant settings:
- **Name**: Gourmet Dining
- **Hours**: 
  - Mon-Thu: 5:00 PM - 11:00 PM
  - Fri-Sat: 5:00 PM - 12:00 AM
  - Sunday: Closed
- **Price per Person**: $45.00
- **Cancellation Policy**: 
  - Free cancellation up to 24 hours before
  - 50% charge after 24 hours
  - Full charge for no-shows

## How to Use

1. **Open the Application**
   - Open `index.html` in any web browser

2. **Fill Out Reservation Form**
   - Select a date (minimum 24 hours in advance)
   - Choose a time when restaurant is open
   - Select party size
   - Enter your name, email, and phone
   - Add special requests (optional)
   - Price will automatically calculate

3. **Proceed to Payment**
   - Click "Proceed to Payment"
   - Review your reservation summary
   - Enter payment card details:
     - Name on card
     - Card number (16 digits)
     - Expiry date (MM/YY)
     - CVV (3-4 digits)

4. **Confirm Booking**
   - System will process payment (simulated 2-second delay)
   - View confirmation with unique confirmation number
   - Make another booking or close

## Customization

### Edit Restaurant Details
Update in `index.html`:
- Restaurant name (line 16)
- Address (line 100)
- Contact information (lines 104-106)
- Hours of operation (lines 100-105)
- Cancellation policy (lines 108-112)

### Adjust Pricing
In `script.js`, modify line 26:
```javascript
const PRICE_PER_PERSON = 45.00;  // Change to your desired price
```

### Modify Restaurant Hours
In `script.js`, lines 27-36:
```javascript
const RESTAURANT_HOURS = {
    monday: { open: '17:00', close: '23:00' },
    // ... update days as needed
};
```

### Integrate Real Payment Gateway
To add real payment processing:
1. Replace the `processPayment()` function (line 362) with actual payment API calls
2. Integrate services like:
   - Stripe
   - PayPal
   - Square
   - Your preferred payment processor

## File Structure

```
restaurant-booking/
├── index.html          # Main booking page
├── style.css          # All styling and responsive design
├── script.js          # JavaScript functionality
└── README.md          # This file
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Payment Form Security Notes

⚠️ **Important**: This is a demo system with simulated payment processing.

For production use:
- Implement actual payment gateway SDK (Stripe, PayPal, etc.)
- Use HTTPS/SSL encryption
- Never store card details on your server
- Implement PCI DSS compliance
- Add proper backend validation
- Use environment variables for API keys

## Demo Test Card

For testing purposes (in simulated mode):
- Card Number: `4111 1111 1111 1111`
- Expiry: Any future date (e.g., `12/25`)
- CVV: Any 3-4 digits (e.g., `123`)

## Features You Can Add

- Email notifications integration
- Database to store reservations
- Admin dashboard to manage bookings
- Multiple restaurant support
- Menu showcase
- Customer reviews/ratings
- Loyalty program
- SMS confirmations
- Calendar view of availability
- Staff assignment
- Table management

## Support

For inquiries or bookings, customers can contact:
- 📞 Phone: (555) 123-4567
- 📧 Email: reservations@gourmetdining.com

---

**Version**: 1.0
**Last Updated**: March 2026
