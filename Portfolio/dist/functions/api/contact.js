/**
 * Cloudflare Pages Function: POST /api/contact
 * Handles contact form submissions and generates direct WhatsApp redirect URL.
 */
export async function onRequestPost(context) {
    const { request, env } = context;

    try {
        let name = '';
        let email = '';
        let subject = '';
        let message = '';

        const contentType = request.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
            const body = await request.json();
            name = (body.name || '').trim();
            email = (body.email || '').trim();
            subject = (body.subject || '').trim();
            message = (body.message || '').trim();
        } else {
            const formData = await request.formData();
            name = (formData.get('name') || '').trim();
            email = (formData.get('email') || '').trim();
            subject = (formData.get('subject') || '').trim();
            message = (formData.get('message') || '').trim();
        }

        if (!name || !email || !message) {
            return new Response(JSON.stringify({
                status: 'error',
                message: 'Please fill in all required fields (Name, Email, Message).'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        if (!email.includes('@') || !email.includes('.')) {
            return new Response(JSON.stringify({
                status: 'error',
                message: 'Please provide a valid email address.'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // WhatsApp destination configuration
        const whatsappNumber = env.CONTACT_WHATSAPP_NUMBER || '916394029362';
        const lines = [
            '👋 Hello Abhinav, I contacted you from your portfolio website:',
            `👤 Name: ${name}`,
            `📧 Email: ${email}`
        ];
        if (subject) {
            lines.push(`📌 Subject: ${subject}`);
        }
        lines.push(`\n💬 Message:\n${message}`);
        const formattedText = lines.join('\n');
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(formattedText)}`;

        return new Response(JSON.stringify({
            status: 'success',
            message: `Thank you, ${name}! Opening WhatsApp to deliver your message directly...`,
            whatsapp_url: whatsappUrl
        }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            }
        });
    } catch (err) {
        return new Response(JSON.stringify({
            status: 'error',
            message: 'An unexpected error occurred while sending your message. Please try again or reach out directly to erabhinav2701@gmail.com.'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

export async function onRequestOptions() {
    return new Response(null, {
        status: 204,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, X-Requested-With',
        }
    });
}

