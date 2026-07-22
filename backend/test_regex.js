const description = "pay 10k for fee ";
const regex = /fee|deposit|cost|pay|payment|training|laptop|equipment|charge|rupees|inr|\d+k|\$\d+/i;

const match = description.match(regex);
console.log("Regex Match Result:", match);

const isMatch = !!match;
console.log("Is Match:", isMatch);
