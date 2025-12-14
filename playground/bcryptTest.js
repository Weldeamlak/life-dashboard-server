async function testBcrypt() {
  try {
    const password = "123456";
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Hashed password:", hashedPassword);

    const isMatch = await bcrypt.compare(password, hashedPassword);
    console.log("Do they match?", isMatch);
  } catch (err) {
    console.error("Error with bcrypt:", err);
  }
}
