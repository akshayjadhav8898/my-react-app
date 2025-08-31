// const nodemailer = require("nodemailer");
const bcrypt = require("bcrypt");
// import { v4 as uuidv4 } from "uuid";
// async function sendEmailNodeMailer() {
//   const transportOptions = {
//     host: "smtp.office365.com",
//     port: "587",
//     auth: {
//       user: "nbonar@altmkt.com",
//       pass: "!D4mTa?XLt@id$",
//     },
//     requireTLS: true,
//     secureConnection: false,
//     tls: { ciphers: "SSLv3" },
//   };
//   const transporter = nodemailer.createTransport(transportOptions);
//   let mailDetails = {
//     from: `nbonar@altmkt.com`, // sender address
//     to: "testeac7@gmail.com", // list of receivers
//     subject: "Hello ✔", // Subject line
//     text: "Hello world?", // plain text body
//     html: "<b>Hello world?</b>", // html body
//   };

//   transporter.sendMail(mailDetails, function (err, data) {
//     if (err) {
//       console.log("mail couldnt sent", err);
//       return false;
//     } else {
//       console.log("mail sent");
//       return true;
//     }
//   });
// }
// // sendEmailNodeMailer().catch((e) => console.log(e));

async function encryptPassword(password) {
    try {
        const hash = await bcrypt.hash(password, 10);
        console.log(hash);
        if (hash) return hash;
    } catch (e) {
        return null;
    }
}

encryptPassword("jim@@123#");

// function createUniueID() {
//   const emails = [
//     "acadams@peobrokersgroup.com",
//     "accounting@trustomega.com",
//     "ajones@andrewjoneslaw.com",
//     "Bill@stk-consultinghome.com",
//     "carol.cook@meyerandcook.com",
//     "cbrady@onemain.com",
//     "dave@risseinsurance.com",
//     "djmelikian@jgparker.com",
//     "hubus.dbstatements@hubinternational.com",
//     "Irma@nirocconsultants.com",
//     "irma@nirocconsultants.com",
//     "Jef@CarolinaPEO.com",
//     "jim@danekerdean.com",
//     "jjames@altmkt.com",
//     "joann@lukmar.com",
//     "JSchoenfeld@lcisinc.com",
//     "kcalvo@usgins.com",
//     "Kcalvo@usgins.com",
//     "landerson@jgparker.com",
//     "lennon.sealey@gmail.com",
//     "ljroberts@llroberts.com",
//     "mikebim60@gmail.com",
//     "natalieh@snappins.com",
//     "nbonar@altmkt.com",
//     "nivenbonar@me.com",
//     "rick.darnell0610@gmail.com",
//     "rpz2@outlook.com",
//     "sah@emcnow.com",
//     "sah@emcnow.com",
//     "sangloch@llroberts.com",
//     "scott.paciorka@brokersolutions.net",
//     "scott@srhinsurance.com",
//     "stk@att.net",
//     "sue.angloch@vensure.com",
//     "testeac7@gmail.com",
//     "thiggins@ehrenfeldinsurance.com",
//   ];
//   emails.forEach((e) => {
//     console.log(e, uuidv4());
//   });
// }

// createUniueID();
