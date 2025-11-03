import bcrypt from "bcrypt";

const password = "password"; // Sostituisci con la password che vuoi hashare
const saltRounds = 10;

bcrypt.hash(password, saltRounds, function (err, hash) {
  if (err) throw err;
  console.log("Password hashata:", hash); // Questo mostrerà l'hash della password nella console
});
