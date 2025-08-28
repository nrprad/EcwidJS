Ecwid.OnAPILoaded.add(function () {
  console.log("Ecwid JS API is loaded.");
});
Ecwid.OnPageLoaded.add(function (page) {
  if (page.type === "CHECKOUT") { // Or adjust the page type accordingly
    try {
      const cartTotal = Ecwid.Cart.getTotal();
      const processingFee = Math.ceil(((cartTotal / 100) + 30) * 0.027)

      console.log('Cart Total:', cartTotal);
      console.log('Total including 0.3:', totalIncludingExtra);

      var subtitle = document.querySelector('p.ec-cart-step__subtitle');
      if (subtitle) {
        // Append your value: could be a string or an HTML snippet
        subtitle.textContent += ` Current fee is: $${processingFee}`;
      } else {
        console.warn('Subtitle element not found in the DOM');
      }
    } catch (error) {
      console.error('Error fetching synchronous cart total:', error);
    }
  }
});