exports.showLoginPage = async (req, res) => {
  try {
    res.render("LoginPage");
  } catch (error) {
    res.send("Error loading login page");
  }
};
