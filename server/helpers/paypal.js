const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox",
  client_id: "AS0ezy4VNQ_ta9n_OZ9joKkvuLD00IrJQArvnU4C19Lj0QL4iaSIOjilXH-oWLD-d4yF0TLck-wYrmL_",
  client_secret: "EJLSNZHSc_pJJA2uButrdI83RNO7hFW45DLobdVAWHlGvalikAKGHGRkMhxKvxY6oZDQk1QIApL-DyLU",
});

module.exports = paypal;