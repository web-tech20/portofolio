const { neon } = require("@netlify/neon");

const parseBasicAuth = (header = "") => {
  if (!header.startsWith("Basic ")) {
    return null;
  }
  const encoded = header.slice(6);
  const decoded = Buffer.from(encoded, "base64").toString("utf8");
  const [user, pass] = decoded.split(":");
  return { user, pass };
};

exports.handler = async (event) => {
  try {
    const auth = parseBasicAuth(event.headers.authorization || "");
    const adminUser = process.env.ADMIN_USER || "";
    const adminPass = process.env.ADMIN_PASS || "";

    if (!auth || auth.user !== adminUser || auth.pass !== adminPass) {
      return {
        statusCode: 401,
        headers: {
          "WWW-Authenticate": "Basic realm=\"Admin\"",
        },
        body: "Unauthorized",
      };
    }

    const sql = neon();
    const rows = await sql`
      SELECT id, form_name, name, email, message, locale, user_agent, created_at
      FROM contact_messages
      ORDER BY created_at DESC
      LIMIT 200
    `;

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
      body: JSON.stringify(rows),
    };
  } catch (error) {
    console.error("Admin messages error:", error);
    return { statusCode: 500, body: "Server error" };
  }
};
