import nodemailer from 'nodemailer'

// Create transporter (using Gmail as example)
const createTransporter = () => {
  return nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER || 'your-email@gmail.com',
      pass: process.env.EMAIL_PASS || 'your-app-password'
    }
  })
}

// Send OTP email
export const sendOTPEmail = async (email, otp) => {
  try {
    const transporter = createTransporter()
    
    const mailOptions = {
      from: process.env.EMAIL_USER || 'noreply@finedu.com',
      to: email,
      subject: 'FINEDU - Password Reset OTP',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #3B82F6; margin-bottom: 10px;">FINEDU</h1>
            <p style="color: #6B7280;">Financial Literacy Platform</p>
          </div>
          
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
            <h2 style="color: white; margin-bottom: 15px;">Password Reset Request</h2>
            <p style="color: white; margin-bottom: 20px;">Your OTP for password reset is:</p>
            <div style="background: white; color: #1F2937; font-size: 32px; font-weight: bold; padding: 15px; border-radius: 8px; letter-spacing: 5px;">
              ${otp}
            </div>
          </div>
          
          <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="color: #374151; margin-bottom: 10px;">Important:</h3>
            <ul style="color: #6B7280; margin: 0; padding-left: 20px;">
              <li>This OTP is valid for 5 minutes only</li>
              <li>Do not share this OTP with anyone</li>
              <li>If you didn't request this, please ignore this email</li>
            </ul>
          </div>
          
          <div style="text-align: center; color: #9CA3AF; font-size: 14px;">
            <p>This is an automated email from FINEDU. Please do not reply.</p>
            <p>&copy; 2024 FINEDU. All rights reserved.</p>
          </div>
        </div>
      `
    }

    const result = await transporter.sendMail(mailOptions)
    console.log('OTP email sent successfully:', result.messageId)
    return { success: true, messageId: result.messageId }
  } catch (error) {
    console.error('Error sending OTP email:', error)
    return { success: false, error: error.message }
  }
}

// For development/testing - console fallback
export const sendOTPConsole = (email, otp) => {
  console.log('\n=================================')
  console.log('📧 EMAIL SERVICE (DEVELOPMENT MODE)')
  console.log('=================================')
  console.log(`To: ${email}`)
  console.log(`OTP: ${otp}`)
  console.log(`Expires: ${new Date(Date.now() + 5 * 60 * 1000).toLocaleString()}`)
  console.log('=================================\n')
  
  return { success: true, mode: 'console' }
}