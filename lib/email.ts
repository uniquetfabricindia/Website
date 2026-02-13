import emailjs from '@emailjs/browser';

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';

export const sendOtpEmail = async (email: string, otp: string, name: string = 'User') => {
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        console.warn('[EmailJS] Missing environment variables. Email will not be sent.');
        return false;
    }

    try {
        const response = await emailjs.send(
            SERVICE_ID,
            TEMPLATE_ID,
            {
                to_email: email,
                to_name: name,
                otp_code: otp,
                message: `Your verification code is: ${otp}`,
            },
            PUBLIC_KEY
        );

        console.log('[EmailJS] SUCCESS!', response.status, response.text);
        return true;
    } catch (error) {
        console.error('[EmailJS] FAILED...', error);
        return false;
    }
};
