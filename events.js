const chNewVideoNotif = {
  event: "channel:newVideo",
  data: "A new video has been uploaded to the channel.",
};
const wbNewVideoNotif = {
  event: "web:newVideo",
  data: "A new video has been uploaded to the web page.",
};

const chNewImageNotif = {
  event: "channel:newImage",
  data: "A new Image has been uploaded to the channel.",
};
const wbNewImageNotif = {
  event: "web:newImage",
  data: "A new Image has been uploaded to the web page.",
};

module.exports = {
  chNewVideoNotif,
  wbNewVideoNotif,
  chNewImageNotif,
  wbNewImageNotif,
};
