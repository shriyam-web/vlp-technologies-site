import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Lead from '@/models/Lead';
import nodemailer from 'nodemailer';

export const dynamic = 'force-dynamic';

function escapeHtml(value: unknown) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const leadPayload = {
      ...body,
      name,
      formType: body.formType || 'contact',
    };

    let savedLead = null;
    let dbError: unknown = null;

    try {
      await connectDB();
      savedLead = await Lead.create(leadPayload);
    } catch (error) {
      dbError = error;
      console.error('Error saving lead to database:', error);
    }

    const detailEntries = Object.entries(leadPayload).filter(
      ([key, value]) => key !== 'name' && key !== 'formType' && key !== 'file' && value !== '' && value != null
    );

    const detailsHtml = detailEntries
      .map(([key, value]) => `<p><strong>${escapeHtml(key)}:</strong> ${escapeHtml(value)}</p>`)
      .join('');

    const detailsText = detailEntries
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n');

    let emailSent = false;
    let emailError: unknown = null;

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.NOTIFY_RECEIVER) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: process.env.NOTIFY_RECEIVER,
          replyTo: typeof body.email === 'string' ? body.email : undefined,
          subject: `New ${leadPayload.formType} lead: ${name}`,
          text: `New lead from VLP Technologies website\n\nForm: ${leadPayload.formType}\nName: ${name}\n${detailsText}\nDate: ${new Date().toLocaleString('en-IN')}`,
          html: `
            <h3>New lead from VLP Technologies website</h3>
            <p><strong>Form:</strong> ${escapeHtml(leadPayload.formType)}</p>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            ${detailsHtml}
            <p><strong>Date:</strong> ${escapeHtml(new Date().toLocaleString('en-IN'))}</p>
          `,
        });
        emailSent = true;
      } catch (error) {
        emailError = error;
        console.error('Error sending lead email:', error);
      }
    } else {
      console.error('Lead email skipped because EMAIL_USER, EMAIL_PASS, or NOTIFY_RECEIVER is missing.');
    }

    if (!savedLead && !emailSent) {
      console.error('Lead capture failed.', { dbError, emailError });
      return NextResponse.json(
        { error: 'Failed to capture lead. Please try again or email us directly.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Lead captured successfully',
        saved: Boolean(savedLead),
        emailed: emailSent,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error capturing lead:', error);
    return NextResponse.json({ error: 'Failed to capture lead' }, { status: 500 });
  }
}
