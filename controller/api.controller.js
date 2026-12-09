module.exports.makeLogin = (request, response) => {
  let data = request.body;
  response.json({
    message: "Login Successfully",
    data,
  })
}

module.exports.welcome = (request, response) => {
  response.json({
    message: "Welcome",
  })
}

