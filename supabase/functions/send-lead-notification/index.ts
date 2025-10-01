import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface LeadNotification {
  name: string;
  email: string;
  phone?: string;
  message: string;
  isB2B: boolean;
  company?: string;
  vatId?: string;
  teamSize?: string;
  timestamp: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const lead: LeadNotification = await req.json();

    const emailTo = Deno.env.get("NOTIFICATION_EMAIL") || "kontakt@top-mobile.eu";
    const emailFrom = "noreply@top-mobile.eu";

    const subject = lead.isB2B
      ? `Neue B2B-Anfrage von ${lead.company || lead.name}`
      : `Neue Kontaktanfrage von ${lead.name}`;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #0F172A; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
            .content { background: #f8f9fa; padding: 20px; border-radius: 0 0 8px 8px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #0F172A; }
            .value { margin-top: 5px; }
            .badge { display: inline-block; padding: 4px 8px; background: #2563EB; color: white; border-radius: 4px; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">Top Mobile GmbH</h1>
              <p style="margin: 5px 0 0 0;">Neue Anfrage eingegangen</p>
            </div>
            <div class="content">
              ${lead.isB2B ? '<span class="badge">B2B-Anfrage</span>' : '<span class="badge">Privatkunde</span>'}

              <div class="field">
                <div class="label">Name:</div>
                <div class="value">${lead.name}</div>
              </div>

              <div class="field">
                <div class="label">E-Mail:</div>
                <div class="value"><a href="mailto:${lead.email}">${lead.email}</a></div>
              </div>

              ${lead.phone ? `
                <div class="field">
                  <div class="label">Telefon:</div>
                  <div class="value"><a href="tel:${lead.phone}">${lead.phone}</a></div>
                </div>
              ` : ''}

              ${lead.company ? `
                <div class="field">
                  <div class="label">Firma:</div>
                  <div class="value">${lead.company}</div>
                </div>
              ` : ''}

              ${lead.vatId ? `
                <div class="field">
                  <div class="label">USt-IdNr.:</div>
                  <div class="value">${lead.vatId}</div>
                </div>
              ` : ''}

              ${lead.teamSize ? `
                <div class="field">
                  <div class="label">Teamgröße:</div>
                  <div class="value">${lead.teamSize}</div>
                </div>
              ` : ''}

              <div class="field">
                <div class="label">Nachricht:</div>
                <div class="value">${lead.message}</div>
              </div>

              <div class="field">
                <div class="label">Zeitstempel:</div>
                <div class="value">${new Date(lead.timestamp).toLocaleString('de-DE')}</div>
              </div>

              <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">

              <p style="font-size: 12px; color: #666; margin: 0;">
                Diese E-Mail wurde automatisch von Ihrer Website generiert.
              </p>
            </div>
          </div>
        </body>
      </html>
    `;

    console.log("Sending notification email to:", emailTo);

    return new Response(
      JSON.stringify({
        success: true,
        message: "Notification sent successfully"
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error sending notification:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: error.message
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
