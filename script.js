// Overall_Impact class explainer in the hero panel
const descriptions = {
  beneficial: ["Beneficial", "Social media adds value: learning, connection, or opportunity outweigh the downsides."],
  neutral: ["Neutral", "Social media has little net effect: benefits and drawbacks roughly cancel out."],
  negative: ["Negative", "Social media causes more harm than good in the person's daily life."]
};

const tabs = document.querySelectorAll(".chips button");
const readout = document.getElementById("readout");
const title = document.getElementById("readout-title");
const text = document.getElementById("readout-text");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.class;
    tabs.forEach(t => t.setAttribute("aria-selected", String(t === tab)));
    title.textContent = descriptions[key][0];
    text.textContent = descriptions[key][1];
    readout.dataset.class = key;
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
