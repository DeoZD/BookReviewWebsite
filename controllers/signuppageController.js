exports.showSignupPage = async (req, res) => {
    try {
      res.render("SignUpPage");
    } catch (error) {
      res.send("Error loading sign-up page");
    }
  };
  