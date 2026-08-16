async function updateEachInList(list, update) {
  if (list) {
    const promises = list.map((user) => safeuodate(user, update));

    await Promise.allSettled(promises);
  }
}

async function safeuodate(element, data) {
  try {
    if (element.name === "Ghasem") {
      throw new Error("Test Error");
    }
    await element.update(data);
  } catch (err) {
    console.log(`Error from ${element.name} : ${err.message}`);
  }
}

class PubSubEmitter {
  constructor() {
    this.subscriberList = new Map();
  }

  subscribe(event, user) {
    if (!this.subscriberList.has(event)) {
      this.subscriberList.set(event, []);
    }

    const subs = this.subscriberList.get(event);

    subs.push(user);
  }

  unSubscribe(event, user) {
    const subs = this.subscriberList.get(event);

    if (subs && subs.includes(user)) {
      const index = subs.indexOf(user);
      subs.splice(index, 1);
    }
  }

  async publish(publisher, eventDoc) {
    const subs = this.subscriberList.get(eventDoc.event);
    const updateData = eventDoc.data + `--from ${publisher.name}`;
    await updateEachInList(subs, updateData);

    const wildCardEvent = eventDoc.event.split(":")[0] + ":" + "*";
    const wildCardSubs = this.subscriberList.get(wildCardEvent);
    await updateEachInList(wildCardSubs, updateData);

    const allCategoriesSubs = this.subscriberList.get("*");
    await updateEachInList(allCategoriesSubs, updateData);
    console.log("------------------------------------------------------------");
  }
}

module.exports = PubSubEmitter;
