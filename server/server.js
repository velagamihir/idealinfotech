const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const nodemailer = require("nodemailer");
const app = express();
const port = 5000;
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "velaga.mihir@gmail.com",
    pass: "xqnw togp kaoj uxpq",
  },
});
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
app.post("/contact", (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    transporter.sendMail({
      to: email,
      from: '"Ideal Info Tech"<velaga.mihir@gmail.com>',
      subject: subject,
      html: `Name: ${name}<br/>Email:${email}<br/>Phone: ${phone}<br/>Subject: ${subject}<br/>Message: ${message}`,
    });
    res.status(200).send({
      status: "ok",
      message: "email sent successfully",
    });
  } catch (err) {
    const message = err.message || "Internal Server Error";
    const statusCode = err.statusCode || 500;
    console.log(message);
    res.status(statusCode).send({
      status: "error",
      message: message,
    });
  }
});
app.listen(port, () => {
  console.log(`Server is up and running on Port: ${port}`);
});
