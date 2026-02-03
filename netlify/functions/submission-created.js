const { neon } = require("@netlify/neon");

exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");
    const payload = body.payload || body || {};
    const data = payload.data || {};
    const formName = payload.form_name || payload.formName || "contact";

    const name = data.name || data.nom || data["Votre nom"] || "";
    const email = data.email || data.mail || data["Email"] || "";
    const message = data.message || data["Message"] || "";
    const locale = formName === "contact-en" ? "en" : "fr";
    const ip =
      payload.client_ip ||
      payload.clientIp ||
      data.ip ||
      data["IP"] ||
      "";
    const userAgent =
      payload.user_agent ||
      payload.userAgent ||
      data.user_agent ||
      data["User Agent"] ||
      "";

    const sql = neon();
    await sql`
      INSERT INTO contact_messages (form_name, name, email, message, locale, ip, user_agent)
      VALUES (${formName}, ${name}, ${email}, ${message}, ${locale}, ${ip}, ${userAgent})
    `;

    return { statusCode: 200 };
  } catch (error) {
    console.error("Netlify form submission error:", error);
    return { statusCode: 500, body: "Server error" };
  }
};
