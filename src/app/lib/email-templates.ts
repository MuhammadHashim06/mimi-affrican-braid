export const contactEmailTemplate = (data: { firstName: string; lastName: string; email: string; message: string }) => `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px; }
        .header { background-color: #0A0A0A; color: #D4AF37; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { padding: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #666; font-size: 12px; text-transform: uppercase; }
        .value { font-size: 16px; margin-top: 5px; }
        .footer { text-align: center; padding: 20px; font-size: 12px; color: #999; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>New Contact Inquiry</h1>
        </div>
        <div class="content">
            <div class="field">
                <div class="label">From</div>
                <div class="value">${data.firstName} ${data.lastName}</div>
            </div>
            <div class="field">
                <div class="label">Email</div>
                <div class="value">${data.email}</div>
            </div>
            <div class="field">
                <div class="label">Message</div>
                <div class="value">${data.message}</div>
            </div>
        </div>
        <div class="footer">
            &copy; 2026 Mimi African Hair Braiding. Sent from Website Contact Form.
        </div>
    </div>
</body>
</html>
`;

export const bookingEmailTemplate = (data: { service: string; date: string; time: string; name: string; phone: string }) => `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px; }
        .header { background-color: #0A0A0A; color: #D4AF37; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { padding: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #666; font-size: 12px; text-transform: uppercase; }
        .value { font-size: 16px; margin-top: 5px; }
        .status-badge { display: inline-block; padding: 5px 15px; background-color: #F5E6D3; color: #D4AF37; border-radius: 20px; font-weight: bold; font-size: 14px; }
        .footer { text-align: center; padding: 20px; font-size: 12px; color: #999; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>New Booking Request</h1>
        </div>
        <div class="content">
            <div style="text-align: center; margin-bottom: 30px;">
                <div class="status-badge">Pending Confirmation</div>
            </div>
            <div class="field">
                <div class="label">Customer Name</div>
                <div class="value">${data.name}</div>
            </div>
            <div class="field">
                <div class="label">Phone Number</div>
                <div class="value">${data.phone}</div>
            </div>
            <div class="field">
                <div class="label">Service Requested</div>
                <div class="value">${data.service}</div>
            </div>
            <div class="field">
                <div class="label">Requested Date & Time</div>
                <div class="value">${data.date} at ${data.time}</div>
            </div>
        </div>
        <div class="footer">
            &copy; 2026 Mimi African Hair Braiding. Sent from Website Booking System.
        </div>
    </div>
</body>
</html>
`;
