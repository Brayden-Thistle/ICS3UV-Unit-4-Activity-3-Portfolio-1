/**
 * @author Brayden Thistle
 * @version 1.0.0
 * @date 2026-01-03
 * @fileoverview this program displays the users friends from oldest to newest and newest to oldest
 */

//variables
const FriendAmount = 10;
const Friends: string[] = new Array(FriendAmount);

//tells the user what they're doing
console.log("Name 10 of your best friends in order of length of friendship starting from oldest to newest friend.");

// loop to ask for the friends names
for (let counter = 0; counter < FriendAmount; counter++) {
  const UserInput = prompt("Enter a Friend:");
  Friends[counter] = String(UserInput);
}
// loop for oldest to newest with its output
console.log(`Here is your list of best friends in order of friendship starting from oldest friend to newest friend:`);
for (let list = 0; list < FriendAmount; list++) {
console.log(Friends[list]);
}

//loop for newest to oldest with its output
console.log(`Here is your list of best friends in order of friendship starting from newest friend to oldest friend:`);
for (let list = FriendAmount - 1; list >= 0; list--) {
  console.log(Friends[list]);
}

console.log("\nDone.");

