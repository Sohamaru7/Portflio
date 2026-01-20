// This is a serverless function that runs on Vercel's servers
// It receives form data and sends you an email
// Route: POST /api/contact

import { NextRequest, NextResponse } from 'next/server';

// For now, we'll log the contact info
// Later, you can add Resend to send real emails
export async function POST(request: NextRequest) {
    try {
        // Get the form data from the request body
        const body = await request.json();
        const { name, email, message } = body;

        // Validate the data
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Log the contact (you'll see this in Vercel logs)
        console.log('📧 New contact form submission:');
        console.log('Name:', name);
        console.log('Email:', email);
        console.log('Message:', message);

        // TODO: Add Resend integration here
        // Uncomment and add your API key to Vercel environment variables:
        /*
        const { Resend } = require('resend');
        const resend = new Resend(process.env.RESEND_API_KEY);
        
        await resend.emails.send({
          from: 'Portfolio <onboarding@resend.dev>',
          to: 'sohamaru24@gmail.com',
          subject: `New message from ${name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
          `,
        });
        */

        return NextResponse.json(
            { success: true, message: 'Message received!' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'Failed to send message' },
            { status: 500 }
        );
    }
}
