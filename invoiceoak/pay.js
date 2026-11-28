(function () {
  // Paddle default payment link page. The client-side token is public by design (it only opens checkouts).
  var CONFIG = { environment: 'sandbox', token: 'test_84b71ddc6bda170752adca298f9' };

  var status = document.getElementById('status');
  var spin = document.getElementById('spin');
  function say(text, done) { status.textContent = text; if (done) spin.hidden = true; }

  var params = new URLSearchParams(window.location.search);
  if (!params.get('_ptxn')) {
    say('Start from Upgrade inside InvoiceOak and your checkout will open here.', true);
    return;
  }
  if (typeof Paddle === 'undefined') {
    say('The checkout could not load. Check your connection and reload this page.', true);
    return;
  }
  if (CONFIG.environment === 'sandbox') Paddle.Environment.set('sandbox');
  Paddle.Initialize({
    token: CONFIG.token,
    eventCallback: function (e) {
      if (e && e.name === 'checkout.completed') {
        say('Payment received. Return to InvoiceOak and reload it. Your plan updates within a minute.', true);
      } else if (e && e.name === 'checkout.closed') {
        say('Checkout closed. Go back to InvoiceOak and choose Upgrade to start again.', true);
      } else if (e && e.name === 'checkout.error') {
        say('Something went wrong opening the checkout. Reload this page, or contact support.', true);
      }
    }
  });
})();
