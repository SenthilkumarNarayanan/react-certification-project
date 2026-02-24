const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Generate HTML email template
const generateEmailHTML = (data) => {
  const {
    userName,
    movie,
    showDate,
    showTime,
    seats,
    totalAmount,
    bookingId,
    qrData,
  } = data;

  const formattedDate = new Date(showDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #3b82f6; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
        .details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e5e7eb; }
        .total { font-size: 18px; font-weight: bold; color: #3b82f6; }
        .qr-section { text-align: center; margin: 30px 0; padding: 20px; background: white; border-radius: 8px; }
        .qr-placeholder { 
          width: 200px; 
          height: 200px; 
          margin: 0 auto; 
          background: #f3f4f6;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px dashed #3b82f6;
          border-radius: 10px;
        }
        .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
        .button { background: #3b82f6; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎬 Movie Ticket Confirmation</h1>
        </div>
        
        <div class="content">
          <h2>Hello ${userName}!</h2>
          <p>Your booking has been confirmed. Here are your ticket details:</p>
          
          <div class="details">
            <div class="detail-row">
              <strong>Movie:</strong>
              <span>${movie}</span>
            </div>
            <div class="detail-row">
              <strong>Date:</strong>
              <span>${formattedDate}</span>
            </div>
            <div class="detail-row">
              <strong>Time:</strong>
              <span>${showTime}</span>
            </div>
            <div class="detail-row">
              <strong>Seats:</strong>
              <span>${seats.join(', ')}</span>
            </div>
            <div class="detail-row">
              <strong>Booking ID:</strong>
              <span>${bookingId}</span>
            </div>
            <div class="detail-row total">
              <strong>Total Amount:</strong>
              <span>$${totalAmount}</span>
            </div>
          </div>
          
          <div class="qr-section">
            <h3>Your QR Code</h3>
            <div class="qr-placeholder">
              <p style="color: #3b82f6;">QR Code Data:<br>${qrData}</p>
            </div>
            <p style="margin-top: 15px;">Show this QR code at the counter for entry</p>
          </div>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="#" class="button">View Booking Details</a>
          </div>
        </div>
        
        <div class="footer">
          <p>Thank you for choosing our service!</p>
          <p>For any queries, please contact support@movieapp.com</p>
          <p>© 2024 Movie Ticket Booking App. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Send booking confirmation email
exports.sendBookingEmail = async (data) => {
  try {
    const mailOptions = {
      from: `"Movie Booking App" <${process.env.EMAIL_USER}>`,
      to: data.to,
      subject: `🎟️ Your Ticket Confirmation - ${data.movie}`,
      html: generateEmailHTML(data),
      // Plain text fallback
      text: `
        Hello ${data.userName}!
        
        Your booking has been confirmed.
        
        Movie: ${data.movie}
        Date: ${new Date(data.showDate).toLocaleDateString()}
        Time: ${data.showTime}
        Seats: ${data.seats.join(', ')}
        Total Amount: $${data.totalAmount}
        Booking ID: ${data.bookingId}
        
        Thank you for choosing our service!
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// Test email configuration
exports.testEmailConfig = async () => {
  try {
    await transporter.verify();
    console.log('Email service is ready');
    return true;
  } catch (error) {
    console.error('Email service error:', error);
    return false;
  }
};