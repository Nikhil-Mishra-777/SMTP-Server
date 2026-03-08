const { SMTPServer } = require("smtp-server")
const { simpleParser } = require("mailparser")
const fs = require("fs")

const server = new SMTPServer({
  disabledCommands: ["AUTH"],

  onData(stream, session, callback) {
    simpleParser(stream, (err, mail) => {
      if (err) {
        console.log(err)
        callback(err)
        return
      }

      let email = "From: " + mail.from.text  + "\nTo: " + mail.to.text + "\nSubject: " + mail.subject + "\n" + mail.text + "\n"

      console.log(email)

      fs.appendFileSync("emails.txt", email)

      callback()
    })
  }
})

server.listen(1234, function () {
  console.log("SMTP server running on port 1234")
})