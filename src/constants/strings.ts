const email = "Himanshu638684@gmail.com";

const phone = "+916386845325";

const Strings = {
  fullName: "Himanshu Singh",
  role: "Full-stack engineer",
  location: "Noida, India",
  availability: "Immediate joiner",
  experience: "2 yrs 6 mos",
  breakdown: "1 year full-time at MAQ Software and 18 months across two internships",
  resume: "/Himanshu_Singh_Resume.pdf",
  githubLink: "https://github.com/Himu25",
  linkedInLink: "https://linkedin.com/in/Himanshu255",
  dsaProfileLink: "https://codolio.com/profile/Himanshu638684",
  maqLink: "https://maqsoftware.com/",
  phone,
  displayPhone: phone.replace(/^(\+91)(\d{5})(\d{5})$/, "$1 $2 $3"),
  phoneLink: `tel:${phone}`,
  emailUsername: email,
  emailLink: `mailto:${email}`,
};

export default Strings;
