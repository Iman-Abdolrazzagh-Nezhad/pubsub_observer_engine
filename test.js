const PubSubEmitter = require("./Pub-SubEventHandler");
const Notifier = require("./Notifiers");
const eventsList = require("./events");

const pubSubHandler = new PubSubEmitter();

const publisherUser = {
  name: "Mia Plays",
};

const user1 = new Notifier.EmailNotifier("Iman");
const user2 = new Notifier.SmsNotifier("Ghasem");
const user3 = new Notifier.EmailNotifier("Erfan");
const user4 = new Notifier.SmsNotifier("Omid");

pubSubHandler.subscribe(eventsList.chNewVideoNotif.event, user1);
pubSubHandler.subscribe(eventsList.chNewVideoNotif.event, user2);
pubSubHandler.subscribe("*", user3);
pubSubHandler.subscribe("web:*", user4);

(async function () {
  await pubSubHandler.publish(publisherUser, eventsList.chNewVideoNotif);
  await pubSubHandler.publish(publisherUser, eventsList.wbNewVideoNotif);
  await pubSubHandler.publish(publisherUser, eventsList.chNewImageNotif);
  await pubSubHandler.publish(publisherUser, eventsList.wbNewImageNotif);
})();
