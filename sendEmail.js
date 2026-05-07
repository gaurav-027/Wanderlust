const transporter = require("./config/email");
async function sendWelcomeEmail(toEmail, username) {

  const htmlContent = `
  <!DOCTYPE html>
  <html>
  <body style="margin:0; padding:0; background-color:#f2f7ff;">
    <table width="100%">
      <tr>
        <td align="center" style="padding:40px">
          <table width="500" style="background:#fff; padding:30px; border-radius:16px; font-family:Arial">
            <tr>
              <td align="center">
                <h1>Welcome to WanderLust ✨</h1>
                <p>Hi <b>${username}</b>,<br>Thanks for joining WanderLust.</p>
                <p>Now make itenariry for desired place</p>
                <a href="https://wanderlust.com/travel"
                   style="display:inline-block;padding:12px 22px;background:#0a74da;color:#fff;border-radius:8px;text-decoration:none">
                   Start Planning 🚀
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;

  await transporter.sendMail({
    from: `"WanderLust" <${process.env.EMAILUSER}>`,
    to: toEmail,
    subject: "Welcome to WanderLust ✨",
    html: htmlContent
  });
}

module.exports = sendWelcomeEmail;