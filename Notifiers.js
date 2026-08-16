class EmailNotifier {
  constructor(name) {
    this.name = name;
  }
  update(data) {
    console.log(`**Email to ${this.name} : ${data}`);
  }
}

class SmsNotifier {
  constructor(name) {
    this.name = name;
  }
  update(data) {
    console.log(`**SMS to ${this.name} : ${data}`);
  }
}

module.exports = { EmailNotifier, SmsNotifier };
