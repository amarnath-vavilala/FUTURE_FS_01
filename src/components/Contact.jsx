import emailjs from '@emailjs/browser';
export default function Contact() {
  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm("service_l1r9u73", "template_gaxzbn3", e.target, "LTxIq3A-WfdmcyCUo")
      .then((result) => {
        console.log(result);
        alert("Message sent successfully!");
      }, (error) => {
        console.log(error);
        alert("Failed to send message.");
      });
  };

  return (
    <section id="contact" className="contact">
      <h2>Contact</h2>
      <p>Feel free to reach out for collaborations or opportunities!</p>

      <form
        className="contact-form"
        onSubmit={sendEmail}
      >
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}
